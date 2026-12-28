import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const MULTILINE_TEXT_FIELD_TYPE = '{A296A1C1-0DA0-4493-A92E-B8191F43AEC6}';

/**
 * Generates the JSX for a Sitecore Multiple-Line Text element.
 */
export const generateMultilineTextField = (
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

      <textarea
        id={field.valueField?.id}
        name={field.valueField?.name}
        ${inputValueAttributes}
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
