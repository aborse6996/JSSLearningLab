/**
 * Generates the basic React component structure for a Sitecore Form.
 *
 * This template is used when the developer chooses to reset
 * the existing component and start from scratch.
 */
export const generateComponentTemplate = (componentName: string): string => {
  if (!/^[A-Z][A-Za-z0-9]*$/.test(componentName)) {
    throw new Error(`Invalid React component name: "${componentName}".`);
  }

  return `import React from 'react';

interface ${componentName}Props {
  fields: any;
}

const ${componentName} = ({ fields }: ${componentName}Props): JSX.Element => {
  /* @sitecore-form-config:start */
  /* @sitecore-form-config:end */

  /* @sitecore-form-helpers:start */
  /* @sitecore-form-helpers:end */

  return (
    <div>
      {/* @sitecore-elements:start */}
      {/* @sitecore-elements:end */}
    </div>
  );
};

export default ${componentName};
`;
};
