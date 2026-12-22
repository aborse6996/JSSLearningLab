import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const DATE_FIELD_TYPE = '{38137D30-7B2A-47D5-BBD8-133252C01B28}';

/**
 * Generates the JSX for a Sitecore Date element.
 */
export const generateDate = (element: SitecoreFormElementSnapshot): string => {
  const fieldLookup = generateFieldLookup(element);

  return `{(() => {
  ${fieldLookup}

  /**
   * Converts Sitecore's ISO date value into the format
   * required by the native HTML date input.
   */
  const formatDate = (value: unknown): string | undefined => {
    if (typeof value !== 'string' || !value) {
      return undefined;
    }

    return value.slice(0, 10);
  };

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
        type="date"
        id={field.valueField?.id}
        name={field.valueField?.name}
        min={formatDate(field.model.min)}
        max={formatDate(field.model.max)}
        defaultValue={formatDate(field.model.value)}
        required={field.model.required}
        className=""
      />
    </div>
  );
})()}`;
};
