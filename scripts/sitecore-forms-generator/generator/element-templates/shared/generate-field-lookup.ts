import { SitecoreFormElementSnapshot } from 'scripts/sitecore-forms-generator/types/form-snapshot';

/**
 * Generates the runtime field lookup using the shared getFormField helper.
 *
 * Each generated element gets its own local field variable.
 */
export const generateFieldLookup = (element: SitecoreFormElementSnapshot): string => {
  const elementId = JSON.stringify(element.itemId.toLowerCase());

  return `const field = getFormField(${elementId});

  if (!field) return null;`;
};