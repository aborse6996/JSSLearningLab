import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const EMAIL_CONFIRMATION_FIELD_TYPE = '{72B22999-8509-49A1-BD0C-04D68A9131CD}';

/**
 * Generates the JSX for a Sitecore Email Confirmation element.
 *
 * Both email inputs belong to the same Sitecore element.
 *
 * The primary input uses Model.Value.
 * The confirmation input uses Model.ConfirmEmail.
 */
export const generateEmailConfirmation = (element: SitecoreFormElementSnapshot): string => {
  const fieldLookup = generateFieldLookup(element);

  return `{(() => {
  ${fieldLookup}

  // Derive the confirmation input's ID and name
  // from the primary input's runtime bindings.
  const confirmEmailId = field.valueField?.id?.replace(
    /__Value$/,
    '__ConfirmEmail'
  );

  const confirmEmailName = field.valueField?.name?.replace(
    /\\.Value$/,
    '.ConfirmEmail'
  );

  return (
    <>
      <div className="">
      {/* Primary Email */}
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
          defaultValue={field.model.value ?? ''}
          placeholder={field.model.placeholderText ?? ''}
          required={field.model.required}
          maxLength={field.model.maxLength > 0 ? field.model.maxLength : undefined}
          className=""
        />
      </div>

      {/* Confirmation Email */}
      <div className="">
        <label
          htmlFor={confirmEmailId}
          className=""
        >
          {field.model.confirmEmailLabel}

          {field.model.required && (
            <span className="">
              *
            </span>
          )}
        </label>

        <input
          id={confirmEmailId}
          name={confirmEmailName}
          type="email"
          placeholder={field.model.confirmEmailPlaceholder ?? ''}
          required={field.model.required}
          className=""
        />
      </div>
    </div>
    </>
  );
})()}`;
};
