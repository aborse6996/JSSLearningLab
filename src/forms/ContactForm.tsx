import React from 'react';

interface ContactFormProps {
  fields: any;
}

const ContactForm = ({ fields }: ContactFormProps): JSX.Element => {
  /* @sitecore-form-config:start */
  /* @sitecore-state-management:enabled */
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
  /* @sitecore-form-state:start */
  const [formValues, setFormValues] = React.useState<Record<string, unknown>>({});

  const updateFormValue = (itemId: string, value: unknown): void => {
    setFormValues((currentValues) => ({
      ...currentValues,
      [itemId]: value,
    }));
  };
  /* @sitecore-form-state:end */

  return (
    <div>
      {/* @sitecore-elements:start */}
      {/* @sitecore-elements:end */}
    </div>
  );
};

export default ContactForm;

