import { Text, Field, withDatasourceCheck } from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

/**
 * @sitecoreComponent
 */
type NewComponentProps = ComponentProps & {
  fields: {
    /** @sitecoreType SingleLineText */
    heading: Field<string>;
    /**@sitecoreType RichText */
    content: Field<string>
  };
};

const NewComponent = (props: NewComponentProps): JSX.Element => (
  <div>
    <p>NewComponent Component</p>
    <Text field={props.fields.heading} />
  </div>
);

export default withDatasourceCheck()<NewComponentProps>(NewComponent);
