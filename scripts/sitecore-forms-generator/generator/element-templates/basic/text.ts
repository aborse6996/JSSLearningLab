import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const TEXT_FIELD_TYPE = '{983BFA5F-C6B6-4AEE-A3BB-46B95D52E7DF}';

/**
 * Generates the JSX for a Sitecore Text element.
 *
 * The HTML tag and text content are retrieved
 * from the runtime Sitecore field data.
 */
export const generateText = (element: SitecoreFormElementSnapshot): string => {
  const fieldLookup = generateFieldLookup(element);

  return `{(() => {
  ${fieldLookup}

  const HtmlTag = field.model.htmlTag;

  return (
    <HtmlTag className="">
      {field.model.text}
    </HtmlTag>
  );
})()}`;
};
