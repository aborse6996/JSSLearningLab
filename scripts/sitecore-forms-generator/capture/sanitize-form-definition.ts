import { SitecoreFormsSnapshot, SitecoreFormElementSnapshot } from '../types/form-snapshot';

/**
 * Sitecore File Upload field type ID.
 */
const FILE_UPLOAD_FIELD_TYPE_ID = '{7E9A0903-A52C-4843-BBE1-5B26BD162BED}';

/**
 * Sanitizes an individual form element.
 *
 * Removes runtime values while preserving the element's
 * configuration and recursively sanitizing its children.
 */
const sanitizeElement = (element: SitecoreFormElementSnapshot): SitecoreFormElementSnapshot => {
  const model = { ...element.model };

  // The live Sitecore props provide the actual field value.
  delete model.value;

  // Uploaded files are runtime data, not form structure.
  if (element.fieldTypeItemId.toUpperCase() === FILE_UPLOAD_FIELD_TYPE_ID) {
    delete model.files;
  }

  return {
    ...element,
    model,
    ...(element.children ? { children: element.children.map(sanitizeElement) } : {}),
  };
};

/**
 * Sanitizes a complete Sitecore Form snapshot.
 *
 * The original snapshot is never modified.
 */
export const sanitizeFormDefinition = (snapshot: SitecoreFormsSnapshot): SitecoreFormsSnapshot => {
  return {
    ...snapshot,

    form: {
      ...snapshot.form,
      metadata: {
        ...snapshot.form.metadata,
      },
    },

    elements: snapshot.elements.map(sanitizeElement),
  };
};
