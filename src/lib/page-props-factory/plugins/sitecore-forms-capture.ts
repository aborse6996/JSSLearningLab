
import { SitecorePageProps } from 'lib/page-props';
import { Plugin } from '..';

import { captureSitecoreForms } from '../../../../scripts/sitecore-forms-generator/capture/capture-sitecore-forms';

class SitecoreFormsCapturePlugin implements Plugin {
  order = 1.5;

  async exec(props: SitecorePageProps): Promise<SitecorePageProps> {
    // Capture forms only in the local development environment.
    if (process.env.NODE_ENV !== 'development') {
      return props;
    }

    // Nothing to capture if the page has no valid route.
    if (props.notFound || !props.layoutData?.sitecore?.route) {
      return props;
    }

    try {
      const results = await captureSitecoreForms(props.layoutData);

      results.forEach((result) => {
        console.log(
          `[Sitecore Forms Capture] ${result.status}: ${result.formName} (${result.formItemId})`
        );
      });
    } catch (error) {
      // Capture failures should not prevent normal page rendering.
      console.error('[Sitecore Forms Capture] Failed:', error);
    }

    return props;
  }
}

export const sitecoreFormsCapturePlugin = new SitecoreFormsCapturePlugin();
