import { Text, Field, RichText, withDatasourceCheck } from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

/**
 * @sitecoreComponent
 */
type DocumentationArticleProps = ComponentProps & {
  fields: {
    /** @sitecoreType SingleLineText */
    title: Field<string>;

    /** @sitecoreType MultiLineText */
    description: Field<string>;

    /** @sitecoreType RichText */
    content: Field<string>;
  };
};

const DocumentationArticle = (props: DocumentationArticleProps): JSX.Element => (
  <article className="mx-auto w-full max-w-4xl">
    <header className="mb-8 border-b border-gray-200 pb-6">
      <Text
        field={props.fields.title}
        tag="h1"
        className="text-4xl font-bold tracking-tight text-gray-900"
      />

      <Text
        field={props.fields.description}
        tag="p"
        className="mt-3 text-lg leading-8 text-gray-600"
      />
    </header>

    <RichText
      field={props.fields.content}
      className="text-base leading-7 text-gray-700 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_li_p]:mb-0 [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold"
    />
  </article>
);

export default withDatasourceCheck()<DocumentationArticleProps>(DocumentationArticle);
