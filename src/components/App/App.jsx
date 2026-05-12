import { FaAddressBook } from 'react-icons/fa';
import { Toaster } from 'react-hot-toast';
import ContactForm from '../ContactForm/ContactForm.jsx';
import SearchBox from '../SearchBox/SearchBox.jsx';
import ContactList from '../ContactList/ContactList.jsx';
import css from './App.module.css';

const App = () => {
  return (
    <div className={css.page}>
      <main className={css.container}>
        <div className={css.header}>
          <div className={css.titleRow}>
            <span className={css.titleIcon}>
              <FaAddressBook />
            </span>
            <div>
              <p className={css.eyebrow}>Mobile contacts</p>
              <h1 className={css.title}>Phonebook</h1>
            </div>
          </div>
        </div>
        <ContactForm />
        <SearchBox />
        <ContactList />
      </main>
      <Toaster position="top-right" />
    </div>
  );
};
export default App;
