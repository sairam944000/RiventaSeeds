import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Settings,
  X,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Lock,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { MEDIA_ASSETS } from '../data/company';
import { INITIAL_ARTICLES, type KnowledgeArticle } from '../data/articles';

const ARTICLE_CATEGORIES: ('All' | KnowledgeArticle['category'])[] = [
  'All',
  'Crop Management',
  'Seed Selection',
  'Seasonal Insights',
  'Farmer Awareness',
  'Company Updates',
];

const COVER_OPTIONS = [
  { label: 'Paddy Fields at Dawn', value: MEDIA_ASSETS.heroPaddyDawn },
  { label: 'Hybrid Maize Harvest', value: MEDIA_ASSETS.cropMaize },
  { label: 'Fresh Vegetables Harvest', value: MEDIA_ASSETS.cropVegetables },
  { label: 'Multi-Cut Green Fodder', value: MEDIA_ASSETS.cropFodder },
  { label: 'Research Field Trials', value: MEDIA_ASSETS.researchTrials },
  { label: 'Farmer Field Inspection', value: MEDIA_ASSETS.farmerPortrait },
  { label: 'Seed Germination Laboratory', value: MEDIA_ASSETS.seedLab },
  { label: 'Cotton Field Bolls', value: MEDIA_ASSETS.cropCotton },
  { label: 'Jowar Sorghum Panicles', value: MEDIA_ASSETS.cropJowar },
];

export function KnowledgeCentrePage() {
  const [articles, setArticles] = useState<KnowledgeArticle[]>(INITIAL_ARTICLES);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<'All' | KnowledgeArticle['category']>('All');
  const [query, setQuery] = useState('');

  // Editorial CMS State (Bearer token held strictly in memory)
  const [cmsOpen, setCmsOpen] = useState(false);
  const [adminToken, setAdminToken] = useState('');
  const [adminStatus, setAdminStatus] = useState<{
    configured: boolean;
    needsClaim: boolean;
  } | null>(null);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // CMS Editor State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] =
    useState<KnowledgeArticle['category']>('Crop Management');
  const [formCropTag, setFormCropTag] = useState('Paddy');
  const [formReadTime, setFormReadTime] = useState('4 min read');
  const [formAuthor, setFormAuthor] = useState('Riventa Agronomy Desk');
  const [formCover, setFormCover] = useState<string>(MEDIA_ASSETS.heroPaddyDawn);
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formSectionHeading, setFormSectionHeading] = useState('');
  const [formSectionBody, setFormSectionBody] = useState('');
  const [formTakeaways, setFormTakeaways] = useState('');
  const [cmsFeedback, setCmsFeedback] = useState('');
  const [cmsError, setCmsError] = useState('');
  const [saving, setSaving] = useState(false);

  async function loadArticles() {
    try {
      const res = await fetch('/api/articles');
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (Array.isArray(data.articles)) {
          setArticles(data.articles);
        }
      }
    } catch {
      // Static-only hosts gracefully use bundled INITIAL_ARTICLES
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadArticles();
  }, []);

  async function openCmsPanel() {
    setCmsOpen(true);
    setAuthError('');
    setCmsError('');
    setCmsFeedback('');
    try {
      const res = await fetch('/api/admin/status');
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        setAdminStatus({ configured: data.configured, needsClaim: data.needsClaim });
      } else {
        setAuthError('Live CMS publishing requires the backend server.');
      }
    } catch {
      setAuthError('Could not connect to CMS server.');
    }
  }

  async function handleAdminAuth(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const endpoint = adminStatus?.needsClaim ? '/api/admin/claim' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
      } else {
        setAdminToken(data.token);
        setPasscode('');
        setAdminStatus({ configured: true, needsClaim: false });
      }
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    if (adminToken) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      }).catch(() => {});
    }
    setAdminToken('');
    resetForm();
  }

  function resetForm() {
    setEditingId(null);
    setFormTitle('');
    setFormCategory('Crop Management');
    setFormCropTag('Paddy');
    setFormReadTime('4 min read');
    setFormAuthor('Riventa Agronomy Desk');
    setFormCover(MEDIA_ASSETS.heroPaddyDawn);
    setFormExcerpt('');
    setFormSectionHeading('');
    setFormSectionBody('');
    setFormTakeaways('');
  }

  function startEdit(article: KnowledgeArticle) {
    setEditingId(article.id);
    setFormTitle(article.title);
    setFormCategory(article.category);
    setFormCropTag(article.cropTag);
    setFormReadTime(article.readTime);
    setFormAuthor(article.author);
    setFormCover(article.coverImage);
    setFormExcerpt(article.excerpt);
    setFormSectionHeading(article.sections[0]?.heading || 'Field Overview');
    setFormSectionBody(article.sections.map((s) => s.body).join('\n\n'));
    setFormTakeaways(article.keyTakeaways.join('\n'));
    setCmsFeedback('');
    setCmsError('');
  }

  async function handleSaveArticle(e: React.FormEvent) {
    e.preventDefault();
    setCmsError('');
    setCmsFeedback('');
    setSaving(true);

    const paragraphs = formSectionBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const sections =
      paragraphs.length > 0
        ? paragraphs.map((body, idx) => ({
            heading:
              idx === 0
                ? formSectionHeading.trim() || 'Field Guidance'
                : `Key Considerations ${idx + 1}`,
            body,
          }))
        : [{ heading: formSectionHeading.trim() || 'Field Guidance', body: formSectionBody.trim() }];

    const keyTakeaways = formTakeaways
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      title: formTitle,
      category: formCategory,
      cropTag: formCropTag,
      readTime: formReadTime,
      author: formAuthor,
      coverImage: formCover,
      excerpt: formExcerpt,
      sections,
      keyTakeaways,
    };

    try {
      const url = editingId ? `/api/articles/${editingId}` : '/api/articles';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setCmsError(data.error || 'Could not save article.');
      } else {
        setCmsFeedback(editingId ? 'Article updated and published.' : 'New article published.');
        resetForm();
        await loadArticles();
      }
    } catch {
      setCmsError('Network error saving article.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteArticle(id: string) {
    setCmsError('');
    setCmsFeedback('');
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        setCmsFeedback('Article removed from Knowledge Centre.');
        if (editingId === id) resetForm();
        await loadArticles();
      } else {
        const data = await res.json();
        setCmsError(data.error || 'Could not delete article.');
      }
    } catch {
      setCmsError('Network error deleting article.');
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (activeCategory !== 'All' && a.category !== activeCategory) return false;
      if (q) {
        const text = `${a.title} ${a.excerpt} ${a.cropTag} ${a.category}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [articles, activeCategory, query]);

  return (
    <>
      <SEOHead
        title="Knowledge Centre — Agricultural Articles & Seed Guidance | Riventa Seeds"
        description="Read verified crop management guides, paddy and maize seed selection insights, multi-cut fodder scheduling, and seasonal farmer awareness articles from Riventa Seeds."
        canonicalPath="/knowledge-centre"
      />

      {/* HEADER */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Knowledge Centre' }]} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm font-semibold text-[#16A34A]">Agricultural Knowledge Centre</p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#202124] leading-[1.08]">
                Practical crop insights for productive Indian seasons
              </h1>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Agronomic articles covering seed selection, maturity alignment, viral pressure
                hygiene, and multi-cut dairy fodder management—curated for growers and dealers.
              </p>
            </div>

            <button
              type="button"
              onClick={openCmsPanel}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#202124] border border-[#E5E7EB] hover:border-[#16A34A] hover:bg-[#EAF7EE] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <Settings className="w-4 h-4 text-[#16A34A]" />
              Editorial CMS
            </button>
          </div>

          {/* Filter & Search Row */}
          <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-6 border-t border-[#E5E7EB]">
            <div className="flex flex-wrap items-center gap-2">
              {ARTICLE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-[#202124] text-white'
                      : 'bg-[#F5F7F5] text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search knowledge articles"
                className="w-full pl-9 pr-4 py-2 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLE LISTING */}
      <section className="py-14 lg:py-20 bg-[#F5F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white border border-[#E5E7EB] rounded-2xl h-80 animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-12 text-center space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#202124]">
                No articles match your filter
              </h2>
              <p className="text-sm text-[#4B5563]">
                Try selecting a different category or clearing your search query.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Featured Lead Article */}
              {activeCategory === 'All' && !query && filtered[0] && (
                <Link
                  to={`/knowledge-centre/${filtered[0].slug}`}
                  className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-[#16A34A]/60 hover:shadow-md transition-all"
                >
                  <div className="lg:col-span-6 min-h-[280px] bg-[#EAF7EE] overflow-hidden">
                    <SafeImage
                      src={filtered[0].coverImage}
                      alt={filtered[0].title}
                      className="w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-center space-y-4">
                    <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#087443]">{filtered[0].category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{filtered[0].cropTag}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{filtered[0].publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{filtered[0].readTime}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] group-hover:text-[#087443] transition-colors leading-snug">
                      {filtered[0].title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {filtered[0].excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A34A] pt-1">
                      Read complete guide
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              )}

              {/* Grid of Articles */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {(activeCategory === 'All' && !query ? filtered.slice(1) : filtered).map(
                  (article) => (
                    <Link
                      key={article.id}
                      to={`/knowledge-centre/${article.slug}`}
                      className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col hover:border-[#16A34A]/60 hover:shadow-md transition-all"
                    >
                      <div className="aspect-[16/10] bg-[#EAF7EE] overflow-hidden">
                        <SafeImage
                          src={article.coverImage}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-300 saas-transition group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[#087443]">{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.cropTag}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h3 className="font-display text-xl font-bold text-[#202124] group-hover:text-[#087443] transition-colors leading-snug">
                            {article.title}
                          </h3>
                          <p className="text-sm text-[#4B5563] leading-relaxed line-clamp-3">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-[#E5E7EB]/80 flex items-center justify-between text-xs">
                          <span className="text-[#6B7280] tabular-nums">{article.publishedAt}</span>
                          <span className="font-semibold text-[#16A34A] inline-flex items-center gap-1">
                            Read article
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* EDITORIAL CMS MODAL */}
      {cmsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#202124]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cms-dialog-title"
        >
          <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E7EB] bg-[#064E3B] text-white flex items-center justify-between">
              <div>
                <h2 id="cms-dialog-title" className="font-display text-xl font-bold text-white">
                  Knowledge Centre Editorial CMS
                </h2>
                <p className="text-xs text-white/75">
                  Publish, update, or organize Riventa Seeds agricultural articles
                </p>
              </div>
              <div className="flex items-center gap-2">
                {adminToken && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/90 hover:text-white border border-white/25 hover:bg-white/10 rounded-lg"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign out
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCmsOpen(false)}
                  aria-label="Close CMS dialog"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6">
              {!adminToken ? (
                <form onSubmit={handleAdminAuth} className="max-w-md mx-auto py-8 space-y-5">
                  <div className="flex items-center gap-2.5 text-[#087443]">
                    <Lock className="w-5 h-5" />
                    <h3 className="font-display text-xl font-bold text-[#202124]">
                      {adminStatus?.needsClaim
                        ? 'Initialize Editorial Passcode'
                        : 'Editorial Sign-In'}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {adminStatus?.needsClaim
                      ? 'Set a one-time editorial passcode (8+ characters) to secure article publishing for this installation, or configure CMS_ADMIN_PASSCODE in server environment secrets.'
                      : 'Enter your Riventa editorial passcode to create, edit, or delete Knowledge Centre articles.'}
                  </p>
                  {authError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <div>
                    <label htmlFor="cms-pass" className="block text-xs font-semibold text-[#202124] mb-1.5">
                      Editorial Passcode
                    </label>
                    <input
                      id="cms-pass"
                      type="password"
                      required
                      minLength={8}
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Enter passcode (min. 8 characters)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors"
                  >
                    {authBusy
                      ? 'Verifying...'
                      : adminStatus?.needsClaim
                      ? 'Set Passcode & Open CMS'
                      : 'Sign In to CMS'}
                  </button>
                </form>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Existing Articles List */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#202124]">
                        Published Articles ({articles.length})
                      </h3>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] hover:text-[#087443]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        New Article
                      </button>
                    </div>
                    <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-xl overflow-hidden">
                      {articles.map((art) => (
                        <div
                          key={art.id}
                          className={`p-3.5 flex items-start justify-between gap-3 ${
                            editingId === art.id ? 'bg-[#EAF7EE]' : 'bg-white'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs text-[#6B7280]">{art.category}</div>
                            <div className="text-sm font-medium text-[#202124] truncate">
                              {art.title}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => startEdit(art)}
                              aria-label={`Edit ${art.title}`}
                              className="p-1.5 text-[#4B5563] hover:text-[#087443] rounded"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteArticle(art.id)}
                              aria-label={`Delete ${art.title}`}
                              className="p-1.5 text-[#4B5563] hover:text-red-600 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Create / Edit Form */}
                  <form onSubmit={handleSaveArticle} className="lg:col-span-7 space-y-4">
                    <h3 className="text-sm font-semibold text-[#202124]">
                      {editingId ? 'Edit Published Article' : 'Publish New Article'}
                    </h3>

                    {cmsFeedback && (
                      <div className="bg-[#EAF7EE] border border-[#16A34A]/35 rounded-lg p-3 text-xs text-[#064E3B] flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        <span>{cmsFeedback}</span>
                      </div>
                    )}
                    {cmsError && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-800 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{cmsError}</span>
                      </div>
                    )}

                    <div>
                      <label htmlFor="art-title" className="block text-xs font-semibold text-[#202124] mb-1">
                        Title *
                      </label>
                      <input
                        id="art-title"
                        required
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="Article headline"
                        className="w-full px-3 py-2 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg focus:bg-white focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label htmlFor="art-cat" className="block text-xs font-semibold text-[#202124] mb-1">
                          Category
                        </label>
                        <select
                          id="art-cat"
                          value={formCategory}
                          onChange={(e) =>
                            setFormCategory(e.target.value as KnowledgeArticle['category'])
                          }
                          className="w-full px-3 py-2 text-xs bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg"
                        >
                          {ARTICLE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="art-crop" className="block text-xs font-semibold text-[#202124] mb-1">
                          Crop Topic
                        </label>
                        <input
                          id="art-crop"
                          value={formCropTag}
                          onChange={(e) => setFormCropTag(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg"
                        />
                      </div>
                      <div>
                        <label htmlFor="art-cover" className="block text-xs font-semibold text-[#202124] mb-1">
                          Cover Visual
                        </label>
                        <select
                          id="art-cover"
                          value={formCover}
                          onChange={(e) => setFormCover(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg"
                        >
                          {COVER_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="art-excerpt" className="block text-xs font-semibold text-[#202124] mb-1">
                        Summary Excerpt *
                      </label>
                      <textarea
                        id="art-excerpt"
                        required
                        rows={2}
                        value={formExcerpt}
                        onChange={(e) => setFormExcerpt(e.target.value)}
                        placeholder="Short summary displayed on cards and SEO meta description"
                        className="w-full px-3 py-2 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg focus:bg-white focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="art-sec-head" className="block text-xs font-semibold text-[#202124] mb-1">
                        Primary Section Heading *
                      </label>
                      <input
                        id="art-sec-head"
                        required
                        value={formSectionHeading}
                        onChange={(e) => setFormSectionHeading(e.target.value)}
                        placeholder="e.g. Recommended Sowing & Nursery Preparation"
                        className="w-full px-3 py-2 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg focus:bg-white focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="art-body" className="block text-xs font-semibold text-[#202124] mb-1">
                        Article Content * (separate paragraphs with a blank line)
                      </label>
                      <textarea
                        id="art-body"
                        required
                        rows={5}
                        value={formSectionBody}
                        onChange={(e) => setFormSectionBody(e.target.value)}
                        placeholder="Write verified agricultural guidance..."
                        className="w-full px-3 py-2 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg focus:bg-white focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="art-takeaways" className="block text-xs font-semibold text-[#202124] mb-1">
                        Key Takeaways (one per line)
                      </label>
                      <textarea
                        id="art-takeaways"
                        rows={3}
                        value={formTakeaways}
                        onChange={(e) => setFormTakeaways(e.target.value)}
                        placeholder="First practical field takeaway&#10;Second practical takeaway"
                        className="w-full px-3 py-2 text-xs bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg"
                      />
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors"
                      >
                        {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Article'}
                      </button>
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-4 py-2.5 text-xs font-medium text-[#4B5563] border border-[#E5E7EB] rounded-xl hover:bg-[#F5F7F5]"
                        >
                          Cancel edit
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
