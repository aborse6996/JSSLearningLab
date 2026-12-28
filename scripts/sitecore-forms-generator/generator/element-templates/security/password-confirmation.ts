import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const PASSWORD_CONFIRMATION_FIELD_TYPE = '{6293530F-36A1-4CA6-A2E6-C59C9343F096}';

/**
 * Generates the JSX for a Sitecore Password Confirmation element.
 */
export const generatePasswordConfirmation = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: 'enabled' | 'disabled'
): string => {
  const fieldLookup = generateFieldLookup(element);

  const fieldItemId = JSON.stringify(element.itemId);
  const confirmPasswordFieldItemId = JSON.stringify(`${element.itemId}:confirmPassword`);

  const inputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `value={String(formValues[${fieldItemId}] ?? '')}
        onChange={(event) =>
          updateFormValue(${fieldItemId}, event.target.value)
        }`
      : '';

  const confirmInputValueAttributes =
    stateManagementSetting === 'enabled'
      ? `value={String(formValues[${confirmPasswordFieldItemId}] ?? field.model.confirmPassword ?? '')}
        onChange={(event) =>
          updateFormValue(${confirmPasswordFieldItemId}, event.target.value)
        }`
      : '';

  return `{(() => {
  ${fieldLookup}

  const confirmPasswordId = field.valueField?.id?.replace(
    /__Value$/,
    '__ConfirmPassword'
  );

  const confirmPasswordName = field.valueField?.name?.replace(
    /\\.Value$/,
    '.ConfirmPassword'
  );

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

      <label
        htmlFor={confirmPasswordId}
        className=""
      >
        {field.model.confirmPasswordLabel}
      </label>

      <input
        id={confirmPasswordId}
        name={confirmPasswordName}
        type="password"
        ${confirmInputValueAttributes}
        placeholder={field.model.confirmPasswordPlaceholder}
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
