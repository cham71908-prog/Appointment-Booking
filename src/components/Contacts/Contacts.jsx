
import {useState} from 'react';
import './Contacts.css';

const Contacts = () => {
    const [contacts, setContacts] = useState([
        {id: 1, name: "hicham", phone: "0611616206"},
        {id: 2, name: "hamza", phone: "0643634287"}
    ]);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    // Add New Contact
    const handlAddContact = () => {
        const newContact = {
            id: Date.now(),
            name: name,
            phone: phone
        };

        setContacts([...contacts, newContact]);
        setName("");
        setPhone("");
    };

    // Delete Contact
    const handlDeleteContact = (id) => {
        setContacts(contacts.filter(contact => contact.id !== id));
    };

    return (
        <div className='container'>
            <h1>Contacts List</h1>

            {/* Add New Contact */}
            <div className='inputs'>
                <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    placeholder="Name"
                />

                <input
                    onChange={(e) => setPhone(e.target.value)}
                    value={phone}
                    placeholder="Phone"
                />

                <button onClick={handlAddContact}>
                    Add New Contact
                </button>
            </div>

            {/* Read the contacts */}
            <div className='contact-container'>
                {contacts.map(contact => {
                    return (
                        <div key={contact.id} className='contact-details'>
                            <div className='info'>
                                <p className='id'>id : # {contact.id}</p>
                                <p>Name : {contact.name}</p>
                                <p>Phone : {contact.phone}</p>
                            </div>

                            {/* Delete Contact */}
                            <button onClick={() => handlDeleteContact(contact.id)}>
                                delete
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Contacts;
