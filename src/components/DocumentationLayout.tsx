import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

import type { DocumentationNavigationItem } from '../features/documentation/documentation-navigation';

interface DocumentationLayoutProps {
  navigation: DocumentationNavigationItem[];
}

const DocumentationLayout = ({ navigation }: DocumentationLayoutProps): JSX.Element => {
  const router = useRouter();

  const currentPath = router.asPath.split('?')[0].replace(/\/$/, '') || '/';

  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  useEffect(() => {
    const findActiveParents = (items: DocumentationNavigationItem[]): string[] => {
      return items.flatMap((item) => {
        const isActive = currentPath === item.href || currentPath.startsWith(`${item.href}/`);

        const activeChildren = findActiveParents(item.children);

        return [...(isActive && item.children.length > 0 ? [item.id] : []), ...activeChildren];
      });
    };

    setExpandedItems(findActiveParents(navigation));
  }, [currentPath, navigation]);

  const toggleNavigationItem = (id: string) => {
    setExpandedItems((previous) =>
      previous.includes(id) ? previous.filter((itemId) => itemId !== id) : [...previous, id]
    );
  };

  const getLinkClass = (href: string, hasChildren = false) => {
    const isCurrentPage = currentPath === href;

    const isActiveParent = hasChildren && currentPath.startsWith(`${href}/`);

    const baseClasses =
      'flex items-center rounded-lg px-3 py-2.5 text-sm transition-all duration-200';

    if (isCurrentPage) {
      return `${baseClasses} bg-blue-900 font-semibold text-blue-700 ring-1 ring-inset ring-blue-100`;
    }

    if (isActiveParent) {
      return `${baseClasses} bg-slate-700 font-semibold text-slate-800`;
    }

    return `${baseClasses} text-slate-600 hover:bg-white hover:text-slate-900`;
  };

  const renderNavigationItems = (items: DocumentationNavigationItem[], depth = 0): JSX.Element => (
    <ul
      className={depth === 0 ? 'space-y-3' : 'ml-3 mt-2 space-y-1 border-l border-slate-200 pl-3'}
    >
      {items.map((item) => {
        const hasChildren = item.children.length > 0;
        const isExpanded = expandedItems.includes(item.id);

        return (
          <li key={item.id}>
            <div className="flex items-center gap-1">
              <Link
                href={item.href}
                className={`min-w-0 flex-1 ${getLinkClass(item.href, hasChildren)}`}
              >
                {item.title}
              </Link>

              {hasChildren && (
                <button
                  type="button"
                  onClick={() => toggleNavigationItem(item.id)}
                  aria-expanded={isExpanded}
                  aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.title}`}
                  className="rounded-md p-2 text-slate-500 transition-colors hover:bg-white hover:text-slate-900"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      rotate: isExpanded ? 90 : 0,
                    }}
                    transition={{
                      duration: 0.2,
                      ease: 'easeInOut',
                    }}
                    className="inline-flex items-center justify-center text-xl leading-none"
                  >
                    ›
                  </motion.span>
                </button>
              )}
            </div>

            {hasChildren && (
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    key={item.id}
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: 'auto',
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: 'easeInOut',
                    }}
                    className="overflow-hidden"
                  >
                    {renderNavigationItems(item.children, depth + 1)}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside className="flex h-full min-h-0 w-80 shrink-0 flex-col overflow-hidden border-r border-gray-400 bg-gray-50">
      <nav className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-6 py-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <h2 className="mb-8 text-lg font-bold text-gray-900">Documentation</h2>

        <Link href="/documentation" className={getLinkClass('/documentation')}>
          Overview
        </Link>

        <div className="mt-6">{renderNavigationItems(navigation)}</div>
      </nav>
    </aside>
  );
};

export default DocumentationLayout;
