import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';
import { INITIAL_ARTICLES, type KnowledgeArticle } from './src/data/articles';
import {
  buildRobotsTxt,
  buildSitemapIndexXml,
  buildSitemapXml,
  CANONICAL_SITE_URL,
} from './src/utils/sitemap';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');

fs.mkdirSync(DATA_DIR, { recursive: true });

app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));

// ============================================================================
// Safe File Persistence Helpers (strictly confined inside DATA_DIR)
// ============================================================================
function resolveDataFile(fileName: string): string {
  const safeName = path.basename(fileName);
  const resolved = path.resolve(DATA_DIR, safeName);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

function readJsonFile<T>(fileName: string, fallback: T): T {
  const filePath = resolveDataFile(fileName);
  if (!fs.existsSync(filePath)) {
    return fallback;
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile<T>(fileName: string, data: T): void {
  const filePath = resolveDataFile(fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// ============================================================================
// CMS Admin Authentication (env override OR first-run scrypt claim + Bearer)
// ============================================================================
const SIGNING_KEY = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const ACTIVE_TOKENS = new Map<string, number>();
const TOKEN_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

interface AdminStore {
  salt: string;
  hash: string;
  claimedAt: string;
}

function getEnvPasscode(): string {
  return (process.env.CMS_ADMIN_PASSCODE || '').trim();
}

function getClaimedAdmin(): AdminStore | null {
  return readJsonFile<AdminStore | null>('admin.json', null);
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function verifyPasscode(passcode: string): boolean {
  const envPass = getEnvPasscode();
  if (envPass.length > 0) {
    const a = Buffer.from(passcode);
    const b = Buffer.from(envPass);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const claimed = getClaimedAdmin();
  if (!claimed) return false;
  const candidate = Buffer.from(hashPasscode(passcode, claimed.salt), 'hex');
  const stored = Buffer.from(claimed.hash, 'hex');
  return candidate.length === stored.length && crypto.timingSafeEqual(candidate, stored);
}

function issueToken(): string {
  const nonce = crypto.randomBytes(24).toString('hex');
  const sig = crypto.createHmac('sha256', SIGNING_KEY).update(nonce).digest('hex');
  const token = `${nonce}.${sig}`;
  ACTIVE_TOKENS.set(token, Date.now() + TOKEN_TTL_MS);
  return token;
}

function requireCmsAdmin(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Editorial authentication required.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const expiresAt = ACTIVE_TOKENS.get(token);
  if (!expiresAt || expiresAt < Date.now()) {
    ACTIVE_TOKENS.delete(token);
    res.status(401).json({ error: 'Session expired. Please sign in again.' });
    return;
  }
  next();
}

// ============================================================================
// Input Validation Utilities
// ============================================================================
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s-]{8,16}$/;

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function cleanMultiline(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isSafeImageUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/assets/') || url.startsWith('/src/assets/')) {
    return !url.includes('..');
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

// ============================================================================
// Seed Knowledge Articles on First Boot
// ============================================================================
function getArticles(): KnowledgeArticle[] {
  const stored = readJsonFile<KnowledgeArticle[] | null>('articles.json', null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    writeJsonFile('articles.json', INITIAL_ARTICLES);
    return INITIAL_ARTICLES;
  }
  const defaultBySlug = new Map(INITIAL_ARTICLES.map((a) => [a.slug, a]));
  let changed = false;
  const enrichedStored = stored.map((a) => {
    const def = defaultBySlug.get(a.slug);
    if (def && (!a.references || a.references.length === 0) && def.references?.length) {
      changed = true;
      return { ...a, references: def.references };
    }
    return a;
  });
  const existingSlugs = new Set(enrichedStored.map((a) => a.slug));
  const missingDefaults = INITIAL_ARTICLES.filter((a) => !existingSlugs.has(a.slug));
  if (missingDefaults.length > 0 || changed) {
    const merged = [...enrichedStored, ...missingDefaults].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
    writeJsonFile('articles.json', merged);
    return merged;
  }
  return enrichedStored;
}

// ============================================================================
// API Routes
// ============================================================================
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'riventa-seeds-web' });
});

// ---- Admin Auth Routes ----
app.get('/api/admin/status', (_req, res) => {
  const envConfigured = getEnvPasscode().length > 0;
  const claimed = Boolean(getClaimedAdmin());
  res.json({
    configured: envConfigured || claimed,
    needsClaim: !envConfigured && !claimed,
    envManaged: envConfigured,
  });
});

app.post('/api/admin/claim', (req, res) => {
  if (getEnvPasscode().length > 0 || getClaimedAdmin()) {
    res.status(409).json({ error: 'Editorial passcode is already configured.' });
    return;
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (passcode.length < 8 || passcode.length > 64) {
    res.status(400).json({ error: 'Choose an editorial passcode between 8 and 64 characters.' });
    return;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPasscode(passcode, salt);
  writeJsonFile<AdminStore>('admin.json', {
    salt,
    hash,
    claimedAt: new Date().toISOString(),
  });
  const token = issueToken();
  res.status(201).json({ token, message: 'Editorial access initialized.' });
});

app.post('/api/admin/login', (req, res) => {
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!passcode || !verifyPasscode(passcode)) {
    res.status(401).json({ error: 'Invalid editorial passcode.' });
    return;
  }
  const token = issueToken();
  res.json({ token });
});

app.post('/api/admin/logout', (req, res) => {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    ACTIVE_TOKENS.delete(header.slice('Bearer '.length).trim());
  }
  res.json({ ok: true });
});

// ---- Knowledge Centre CMS Routes ----
app.get('/api/articles', (_req, res) => {
  const articles = getArticles();
  res.json({ articles });
});

app.post('/api/articles', requireCmsAdmin, (req, res) => {
  const title = cleanText(req.body?.title, 140);
  const category = cleanText(req.body?.category, 40) as KnowledgeArticle['category'];
  const cropTag = cleanText(req.body?.cropTag, 50) || 'All Crops';
  const excerpt = cleanText(req.body?.excerpt, 360);
  const author = cleanText(req.body?.author, 80) || 'Riventa Agronomy Desk';
  const readTime = cleanText(req.body?.readTime, 24) || '4 min read';
  const coverImage = cleanText(req.body?.coverImage, 300);
  const allowedCategories = [
    'Crop Management',
    'Seed Selection',
    'Seasonal Insights',
    'Farmer Awareness',
    'Company Updates',
  ];

  if (title.length < 6) {
    res.status(400).json({ error: 'Article title must be at least 6 characters.' });
    return;
  }
  if (!allowedCategories.includes(category)) {
    res.status(400).json({ error: 'Select a valid Knowledge Centre category.' });
    return;
  }
  if (excerpt.length < 20) {
    res.status(400).json({ error: 'Summary excerpt must be at least 20 characters.' });
    return;
  }

  const rawSections = Array.isArray(req.body?.sections) ? req.body.sections : [];
  const sections = rawSections
    .slice(0, 8)
    .map((s: Record<string, unknown>) => ({
      heading: cleanText(s?.heading, 120),
      body: cleanMultiline(s?.body, 2500),
    }))
    .filter((s: { heading: string; body: string }) => s.heading && s.body);

  if (sections.length === 0) {
    res.status(400).json({ error: 'Add at least one article section with heading and body text.' });
    return;
  }

  const rawTakeaways = Array.isArray(req.body?.keyTakeaways) ? req.body.keyTakeaways : [];
  const keyTakeaways = rawTakeaways
    .slice(0, 6)
    .map((t: unknown) => cleanText(t, 220))
    .filter(Boolean);

  const articles = getArticles();
  const baseSlug = slugify(title) || `article-${Date.now()}`;
  const uniqueSlug = articles.some((a) => a.slug === baseSlug)
    ? `${baseSlug}-${Date.now().toString().slice(-4)}`
    : baseSlug;

  const newArticle: KnowledgeArticle = {
    id: `art-${crypto.randomUUID().slice(0, 8)}`,
    slug: uniqueSlug,
    title,
    category,
    cropTag,
    publishedAt: new Date().toISOString().slice(0, 10),
    readTime,
    excerpt,
    coverImage: isSafeImageUrl(coverImage) ? coverImage : '/src/assets/images/hero_indian_paddy_dawn_1798378284256.jpg',
    author,
    sections,
    keyTakeaways,
  };

  const updated = [newArticle, ...articles];
  writeJsonFile('articles.json', updated);
  res.status(201).json({ article: newArticle });
});

app.put('/api/articles/:id', requireCmsAdmin, (req, res) => {
  const id = cleanText(req.params.id, 60);
  const articles = getArticles();
  const idx = articles.findIndex((a) => a.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Article not found.' });
    return;
  }

  const existing = articles[idx];
  const title = cleanText(req.body?.title, 140) || existing.title;
  const excerpt = cleanText(req.body?.excerpt, 360) || existing.excerpt;
  const cropTag = cleanText(req.body?.cropTag, 50) || existing.cropTag;
  const author = cleanText(req.body?.author, 80) || existing.author;
  const readTime = cleanText(req.body?.readTime, 24) || existing.readTime;
  const category = (cleanText(req.body?.category, 40) || existing.category) as KnowledgeArticle['category'];
  const coverImageCandidate = cleanText(req.body?.coverImage, 300);

  const rawSections = Array.isArray(req.body?.sections) ? req.body.sections : existing.sections;
  const sections = rawSections
    .slice(0, 8)
    .map((s: Record<string, unknown>) => ({
      heading: cleanText(s?.heading, 120),
      body: cleanMultiline(s?.body, 2500),
    }))
    .filter((s: { heading: string; body: string }) => s.heading && s.body);

  const rawTakeaways = Array.isArray(req.body?.keyTakeaways) ? req.body.keyTakeaways : existing.keyTakeaways;
  const keyTakeaways = rawTakeaways
    .slice(0, 6)
    .map((t: unknown) => cleanText(t, 220))
    .filter(Boolean);

  const updatedArticle: KnowledgeArticle = {
    ...existing,
    title,
    category,
    cropTag,
    excerpt,
    author,
    readTime,
    coverImage: isSafeImageUrl(coverImageCandidate) ? coverImageCandidate : existing.coverImage,
    sections: sections.length > 0 ? sections : existing.sections,
    keyTakeaways,
  };

  articles[idx] = updatedArticle;
  writeJsonFile('articles.json', articles);
  res.json({ article: updatedArticle });
});

app.delete('/api/articles/:id', requireCmsAdmin, (req, res) => {
  const id = cleanText(req.params.id, 60);
  const articles = getArticles();
  const filtered = articles.filter((a) => a.id !== id);
  if (filtered.length === articles.length) {
    res.status(404).json({ error: 'Article not found.' });
    return;
  }
  writeJsonFile('articles.json', filtered);
  res.json({ ok: true });
});

// ---- Enquiry Submissions (Dealership, Contact, Farmer/Product Support) ----
interface EnquiryRecord {
  referenceId: string;
  type: 'dealer' | 'contact' | 'farmer';
  name: string;
  mobile: string;
  email?: string;
  state?: string;
  district?: string;
  town?: string;
  businessName?: string;
  businessType?: string;
  cropInterests?: string[];
  productName?: string;
  subject?: string;
  message: string;
  submittedAt: string;
}

app.post('/api/enquiries', (req, res) => {
  const typeRaw = cleanText(req.body?.type, 20);
  const type: EnquiryRecord['type'] =
    typeRaw === 'dealer' || typeRaw === 'farmer' ? typeRaw : 'contact';

  const name = cleanText(req.body?.name, 100);
  const mobile = cleanText(req.body?.mobile, 24);
  const email = cleanText(req.body?.email, 120);
  const state = cleanText(req.body?.state, 60);
  const district = cleanText(req.body?.district, 80);
  const town = cleanText(req.body?.town, 80);
  const businessName = cleanText(req.body?.businessName, 120);
  const businessType = cleanText(req.body?.businessType, 60);
  const productName = cleanText(req.body?.productName, 80);
  const subject = cleanText(req.body?.subject, 120);
  const message = cleanMultiline(req.body?.message, 2000);
  const cropInterests = Array.isArray(req.body?.cropInterests)
    ? req.body.cropInterests
        .slice(0, 12)
        .map((c: unknown) => cleanText(c, 50))
        .filter(Boolean)
    : [];

  if (name.length < 2) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }
  if (!PHONE_RE.test(mobile)) {
    res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    return;
  }
  if (email && !EMAIL_RE.test(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (type === 'dealer') {
    if (!state || !district) {
      res.status(400).json({ error: 'Please select your state and enter your district.' });
      return;
    }
    if (cropInterests.length === 0) {
      res.status(400).json({ error: 'Select at least one crop category of interest.' });
      return;
    }
  } else if (message.length < 8) {
    res.status(400).json({ error: 'Please include a brief message (at least 8 characters).' });
    return;
  }

  const prefix = type === 'dealer' ? 'RIV-DLR' : type === 'farmer' ? 'RIV-FRM' : 'RIV-ENQ';
  const referenceId = `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  const record: EnquiryRecord = {
    referenceId,
    type,
    name,
    mobile,
    email: email || undefined,
    state: state || undefined,
    district: district || undefined,
    town: town || undefined,
    businessName: businessName || undefined,
    businessType: businessType || undefined,
    cropInterests: cropInterests.length > 0 ? cropInterests : undefined,
    productName: productName || undefined,
    subject: subject || undefined,
    message,
    submittedAt: new Date().toISOString(),
  };

  const existing = readJsonFile<EnquiryRecord[]>('enquiries.json', []);
  writeJsonFile('enquiries.json', [record, ...existing].slice(0, 500));

  res.status(201).json({
    ok: true,
    referenceId,
    submittedAt: record.submittedAt,
    message: 'Your enquiry has been recorded by Riventa Seeds.',
  });
});

// ---- Career Applications ----
interface CareerApplication {
  referenceId: string;
  name: string;
  mobile: string;
  email: string;
  applicationType: 'Full-Time' | 'Internship';
  department: string;
  location: string;
  qualification: string;
  experience: string;
  summary: string;
  submittedAt: string;
}

app.post('/api/careers', (req, res) => {
  const name = cleanText(req.body?.name, 100);
  const mobile = cleanText(req.body?.mobile, 24);
  const email = cleanText(req.body?.email, 120);
  const applicationType = req.body?.applicationType === 'Internship' ? 'Internship' : 'Full-Time';
  const department = cleanText(req.body?.department, 80);
  const location = cleanText(req.body?.location, 80);
  const qualification = cleanText(req.body?.qualification, 120);
  const experience = cleanText(req.body?.experience, 60);
  const summary = cleanMultiline(req.body?.summary, 2000);

  if (name.length < 2) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }
  if (!PHONE_RE.test(mobile)) {
    res.status(400).json({ error: 'Please enter a valid mobile number.' });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (!department) {
    res.status(400).json({ error: 'Please select a functional area of interest.' });
    return;
  }
  if (summary.length < 15) {
    res.status(400).json({ error: 'Please provide a brief profile summary (at least 15 characters).' });
    return;
  }

  const referenceId = `RIV-CAR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const record: CareerApplication = {
    referenceId,
    name,
    mobile,
    email,
    applicationType,
    department,
    location,
    qualification,
    experience,
    summary,
    submittedAt: new Date().toISOString(),
  };

  const existing = readJsonFile<CareerApplication[]>('careers.json', []);
  writeJsonFile('careers.json', [record, ...existing].slice(0, 500));

  res.status(201).json({
    ok: true,
    referenceId,
    submittedAt: record.submittedAt,
    message: 'Your career profile has been submitted to Riventa Seeds (HR).',
  });
});

app.get('/api/admin/submissions', requireCmsAdmin, (_req, res) => {
  const enquiries = readJsonFile<EnquiryRecord[]>('enquiries.json', []);
  const careers = readJsonFile<CareerApplication[]>('careers.json', []);
  res.json({ enquiries, careers });
});

// ============================================================================
// Dynamic XML Sitemap, Sitemap Index & Robots.txt (Never return HTML for XML!)
// ============================================================================
function resolveRequestSiteUrl(req: Request): string {
  const host = req.get('host') || '';
  const isLocalOrPreview =
    host.includes('localhost') || host.includes('127.0.0.1') || host.includes('.run.app');
  return (
    process.env.SITE_URL ||
    (isLocalOrPreview ? CANONICAL_SITE_URL : `${req.protocol}://${host}`)
  ).replace(/\/+$/, '');
}

app.get(['/sitemap.xml', '/sitemap.xml/'], (req, res) => {
  const baseUrl = resolveRequestSiteUrl(req);
  const xml = buildSitemapXml(baseUrl, getArticles());
  res.status(200);
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(xml);
});

app.get(['/sitemap_index.xml', '/sitemap-index.xml'], (req, res) => {
  const baseUrl = resolveRequestSiteUrl(req);
  const xml = buildSitemapIndexXml(baseUrl);
  res.status(200);
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(xml);
});

app.get('/robots.txt', (req, res) => {
  const baseUrl = resolveRequestSiteUrl(req);
  res.status(200);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(buildRobotsTxt(baseUrl));
});

// ============================================================================
// Vite Dev Middleware / Production Static Bundle (with Pre-rendered SEO HTML)
// ============================================================================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    const distIndexHtml = fs
      .readFileSync(path.join(distDir, 'index.html'), 'utf-8')
      .replace(/(src|href)="\.\/assets\//g, '$1="/assets/');

    app.use(express.static(distDir, { index: false }));

    app.get('*', (req, res) => {
      // Never return HTML for missing XML/JSON/TXT machine files
      if (/\.(xml|txt|json)$/i.test(req.path)) {
        res.status(404).type('text/plain').send('Not Found');
        return;
      }

      const cleanPath = req.path.replace(/^\/+/, '').replace(/\/+$/, '');
      if (cleanPath) {
        const candidates = [
          path.resolve(distDir, `${cleanPath}.html`),
          path.resolve(distDir, cleanPath, 'index.html'),
        ];
        for (const candidate of candidates) {
          if (candidate.startsWith(distDir + path.sep) && fs.existsSync(candidate)) {
            res.type('text/html; charset=utf-8').sendFile(candidate);
            return;
          }
        }
      }

      res.type('text/html; charset=utf-8').send(distIndexHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Riventa Seeds server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
