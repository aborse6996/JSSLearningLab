import { SitecoreFormElementSnapshot } from 'scripts/sitecore-forms-generator/types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const EMAIL_FIELD_TYPE = '{04C39CAC-8976-4910-BE0D-879ED3368429}';

/**
 * Generates the JSX for a Sitecore Email element.
 */
export const generateEmailField = (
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
        type="email"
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
