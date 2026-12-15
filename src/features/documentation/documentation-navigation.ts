import graphqlClientFactory from 'lib/graphql-client-factory';

const DOCUMENTATION_NAVIGATION_QUERY = `
  query DocumentationNavigation($path: String!, $language: String!) {
    item(path: $path, language: $language) {
      children(first: 20, hasLayout: true) {
        results {
          id
          name

          field(name: "pageTitle") {
            ... on TextField {
              value
            }
          }

          url {
            path
          }
        }
      }
    }
  }
`;

const DOCUMENTATION_CHILDREN_QUERY = `
  query DocumentationChildren($path: String!, $language: String!) {
    item(path: $path, language: $language) {
      children(first: 20) {
        results {
          id
          name

          field(name: "pageTitle") {
            ... on TextField {
              value
            }
          }

          url {
            path
          }
        }
      }
    }
  }
`;

const DOCUMENTATION_ROOT_PATH = '/sitecore/content/jss-learning-lab/Home/Documentation';

interface SitecoreNavigationItem {
  id: string;
  name: string;

  field?: {
    value: string | null;
  } | null;

  url?: {
    path: string;
  } | null;

  children?: {
    results: SitecoreNavigationItem[];
  } | null;
}

interface DocumentationNavigationQueryResult {
  item: SitecoreNavigationItem | null;
}

export interface DocumentationNavigationItem {
  id: string;
  title: string;
  href: string;
  children: DocumentationNavigationItem[];
}

export const normalizeNavigationUrl = (url: string, language: string): string => {
  const normalizedUrl = url.startsWith('/') ? url : `/${url}`;

  const segments = normalizedUrl.split('/').filter(Boolean);

  if (segments[0]?.toLowerCase() === language.toLowerCase()) {
    segments.shift();
  }

  return `/${segments.join('/')}`.toLowerCase();
};

const mapNavigationItem = (
  item: SitecoreNavigationItem,
  language: string
): DocumentationNavigationItem => {
  return {
    id: item.id,

    title: item.field?.value?.trim() || item.name,

    href: item.url?.path ? normalizeNavigationUrl(item.url.path, language) : '',

    children: (item.children?.results || []).map((child) => mapNavigationItem(child, language)),
  };
};

export const getDocumentationNavigation = async (
  language = 'en'
): Promise<DocumentationNavigationItem[]> => {
  const graphQLClient = graphqlClientFactory({});

  // Fetch top-level documentation items.
  const result = await graphQLClient.request<DocumentationNavigationQueryResult>(
    DOCUMENTATION_NAVIGATION_QUERY,
    {
      path: DOCUMENTATION_ROOT_PATH,
      language,
    }
  );

  const topLevelItems = result.item?.children?.results || [];

  // Fetch the children and grandchildren of each top-level item.
  const navigation = await Promise.all(
    topLevelItems.map(async (topLevelItem) => {
      const topLevelItemPath = `${DOCUMENTATION_ROOT_PATH}/${topLevelItem.name}`;

      // Fetch second-level items.
      const childResult = await graphQLClient.request<DocumentationNavigationQueryResult>(
        DOCUMENTATION_CHILDREN_QUERY,
        {
          path: topLevelItemPath,
          language,
        }
      );

      const childItems = childResult.item?.children?.results || [];

      // Fetch third-level items.
      const children = await Promise.all(
        childItems.map(async (childItem) => {
          const childItemPath = `${topLevelItemPath}/${childItem.name}`;

          const grandChildResult = await graphQLClient.request<DocumentationNavigationQueryResult>(
            DOCUMENTATION_CHILDREN_QUERY,
            {
              path: childItemPath,
              language,
            }
          );

          return {
            ...mapNavigationItem(childItem, language),

            children: (grandChildResult.item?.children?.results || []).map((grandChild) =>
              mapNavigationItem(grandChild, language)
            ),
          };
        })
      );

      return {
        ...mapNavigationItem(topLevelItem, language),
        children,
      };
    })
  );

  return navigation;
};
