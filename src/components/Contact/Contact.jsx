import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import { FaPhoneAlt } from 'react-icons/fa';
import { IoMdPerson } from 'react-icons/io';
import { MdClose } from 'react-icons/md';
import css from './Contact.module.css';

const Contact = ({ contact }) => {
  const dispatch = useDispatch();

  return (
    <div className={css.card}>
      <div className={css.info}>
        <div className={css.row}>
          <IoMdPerson className={css.icon} />
          <p className={css.name}>{contact.name}</p>
        </div>
        <div className={css.row}>
          <FaPhoneAlt className={css.icon} />
          <p className={css.number}>{contact.number}</p>
        </div>
      </div>
      <button
        className={css.deleteButton}
        type="button"
        onClick={() => dispatch(deleteContact(contact.id))}
        aria-label={`${contact.name} delete`}
      >
        <MdClose size={24} />
      </button>
    </div>
  );
};

export default Contact;
