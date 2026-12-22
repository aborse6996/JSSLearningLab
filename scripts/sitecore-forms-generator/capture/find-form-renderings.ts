type UnknownRecord = Record<string, unknown>;

interface SitecoreFormMetadata extends UnknownRecord {
  itemId?: string;
  name?: string;
}

interface SitecoreFormFields extends UnknownRecord {
  metadata?: SitecoreFormMetadata;
}

/**
 * Represents a Sitecore Form rendering discovered
 * in the Layout Service response.
 */
export interface SitecoreFormRendering {
  componentName: 'Form';
  fields: SitecoreFormFields;
  uid?: string;
  dataSource?: string;

  [key: string]: unknown;
}

/**
 * Checks whether a value is a non-null object.
 */
const isRecord = (value: unknown): value is UnknownRecord => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

/**
 * Checks whether a rendering is a valid Sitecore Form rendering.
 */
const isFormRendering = (rendering: UnknownRecord): rendering is SitecoreFormRendering => {
  return rendering.componentName === 'Form' && isRecord(rendering.fields);
};

/**
 * Finds all Sitecore Form renderings inside a Layout Service route.
 *
 * Searches both root-level and nested placeholders.
 * Preserves the order in which renderings are encountered.
 */
export const findFormRenderings = (route: unknown): SitecoreFormRendering[] => {
  const formRenderings: SitecoreFormRendering[] = [];

  if (!isRecord(route) || !isRecord(route.placeholders)) {
    return formRenderings;
  }

  /**
   * Recursively traverses placeholder data.
   */
  const visitPlaceholders = (placeholderData: unknown): void => {
    // Placeholder data normally contains an array of renderings.
    if (Array.isArray(placeholderData)) {
      for (const rendering of placeholderData) {
        if (!isRecord(rendering)) continue;

        // Collect Sitecore Form renderings.
        if (isFormRendering(rendering)) {
          formRenderings.push(rendering);
        }

        // Inspect placeholders belonging to this rendering.
        if (rendering.placeholders) {
          visitPlaceholders(rendering.placeholders);
        }
      }

      return;
    }

    // Placeholder names are keys in the placeholders object.
    if (isRecord(placeholderData)) {
      for (const nestedPlaceholder of Object.values(placeholderData)) {
        visitPlaceholders(nestedPlaceholder);
      }
    }
  };

  visitPlaceholders(route.placeholders);

  return formRenderings;
};
