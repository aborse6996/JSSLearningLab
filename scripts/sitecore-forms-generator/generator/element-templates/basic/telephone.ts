
import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const TELEPHONE_FIELD_TYPE =
  '{DF74F55B-47E6-4D1C-92F8-B0D46A7B2704}';

/**
 * Generates the JSX for a Sitecore Telephone element.
 */
export const generateTelephone = (
  element: SitecoreFormElementSnapshot
): string => {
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

      <input
        id={field.valueField?.id}
        name={field.valueField?.name}
        type="tel"
        defaultValue={field.model.value ?? ''}
        placeholder={field.model.placeholderText ?? ''}
        required={field.model.required}
        minLength={field.model.minLength}
        maxLength={field.model.maxLength}
        className=""
      />
    </div>
  );
})()}`;
};
