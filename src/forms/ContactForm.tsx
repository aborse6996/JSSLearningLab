import React from 'react';

interface ContactFormProps {
  fields: any;
}

const ContactForm = ({ fields }: ContactFormProps): JSX.Element => {
  /* @sitecore-form-config:start */
/* @sitecore-state-management:disabled */
/* @sitecore-form-config:end */

  /* @sitecore-form-helpers:start */
  const getFormField = (itemId: string) => {
    return fields?.fields?.find(
      (item: any) =>
        typeof item.model?.itemId === 'string' &&
        item.model.itemId.toLowerCase() === itemId.toLowerCase()
    );
  };
/* @sitecore-form-helpers:end */

  return (
    <div>
      {/* @sitecore-elements:start */}{/* @sitecore-element:start id="2af9a486-0192-4f1a-84b3-c8db7f60ceac" name="Single-Line Text" */}
{/* @sitecore-preserve */}
{(() => {
  const field = getFormField("2af9a486-0192-4f1a-84b3-c8db7f60ceac");

  if (!field) return null;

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
        type="text"
        defaultValue={field.model.value ?? ''}
        placeholder={field.model.placeholderText ?? ''}
        required={field.model.required}
        minLength={field.model.minLength}
        maxLength={field.model.maxLength}
        className=""
      />
    </div>
  );
})()}
{/* @sitecore-element:end id="2af9a486-0192-4f1a-84b3-c8db7f60ceac" */}{/* @sitecore-elements:end */}
    </div>
  );
};

export default ContactForm;
