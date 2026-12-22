import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const CHECKBOX_FIELD_TYPE = '{4DA85E8A-3B48-4BC6-9565-8C1F5F36DD1B}';

/**
 * Generates the JSX for a Sitecore Checkbox element.
 */
export const generateCheckbox = (element: SitecoreFormElementSnapshot): string => {
  const fieldLookup = generateFieldLookup(element);

  return `{(() => {
  ${fieldLookup}

  return (
    <label className="">
      <input
        type="checkbox"
        id={field.valueField?.id}
        name={field.valueField?.name}
        className=""
        defaultChecked={field.model.value ?? false}
        value="true"
        required={field.model.required}
      />

      {field.model.title}

      <input
        type="hidden"
        name={field.valueField?.name}
        value="false"
      />
    </label>
  );
})()}`;
};
