import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
}

export function Breadcrumbs({ items, tone = 'light' }: BreadcrumbsProps) {
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          isDark ? 'text-white/65' : 'text-[#6B7280]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${isDark ? 'text-white/35' : 'text-[#9CA3AF]'}`}
                />
              )}
              {isLast || !item.to ? (
                <span
                  className={isDark ? 'text-white font-semibold' : 'text-[#202124] font-semibold'}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={
                    isDark
                      ? 'hover:text-[#86EFAC] transition-colors'
                      : 'hover:text-[#16A34A] transition-colors'
                  }
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
