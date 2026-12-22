import { SitecoreFormElementSnapshot } from '../../../types/form-snapshot';
import { generateFieldLookup } from '../shared/generate-field-lookup';

export const LIST_BOX_FIELD_TYPE = '{222A2121-D370-4C6F-80A3-03C930B718BF}';

/**
 * Generates the JSX for a Sitecore List Box element.
 */
export const generateListBox = (element: SitecoreFormElementSnapshot): string => {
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
      </label>

      <input
        type="hidden"
        name={field.valueField?.name}
      />

      <select
        id={field.valueField?.id}
        name={field.valueField?.name}
        multiple={field.model.multipleSelection}
        size={field.model.rows}
        className=""
        required={field.model.required}
        data-sc-tracking={field.model.isTrackingEnabled}
        data-sc-field-name={field.model.name}
        data-sc-field-key={field.model.conditionSettings.fieldKey}
      >
        {field.model.items?.map((item: any) => (
          <option
            key={item.itemId}
            value={item.value}
            selected={item.selected}
            className=""
          >
            {item.text}
          </option>
        ))}
      </select>
    </div>
  );
})()}`;
};