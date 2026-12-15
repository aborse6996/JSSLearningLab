import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import NotFound from 'src/NotFound';
import Layout from 'src/Layout';
import {
  RenderingType,
  SitecoreContext,
  ComponentPropsContext,
  EditingComponentPlaceholder,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { handleEditorFastRefresh } from '@sitecore-jss/sitecore-jss-nextjs/utils';
import { SitecorePageProps } from 'lib/page-props';
import { sitecorePagePropsFactory } from 'lib/page-props-factory';
import { componentBuilder } from 'temp/componentBuilder';

import { getDocumentationNavigation } from '../features/documentation/documentation-navigation';

const SitecorePage = ({
  notFound,
  componentProps,
  layoutData,
  headLinks,
  documentationNavigation,
}: SitecorePageProps): JSX.Element => {
  useEffect(() => {
    // Since Sitecore editors do not support Fast Refresh, need to refresh editor chromes after Fast Refresh finished
    handleEditorFastRefresh();
  }, []);

  if (notFound || !layoutData.sitecore.route) {
    // Shouldn't hit this (as long as 'notFound' is being returned below), but just to be safe
    return <NotFound />;
  }

  const isEditing = layoutData.sitecore.context.pageEditing;
  const isComponentRendering =
    layoutData.sitecore.context.renderingType === RenderingType.Component;

  return (
    <ComponentPropsContext value={componentProps}>
      <SitecoreContext
        componentFactory={componentBuilder.getComponentFactory({ isEditing })}
        layoutData={layoutData}
      >
        {/*
          Sitecore Pages supports component rendering to avoid refreshing the entire page during component editing.
          If you are using Experience Editor only, this logic can be removed, Layout can be left.
        */}
        {isComponentRendering ? (
          <EditingComponentPlaceholder rendering={layoutData.sitecore.route} />
        ) : (
          <Layout
            layoutData={layoutData}
            headLinks={headLinks}
            documentationNavigation={documentationNavigation}
          />
        )}
      </SitecoreContext>
    </ComponentPropsContext>
  );
};

// This function gets called at request time on server-side.
export const getServerSideProps: GetServerSideProps = async (context) => {
  const props = await sitecorePagePropsFactory.create(context);

  const routeSegments = context.params?.path;

  const routePath = Array.isArray(routeSegments)
    ? `/${routeSegments.join('/')}`
    : typeof routeSegments === 'string'
    ? `/${routeSegments}`
    : '/';

  const currentPath = routePath.replace(/\/$/, '').toLowerCase() || '/';

  const isDocumentationPage =
    currentPath === '/documentation' || currentPath.startsWith('/documentation/');

  if (isDocumentationPage) {
    try {
      const navigation = await getDocumentationNavigation(props.locale);

      props.documentationNavigation = navigation;
    } catch (error) {
      console.error('[Documentation Navigation] Fetch failed:', error);

      props.documentationNavigation = [];
    }
  }

  return {
    props,
    notFound: props.notFound,
  };
};

export default SitecorePage;
