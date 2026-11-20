import { CommonFieldTypes } from '@sitecore-jss/sitecore-jss-dev-tools';

export default (manifest) => {
  manifest.addComponent({
    name: 'ContentBlock',
    displayName: 'Content Block',

    allowedPlaceholders: ['jss-main'],

    fields: [
      {
        name: 'heading',
        type: CommonFieldTypes.SingleLineText,
      },
      {
        name: 'content',
        type: CommonFieldTypes.RichText,
      },
    ],
  });
};