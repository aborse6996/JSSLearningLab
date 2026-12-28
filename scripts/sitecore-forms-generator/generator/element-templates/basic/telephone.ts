import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const TELEPHONE_FIELD_TYPE = '{DF74F55B-47E6-4D1C-92F8-B0D46A7B2704}';

/**
 * Generates the JSX for a Sitecore Telephone element.
 */
export const generateTelephone = (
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
        type="tel"
        ${inputValueAttributes}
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
