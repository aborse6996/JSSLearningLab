import { Text, Field, withDatasourceCheck } from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

type ContactUsProps = ComponentProps & {
  fields: {
    contactushere: Field<string>;
  };
};

const ContactUs = (props: ContactUsProps): JSX.Element => (
  <div>
    <p>ContactUs on this number.</p>
    <Text field={props.fields.contactushere} />
  </div>
);

export default withDatasourceCheck()<ContactUsProps>(ContactUs);
