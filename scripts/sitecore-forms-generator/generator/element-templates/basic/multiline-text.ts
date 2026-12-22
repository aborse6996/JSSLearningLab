import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const MULTILINE_TEXT_FIELD_TYPE = '{A296A1C1-0DA0-4493-A92E-B8191F43AEC6}';

/**
 * Generates the JSX for a Sitecore Multiple-Line Text element.
 */
export const generateMultilineTextField = (element: SitecoreFormElementSnapshot): string => {
  const fieldLookup = generateFieldLookup(element);

  return `{(() => {
  ${fieldLookup}

  return (
    <div className="">
      <label
        htmlFor={field.valueField?.id}
        className=""
      >
        {field.model.title}

        {field.model.required && (
          <span className="">
            *
          </span>
        )}
      </label>

      <textarea
        id={field.valueField?.id}
        name={field.valueField?.name}
        defaultValue={field.model.value ?? ''}
        placeholder={field.model.placeholderText ?? ''}
        required={field.model.required}
        rows={field.model.rows ?? 4}
        minLength={field.model.minLength}
        maxLength={field.model.maxLength}
        className=""
      />
    </div>
  );
})()}`;
};
