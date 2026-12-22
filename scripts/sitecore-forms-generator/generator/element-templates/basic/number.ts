import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const NUMBER_FIELD_TYPE = '{5B153FC0-FC3F-474F-8CB8-233FB1BEF292}';

/**
 * Generates the JSX for a Sitecore Number element.
 */
export const generateNumber = (element: SitecoreFormElementSnapshot): string => {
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
        type="number"
        defaultValue={field.model.value ?? ''}
        required={field.model.required}
        min={field.model.min}
        max={field.model.max}
        step={field.model.step}
        className=""
      />
    </div>
  );
})()}`;
};
