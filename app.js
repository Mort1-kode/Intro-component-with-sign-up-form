const form = document.getElementById('registrationForm');

form.addEventListener('submit' , (e) => {
    e.preventDefault();

    const firstName = document.getElementById('firstname');
    const lastName = document.getElementById('lastname');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    validateField(firstName, "First Name cannot be empty");
    validateField(lastName, "Last Name cannot be empty");
    validateEmail(email);
    validateField(password, "Password cannot be empty");
    

});


function validateField(input, message) {
    const value = input.value.trim();
    if (value === "") {
        addError(input, message);
    } else {
        removeError(input)
    }

}

function validateEmail(input) {
    const value = input.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        addError(input, "Email cannot be empty");
    } else if (!emailPattern.test(value)) {
        addError(input, "Looks like this is not an email")
    } else {
        removeError(input)
    }

}

function addError(input, message) {
    const parent = input.parentElement;
    parent.classList.add('error');
    parent.querySelector('.error-text').innerText = message;
}

function removeError(input) {
    const parent = input.parentElement;
    parent.classList.remove('error')
}