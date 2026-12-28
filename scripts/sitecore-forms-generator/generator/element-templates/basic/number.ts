import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const NUMBER_FIELD_TYPE = '{5B153FC0-FC3F-474F-8CB8-233FB1BEF292}';

/**
 * Generates the JSX for a Sitecore Number element.
 */
export const generateNumber = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);

  const inputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `value={String(formValues[${fieldItemId}] ?? field.model.value ?? '')}
        onChange={(event) =>
          updateFormValue(${fieldItemId}, event.target.value)
        }`
      : `defaultValue={field.model.value ?? ''}`;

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
        ${inputValueAttributes}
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
