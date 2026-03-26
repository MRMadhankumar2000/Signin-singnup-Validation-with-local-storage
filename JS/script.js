// 1. HTML elements-ah variable-la eduthu vachukkurom
const form = document.getElementById('form')
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');

// 2. LocalStorage-la irunthu data-va edukkurom. Data illai na empty array [] nu vachukkurom
let user = JSON.parse(localStorage.getItem('appUser')) || [];

// 3. Form submit aagum pothu intha function run aagum
form.addEventListener('submit', e => {
    e.preventDefault();

    // 1. Inputs-ah validation function-ku anuppurom (checkRequired function moolama)
    // Thappu iruntha HTML-la '.error' class-ah ithu add pannidum
    checkRequired([username, email, password]);

    // 2. !!! ROMBA MUKKIYAM !!! 
    // Validation mudincha udanae, ippo current-ah ethana error fields irukkunnu thedurom
    const errorfield = document.querySelectorAll('.formgroup.error');

    // 3. Error list-oda length '0'-vah iruntha mattum thaan (meaning: no errors) kulla pogum
    if (errorfield.length === 0) {

        // Inga oru safety check: Inputs-la real-ah data irukkannu confirm panroam
        // User verum spaces mattum adichu nammai emathama irukka '.trim()' use panroam
        if (username.value.trim() !== "" && email.value.trim() !== "" && password.value.trim() !== "") {

            // Ella details-um sariya irukku, so oru Object-ah structure panroam
            const newUser = {
                name: username.value.trim(),
                email: email.value.trim(),
                password: password.value.trim()
            }

            // Intha naya user object-ah 'user' array-kulla push panroam
            user.push(newUser);

            // Moththa array-vaiyum string-ah mathi LocalStorage-la permanent-ah store panroam
            localStorage.setItem('appUser', JSON.stringify(user));

            // User-ku success message kaatturom
            alert("Sign Up Success!");

            // Form-la irukkura text-ah ellaam clear panroam
            form.reset();

            // Design-ah reset panroam: Success/Error colors-ah thookittu 
            // Original 'formgroup' class-ku mathuroam, appo thaan design collapse aagathu
            [username, email, password].forEach(input => {
                input.parentElement.className = 'formgroup';
            });
        }
    }
});


// 5. Ella fields-um fill aagi irukkanu check panra function
function checkRequired(inputs) {
    inputs.forEach(input => {
        let val = input.value.trim(); // Extra spaces-ah remove panroam

        if (val === '') {
            // Empty-ah iruntha Error function-ah call panroam
            showError(input, `*${errorMessage(input)} field is empty please fill*`);
        } else {
            // Data iruntha Success function-ah call panroam
            showSuccess(input)
        }
    })
}

// 6. Error message and Red border kaatta intha function
function showError(input, message) {
    let formGroup = input.parentElement;
    formGroup.className = 'formgroup error'; // Error class-ah add panroam
    let p = formGroup.querySelector('p');
    p.innerHTML = message; // Error text-ah display panroam
}

// 7. Green border kaatta intha function
function showSuccess(input) {
    let formGroup = input.parentElement;
    formGroup.className = 'formgroup success'; // Success class-ah add panroam
    let p = formGroup.querySelector('p');
    p.innerHTML = ""; // Error message-ah clear panroam
}

// 8. Input-oda ID-ah return panna intha function
function errorMessage(input) {
    return input.id;
}