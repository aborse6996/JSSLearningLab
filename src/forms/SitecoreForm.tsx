import React from 'react';

import BasicForm from './BasicForm';
import ContactForm from './ContactForm';

interface SitecoreFormProps {
  fields: any;
}

const formRegistry: Record<string, React.ComponentType<any>> = {
  'd5503a4d-31f2-498d-a6c4-04d09ac9dc6c': BasicForm,
  'fe181907-28c7-4231-9480-575005f3b915': ContactForm,
};

const SitecoreForm = ({ fields }: SitecoreFormProps): JSX.Element => {
  const formItemId = fields?.metadata?.itemId;

  const FormComponent = formRegistry[formItemId];

  if (!FormComponent) {
    console.warn(`No React component registered for Sitecore Form: ${formItemId}`);

    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        No React component is registered for this form.
      </div>
    );
  }

  return <FormComponent fields={fields} />;
};

export default SitecoreForm;
