import { useState } from 'react';
import styles from './ProfileForm.module.scss';

function ProfileForm({ onSave }) {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ name, surname, email });
    setName('');
    setSurname('');
    setEmail('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input 
        className={styles.input}
        type="text" 
        placeholder="Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        className={styles.input}
        type="text" 
        placeholder="Surname" 
        value={surname} 
        onChange={(e) => setSurname(e.target.value)} 
      />
      <input 
        className={styles.input}
        type="email" 
        placeholder="Email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <button 
        className={styles.button} 
        type="submit" 
        disabled={!name || !surname || !email}
      >
        Save
      </button>
    </form>
  );
}

export default ProfileForm;
