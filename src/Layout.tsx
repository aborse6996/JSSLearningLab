import React from 'react';
import Head from 'next/head';
import { Placeholder, LayoutServiceData, Field, HTMLLink } from '@sitecore-jss/sitecore-jss-nextjs';
import config from 'temp/config';
import Navigation from 'src/Navigation';
import Scripts from 'src/Scripts';

import { useRouter } from 'next/router';

import DocumentationLayout from 'components/DocumentationLayout';

import type { DocumentationNavigationItem } from './features/documentation/documentation-navigation';

import styles from './DocumentationTheme.module.css';

// Prefix public assets with a public URL to enable compatibility with Sitecore editors.
// If you're not supporting Sitecore editors, you can remove this.
const publicUrl = config.publicUrl;

interface LayoutProps {
  layoutData: LayoutServiceData;
  headLinks: HTMLLink[];
  documentationNavigation?: DocumentationNavigationItem[];
}

interface RouteFields {
  [key: string]: unknown;
  pageTitle: Field;
}

const Layout = ({
  layoutData,
  headLinks,
  documentationNavigation = [],
}: LayoutProps): JSX.Element => {
  const router = useRouter();

  const isDocumentationPage = router.asPath
    .split('?')[0]
    .toLowerCase()
    .startsWith('/documentation');

  const { route } = layoutData.sitecore;

  const fields = route?.fields as RouteFields;

  return (
    <>
      <Scripts />
      <Head>
        <title>{fields.pageTitle.value.toString() || 'Page'}</title>
        <link rel="icon" href={`${publicUrl}/favicon.ico`} />
        {headLinks.map((headLink) => (
          <link rel={headLink.rel} key={headLink.href} href={headLink.href} />
        ))}
      </Head>

      <div
        className={
          isDocumentationPage ? `${styles.theme} flex h-dvh flex-col overflow-hidden` : undefined
        }
      >
        {/* Global Navigation */}
        <div className={isDocumentationPage ? 'shrink-0' : undefined}>
          <Navigation />
        </div>

        {/* Documentation Workspace */}
        {isDocumentationPage ? (
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <DocumentationLayout navigation={documentationNavigation} />

            <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-8 py-10">
              {route && <Placeholder name="jss-main" rendering={route} />}
            </main>
          </div>
        ) : (
          <div className="container">
            {route && <Placeholder name="jss-main" rendering={route} />}
          </div>
        )}
      </div>
    </>
  );
};

export default Layout;
