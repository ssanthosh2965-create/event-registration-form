**Live site:** https://ssanthosh2965-create.github.io/event-registration-form/

# Event Registration Form with Validation

An accessible college event registration form that checks input with JavaScript before it is submitted.

## Features

- Fields: name, email, phone, year of study (select), workshop (radio buttons), terms checkbox
- Every input is connected to a label, required fields are marked
- JavaScript validation: email format, 10-digit phone number, required fields
- Each error is shown next to its field and disappears when the field is corrected
- Submitting an empty form shows every error at once
- Valid form shows a confirmation summary without reloading the page
- Works with the keyboard alone (Tab order and a visible focus outline)
- Errors and success use text and icons, not colour alone
- Screen readers announce errors (`aria-describedby`, `role="alert"`)

## Files

- `index.html` - form structure
- `style.css` - mobile-first styles
- `script.js` - validation and confirmation summary

## Published with

GitHub Pages (Settings, Pages, Deploy from branch, `main`, `/ (root)`).
