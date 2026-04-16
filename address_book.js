// Using the stored data here
// const storedData = localStorage.getItem('contactList');
// const storeObj = JSON.parse(storedData);
// For nav
const nav = document.querySelector('.nav');
const save = document.querySelector('.save');
const name = document.querySelector('.name');
const number = document.querySelector('.number');
const id = document.querySelector('.id');
// console.log(storeObj.name);

// Hamburger
const hamburger = document.querySelector('.menu-icon');

hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');

    if (isOpen) {
        document.getElementById('globalnav-anim-menutrigger-bread-top-open').beginElement();
        document.getElementById('globalnav-anim-menutrigger-bread-bottom-open').beginElement();
        nav.classList.add('show');
    } else {
        document.getElementById('globalnav-anim-menutrigger-bread-top-close').beginElement();
        document.getElementById('globalnav-anim-menutrigger-bread-bottom-close').beginElement();
        nav.classList.remove('show');
    };
});


function contact() {
    let contactsHTML = '';
    // Re-read the storage everytime the function runs
    const storedData = localStorage.getItem('contactList');
    const storeObj = JSON.parse(storedData);
    const contacts = storeObj || [];

    if (contacts.length === 0) {
        save.innerHTML = `<div class = "empty-state">No contacts found yet.</div>`;
        return;
    }

    contacts.forEach(contact => {
        // name.innerHTML = contact.name;
        // number.innerHTML = contact.number;
        // id.innerHTML = contact.id;
        contactsHTML += `
        <div class="name">${contact.name}</div>
        <div class="number">
            <div> :${contact.number} </div>
            <button class = "delContact" onclick="deleteContact(${contact.id})">Delete</button>
        </div>`
    })
    save.innerHTML = contactsHTML;

    // const del = document. 
}

contact();

function deleteContact(nameToRemove) {
    // Get and parse the list(Fresh data)
    const storedData = localStorage.getItem('contactList');
    const storeObj = JSON.parse(storedData);
    let contacts = storeObj || [];

    // Filtering the array
    contacts = contacts.filter(contact => contact.id !== nameToRemove);

    // Save the updated list back
    localStorage.setItem('contactList', JSON.stringify(contacts));

    // Refresh UI
    contact();
}


// This listens for any changes made to localStorage form other scripts/tabs
window.addEventListener('storage', (e) => {
    if (e.key === 'contactList') {
        // Run your display function to refresh the list automaticallly
        contact();
    }
});