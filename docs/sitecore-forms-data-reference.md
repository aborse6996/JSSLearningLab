# Sitecore Forms – Data Structure Reference

## Purpose

This document explains the data structures involved in rendering and
submitting Sitecore Forms through a custom React component.

It covers the data received from Sitecore, how that data is represented
and managed in React, the submission request sent to Sitecore, and the
response returned by Sitecore.

## 1. Data Received from Sitecore

The custom form component receives its data through the `fields` prop.

This prop contains the form's identifying information, session-related
information, metadata, and an array of individual form fields.

### 1.1 Overall `fields` Prop Structure

The `fields` prop received by the component has the following structure:

```json
{
  "htmlPrefix": "...",
  "formSessionId": "...",
  "formItemId": "...",
  "pageItemId": "...",
  "antiForgeryToken": "...",
  "metadata": {},
  "fields": [],
  "contextItemId": "..."
}
```

### 1.2 Root-Level Properties

The following properties are available directly on the `fields` object:

| Property           | Data Type | Description                                                             |
| ------------------ | --------- | ----------------------------------------------------------------------- |
| `htmlPrefix`       | string    | Prefix used to identify the form's HTML elements and submission fields. |
| `formSessionId`    | string    | Identifies the current form session.                                    |
| `formItemId`       | string    | Identifies the Sitecore form item.                                      |
| `pageItemId`       | string    | Identifies the Sitecore page containing the form.                       |
| `antiForgeryToken` | string    | Token used for request security.                                        |
| `metadata`         | object    | Contains additional form metadata.                                      |
| `fields`           | array     | Contains the individual fields configured in Sitecore Forms.            |
| `contextItemId`    | string    | Identifies the current Sitecore context item.                           |

### 1.3 Metadata Object Structure

The `metadata` property contains additional configuration information
about the Sitecore form.

Its structure is as follows:

```json
{
  "isAjax": true,
  "isTrackingEnabled": true,
  "isRobotDetectionAvailable": true,
  "isRobotDetectionEnabled": true,
  "isTemplate": false,
  "title": "",
  "cssClass": "",
  "cssClassSettings": {
    "manualCssClasses": "",
    "cssClassOptions": [],
    "cssClass": ""
  },
  "thumbnail": "{THUMBNAIL_ITEM_ID}",
  "scripts": [
    "jquery-3.4.1.min.js",
    "jquery.validate.min.js",
    "jquery.validate.unobtrusive.min.js",
    "jquery.unobtrusive-ajax.min.js",
    "form.init.js",
    "form.validate.js",
    "form.tracking.js",
    "form.conditions.js"
  ],
  "styles": [],
  "itemId": "{FORM_ITEM_ID}",
  "templateId": "{TEMPLATE_ID}",
  "fieldTypeItemId": "{FIELD_TYPE_ITEM_ID}",
  "name": "Basic Details Form"
}
```

#### Metadata Properties

| Property                    | Data Type        | Description                                                           |
| --------------------------- | ---------------- | --------------------------------------------------------------------- |
| `isAjax`                    | boolean          | Indicates whether the form is configured to use AJAX submission.      |
| `isTrackingEnabled`         | boolean          | Indicates whether form tracking is enabled in the form configuration. |
| `isRobotDetectionAvailable` | boolean          | Indicates whether robot detection is available.                       |
| `isRobotDetectionEnabled`   | boolean          | Indicates whether robot detection is enabled.                         |
| `isTemplate`                | boolean          | Indicates whether the form is a template.                             |
| `title`                     | string           | Title associated with the form.                                       |
| `cssClass`                  | string           | CSS class associated with the form.                                   |
| `cssClassSettings`          | object           | Contains additional CSS class configuration.                          |
| `thumbnail`                 | string           | Sitecore item identifier associated with the form thumbnail.          |
| `scripts`                   | array of strings | Contains the names of JavaScript files associated with the form.      |
| `styles`                    | array of strings | Contains the names of CSS files associated with the form.             |
| `itemId`                    | string           | Unique identifier of the form item.                                   |
| `templateId`                | string           | Identifier of the Sitecore template used by the form.                 |
| `fieldTypeItemId`           | string           | Sitecore field type-related identifier provided in the form metadata. |
| `name`                      | string           | Name of the form.                                                     |

#### CSS Class Settings

The `cssClassSettings` property is a nested object containing the following properties:

| Property           | Data Type | Description                     |
| ------------------ | --------- | ------------------------------- |
| `manualCssClasses` | string    | Manually specified CSS classes. |
| `cssClassOptions`  | array     | Available CSS class options.    |
| `cssClass`         | string    | Selected CSS class.             |

### 1.4 Form Elements

#### 1.4.1 Basic Elements

Basic elements provide the commonly used form controls and content
elements. They allow form creators to collect information from visitors
or display additional content within a form.

Sitecore XP 10.4 provides the following basic elements:

##### 1. Text

Displays text content within a form. It can be used for form headings,
titles, descriptions or other informational content.

##### 2. File Upload

Allows visitors to upload files through a form. It supports configuration
of file size, file count and permitted file types.

##### 3. Number

Allows visitors to enter numerical values. It supports minimum value,
maximum value and step configurations.

##### 4. Single-line Text

Allows visitors to enter a single line of text. It supports default
values, placeholder text and minimum and maximum text lengths.

##### 5. Multiple-line Text

Allows visitors to enter longer text across multiple lines. It supports
configuration of the number of rows, default values, placeholder text
and minimum and maximum text lengths.

##### 6. Email

Allows visitors to enter an email address. It supports email validation
and text length restrictions.

##### 7. Email Confirmation

Provides two email input fields so visitors can enter and confirm their
email address. It helps prevent submission of an incorrectly entered
email address.

##### 8. Telephone

Allows visitors to enter a telephone number. It supports telephone
number validation and text length restrictions.

##### 9. Checkbox

Displays a single checkbox that visitors can select or deselect.
It can also have a predefined checked state.

##### 10. Date

Allows visitors to enter or select a date. It supports a default selected
date and configurable start and end dates.

#### 1.4.2 List Elements

List elements allow visitors to select one or more options from a
predefined collection of values.

Sitecore Forms supports both static and dynamic list items:

- Static: Options are manually defined when configuring the form.
- Dynamic: Options are retrieved from an existing Sitecore data source.

Each list item can have a label and a value. The label is displayed
to the visitor, while the value is stored when the visitor makes
a selection. These can be identical or configured separately.

Sitecore XP 10.4 provides the following list elements:

##### 1. Dropdown List

Displays a collection of options in a dropdown menu. Visitors can
select only one option from the available choices.

It supports a default selected option and an optional empty item
at the beginning of the list.

##### 2. List Box

Displays a collection of options in a visible list. Visitors can
select one or more options depending on the configured selection
mode.

It supports both single and multiple selection modes, as well as
configuration of the number of visible rows.

##### 3. Checkbox List

Displays a collection of options, each accompanied by a checkbox.
Visitors can select any number of available options, including
none, one or multiple choices.

It also supports configuring the options selected by default.

##### 4. Radio Button List

Displays a collection of options using radio buttons. Visitors
can select only one option from the available choices.

It supports configuring a default selected option.

#### 1.4.3 Security Elements

Security elements are used to collect sensitive information, such as
passwords, through form fields.

Sitecore XP 10.4 provides the following security elements:

##### 1. Password

Allows visitors to enter a password through a password input field.

It supports configuration of:

- Default value
- Placeholder text
- Minimum and maximum text length
- Required or optional field validation
- CSS classes and conditional rules
- Value providers and performance tracking

##### 2. Password Confirmation

Allows visitors to enter a password and confirm it by entering
the password again.

It is commonly used in registration forms to help prevent visitors
from submitting an incorrectly entered password.

In addition to the configuration options available for the Password
element, it provides separate settings for:

- Confirmation field label
- Password placeholder text
- Confirmation password placeholder text
- Minimum and maximum text length
- Required or optional field validation

#### 1.4.4 Structure Elements

Structure elements define the organization and navigation of a form.
Unlike regular input elements, they are primarily used to organize
form content and control the form's submission flow.

Sitecore XP 10.4 provides the following structure elements:

##### 1. Section

Divides a form into logical sections, allowing related form elements
to be grouped together.

It supports configuration of:

- Field name
- Conditional rules
- CSS classes

A Section can contain other form elements and helps organize the
form's layout.

##### 2. Page

Divides a form into multiple pages. It is useful when creating
long forms because visitors can complete the form one page at a time.

Its configuration includes:

- Element name

Pages can be used together with Submit buttons configured for
Previous and Next navigation.

##### 3. Submit Button

Provides the ability to submit a form, navigate between form pages,
or execute one or more submit actions.

It supports configuration of:

- Label
- Field name
- Navigation step
- CSS classes
- Conditional rules
- Submit actions

The Navigation step determines what happens when the button is
clicked. The available options are:

- Submit
- Previous
- Next

Submit actions determine what additional operations are performed
when the button is clicked.

The default submit actions include:

- Trigger Goal
- Trigger Campaign Activity
- Trigger Outcome
- Send Email Campaign Message
- Redirect to Page
- Save Data

Multiple submit actions can be assigned to a button. Their execution
order is important because a redirect action can prevent subsequent
actions from executing.

## 2. Data Structures of Form Elements

### 2.1 Basic Elements

#### 2.1.1 Text

##### Description

The Text element displays static text content within a form. Unlike
input elements, it does not collect information from visitors.

It allows the form creator to specify the text content and the HTML
tag used to render that content.

##### JSON Structure

The Text element has the following structure in the data received
from Sitecore:

```json
{
  "model": {
    "text": "Text",
    "htmlTag": "p",
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Text",
    "templateId": "TEMPLATE_ID",
    "fieldTypeItemId": "FIELD_TYPE_ITEM_ID"
  }
}
```

##### Property Details

The Text element contains a single top-level property:

| Property | Data Type | Description                                                                                                               |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| `model`  | object    | Contains the text content, HTML rendering configuration, styling settings, conditional settings and Sitecore identifiers. |

###### Model Properties

| Property            | Data Type | Description                                                                                    |
| ------------------- | --------- | ---------------------------------------------------------------------------------------------- |
| `text`              | string    | Contains the text content to be displayed within the form.                                     |
| `htmlTag`           | string    | Specifies the HTML tag used to render the text content. The observed value is `p` (paragraph). |
| `conditionSettings` | object    | Contains the configuration used for conditional behaviour.                                     |
| `cssClassSettings`  | object    | Contains the available and manually configured CSS class settings.                             |
| `cssClass`          | string    | Contains the CSS class associated with the element.                                            |
| `itemId`            | string    | Unique Sitecore item identifier of the element.                                                |
| `name`              | string    | Internal name of the element in Sitecore.                                                      |
| `templateId`        | string    | Identifier of the Sitecore template used by the element.                                       |
| `fieldTypeItemId`   | string    | Identifier of the Sitecore field type represented by this element.                             |

###### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

###### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                               |
| ------------------ | --------- | ----------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes.  |
| `cssClassOptions`  | array     | Contains the available CSS class options. |
| `cssClass`         | string    | Contains the selected CSS class.          |

##### Structure Notes

- The Text element only contains the `model` property in the observed data.
- It does not contain `indexField`, `fieldIdField` or `valueField`.
- It is a content element rather than a visitor input element.
- Its text content is stored in `model.text`.
- Its HTML rendering configuration is stored in `model.htmlTag`.
- Its conditional and CSS configurations are represented by nested objects.

#### 2.1.2 File Upload

##### Description

The File Upload element allows visitors to upload files through a form.

It provides configuration options for controlling the number of files
that can be uploaded, maximum file size, permitted content types and
whether multiple files can be uploaded.

##### JSON Structure

The File Upload element has the following structure in the data
received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Files",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "isMultiple": false,
    "maxFileCount": 1,
    "maxFileSize": 100,
    "fileSizeUnit": 1024,
    "allowedContentTypes": "",
    "files": null,
    "value": null,
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Reference File Upload",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "File Upload",
    "templateId": "TEMPLATE_ID",
    "fieldTypeItemId": "FIELD_TYPE_ITEM_ID"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                             |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                |
| `valueField`   | object    | Contains the identifier and submission key used for the uploaded files.                                 |
| `model`        | object    | Contains the file upload configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                                |
| -------- | --------- | ---------------------------------------------------------- |
| `name`   | string    | Generated submission key for the uploaded files.           |
| `id`     | string    | Generated HTML identifier for the file field.              |
| `value`  | null      | Initial uploaded file value. The observed value is `null`. |

Unlike ordinary text inputs, the generated submission key ends with
`.Files` rather than `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                |
| ----------------------- | --------- | -------------------------------------------------------------------------- |
| `isMultiple`            | boolean   | Indicates whether multiple files can be uploaded.                          |
| `maxFileCount`          | number    | Maximum number of files that can be uploaded.                              |
| `maxFileSize`           | number    | Configured maximum file size.                                              |
| `fileSizeUnit`          | number    | File size unit value provided by Sitecore. The observed value is `1024`.   |
| `allowedContentTypes`   | string    | Contains the configured permitted file content types.                      |
| `files`                 | null      | Contains the initial file collection. The observed value is `null`.        |
| `value`                 | null      | Contains the initial value of the element. The observed value is `null`.   |
| `validationDataModels`  | array     | Contains additional validation configuration. The observed array is empty. |
| `valueProviderSettings` | object    | Contains value provider configuration.                                     |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                     |
| `required`              | boolean   | Indicates whether the visitor must upload a file.                          |
| `allowSave`             | boolean   | Indicates whether the field value can be saved.                            |
| `title`                 | string    | Display label of the element.                                              |
| `labelCssClass`         | string    | CSS class associated with the element's label.                             |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                         |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                        |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                               |
| `cssClass`              | string    | CSS class associated with the element.                                     |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                            |
| `name`                  | string    | Internal name of the element in Sitecore.                                  |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                   |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.         |

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The File Upload element contains all four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- File upload configuration is stored inside `model`.
- The `isMultiple`, `maxFileCount` and `maxFileSize` properties
  control file upload restrictions.
- The `valueField.name` submission key ends with `.Files`.
- The initial values of `valueField.value`, `model.files` and
  `model.value` are `null`.
- The actual structure of uploaded file data has not yet been inspected.

#### 2.1.3 Number

##### Description

The Number element allows visitors to enter numerical values through
a form.

It provides configuration options for specifying the minimum value,
maximum value and step interval allowed for the input.

##### JSON Structure

The Number element has the following structure in the data received
from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "min": null,
    "max": null,
    "step": null,
    "value": null,
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Number",
    "templateId": "{E8D5A5A3-6430-4701-BAAD-1DB1947616CC}",
    "fieldTypeItemId": "{5B153FC0-FC3F-474F-8CB8-233FB1BEF292}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                 |
| -------------- | --------- | ----------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                    |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                    |
| `valueField`   | object    | Contains the field's submitted value and its corresponding HTML and submission identifiers.                 |
| `model`        | object    | Contains the numerical input configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the numerical value.      |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial numerical value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type      | Description                                                                |
| ----------------------- | -------------- | -------------------------------------------------------------------------- |
| `min`                   | number or null | Specifies the minimum permitted numerical value.                           |
| `max`                   | number or null | Specifies the maximum permitted numerical value.                           |
| `step`                  | number or null | Specifies the permitted increment between numerical values.                |
| `value`                 | number or null | Contains the initial numerical value of the element.                       |
| `validationDataModels`  | array          | Contains additional validation configuration. The observed array is empty. |
| `valueProviderSettings` | object         | Contains value provider configuration.                                     |
| `isTrackingEnabled`     | boolean        | Indicates whether tracking is enabled for the element.                     |
| `required`              | boolean        | Indicates whether the visitor must provide a value.                        |
| `allowSave`             | boolean        | Indicates whether the field value can be saved.                            |
| `title`                 | string         | Display label of the element.                                              |
| `labelCssClass`         | string         | CSS class associated with the element's label.                             |
| `labelCssClassSettings` | object         | Contains additional label CSS class configuration.                         |
| `conditionSettings`     | object         | Contains conditional configuration for the element.                        |
| `cssClassSettings`      | object         | Contains additional CSS class configuration.                               |
| `cssClass`              | string         | CSS class associated with the element.                                     |
| `itemId`                | string         | Unique Sitecore item identifier of the element.                            |
| `name`                  | string         | Internal name of the element in Sitecore.                                  |
| `templateId`            | string         | Identifier of the Sitecore template used by the element.                   |
| `fieldTypeItemId`       | string         | Identifier of the Sitecore field type represented by this element.         |

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Number element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `min`, `max` and `step` properties control numerical input restrictions.
- The initial values of `valueField.value` and `model.value` are `null`.
- The `valueField.name` submission key ends with `.Value`.
- The `validationDataModels` array is empty in the observed configuration.
- The populated numerical value and behaviour of the minimum, maximum
  and step restrictions have not yet been tested.

#### 2.1.4 Single-line Text

##### Description

The Single-line Text element allows visitors to enter a single line of
text through a form.

It supports configuration options for specifying the minimum and
maximum text length, placeholder text, default value and validation
settings.

##### JSON Structure

The Single-line Text element has the following structure in the data
received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "minLength": 0,
    "maxLength": 255,
    "placeholderText": "",
    "value": "",
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Single-Line Text",
    "templateId": "{0908030B-4564-42EA-A6FA-C7A5A2D921A8}",
    "fieldTypeItemId": "{4EE89EA7-CEFE-4C8E-8532-467EF64591FC}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                            |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------ |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                               |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.               |
| `valueField`   | object    | Contains the field's submitted value and its corresponding HTML and submission identifiers.            |
| `model`        | object    | Contains the text input configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the text value.           |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------ |
| `minLength`             | number    | Specifies the minimum permitted text length.                                               |
| `maxLength`             | number    | Specifies the maximum permitted text length.                                               |
| `placeholderText`       | string    | Contains the placeholder text displayed when the input is empty.                           |
| `value`                 | string    | Contains the initial or default value of the input. The observed value is an empty string. |
| `validationDataModels`  | array     | Contains additional validation configuration. The observed array is empty.                 |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                     |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                     |
| `required`              | boolean   | Indicates whether the visitor must provide a value.                                        |
| `allowSave`             | boolean   | Indicates whether the field value can be saved.                                            |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                       |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                             |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                         |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                        |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                               |
| `cssClass`              | string    | CSS class associated with the element.                                                     |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                            |
| `name`                  | string    | Internal name of the element in Sitecore.                                                  |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                   |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                         |

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Single-line Text element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `minLength` and `maxLength` properties define the permitted text length.
- The initial `model.value` is an empty string.
- The initial `valueField.value` is `null`.
- The `valueField.name` submission key ends with `.Value`.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{4EE89EA7-CEFE-4C8E-8532-467EF64591FC}`.

#### 2.1.5 Multiple-line Text

##### Description

The Multiple-line Text element allows visitors to enter longer text
content across multiple lines through a form.

It provides configuration options for specifying the number of
visible rows, minimum and maximum text length, placeholder text,
default value and validation settings.

##### JSON Structure

The Multiple-line Text element has the following structure in the
data received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "rows": 4,
    "minLength": 0,
    "maxLength": 512,
    "placeholderText": "",
    "value": "",
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Multiple-Line Text",
    "templateId": "{D8386D04-C1E3-4CD3-9227-9E9F86EF3C88}",
    "fieldTypeItemId": "{A296A1C1-0DA0-4493-A92E-B8191F43AEC6}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                |
| -------------- | --------- | ---------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                   |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                   |
| `valueField`   | object    | Contains the field's submitted value and its corresponding HTML and submission identifiers.                |
| `model`        | object    | Contains the multiline text configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the text value.           |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------ |
| `rows`                  | number    | Specifies the number of visible rows in the multiline text input.                          |
| `minLength`             | number    | Specifies the minimum permitted text length.                                               |
| `maxLength`             | number    | Specifies the maximum permitted text length.                                               |
| `placeholderText`       | string    | Contains the placeholder text displayed when the input is empty.                           |
| `value`                 | string    | Contains the initial or default value of the input. The observed value is an empty string. |
| `validationDataModels`  | array     | Contains additional validation configuration. The observed array is empty.                 |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                     |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                     |
| `required`              | boolean   | Indicates whether the visitor must provide a value.                                        |
| `allowSave`             | boolean   | Indicates whether the field value can be saved.                                            |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                       |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                             |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                         |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                        |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                               |
| `cssClass`              | string    | CSS class associated with the element.                                                     |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                            |
| `name`                  | string    | Internal name of the element in Sitecore.                                                  |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                   |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                         |

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Multiple-line Text element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `rows` property specifies the number of visible rows in the text area.
- The `minLength` and `maxLength` properties define the permitted text length.
- The observed default `rows` value is `4`.
- The observed default `maxLength` value is `512`.
- The initial `model.value` is an empty string.
- The initial `valueField.value` is `null`.
- The `valueField.name` submission key ends with `.Value`.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{A296A1C1-0DA0-4493-A92E-B8191F43AEC6}`.

#### 2.1.6 Email

##### Description

The Email element allows visitors to enter an email address through
a form.

It supports minimum and maximum text length, placeholder text,
default values and validation settings.

Sitecore provides an Email Validator by default, which validates
the entered value using a regular expression.

##### JSON Structure

The Email element has the following structure in the data received
from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "minLength": 0,
    "maxLength": 255,
    "placeholderText": "",
    "value": "",
    "validationDataModels": [
      {
        "itemId": "{9BAE3E9A-D89F-4F93-9577-68B5E9D44A38}",
        "name": "Email Validator",
        "displayName": "Email Validator",
        "modelType": "Sitecore.ExperienceForms.Mvc.Models.Validation.RegularExpressionValidation,Sitecore.ExperienceForms.Mvc",
        "message": "{0} contains an invalid email address.",
        "parameters": "{\"regularExpression\":\"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,17}$\"}"
      }
    ],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Email",
    "templateId": "{886ADEC1-ABF8-40E1-9926-D9189C4E8E1B}",
    "fieldTypeItemId": "{04C39CAC-8976-4910-BE0D-879ED3368429}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                             |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                |
| `valueField`   | object    | Contains the field's submitted value and its corresponding HTML and submission identifiers.             |
| `model`        | object    | Contains the email input configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the email value.          |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                                         |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| `minLength`             | number    | Specifies the minimum permitted text length.                                                                        |
| `maxLength`             | number    | Specifies the maximum permitted text length.                                                                        |
| `placeholderText`       | string    | Contains the placeholder text displayed when the input is empty.                                                    |
| `value`                 | string    | Contains the initial or default value of the input. The observed value is an empty string.                          |
| `validationDataModels`  | array     | Contains the validation configurations associated with the element. The observed array contains an Email Validator. |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                                              |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                                              |
| `required`              | boolean   | Indicates whether the visitor must provide a value.                                                                 |
| `allowSave`             | boolean   | Indicates whether the field value can be saved.                                                                     |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                                                |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                                                      |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                                                  |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                                                 |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                                                        |
| `cssClass`              | string    | CSS class associated with the element.                                                                              |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                                                     |
| `name`                  | string    | Internal name of the element in Sitecore.                                                                           |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                                            |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                                                  |

##### Validation Data Models

The `validationDataModels` property is an array containing validation
configurations associated with the element.

Each validation model contains the following properties:

| Property      | Data Type | Description                                                            |
| ------------- | --------- | ---------------------------------------------------------------------- |
| `itemId`      | string    | Identifier of the validation item in Sitecore.                         |
| `name`        | string    | Internal name of the validation model.                                 |
| `displayName` | string    | Display name of the validation model.                                  |
| `modelType`   | string    | Identifies the .NET validation model type used by Sitecore.            |
| `message`     | string    | Validation error message template.                                     |
| `parameters`  | string    | Contains additional validation parameters serialized as a JSON string. |

###### Email Validator

The observed Email Validator has the following configuration:

| Property      | Value                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| `name`        | `Email Validator`                                                                                         |
| `displayName` | `Email Validator`                                                                                         |
| `modelType`   | `Sitecore.ExperienceForms.Mvc.Models.Validation.RegularExpressionValidation,Sitecore.ExperienceForms.Mvc` |
| `message`     | `{0} contains an invalid email address.`                                                                  |

The `parameters` property contains the regular expression used by
the validator.

Its decoded JSON representation is:

```json
{
  "regularExpression": "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,17}$"
}
```

The regular expression defines the email address pattern used by
this validator.

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Email element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `validationDataModels` array contains an Email Validator by default.
- The Email Validator uses the `RegularExpressionValidation` model.
- Its `parameters` property is a JSON-encoded string, not a JSON object.
- The validation message is stored in the `message` property.
- The initial `model.value` is an empty string.
- The initial `valueField.value` is `null`.
- The `valueField.name` submission key ends with `.Value`.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{04C39CAC-8976-4910-BE0D-879ED3368429}`.

#### 2.1.7 Email Confirmation

##### Description

The Email Confirmation element allows visitors to enter an email
address and confirm it by entering the address again.

It provides configuration options for both the primary email input
and the confirmation input, including their labels and placeholder
texts.

It also includes email validation configuration through the
`validationDataModels` property.

##### JSON Structure

The Email Confirmation element has the following structure in the
data received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "confirmEmailLabel": "Confirm Email",
    "confirmEmailPlaceholder": "",
    "confirmEmail": null,
    "minLength": 0,
    "maxLength": 255,
    "placeholderText": "",
    "value": "",
    "validationDataModels": [
      {
        "itemId": "{9BAE3E9A-D89F-4F93-9577-68B5E9D44A38}",
        "name": "Email Validator",
        "displayName": "Email Validator",
        "modelType": "Sitecore.ExperienceForms.Mvc.Models.Validation.RegularExpressionValidation,Sitecore.ExperienceForms.Mvc",
        "message": "{0} contains an invalid email address.",
        "parameters": "{\"regularExpression\":\"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,17}$\"}"
      }
    ],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Email",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Email Confirmation",
    "templateId": "{D4F20409-34EA-41B0-B6C9-8337BB3C9C6C}",
    "fieldTypeItemId": "{72B22999-8509-49A1-BD0C-04D68A9131CD}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                                                 |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                                                    |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                                                    |
| `valueField`   | object    | Contains the primary email value and its corresponding HTML and submission identifiers.                                                     |
| `model`        | object    | Contains the primary email configuration, confirmation email configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the primary email value.  |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                  | Data Type | Description                                                                                                               |
| ------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| `confirmEmailLabel`       | string    | Label displayed for the confirmation email input.                                                                         |
| `confirmEmailPlaceholder` | string    | Placeholder text for the confirmation email input.                                                                        |
| `confirmEmail`            | null      | Initial confirmation email value. The observed value is `null`.                                                           |
| `minLength`               | number    | Specifies the minimum permitted email text length.                                                                        |
| `maxLength`               | number    | Specifies the maximum permitted email text length.                                                                        |
| `placeholderText`         | string    | Contains the placeholder text for the primary email input.                                                                |
| `value`                   | string    | Contains the initial or default value of the primary email input. The observed value is an empty string.                  |
| `validationDataModels`    | array     | Contains the validation configurations associated with the email element. The observed array contains an Email Validator. |
| `valueProviderSettings`   | object    | Contains value provider configuration.                                                                                    |
| `isTrackingEnabled`       | boolean   | Indicates whether tracking is enabled for the element.                                                                    |
| `required`                | boolean   | Indicates whether the visitor must provide a value.                                                                       |
| `allowSave`               | boolean   | Indicates whether the field value can be saved.                                                                           |
| `title`                   | string    | Display label of the primary email input.                                                                                 |
| `labelCssClass`           | string    | CSS class associated with the element's label.                                                                            |
| `labelCssClassSettings`   | object    | Contains additional label CSS class configuration.                                                                        |
| `conditionSettings`       | object    | Contains conditional configuration for the element.                                                                       |
| `cssClassSettings`        | object    | Contains additional CSS class configuration.                                                                              |
| `cssClass`                | string    | CSS class associated with the element.                                                                                    |
| `itemId`                  | string    | Unique Sitecore item identifier of the element.                                                                           |
| `name`                    | string    | Internal name of the element in Sitecore.                                                                                 |
| `templateId`              | string    | Identifier of the Sitecore template used by the element.                                                                  |
| `fieldTypeItemId`         | string    | Identifier of the Sitecore field type represented by this element.                                                        |

##### Validation Data Models

The `validationDataModels` property is an array containing the
validation configurations associated with the element.

Each validation model contains the following properties:

| Property      | Data Type | Description                                                            |
| ------------- | --------- | ---------------------------------------------------------------------- |
| `itemId`      | string    | Identifier of the validation item in Sitecore.                         |
| `name`        | string    | Internal name of the validation model.                                 |
| `displayName` | string    | Display name of the validation model.                                  |
| `modelType`   | string    | Identifies the .NET validation model type used by Sitecore.            |
| `message`     | string    | Validation error message template.                                     |
| `parameters`  | string    | Contains additional validation parameters serialized as a JSON string. |

###### Email Validator

The observed Email Validator uses the following configuration:

| Property      | Value                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| `name`        | `Email Validator`                                                                                         |
| `displayName` | `Email Validator`                                                                                         |
| `modelType`   | `Sitecore.ExperienceForms.Mvc.Models.Validation.RegularExpressionValidation,Sitecore.ExperienceForms.Mvc` |
| `message`     | `{0} contains an invalid email address.`                                                                  |

Its `parameters` property contains the regular expression used
for email validation.

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Email Confirmation element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- It contains three additional model properties:
  `confirmEmailLabel`, `confirmEmailPlaceholder` and `confirmEmail`.
- The primary email and confirmation email configurations are both
  represented inside the same `model` object.
- Only one `valueField` is present in the observed data.
- The initial `confirmEmail` value is `null`.
- The `validationDataModels` array contains an Email Validator.
- The observed validation model is a regular expression validator.
- The initial `model.value` is an empty string.
- The initial `valueField.value` is `null`.
- The element's field type is identified by
  `{72B22999-8509-49A1-BD0C-04D68A9131CD}`.
- A separate confirmation-matching validator was not observed in
  the supplied JSON. Its validation behaviour requires further testing.

#### 2.1.8 Telephone

##### Description

The Telephone element allows visitors to enter a telephone number
through a form.

It provides configuration options for specifying the minimum and
maximum text length, placeholder text, default value and validation
settings.

##### JSON Structure

The Telephone element has the following structure in the data
received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "minLength": 0,
    "maxLength": 255,
    "placeholderText": "",
    "value": "",
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Telephone",
    "templateId": "{0908030B-4564-42EA-A6FA-C7A5A2D921A8}",
    "fieldTypeItemId": "{DF74F55B-47E6-4D1C-92F8-B0D46A7B2704}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                 |
| -------------- | --------- | ----------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                    |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                    |
| `valueField`   | object    | Contains the field's submitted value and its corresponding HTML and submission identifiers.                 |
| `model`        | object    | Contains the telephone input configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the telephone value.      |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------ |
| `minLength`             | number    | Specifies the minimum permitted text length.                                               |
| `maxLength`             | number    | Specifies the maximum permitted text length.                                               |
| `placeholderText`       | string    | Contains the placeholder text displayed when the input is empty.                           |
| `value`                 | string    | Contains the initial or default value of the input. The observed value is an empty string. |
| `validationDataModels`  | array     | Contains additional validation configurations. The observed array is empty.                |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                     |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                     |
| `required`              | boolean   | Indicates whether the visitor must provide a value.                                        |
| `allowSave`             | boolean   | Indicates whether the field value can be saved.                                            |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                       |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                             |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                         |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                        |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                               |
| `cssClass`              | string    | CSS class associated with the element.                                                     |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                            |
| `name`                  | string    | Internal name of the element in Sitecore.                                                  |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                   |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                         |

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Telephone element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `minLength` and `maxLength` properties specify the permitted
  text length.
- The observed default `minLength` value is `0`.
- The observed default `maxLength` value is `255`.
- The `validationDataModels` array is empty in the observed configuration.
- No telephone-specific validation configuration was observed.
- The initial `model.value` is an empty string.
- The initial `valueField.value` is `null`.
- The `valueField.name` submission key ends with `.Value`.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{DF74F55B-47E6-4D1C-92F8-B0D46A7B2704}`.

#### 2.1.9 Checkbox

##### Description

The Checkbox element allows visitors to select or deselect a single
checkbox within a form.

It can be used to collect Boolean responses, such as accepting terms
and conditions, confirming an agreement or indicating a preference.

The element supports configuration options for its default value,
required validation, value providers, conditional behaviour and
styling.

##### JSON Structure

The Checkbox element has the following structure in the data
received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "value": false,
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Checkbox",
    "templateId": "{2F07293C-077F-456C-B715-FDB791ACB367}",
    "fieldTypeItemId": "{4DA85E8A-3B48-4BC6-9565-8C1F5F36DD1B}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                         |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                            |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                            |
| `valueField`   | object    | Contains the field's submitted value and its corresponding HTML and submission identifiers.                         |
| `model`        | object    | Contains the checkbox configuration, default value, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the checkbox value.       |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                        |
| ----------------------- | --------- | ---------------------------------------------------------------------------------- |
| `value`                 | boolean   | Contains the initial Boolean value of the checkbox. The observed value is `false`. |
| `validationDataModels`  | array     | Contains additional validation configurations. The observed array is empty.        |
| `valueProviderSettings` | object    | Contains value provider configuration.                                             |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                             |
| `required`              | boolean   | Indicates whether the visitor must satisfy the field's required validation.        |
| `allowSave`             | boolean   | Indicates whether the field value can be saved.                                    |
| `title`                 | string    | Display label of the checkbox. The observed default value is `Label`.              |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                     |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                 |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                       |
| `cssClass`              | string    | CSS class associated with the element.                                             |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                    |
| `name`                  | string    | Internal name of the element in Sitecore.                                          |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                           |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                 |

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Checkbox element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `model.value` property is a Boolean rather than a string.
- The observed initial `model.value` is `false`.
- The initial `valueField.value` is `null`.
- The `valueField.name` submission key ends with `.Value`.
- The `validationDataModels` array is empty in the observed configuration.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{4DA85E8A-3B48-4BC6-9565-8C1F5F36DD1B}`.
- The actual submitted representation of checked and unchecked
  values has not yet been inspected.

#### 2.1.10 Date

##### Description

The Date element allows visitors to enter or select a date through
a form.

It provides configuration options for specifying the date format,
minimum permitted date, maximum permitted date, default value and
validation settings.

##### JSON Structure

The Date element has the following structure in the data received
from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "dateFormat": "yyyy-MM-dd",
    "min": null,
    "max": null,
    "value": null,
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Date",
    "templateId": "{5AC7621E-9F18-4569-BCEC-F5BF8BA1F4D7}",
    "fieldTypeItemId": "{38137D30-7B2A-47D5-BBD8-133252C01B28}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                               |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                                  |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                                  |
| `valueField`   | object    | Contains the field's submitted value and its corresponding HTML and submission identifiers.                               |
| `model`        | object    | Contains the date input configuration, date restrictions, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the date value.           |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                         |
| ----------------------- | --------- | ----------------------------------------------------------------------------------- |
| `dateFormat`            | string    | Specifies the date format used by the element. The observed format is `yyyy-MM-dd`. |
| `min`                   | null      | Minimum permitted date boundary. The observed value is `null`.                      |
| `max`                   | null      | Maximum permitted date boundary. The observed value is `null`.                      |
| `value`                 | null      | Initial or default date value. The observed value is `null`.                        |
| `validationDataModels`  | array     | Contains additional validation configurations. The observed array is empty.         |
| `valueProviderSettings` | object    | Contains value provider configuration.                                              |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                              |
| `required`              | boolean   | Indicates whether the visitor must provide a value.                                 |
| `allowSave`             | boolean   | Indicates whether the field value can be saved.                                     |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                      |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                  |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                 |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                        |
| `cssClass`              | string    | CSS class associated with the element.                                              |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                     |
| `name`                  | string    | Internal name of the element in Sitecore.                                           |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                            |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                  |

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Date element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `dateFormat` property specifies the date format. The observed
  default value is `yyyy-MM-dd`.
- The `min` and `max` properties represent date boundaries.
  Their configured value representation has not yet been inspected.
- The initial `model.value` is `null`.
- The initial `valueField.value` is `null`.
- The `valueField.name` submission key ends with `.Value`.
- The `validationDataModels` array is empty in the observed configuration.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{38137D30-7B2A-47D5-BBD8-133252C01B28}`.

### 2.2 List Elements

#### 2.2.1 Dropdown List

##### Description

The Dropdown List element displays a collection of selectable options
in a dropdown menu.

Visitors can select one option from the available choices.

The element supports both static and dynamic option sources. Static
options are manually configured in Sitecore Forms, while dynamic
options can be populated using a configured data source.

It also supports displaying an empty option at the beginning of
the dropdown list.

##### JSON Structure

The Dropdown List element has the following structure in the data
received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "showEmptyItem": true,
    "value": null,
    "dataSource": "",
    "isDynamic": false,
    "displayFieldName": "__Display name",
    "valueFieldName": "Value",
    "items": [
      {
        "itemId": "{OPTION_ITEM_ID_1}",
        "selected": true,
        "text": "Option One",
        "value": "option-1"
      },
      {
        "itemId": "{OPTION_ITEM_ID_2}",
        "selected": false,
        "text": "Option Two",
        "value": "option-2"
      }
    ],
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Dropdown List",
    "templateId": "{9121D435-48B8-4649-9D13-03D680474FAD}",
    "fieldTypeItemId": "{E0CFADEE-1AC0-471D-A820-2E70D1547B4B}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                                  |
| -------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                                     |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                                     |
| `valueField`   | object    | Contains the selected option value and its corresponding HTML and submission identifiers.                                    |
| `model`        | object    | Contains the dropdown configuration, option source settings, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                                  |
| -------- | --------- | ------------------------------------------------------------ |
| `name`   | string    | Generated submission key for the selected dropdown option.   |
| `id`     | string    | Generated HTML identifier for the value field.               |
| `value`  | null      | Initial selected option value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                                                  |
| ----------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `showEmptyItem`         | boolean   | Indicates whether an empty option should be displayed in the dropdown list.                                                  |
| `value`                 | null      | Contains the initially selected option value. The observed value is `null`.                                                  |
| `dataSource`            | string    | Contains the configured data source for the dropdown options. The observed value is an empty string.                         |
| `isDynamic`             | boolean   | Indicates whether the dropdown options are populated dynamically.                                                            |
| `displayFieldName`      | string    | Specifies the field name used to obtain the display text for an option.                                                      |
| `valueFieldName`        | string    | Specifies the field name used to obtain the stored value for an option.                                                      |
| `items`                 | array     | Contains the available dropdown options. Each option has an item identifier, selection state, display text and stored value. |
| `validationDataModels`  | array     | Contains additional validation configurations. The observed array is empty.                                                  |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                                                       |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                                                       |
| `required`              | boolean   | Indicates whether the visitor must select an option.                                                                         |
| `allowSave`             | boolean   | Indicates whether the selected value can be saved.                                                                           |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                                                         |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                                                               |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                                                           |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                                                          |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                                                                 |
| `cssClass`              | string    | CSS class associated with the element.                                                                                       |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                                                              |
| `name`                  | string    | Internal name of the element in Sitecore.                                                                                    |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                                                     |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                                                           |

##### Items Array

The `items` property contains an array of selectable options
available in the dropdown list.

Each item in the array represents one option and contains the
following properties:

| Property   | Data Type | Description                                                                |
| ---------- | --------- | -------------------------------------------------------------------------- |
| `itemId`   | string    | Identifier associated with the option in Sitecore.                         |
| `selected` | boolean   | Indicates whether the option is configured as the default selected option. |
| `text`     | string    | Display text presented to the visitor in the dropdown list.                |
| `value`    | string    | Value associated with the option, used when the visitor selects it.        |

Example:

```json
{
  "itemId": "{OPTION_ITEM_ID}",
  "selected": true,
  "text": "Option One",
  "value": "option-1"
}
```

The `selected` property determines which option is selected by default
in the observed static dropdown configuration.

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Dropdown List element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `showEmptyItem` property controls whether an empty option is displayed.
- The `isDynamic` property indicates whether the options are populated dynamically.
- The `dataSource` property contains the configured option data source.
- The `displayFieldName` and `valueFieldName` properties identify
  which fields provide the displayed text and stored option value.
- The `items` array is empty in the observed default configuration.
- The actual structure of individual option objects has not yet been inspected.
- The initial `model.value` and `valueField.value` are both `null`.
- The `valueField.name` submission key ends with `.Value`.
- The element's field type is identified by
  `{E0CFADEE-1AC0-471D-A820-2E70D1547B4B}`.
- The items array contains the available dropdown options.
- Each option contains itemId, selected, text and value.
- The observed first option has selected: true, while the second option has selected: false.

#### 2.2.2 List Box

##### Description

The List Box element displays a collection of selectable options in
a visible list.

Visitors can select one or multiple options depending on the
`multipleSelection` configuration.

It supports both static and dynamic option sources. Static options
are manually configured in Sitecore Forms, while dynamic options
can be populated using a configured data source.

The element also provides configuration options for specifying
the number of visible rows and the fields used to retrieve option
display text and values.

##### JSON Structure

The List Box element has the following structure in the data received
from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "multipleSelection": false,
    "rows": 4,
    "value": null,
    "dataSource": "",
    "isDynamic": false,
    "displayFieldName": "__Display name",
    "valueFieldName": "Value",
    "items": [
      {
        "itemId": "{OPTION_ITEM_ID_1}",
        "selected": true,
        "text": "Option One",
        "value": "option-1"
      },
      {
        "itemId": "{OPTION_ITEM_ID_2}",
        "selected": false,
        "text": "Option Two",
        "value": "option-2"
      }
    ],
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "List Box",
    "templateId": "{81FE389A-FDC7-4ECA-A5A9-4BE3ACA0C69A}",
    "fieldTypeItemId": "{222A2121-D370-4C6F-80A3-03C930B718BF}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                                  |
| -------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                                     |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                                     |
| `valueField`   | object    | Contains the selected option value and its corresponding HTML and submission identifiers.                                    |
| `model`        | object    | Contains the list box configuration, option source settings, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                                           |
| -------- | --------- | --------------------------------------------------------------------- |
| `name`   | string    | Generated submission key for the selected list box option or options. |
| `id`     | string    | Generated HTML identifier for the value field.                        |
| `value`  | null      | Initial selected value. The observed value is `null`.                 |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                           |
| ----------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `multipleSelection`     | boolean   | Indicates whether visitors can select multiple options.                                               |
| `rows`                  | number    | Specifies the number of visible rows in the list box.                                                 |
| `value`                 | null      | Contains the initially selected option value or values. The observed value is `null`.                 |
| `dataSource`            | string    | Contains the configured data source for the available options. The observed value is an empty string. |
| `isDynamic`             | boolean   | Indicates whether the options are populated dynamically.                                              |
| `displayFieldName`      | string    | Specifies the field name used to obtain the display text for an option.                               |
| `valueFieldName`        | string    | Specifies the field name used to obtain the stored value for an option.                               |
| `items`                 | array     | Contains the available list box options.                                                              |
| `validationDataModels`  | array     | Contains additional validation configurations. The observed array is empty.                           |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                                |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                                |
| `required`              | boolean   | Indicates whether the visitor must select an option.                                                  |
| `allowSave`             | boolean   | Indicates whether the selected value or values can be saved.                                          |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                                  |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                                        |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                                    |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                                   |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                                          |
| `cssClass`              | string    | CSS class associated with the element.                                                                |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                                       |
| `name`                  | string    | Internal name of the element in Sitecore.                                                             |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                              |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                                    |

##### Items Array

The `items` property contains an array of selectable options available
in the list box.

Each item in the array contains the following properties:

| Property   | Data Type | Description                                                                |
| ---------- | --------- | -------------------------------------------------------------------------- |
| `itemId`   | string    | Identifier associated with the option in Sitecore.                         |
| `selected` | boolean   | Indicates whether the option is configured as the default selected option. |
| `text`     | string    | Display text presented to the visitor.                                     |
| `value`    | string    | Value associated with the option, used when the visitor selects it.        |

Example:

```json
{
  "itemId": "{OPTION_ITEM_ID}",
  "selected": true,
  "text": "Option One",
  "value": "option-1"
}
```

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The List Box element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `multipleSelection` property controls whether one or multiple
  options can be selected.
- The observed `multipleSelection` value is `false`.
- The `rows` property specifies the number of visible rows.
  Its observed value is `4`.
- The `items` array contains the available selectable options.
- Each option contains `itemId`, `selected`, `text` and `value`.
- The first option has `selected: true`, while the second option
  has `selected: false`.
- The `isDynamic` property is `false` in the observed configuration.
- The `dataSource` property is an empty string.
- The initial `model.value` and `valueField.value` are both `null`.
- The `valueField.name` submission key ends with `.Value`.
- The element's field type is identified by
  `{222A2121-D370-4C6F-80A3-03C930B718BF}`.
- The behaviour and submitted value representation when multiple
  selection is enabled have not yet been inspected.

#### 2.2.3 Checkbox List

##### Description

The Checkbox List element displays a collection of options, each
represented by an individual checkbox.

Visitors can select any number of available options, including
none, one or multiple choices.

It supports both static and dynamic option sources. Static options
are manually configured in Sitecore Forms, while dynamic options
can be populated using a configured data source.

Each option has its own display text, stored value and selection
state.

##### JSON Structure

The Checkbox List element has the following structure in the data
received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "value": null,
    "dataSource": "",
    "isDynamic": false,
    "displayFieldName": "__Display name",
    "valueFieldName": "Value",
    "items": [
      {
        "itemId": "{OPTION_ITEM_ID_1}",
        "selected": false,
        "text": "Option One",
        "value": "option-1"
      },
      {
        "itemId": "{OPTION_ITEM_ID_2}",
        "selected": false,
        "text": "Option Two",
        "value": "option-2"
      }
    ],
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Checkbox List",
    "templateId": "{5B672865-55D2-413E-B699-FDFC7E732CCF}",
    "fieldTypeItemId": "{D86A361A-D4FF-46B2-9E97-A37FC5B1FE1A}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                                       |
| -------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                                          |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                                          |
| `valueField`   | object    | Contains the selected option value or values and their corresponding HTML and submission identifiers.                             |
| `model`        | object    | Contains the checkbox list configuration, option source settings, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                                           |
| -------- | --------- | --------------------------------------------------------------------- |
| `name`   | string    | Generated submission key for the selected checkbox option or options. |
| `id`     | string    | Generated HTML identifier for the value field.                        |
| `value`  | null      | Initial submitted value. The observed value is `null`.                |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                           |
| ----------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `value`                 | null      | Contains the initially selected option value or values. The observed value is `null`.                 |
| `dataSource`            | string    | Contains the configured data source for the available options. The observed value is an empty string. |
| `isDynamic`             | boolean   | Indicates whether the options are populated dynamically.                                              |
| `displayFieldName`      | string    | Specifies the field name used to obtain the display text for an option.                               |
| `valueFieldName`        | string    | Specifies the field name used to obtain the stored value for an option.                               |
| `items`                 | array     | Contains the available checkbox options.                                                              |
| `validationDataModels`  | array     | Contains additional validation configurations. The observed array is empty.                           |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                                |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                                |
| `required`              | boolean   | Indicates whether the visitor must satisfy the field's required validation.                           |
| `allowSave`             | boolean   | Indicates whether the selected values can be saved.                                                   |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                                  |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                                        |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                                    |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                                   |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                                          |
| `cssClass`              | string    | CSS class associated with the element.                                                                |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                                       |
| `name`                  | string    | Internal name of the element in Sitecore.                                                             |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                              |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                                    |

##### Items Array

The `items` property contains an array of selectable checkbox options.

Each item in the array contains the following properties:

| Property   | Data Type | Description                                                              |
| ---------- | --------- | ------------------------------------------------------------------------ |
| `itemId`   | string    | Identifier associated with the option in Sitecore.                       |
| `selected` | boolean   | Indicates whether the option is marked as selected in the returned data. |
| `text`     | string    | Display text presented to the visitor alongside the checkbox.            |
| `value`    | string    | Value associated with the option, used when the visitor selects it.      |

Example:

```json
{
  "itemId": "{OPTION_ITEM_ID}",
  "selected": false,
  "text": "Option One",
  "value": "option-1"
}
```

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Checkbox List element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `items` array contains the available checkbox options.
- Each option contains `itemId`, `selected`, `text` and `value`.
- Both options have `selected: false` in the observed configuration.
- The Sitecore Forms editor does not expose a default-selection
  setting for the Checkbox List options in our inspected configuration.
- The `isDynamic` property is `false` in the observed configuration.
- The `dataSource` property is an empty string.
- The initial `model.value` and `valueField.value` are both `null`.
- The `valueField.name` submission key ends with `.Value`.
- The `validationDataModels` array is empty in the observed configuration.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{D86A361A-D4FF-46B2-9E97-A37FC5B1FE1A}`.
- The actual submitted representation of multiple selected options
  has not yet been inspected.

#### 2.2.4 Radio Button List

##### Description

The Radio Button List element displays a collection of options, each
represented by an individual radio button.

Visitors can select only one option from the available choices.

It supports both static and dynamic option sources. Static options
are manually configured in Sitecore Forms, while dynamic options
can be populated using a configured data source.

Each option has its own display text, stored value and selection
state. The element also allows one option to be configured as the
default selection.

##### JSON Structure

The Radio Button List element has the following structure in the
data received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "value": null,
    "dataSource": "",
    "isDynamic": false,
    "displayFieldName": "__Display name",
    "valueFieldName": "Value",
    "items": [
      {
        "itemId": "{OPTION_ITEM_ID_1}",
        "selected": true,
        "text": "Option One",
        "value": "option-1"
      },
      {
        "itemId": "{OPTION_ITEM_ID_2}",
        "selected": false,
        "text": "Option Two",
        "value": "option-2"
      }
    ],
    "validationDataModels": [],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": false,
    "allowSave": true,
    "title": "Label",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Radio Button List",
    "templateId": "{5B672865-55D2-413E-B699-FDFC7E732CCF}",
    "fieldTypeItemId": "{EDBD38A8-1AE9-42EC-8CCD-F5B0E2998B4F}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                                           |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                                              |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                                              |
| `valueField`   | object    | Contains the selected option value and its corresponding HTML and submission identifiers.                                             |
| `model`        | object    | Contains the radio button list configuration, option source settings, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                                    |
| -------- | --------- | -------------------------------------------------------------- |
| `name`   | string    | Generated submission key for the selected radio button option. |
| `id`     | string    | Generated HTML identifier for the value field.                 |
| `value`  | null      | Initial submitted value. The observed value is `null`.         |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                           |
| ----------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `value`                 | null      | Contains the initially selected option value. The observed value is `null`.                           |
| `dataSource`            | string    | Contains the configured data source for the available options. The observed value is an empty string. |
| `isDynamic`             | boolean   | Indicates whether the options are populated dynamically.                                              |
| `displayFieldName`      | string    | Specifies the field name used to obtain the display text for an option.                               |
| `valueFieldName`        | string    | Specifies the field name used to obtain the stored value for an option.                               |
| `items`                 | array     | Contains the available radio button options.                                                          |
| `validationDataModels`  | array     | Contains additional validation configurations. The observed array is empty.                           |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                                |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                                |
| `required`              | boolean   | Indicates whether the visitor must select an option.                                                  |
| `allowSave`             | boolean   | Indicates whether the selected value can be saved.                                                    |
| `title`                 | string    | Display label of the element. The observed default value is `Label`.                                  |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                                        |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                                    |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                                   |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                                          |
| `cssClass`              | string    | CSS class associated with the element.                                                                |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                                       |
| `name`                  | string    | Internal name of the element in Sitecore.                                                             |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                              |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                                    |

##### Items Array

The `items` property contains an array of available radio button options.

Each item in the array contains the following properties:

| Property   | Data Type | Description                                                                |
| ---------- | --------- | -------------------------------------------------------------------------- |
| `itemId`   | string    | Identifier associated with the option in Sitecore.                         |
| `selected` | boolean   | Indicates whether the option is configured as the default selected option. |
| `text`     | string    | Display text presented to the visitor alongside the radio button.          |
| `value`    | string    | Value associated with the option, used when the visitor selects it.        |

Example:

```json
{
  "itemId": "{OPTION_ITEM_ID}",
  "selected": true,
  "text": "Option One",
  "value": "option-1"
}
```

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Radio Button List element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `items` array contains the available radio button options.
- Each option contains `itemId`, `selected`, `text` and `value`.
- The `selected` property indicates the default selection state of an individual option.
- Option One has `selected: true`, while Option Two has `selected: false`.
- The Sitecore Forms editor provides an option to configure a default selection.
- The `isDynamic` property is `false` in the observed configuration.
- The `dataSource` property is an empty string.
- The initial `model.value` and `valueField.value` are both `null`.
- The `valueField.name` submission key ends with `.Value`.
- The `validationDataModels` array is empty in the observed configuration.
- The observed default `required` value is `false`.
- The element's field type is identified by
  `{EDBD38A8-1AE9-42EC-8CCD-F5B0E2998B4F}`.
- The actual submitted value after selecting an option has not yet been inspected.

### 2.3 Security Elements

#### 2.3.1 Password

##### Description

The Password element allows visitors to enter a password through
a password input field.

It provides configuration options for specifying the minimum and
maximum password length, placeholder text, default value and
validation settings.

Sitecore provides a String Length Validator by default, which
validates the length of the entered password.

##### JSON Structure

The Password element has the following structure in the data
received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "minLength": 6,
    "maxLength": 255,
    "placeholderText": "",
    "value": "",
    "validationDataModels": [
      {
        "itemId": "{83E96D09-11C8-4132-8A8A-76D8DB8208D6}",
        "name": "String Length Validator",
        "displayName": "String Length Validator",
        "modelType": "Sitecore.ExperienceForms.Mvc.Models.Validation.StringLengthValidation,Sitecore.ExperienceForms.Mvc",
        "message": "{0} must have at least {1} and no more than {2} characters.",
        "parameters": ""
      }
    ],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": true,
    "allowSave": false,
    "title": "Password",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Password",
    "templateId": "{05D71800-56BE-4A53-AFAB-3819DA817A4A}",
    "fieldTypeItemId": "{668A1C37-9D6B-483B-B7C1-340C92D04BA4}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                          |
| -------------- | --------- | ---------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                             |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.             |
| `valueField`   | object    | Contains the password value and its corresponding HTML and submission identifiers.                   |
| `model`        | object    | Contains the password configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated submission key for the password value.       |
| `id`     | string    | Generated HTML identifier for the value field.         |
| `value`  | null      | Initial submitted value. The observed value is `null`. |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                | Data Type | Description                                                                                                                |
| ----------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------- |
| `minLength`             | number    | Specifies the minimum permitted password length.                                                                           |
| `maxLength`             | number    | Specifies the maximum permitted password length.                                                                           |
| `placeholderText`       | string    | Contains the placeholder text displayed when the input is empty.                                                           |
| `value`                 | string    | Contains the initial or default password value. The observed value is an empty string.                                     |
| `validationDataModels`  | array     | Contains the validation configurations associated with the element. The observed array contains a String Length Validator. |
| `valueProviderSettings` | object    | Contains value provider configuration.                                                                                     |
| `isTrackingEnabled`     | boolean   | Indicates whether tracking is enabled for the element.                                                                     |
| `required`              | boolean   | Indicates whether the visitor must provide a password.                                                                     |
| `allowSave`             | boolean   | Indicates whether the field value is allowed to be saved. The observed value is `false`.                                   |
| `title`                 | string    | Display label of the element. The observed value is `Password`.                                                            |
| `labelCssClass`         | string    | CSS class associated with the element's label.                                                                             |
| `labelCssClassSettings` | object    | Contains additional label CSS class configuration.                                                                         |
| `conditionSettings`     | object    | Contains conditional configuration for the element.                                                                        |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                                                               |
| `cssClass`              | string    | CSS class associated with the element.                                                                                     |
| `itemId`                | string    | Unique Sitecore item identifier of the element.                                                                            |
| `name`                  | string    | Internal name of the element in Sitecore.                                                                                  |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                                                                   |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                                                         |

##### Validation Data Models

The `validationDataModels` property is an array containing validation
configurations associated with the element.

Each validation model contains the following properties:

| Property      | Data Type | Description                                                                       |
| ------------- | --------- | --------------------------------------------------------------------------------- |
| `itemId`      | string    | Identifier of the validation item in Sitecore.                                    |
| `name`        | string    | Internal name of the validation model.                                            |
| `displayName` | string    | Display name of the validation model.                                             |
| `modelType`   | string    | Identifies the .NET validation model type used by Sitecore.                       |
| `message`     | string    | Validation error message template.                                                |
| `parameters`  | string    | Contains additional validation parameters. The observed value is an empty string. |

###### String Length Validator

The observed Password element contains a String Length Validator
with the following configuration:

| Property      | Value                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `name`        | `String Length Validator`                                                                            |
| `displayName` | `String Length Validator`                                                                            |
| `modelType`   | `Sitecore.ExperienceForms.Mvc.Models.Validation.StringLengthValidation,Sitecore.ExperienceForms.Mvc` |
| `message`     | `{0} must have at least {1} and no more than {2} characters.`                                        |
| `parameters`  | Empty string                                                                                         |

The validator checks the permitted password length using the
minimum and maximum length configuration.

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Password element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- The `minLength` and `maxLength` properties specify the permitted
  password length.
- The observed default `minLength` value is `6`.
- The observed default `maxLength` value is `255`.
- The `validationDataModels` array contains a String Length Validator.
- The validator uses the `StringLengthValidation` model.
- The `required` property is `true` in the observed configuration.
- The `allowSave` property is `false` in the observed configuration.
- The initial `model.value` is an empty string.
- The initial `valueField.value` is `null`.
- The `valueField.name` submission key ends with `.Value`.
- The element's field type is identified by
  `{668A1C37-9D6B-483B-B7C1-340C92D04BA4}`.

#### 2.3.2 Password Confirmation

##### Description

The Password Confirmation element allows visitors to enter a password
and confirm it by entering the password again.

It provides configuration options for both the primary password
input and the confirmation input, including their labels and
placeholder texts.

It also includes password length restrictions and validation
configuration through the `validationDataModels` property.

##### JSON Structure

The Password Confirmation element has the following structure in
the data received from Sitecore:

```json
{
  "indexField": {
    "name": "fxb.FORM_ID.Fields.Index",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "fieldIdField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].ItemId",
    "id": "GENERATED_HTML_ID",
    "value": "FIELD_ITEM_ID"
  },
  "valueField": {
    "name": "fxb.FORM_ID.Fields[FIELD_ITEM_ID].Value",
    "id": "GENERATED_HTML_ID",
    "value": null
  },
  "model": {
    "confirmPasswordLabel": "Confirm password",
    "confirmPasswordPlaceholder": "",
    "confirmPassword": null,
    "minLength": 6,
    "maxLength": 255,
    "placeholderText": "",
    "value": "",
    "validationDataModels": [
      {
        "itemId": "{83E96D09-11C8-4132-8A8A-76D8DB8208D6}",
        "name": "String Length Validator",
        "displayName": "String Length Validator",
        "modelType": "Sitecore.ExperienceForms.Mvc.Models.Validation.StringLengthValidation,Sitecore.ExperienceForms.Mvc",
        "message": "{0} must have at least {1} and no more than {2} characters.",
        "parameters": ""
      }
    ],
    "valueProviderSettings": {
      "valueProviderItemId": "",
      "parameters": ""
    },
    "isTrackingEnabled": true,
    "required": true,
    "allowSave": false,
    "title": "Password",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "FIELD_ITEM_ID",
    "name": "Password Confirmation",
    "templateId": "{52FEC879-7D8D-46D3-BBB2-131293957709}",
    "fieldTypeItemId": "{6293530F-36A1-4CA6-A2E6-C59C9343F096}"
  }
}
```

##### Top-Level Properties

| Property       | Data Type | Description                                                                                                                                       |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the field's position-related identifier used by Sitecore Forms.                                                                          |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the field and its corresponding form field key.                                                          |
| `valueField`   | object    | Contains the primary password value and its corresponding HTML and submission identifiers.                                                        |
| `model`        | object    | Contains the primary password configuration, confirmation password configuration, validation settings, styling settings and Sitecore identifiers. |

##### Index Field

The `indexField` object contains the following properties:

| Property | Data Type | Description                                            |
| -------- | --------- | ------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the field index. |
| `id`     | string    | Generated HTML identifier for the index field.         |
| `value`  | string    | Identifier of the Sitecore form element.               |

##### Field ID Field

The `fieldIdField` object contains the following properties:

| Property | Data Type | Description                                                         |
| -------- | --------- | ------------------------------------------------------------------- |
| `name`   | string    | Generated form field name identifying the field's Sitecore item ID. |
| `id`     | string    | Generated HTML identifier for the field ID input.                   |
| `value`  | string    | Sitecore item identifier of the element.                            |

##### Value Field

The `valueField` object contains the following properties:

| Property | Data Type | Description                                              |
| -------- | --------- | -------------------------------------------------------- |
| `name`   | string    | Generated submission key for the primary password value. |
| `id`     | string    | Generated HTML identifier for the value field.           |
| `value`  | null      | Initial submitted value. The observed value is `null`.   |

The generated submission key ends with `.Value`.

##### Model Properties

| Property                     | Data Type | Description                                                                                                                |
| ---------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------- |
| `confirmPasswordLabel`       | string    | Label displayed for the confirmation password input.                                                                       |
| `confirmPasswordPlaceholder` | string    | Placeholder text for the confirmation password input.                                                                      |
| `confirmPassword`            | null      | Initial confirmation password value. The observed value is `null`.                                                         |
| `minLength`                  | number    | Specifies the minimum permitted password length.                                                                           |
| `maxLength`                  | number    | Specifies the maximum permitted password length.                                                                           |
| `placeholderText`            | string    | Contains the placeholder text for the primary password input.                                                              |
| `value`                      | string    | Contains the initial or default value of the primary password input. The observed value is an empty string.                |
| `validationDataModels`       | array     | Contains the validation configurations associated with the element. The observed array contains a String Length Validator. |
| `valueProviderSettings`      | object    | Contains value provider configuration.                                                                                     |
| `isTrackingEnabled`          | boolean   | Indicates whether tracking is enabled for the element.                                                                     |
| `required`                   | boolean   | Indicates whether the visitor must provide a password.                                                                     |
| `allowSave`                  | boolean   | Indicates whether the field value is allowed to be saved. The observed value is `false`.                                   |
| `title`                      | string    | Display label of the primary password input. The observed value is `Password`.                                             |
| `labelCssClass`              | string    | CSS class associated with the element's label.                                                                             |
| `labelCssClassSettings`      | object    | Contains additional label CSS class configuration.                                                                         |
| `conditionSettings`          | object    | Contains conditional configuration for the element.                                                                        |
| `cssClassSettings`           | object    | Contains additional CSS class configuration.                                                                               |
| `cssClass`                   | string    | CSS class associated with the element.                                                                                     |
| `itemId`                     | string    | Unique Sitecore item identifier of the element.                                                                            |
| `name`                       | string    | Internal name of the element in Sitecore.                                                                                  |
| `templateId`                 | string    | Identifier of the Sitecore template used by the element.                                                                   |
| `fieldTypeItemId`            | string    | Identifier of the Sitecore field type represented by this element.                                                         |

##### Validation Data Models

The `validationDataModels` property is an array containing validation
configurations associated with the element.

Each validation model contains the following properties:

| Property      | Data Type | Description                                                                       |
| ------------- | --------- | --------------------------------------------------------------------------------- |
| `itemId`      | string    | Identifier of the validation item in Sitecore.                                    |
| `name`        | string    | Internal name of the validation model.                                            |
| `displayName` | string    | Display name of the validation model.                                             |
| `modelType`   | string    | Identifies the .NET validation model type used by Sitecore.                       |
| `message`     | string    | Validation error message template.                                                |
| `parameters`  | string    | Contains additional validation parameters. The observed value is an empty string. |

###### String Length Validator

The observed Password Confirmation element contains a String Length
Validator with the following configuration:

| Property      | Value                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `name`        | `String Length Validator`                                                                            |
| `displayName` | `String Length Validator`                                                                            |
| `modelType`   | `Sitecore.ExperienceForms.Mvc.Models.Validation.StringLengthValidation,Sitecore.ExperienceForms.Mvc` |
| `message`     | `{0} must have at least {1} and no more than {2} characters.`                                        |
| `parameters`  | Empty string                                                                                         |

The validator uses the password length configuration to validate
the entered password.

##### Value Provider Settings

The `valueProviderSettings` object contains the following properties:

| Property              | Data Type | Description                                               |
| --------------------- | --------- | --------------------------------------------------------- |
| `valueProviderItemId` | string    | Identifier of the configured value provider.              |
| `parameters`          | string    | Additional parameters associated with the value provider. |

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                            |
| ------------------ | --------- | ------------------------------------------------------ |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                  |
| `cssClass`         | string    | Contains the selected CSS class.                       |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the element's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the element. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Password Confirmation element contains four top-level properties:
  `indexField`, `fieldIdField`, `valueField` and `model`.
- It contains three additional model properties:
  `confirmPasswordLabel`, `confirmPasswordPlaceholder` and `confirmPassword`.
- The primary password and confirmation password configurations
  are represented inside the same `model` object.
- Only one `valueField` is present in the observed data.
- The initial `confirmPassword` value is `null`.
- The `validationDataModels` array contains a String Length Validator.
- The observed minimum password length is `6`.
- The observed maximum password length is `255`.
- The `required` property is `true` in the observed configuration.
- The `allowSave` property is `false` in the observed configuration.
- The initial `model.value` is an empty string.
- The initial `valueField.value` is `null`.
- A separate confirmation-matching validator was not observed in
  the supplied JSON.
- The element's field type is identified by
  `{6293530F-36A1-4CA6-A2E6-C59C9343F096}`.

### 2.4 Structure Elements

#### 2.4.1 Section

##### Description

The Section element is used to group related form elements into
logical sections.

It helps organize the form layout by allowing multiple form elements
to be placed inside a single section.

Unlike regular input elements, a Section does not collect values
directly from visitors.

A Section can contain other form elements, which are represented
as nested objects inside its `fields` property.

##### JSON Structure

The Section element has the following structure when it contains
child elements:

```json
{
  "fields": [
    {
      "indexField": {
        "name": "fxb.FORM_ID.Fields.Index",
        "id": "GENERATED_HTML_ID",
        "value": "CHILD_FIELD_ID"
      },
      "fieldIdField": {
        "name": "fxb.FORM_ID.Fields[CHILD_FIELD_ID].ItemId",
        "id": "GENERATED_HTML_ID",
        "value": "CHILD_FIELD_ID"
      },
      "valueField": {
        "name": "fxb.FORM_ID.Fields[CHILD_FIELD_ID].Value",
        "id": "GENERATED_HTML_ID",
        "value": null
      },
      "model": {
        "minLength": 0,
        "maxLength": 255,
        "placeholderText": "",
        "value": "",
        "validationDataModels": [],
        "valueProviderSettings": {
          "valueProviderItemId": "",
          "parameters": ""
        },
        "isTrackingEnabled": true,
        "required": false,
        "allowSave": true,
        "title": "Label",
        "labelCssClass": "",
        "labelCssClassSettings": {
          "manualCssClasses": "",
          "cssClassOptions": [],
          "cssClass": ""
        },
        "conditionSettings": {
          "fieldKey": "CONDITION_FIELD_KEY",
          "fieldConditions": []
        },
        "cssClassSettings": {
          "manualCssClasses": "",
          "cssClassOptions": [],
          "cssClass": ""
        },
        "cssClass": "",
        "itemId": "CHILD_FIELD_ID",
        "name": "Single-Line Text(2)",
        "templateId": "{0908030B-4564-42EA-A6FA-C7A5A2D921A8}",
        "fieldTypeItemId": "{4EE89EA7-CEFE-4C8E-8532-467EF64591FC}"
      }
    },
    {
      "indexField": {
        "name": "fxb.FORM_ID.Fields.Index",
        "id": "GENERATED_HTML_ID",
        "value": "CHILD_FIELD_ID"
      },
      "fieldIdField": {
        "name": "fxb.FORM_ID.Fields[CHILD_FIELD_ID].ItemId",
        "id": "GENERATED_HTML_ID",
        "value": "CHILD_FIELD_ID"
      },
      "valueField": {
        "name": "fxb.FORM_ID.Fields[CHILD_FIELD_ID].Value",
        "id": "GENERATED_HTML_ID",
        "value": null
      },
      "model": {
        "min": null,
        "max": null,
        "step": null,
        "value": null,
        "validationDataModels": [],
        "valueProviderSettings": {
          "valueProviderItemId": "",
          "parameters": ""
        },
        "isTrackingEnabled": true,
        "required": false,
        "allowSave": true,
        "title": "Label",
        "labelCssClass": "",
        "labelCssClassSettings": {
          "manualCssClasses": "",
          "cssClassOptions": [],
          "cssClass": ""
        },
        "conditionSettings": {
          "fieldKey": "CONDITION_FIELD_KEY",
          "fieldConditions": []
        },
        "cssClassSettings": {
          "manualCssClasses": "",
          "cssClassOptions": [],
          "cssClass": ""
        },
        "cssClass": "",
        "itemId": "CHILD_FIELD_ID",
        "name": "Number(2)",
        "templateId": "{E8D5A5A3-6430-4701-BAAD-1DB1947616CC}",
        "fieldTypeItemId": "{5B153FC0-FC3F-474F-8CB8-233FB1BEF292}"
      }
    }
  ],
  "model": {
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "SECTION_ITEM_ID",
    "name": "Section",
    "templateId": "{8CDDB194-F456-4A75-89B7-346F8F39F95C}",
    "fieldTypeItemId": "{447AA745-6D29-4B65-A5A3-8173AA8AF548}"
  }
}
```

##### Top-Level Properties

| Property | Data Type | Description                                                                                                                |
| -------- | --------- | -------------------------------------------------------------------------------------------------------------------------- |
| `fields` | array     | Contains the form elements placed inside the Section. This property was present when the Section contained child elements. |
| `model`  | object    | Contains the Section configuration, conditional settings, styling settings and Sitecore identifiers.                       |

##### Fields Array

The `fields` property contains an array of elements placed inside
the Section.

Each element in the array represents a child form element and
contains its own data structure.

The structure of each child element depends on its element type.

The observed Section contained two child elements:

- Single-line Text
- Number

Each of these child elements contained the following properties:

| Property       | Data Type | Description                                                                 |
| -------------- | --------- | --------------------------------------------------------------------------- |
| `indexField`   | object    | Contains the position-related identifier of the child element.              |
| `fieldIdField` | object    | Contains the Sitecore item identifier of the child element.                 |
| `valueField`   | object    | Contains the child element's submitted value and corresponding identifiers. |
| `model`        | object    | Contains the configuration and Sitecore identifiers of the child element.   |

The child elements retain their respective element-specific
model configurations.

For example, the Single-line Text child contains text configuration
properties, whereas the Number child contains numerical configuration
properties such as `min`, `max` and `step`.

##### Model Properties

The Section's `model` object contains the following properties:

| Property            | Data Type | Description                                                        |
| ------------------- | --------- | ------------------------------------------------------------------ |
| `conditionSettings` | object    | Contains conditional configuration associated with the Section.    |
| `cssClassSettings`  | object    | Contains available and manually configured CSS class settings.     |
| `cssClass`          | string    | Contains the CSS class associated with the Section.                |
| `itemId`            | string    | Unique Sitecore item identifier of the Section.                    |
| `name`              | string    | Internal name of the element in Sitecore.                          |
| `templateId`        | string    | Identifier of the Sitecore template used by the element.           |
| `fieldTypeItemId`   | string    | Identifier of the Sitecore field type represented by this element. |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                      |
| ----------------- | --------- | -------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the Section's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the Section. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Section contains a `model` object.
- When the Section contains child elements, the returned object
  also includes a `fields` array.
- In the observed empty Section, the `fields` property was absent.
- The `fields` array contains the child elements nested inside the Section.
- Each child element retains its own element-specific data structure.
- The observed child elements were Single-line Text and Number.
- The child elements contained `indexField`, `fieldIdField`,
  `valueField` and `model`.
- The Section itself does not contain these three input-related
  properties.
- The Section's own model contains conditional and CSS class settings.
- The element's field type is identified by
  `{447AA745-6D29-4B65-A5A3-8173AA8AF548}`.

#### 2.4.3 Submit Button

##### Description

The Submit Button element is used to submit forms, navigate between
form pages and execute configured submit actions.

It supports three navigation steps:

- Submit: Submits the form.
- Next: Moves the visitor to the next page.
- Previous: Moves the visitor to the previous page.

Multiple submit actions can be assigned to a single Submit Button.
These actions determine what operations are performed when the button
is clicked.

##### JSON Structure

The Submit Button element has the following structure in the data
received from Sitecore:

```json
{
  "navigationButtonsField": {
    "name": "fxb.FORM_ID.NavigationButtons",
    "id": null,
    "value": "BUTTON_ITEM_ID"
  },
  "navigationStepField": {
    "name": "fxb.FORM_ID.BUTTON_ITEM_ID",
    "id": null,
    "value": "0"
  },
  "buttonField": {
    "name": "fxb.FORM_ID.BUTTON_ITEM_ID",
    "id": "GENERATED_HTML_ID",
    "value": "Submit Button"
  },
  "model": {
    "navigationStep": 0,
    "submitActions": [
      {
        "itemId": "{3EDA7BDE-B100-49E7-AE66-C65920BF28CB}",
        "name": "Save Data",
        "submitActionId": "{0C61EAB3-A61E-47B8-AE0B-B6EBA0D6EB1B}",
        "parameters": "",
        "description": ""
      }
    ],
    "title": "Text",
    "labelCssClass": "",
    "labelCssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "conditionSettings": {
      "fieldKey": "CONDITION_FIELD_KEY",
      "fieldConditions": []
    },
    "cssClassSettings": {
      "manualCssClasses": "",
      "cssClassOptions": [],
      "cssClass": ""
    },
    "cssClass": "",
    "itemId": "BUTTON_ITEM_ID",
    "name": "Submit Button",
    "templateId": "{94A46D66-B1B8-405D-AAE4-7B5A9CD61C5E}",
    "fieldTypeItemId": "{7CE25CAB-EF3A-4F73-AB13-D33BDC1E4EE2}"
  }
}
```

##### Top-Level Properties

| Property                 | Data Type | Description                                                                                       |
| ------------------------ | --------- | ------------------------------------------------------------------------------------------------- |
| `navigationButtonsField` | object    | Contains the form field information used to identify the navigation button.                       |
| `navigationStepField`    | object    | Contains the field information representing the button's navigation step.                         |
| `buttonField`            | object    | Contains the button's generated HTML identifier and its displayed value.                          |
| `model`                  | object    | Contains the navigation configuration, submit actions, styling settings and Sitecore identifiers. |

##### Navigation Buttons Field

The `navigationButtonsField` object contains the following properties:

| Property | Data Type | Description                                                              |
| -------- | --------- | ------------------------------------------------------------------------ |
| `name`   | string    | Generated form field name identifying the navigation buttons collection. |
| `id`     | null      | The observed value is `null`.                                            |
| `value`  | string    | Identifier of the Submit Button element.                                 |

##### Navigation Step Field

The `navigationStepField` object contains the following properties:

| Property | Data Type | Description                                                                   |
| -------- | --------- | ----------------------------------------------------------------------------- |
| `name`   | string    | Generated form field name associated with the button's navigation step.       |
| `id`     | null      | The observed value is `null`.                                                 |
| `value`  | string    | Numeric navigation step represented as a string. The observed value is `"0"`. |

##### Navigation Step Values

The `navigationStep` property determines the navigation behaviour
associated with the Submit Button.

The following values have been observed:

| Navigation Step | `navigationStepField.value` | `model.navigationStep` |
| --------------- | --------------------------- | ---------------------- |
| Submit          | `"0"`                       | `0`                    |
| Next            | `"1"`                       | `1`                    |
| Previous        | Not yet inspected           | Not yet inspected      |

The navigation step is represented as a string in
`navigationStepField.value` and as a number in
`model.navigationStep`.

##### Button Field

The `buttonField` object contains the following properties:

| Property | Data Type | Description                                           |
| -------- | --------- | ----------------------------------------------------- |
| `name`   | string    | Generated form field name associated with the button. |
| `id`     | string    | Generated HTML identifier for the button.             |
| `value`  | string    | Button label. The observed value is `Submit Button`.  |

##### Model Properties

| Property                | Data Type | Description                                                                           |
| ----------------------- | --------- | ------------------------------------------------------------------------------------- |
| `navigationStep`        | number    | Numeric value representing the configured navigation step. The observed value is `0`. |
| `submitActions`         | array     | Contains the submit actions configured for the button.                                |
| `title`                 | string    | Contains the title associated with the button model. The observed value is `Text`.    |
| `labelCssClass`         | string    | CSS class associated with the button label.                                           |
| `labelCssClassSettings` | object    | Contains additional button label CSS class configuration.                             |
| `conditionSettings`     | object    | Contains conditional configuration for the button.                                    |
| `cssClassSettings`      | object    | Contains additional CSS class configuration.                                          |
| `cssClass`              | string    | CSS class associated with the button.                                                 |
| `itemId`                | string    | Unique Sitecore item identifier of the button.                                        |
| `name`                  | string    | Internal name of the element in Sitecore.                                             |
| `templateId`            | string    | Identifier of the Sitecore template used by the element.                              |
| `fieldTypeItemId`       | string    | Identifier of the Sitecore field type represented by this element.                    |

##### Submit Actions Array

The `submitActions` property contains an array of actions configured
for the Submit Button.

Each action represents an operation that Sitecore executes when
the button is clicked.

Each submit action contains the following properties:

| Property         | Data Type | Description                                                          |
| ---------------- | --------- | -------------------------------------------------------------------- |
| `itemId`         | string    | Sitecore item identifier included with the configured submit action. |
| `name`           | string    | Name of the submit action.                                           |
| `submitActionId` | string    | Identifier associated with the submit action definition.             |
| `parameters`     | string    | Contains additional configuration parameters for the submit action.  |
| `description`    | string    | Description associated with the submit action.                       |

###### Save Data Action

The observed Submit Button contains one configured submit action:

| Property      | Value        |
| ------------- | ------------ |
| `name`        | `Save Data`  |
| `parameters`  | Empty string |
| `description` | Empty string |

The Save Data action saves the submitted form data to the Sitecore
Forms database.

##### Label CSS Class Settings

The `labelCssClassSettings` object contains the following properties:

| Property           | Data Type | Description                                                   |
| ------------------ | --------- | ------------------------------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes for the button label. |
| `cssClassOptions`  | array     | Contains available CSS class options.                         |
| `cssClass`         | string    | Contains the selected CSS class.                              |

##### Condition Settings

The `conditionSettings` object contains the following properties:

| Property          | Data Type | Description                                                                     |
| ----------------- | --------- | ------------------------------------------------------------------------------- |
| `fieldKey`        | string    | Identifier associated with the button's conditional configuration.              |
| `fieldConditions` | array     | Contains the conditions configured for the button. The observed array is empty. |

##### CSS Class Settings

The `cssClassSettings` object contains the following properties:

| Property           | Data Type | Description                              |
| ------------------ | --------- | ---------------------------------------- |
| `manualCssClasses` | string    | Contains manually specified CSS classes. |
| `cssClassOptions`  | array     | Contains available CSS class options.    |
| `cssClass`         | string    | Contains the selected CSS class.         |

##### Structure Notes

- The Submit Button contains four top-level properties:
  `navigationButtonsField`, `navigationStepField`, `buttonField`
  and `model`.
- It does not contain `indexField`, `fieldIdField` or `valueField`.
- The `navigationButtonsField.value` contains the button's item identifier.
- The `navigationStepField.value` is represented as a string.
- The `model.navigationStep` is represented as a number.
- Both navigation-related properties contain the observed value `0`.
- The `buttonField.value` contains the observed button label
  `Submit Button`.
- The `model.title` has the observed value `Text`.
- The `submitActions` property is an array and can contain multiple
  configured submit actions.
- The observed submit action is Save Data.
- The order of multiple submit actions is important because certain
  actions, such as redirects, can prevent subsequent actions from
  executing.
- The element's field type is identified by
  `{7CE25CAB-EF3A-4F73-AB13-D33BDC1E4EE2}`.
