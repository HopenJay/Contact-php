const buttons = document.querySelectorAll('.buttons button');
// For outputting the phone number
const type = document.querySelector('.type');
// console.log(type);
// For nav
const nav = document.querySelector('.nav');
// console.log(nav);
// For create field
const create = document.querySelector('.create p');
const ctntInfo = document.querySelector('.ctntInfo');
// For closing the field
const close = document.querySelector('.clsCtntInfo');
// console.log(close)
// console.log(create);
// create.innerText = 'blur'
const store = document.querySelector(".store");
// For store button after opening create a new account.
const name = document.querySelector(".NAM");
const number = document.querySelector(".NUM");
const store2 = document.querySelector(".store2");
// console.log(name);

store.addEventListener('click', (e) => {
    // .trim() removes empty spaces/tabs

    e.preventDefault(); //Keep the page still so fetch can work
    store.innerText = "Saving..."
    store.disabled = true;
    const nameData = name.value.trim();
    const numberData = number.value.trim();

    // Checking for empty fields
    if(!nameData || !numberData) {
        alert("Field cannot be empty or just spaces!");
        return; // Stops the code here
    }

    // Check for realistic lengths (e.g., phone numbers usually aren't 1 digit)
    if (numberData.length < 5) {
        alert("Please enter a valid phone number.");
        return;
    }

    const contactCreated = saveContact(nameData, numberData);
    sendingData(contactCreated);

    //A little bit to excess
    // Clearing the field so the user knows it worked
    //name.value = '';
    //number.value = '';
    //type.innerText = ''; // Clearing my typing preview too

});

function saveContact(newName, newNumber) {
    try {
        // Getting existing contact or starting with an empty array if none exists
        let contacts = JSON.parse(localStorage.getItem('contactList')) || []; 

        // Creating new contact object
        const newContact = {
            name: newName,
            number: newNumber,
            id: Date.now() // Good practice for deleting later
        };

        // Add to the list
        contacts.push(newContact);

        // Saving list back to localStorage
        localStorage.setItem('contactList', JSON.stringify(contacts));

        return newContact;
    } catch (err) {
        console.error("Storage failed:", err);
        alert("Could not save contact. Your browser storage might be full.");
    }
}
function sendingData(newContact) {
    // Get data from localStorage
    // const userData = localStorage.getItem('contactList');

    if (newContact) {
        // Send it to PHP file
        fetch('save_data.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newContact) //For sending just the one object //userData // The data being sent
        }).then(response => {
            if(!response.ok) {
                // This forces the cod to jump to the .catch() block below
                throw new Error("Server responded with an error");
            }
            return response.text()
        })
        .then((result) => {
            console.log('Success:', result);
            name.value = '';
            number.value = '';
            type.innerText = '';
            setTimeout(() => {
                ctntInfo.classList.remove('show');
            }, 3000);
            store.innerText = 'Saved';
            store.disabled = false;
        })
        .catch((error) => {
            store.innerText = "Connection Error";
            store.style.backgroundColor = "red";
            store.disabled = false;
            console.error('Error:', error);
        });
    }
}

// Create field
create.addEventListener('click', () => {
    ctntInfo.classList.add('show');
})
// Closing field
close.addEventListener('click', () => {
    ctntInfo.classList.remove('show');
})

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

// Number typing
let currentNumber = "";
buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        // 'btn is the whole node!'
        // 'Ypu can get its text, change its color, etc.'
        // console.log("You clicked button:", btn.innerText);
        currentNumber += btn.innerText;
        type.innerText = currentNumber;
    });
});
// console.log(buttons);


store2.addEventListener('click', () => {
    number.value = type.innerText

    ctntInfo.classList.add('show');
})