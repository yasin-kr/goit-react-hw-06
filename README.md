# Phonebook

A contact management application built with React, Vite, Redux Toolkit, and Redux Persist. The app lets users add, filter, and delete contacts while keeping the contact list in local storage between page refreshes.

## Features

- Add contacts with name and phone number
- Form validation with Formik and Yup
- Filter contacts by name
- Delete saved contacts
- Contact list persisted in local storage with Redux Persist
- Success notification after a contact is saved
- Responsive interface styled with CSS Modules
- Redux state split into contacts and filters slices

## Tech Stack

- React
- Vite
- Redux Toolkit
- React Redux
- Redux Persist
- Formik
- Yup
- React Hot Toast
- React Icons
- CSS Modules

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

```txt
src/
  components/
    App/
      App.jsx
      App.module.css
    Contact/
      Contact.jsx
      Contact.module.css
    ContactForm/
      ContactForm.jsx
      ContactForm.module.css
    ContactList/
      ContactList.jsx
      ContactList.module.css
    SearchBox/
      SearchBox.jsx
      SearchBox.module.css
  redux/
    contactsSlice.js
    filtersSlice.js
    store.js
  index.css
  main.jsx
```

Each component has its own folder with a JSX file and a CSS module file.

## State Management

The application state is managed with Redux Toolkit.

```js
{
  contacts: {
    items: []
  },
  filters: {
    name: ''
  }
}
```

The contacts slice provides:

- `addContact`
- `deleteContact`
- `selectContacts`

The filters slice provides:

- `changeFilter`
- `selectNameFilter`

## Persistence

Redux Persist is configured in `src/redux/store.js`. Only the `items` field from the contacts slice is saved to local storage.

```js
whitelist: ['items']
```

The app is wrapped with `PersistGate` in `main.jsx`, so persisted contacts are loaded before the interface is rendered.

## Notes

If old test data appears during development, clear the `persist:contacts` key from the browser local storage and refresh the page.
