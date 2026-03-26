// 1. HTML-la irukkura elements-ah (Form, Username input, Password input) JS variable-la eduthu vachukkurom
const loginForm = document.getElementById('loginForm');
const loginUser = document.getElementById('loginUsername');
const loginPassword = document.getElementById('loginPassword');

// 2. Safety Check: Ellaa ID-um HTML-la correct-ah irukkannu check panroam (illai na console-la error kaattum)
if (loginForm && loginUser && loginPassword) {

    // 3. Login button-ah click pannum pothu (submit) intha function run aagum
    loginForm.addEventListener('submit', e => {
        e.preventDefault(); // Form submit aagum pothu page refresh aaguratha thadukkum

        // 4. User enter panna values-ah eduthu variables-la store panroam (.trim() extra spaces-ah remove pannum)
        const formUser = loginUser.value.trim();
        const formPassword = loginPassword.value.trim();

        // 5. Signup pannum pothu save panna 'appUser' data-va LocalStorage-la irunthu string-ah eduthu, 
        // thirumba JS Object-ah (JSON.parse) mathuroam.
        const storeUser = JSON.parse(localStorage.getItem('appUser')) || [];

        // 6. !!! ROMBA MUKKIYAM !!!
        // 'find' method use panni, user enter panna Name and Password... 
        // ...LocalStorage-la irukkura yaaraavathu oru user-oda match aagutha-nu check panroam.
        const validUser = storeUser.find(user => user.name === formUser && user.password === formPassword);

        // 7. Match aana (validUser-la data iruntha) login success!
        if (validUser) {
            // Success alert message kaatturom
            alert('Login Success ' + validUser.name);

            // User-ah Home page-ku redirect panroam
            window.location.href = './home.html';
        } else {
            // Match aagala na (Wrong username/password) error alert kaatturom
            alert('User Name or Password is wrong');
        }
    })
} else {
    // HTML-la ID spelling thappa iruntha intha error message console-la varum
    console.log('Error : Cannot find the ID. Check your HTML element IDs.');
}