const ELEMENTS_START_MARKER = '{/* @sitecore-elements:start */}';
const ELEMENTS_END_MARKER = '{/* @sitecore-elements:end */}';

const FORM_HELPERS_START_MARKER = '/* @sitecore-form-helpers:start */';
const FORM_HELPERS_END_MARKER = '/* @sitecore-form-helpers:end */';

const FORM_CONFIG_START_MARKER = '/* @sitecore-form-config:start */';
const FORM_CONFIG_END_MARKER = '/* @sitecore-form-config:end */';

const FORM_STATE_START_MARKER = '/* @sitecore-form-state:start */';
const FORM_STATE_END_MARKER = '/* @sitecore-form-state:end */';

export interface RenderingRegion {
  prefix: string;
  content: string;
  suffix: string;
}

const countOccurrences = (source: string, marker: string): number => {
  return source.split(marker).length - 1;
};

const extractRegion = (
  source: string,
  startMarker: string,
  endMarker: string,
  regionName: string
): RenderingRegion => {
  const startCount = countOccurrences(source, startMarker);
  const endCount = countOccurrences(source, endMarker);

  if (startCount !== 1 || endCount !== 1) {
    throw new Error(
      `Invalid ${regionName} region: expected exactly one start marker and one end marker.`
    );
  }

  const startIndex = source.indexOf(startMarker);
  const endIndex = source.indexOf(endMarker);

  const contentStartIndex = startIndex + startMarker.length;

  if (endIndex < contentStartIndex) {
    throw new Error(
      `Invalid ${regionName} region: the end marker must appear after the start marker.`
    );
  }

  return {
    prefix: source.slice(0, contentStartIndex),
    content: source.slice(contentStartIndex, endIndex),
    suffix: source.slice(endIndex),
  };
};

const replaceRegion = (
  source: string,
  newContent: string,
  startMarker: string,
  endMarker: string,
  regionName: string
): string => {
  const region = extractRegion(source, startMarker, endMarker, regionName);

  return region.prefix + newContent + region.suffix;
};

// Existing element rendering region
export const extractRenderingRegion = (source: string): RenderingRegion => {
  return extractRegion(source, ELEMENTS_START_MARKER, ELEMENTS_END_MARKER, 'Sitecore elements');
};

export const replaceRenderingRegion = (source: string, newContent: string): string => {
  return replaceRegion(
    source,
    newContent,
    ELEMENTS_START_MARKER,
    ELEMENTS_END_MARKER,
    'Sitecore elements'
  );
};

// New helper region
export const extractFormHelpersRegion = (source: string): RenderingRegion => {
  return extractRegion(
    source,
    FORM_HELPERS_START_MARKER,
    FORM_HELPERS_END_MARKER,
    'Sitecore form helpers'
  );
};

export const replaceFormHelpersRegion = (source: string, newContent: string): string => {
  return replaceRegion(
    source,
    newContent,
    FORM_HELPERS_START_MARKER,
    FORM_HELPERS_END_MARKER,
    'Sitecore form helpers'
  );
};

// Form configuration region
export const extractFormConfigRegion = (source: string): RenderingRegion => {
  return extractRegion(
    source,
    FORM_CONFIG_START_MARKER,
    FORM_CONFIG_END_MARKER,
    'Sitecore form configuration'
  );
};

export const replaceFormConfigRegion = (source: string, newContent: string): string => {
  return replaceRegion(
    source,
    newContent,
    FORM_CONFIG_START_MARKER,
    FORM_CONFIG_END_MARKER,
    'Sitecore form configuration'
  );
};

/**
 * Inserts or replaces the generated form state-management region.
 */
export const upsertFormStateRegion = (source: string, newContent: string): string => {
  const startCount = countOccurrences(source, FORM_STATE_START_MARKER);
  const endCount = countOccurrences(source, FORM_STATE_END_MARKER);

  // Both markers are absent, so insert a new region.
  if (startCount === 0 && endCount === 0) {
    const helpersRegion = extractFormHelpersRegion(source);

    return (
      source.slice(
        0,
        helpersRegion.suffix.length === 0
          ? source.length
          : source.indexOf(FORM_HELPERS_END_MARKER) + FORM_HELPERS_END_MARKER.length
      ) +
      `\n${FORM_STATE_START_MARKER}\n${newContent}\n${FORM_STATE_END_MARKER}\n` +
      source.slice(source.indexOf(FORM_HELPERS_END_MARKER) + FORM_HELPERS_END_MARKER.length)
    );
  }

  // Only one marker exists, or markers are duplicated.
  if (startCount !== 1 || endCount !== 1) {
    throw new Error(
      'Invalid Sitecore form state-management region: expected exactly one start marker and one end marker.'
    );
  }

  // Both markers exist, so replace the existing region.
  return replaceRegion(
    source,
    `\n${newContent}\n`,
    FORM_STATE_START_MARKER,
    FORM_STATE_END_MARKER,
    'Sitecore form state-management'
  );
};
