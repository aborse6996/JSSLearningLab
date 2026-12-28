import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const PASSWORD_FIELD_TYPE = '{668A1C37-9D6B-483B-B7C1-340C92D04BA4}';

/**
 * Generates the JSX for a Sitecore Password element.
 */
export const generatePassword = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);

  const inputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `value={String(formValues[${fieldItemId}] ?? '')}
        onChange={(event) =>
          updateFormValue(${fieldItemId}, event.target.value)
        }`
      : '';

  return `{(() => {
  ${fieldLookup}

  return (
    <div className="">
      <label
        htmlFor={field.valueField?.id}
        className=""
      >
        {field.model.title}
      </label>

      <input
        id={field.valueField?.id}
        name={field.valueField?.name}
        type="password"
        ${inputValueAttributes}
        placeholder={field.model.placeholderText}
        minLength={field.model.minLength}
        maxLength={field.model.maxLength > 0 ? field.model.maxLength : undefined}
        required={field.model.required}
        className=""
        data-sc-tracking={field.model.isTrackingEnabled}
        data-sc-field-name={field.model.name}
        data-sc-field-key={field.model.conditionSettings.fieldKey}
      />
    </div>
  );
})()}`;
};
