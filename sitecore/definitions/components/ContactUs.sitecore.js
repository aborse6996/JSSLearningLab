
import { CommonFieldTypes } from '@sitecore-jss/sitecore-jss-dev-tools';

export default (manifest) => {
  manifest.addComponent({
    name: 'ContactUs',
    displayName: 'ContactUs Page',

    allowedPlaceholders: ['jss-main'],

    fields: [
      {
        name: 'contactushere',
        type: CommonFieldTypes.SingleLineText,
      },
    ],
  });
};
