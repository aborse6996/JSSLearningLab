import { SitecorePageProps } from 'lib/page-props';
import { Plugin } from '..';

import { createSitecoreFormsCapturePlugin } from '@adiborse/sitecore-forms-toolkit';

export const sitecoreFormsCapturePlugin: Plugin =
  createSitecoreFormsCapturePlugin<SitecorePageProps>();
