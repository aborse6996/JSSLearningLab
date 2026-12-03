import { Text, Field, withDatasourceCheck, RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

/**
 * @sitecoreComponent
 */
type AboutPageProps = ComponentProps & {
  fields: {
    /** @sitecoreType SingleLineText */
    heading: Field<string>;

    /** @sitecoreType RichText */
    entry: Field<string>;
  };
};

const AboutPage = (props: AboutPageProps): JSX.Element => (
  <main className="min-h-screen bg-slate-50 px-6 py-16">
    <section className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600">
        About Us
      </p>

      <Text
        tag="h1"
        className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl"
        field={props.fields.heading}
      />

      <RichText
        className="mt-6 max-w-2xl text-lg leading-8 text-slate-600"
        field={props.fields.entry}
      />

      <div className="mt-10 flex flex-wrap gap-3">
        <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
          Sitecore XP
        </span>

        <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-medium text-cyan-700">
          Next.js
        </span>

        <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
          Tailwind CSS
        </span>
      </div>
    </section>
  </main>
);

export default withDatasourceCheck()<AboutPageProps>(AboutPage);
