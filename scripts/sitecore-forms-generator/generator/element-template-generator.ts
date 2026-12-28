import { SitecoreFormElementSnapshot } from '../types/form-snapshot';
//import { ElementContentGenerator } from './component-merger';

// Import individual element templates.
import { TEXT_FIELD_TYPE, generateText } from './element-templates/basic/text';

import { EMAIL_FIELD_TYPE, generateEmailField } from './element-templates/basic/email';

import {
  SINGLE_LINE_TEXT_FIELD_TYPE,
  generateSingleLineTextField,
} from './element-templates/basic/single-line-text';

import {
  MULTILINE_TEXT_FIELD_TYPE,
  generateMultilineTextField,
} from './element-templates/basic/multiline-text';

import { NUMBER_FIELD_TYPE, generateNumber } from './element-templates/basic/number';

import {
  EMAIL_CONFIRMATION_FIELD_TYPE,
  generateEmailConfirmation,
} from './element-templates/basic/email-confirmation';

import { TELEPHONE_FIELD_TYPE, generateTelephone } from './element-templates/basic/telephone';

import { CHECKBOX_FIELD_TYPE, generateCheckbox } from './element-templates/basic/checkbox';

import { DATE_FIELD_TYPE, generateDate } from './element-templates/basic/date';

import { FILE_UPLOAD_FIELD_TYPE, generateFileUpload } from './element-templates/basic/file-upload';

import {
  DROPDOWN_LIST_FIELD_TYPE,
  generateDropdownList,
} from './element-templates/lists/dropdown-list';

import { LIST_BOX_FIELD_TYPE, generateListBox } from './element-templates/lists/list-box';

import {
  CHECKBOX_LIST_FIELD_TYPE,
  generateCheckboxList,
} from './element-templates/lists/checkbox-list';

import {
  RADIO_BUTTON_LIST_FIELD_TYPE,
  generateRadioButtonList,
} from './element-templates/lists/radio-button-list';

import { PASSWORD_FIELD_TYPE, generatePassword } from './element-templates/security/password';

import {
  PASSWORD_CONFIRMATION_FIELD_TYPE,
  generatePasswordConfirmation,
} from './element-templates/security/password-confirmation';

import {
  SUBMIT_BUTTON_FIELD_TYPE,
  generateSubmitButton,
} from './element-templates/structure/submit-button';

type StateManagementSetting = 'enabled' | 'disabled';

type ElementTemplateGenerator = (
  element: SitecoreFormElementSnapshot,
  stateManagementSetting: StateManagementSetting
) => string;

/**
 * Maps Sitecore field type IDs to their corresponding JSX generators.
 */
const ELEMENT_TEMPLATES: Record<string, ElementTemplateGenerator> = {
  [TEXT_FIELD_TYPE]: generateText,
  [EMAIL_FIELD_TYPE]: generateEmailField,
  [SINGLE_LINE_TEXT_FIELD_TYPE]: generateSingleLineTextField,
  [MULTILINE_TEXT_FIELD_TYPE]: generateMultilineTextField,
  [NUMBER_FIELD_TYPE]: generateNumber,
  [EMAIL_CONFIRMATION_FIELD_TYPE]: generateEmailConfirmation,
  [TELEPHONE_FIELD_TYPE]: generateTelephone,
  [CHECKBOX_FIELD_TYPE]: generateCheckbox,
  [DATE_FIELD_TYPE]: generateDate,
  [FILE_UPLOAD_FIELD_TYPE]: generateFileUpload,
  [DROPDOWN_LIST_FIELD_TYPE]: generateDropdownList,
  [LIST_BOX_FIELD_TYPE]: generateListBox,
  [CHECKBOX_LIST_FIELD_TYPE]: generateCheckboxList,
  [RADIO_BUTTON_LIST_FIELD_TYPE]: generateRadioButtonList,
  [PASSWORD_FIELD_TYPE]: generatePassword,
  [PASSWORD_CONFIRMATION_FIELD_TYPE]: generatePasswordConfirmation,
  [SUBMIT_BUTTON_FIELD_TYPE]: generateSubmitButton,
};

/**
 * Generates the JSX content for a supported Sitecore Form element.
 *
 * This function generates only the element's inner JSX.
 * Element boundary markers are managed by the Component Merger.
 */
export const generateElementContent = (
  element: SitecoreFormElementSnapshot,
  _childrenContent: string,
  stateManagementSetting: StateManagementSetting = 'disabled'
): string => {
  const fieldType = element.fieldTypeItemId.toUpperCase();

  const templateGenerator = ELEMENT_TEMPLATES[fieldType];

  if (!templateGenerator) {
    throw new Error(
      `Unsupported Sitecore Form element: "${element.name}" (${element.fieldTypeItemId})`
    );
  }

  return templateGenerator(element, stateManagementSetting);
};
