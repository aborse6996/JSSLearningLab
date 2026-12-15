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
