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

This section documents the data structures returned by Sitecore Forms
for each built-in form element.

Each form element is represented as an object within the `fields` array
received by the custom React component.

The structure of these objects can vary depending on the element type.

To avoid unnecessary repetition:

- Structures shared by multiple elements will be documented only once.
- Differences between elements sharing a structure will be documented
  separately.
- Elements with unique structures will have their own JSON examples.
- Nested objects and arrays will be documented separately when they
  contain additional configuration or behaviour.

All JSON examples will be based on the actual data returned by Sitecore.
Placeholder values will be used for identifiers and other
instance-specific information.


