
import { CommonFieldTypes } from '@sitecore-jss/sitecore-jss-dev-tools';

export default (manifest) => {
  manifest.addComponent({
    name: 'AboutPage',
    displayName: 'About Page',

    allowedPlaceholders: ['jss-main'],

    fields: [
      {
        name: 'heading',
        type: CommonFieldTypes.SingleLineText,
      },
      {
        name: 'entry',
        type: CommonFieldTypes.RichText,
      },
    ],
  });
};
