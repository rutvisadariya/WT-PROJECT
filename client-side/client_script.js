/**
 * Simple validation for the login form.
 * Ensures that both the username and password fields are not empty
 * and meet a minimum length requirement.
 */
function validateLogin() {
    // Prevent the default form submission action
    event.preventDefault();

    // Get the input elements and error span elements
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const userError = document.getElementById('userError');
    const passError = document.getElementById('passError');

    // Get the values and trim whitespace
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Minimum length requirement
    const MIN_LENGTH = 4;
    let isValid = true;

    // --- Validate Username ---
    userError.textContent = ''; // Clear previous error
    if (username === '') {
        userError.textContent = 'Username cannot be empty.';
        isValid = false;
    } else if (username.length < MIN_LENGTH) {
        userError.textContent = `Username must be at least ${MIN_LENGTH} characters long.`;
        isValid = false;
    }

    // --- Validate Password ---
    passError.textContent = ''; // Clear previous error
    if (password === '') {
        passError.textContent = 'Password cannot be empty.';
        isValid = false;
    } else if (password.length < MIN_LENGTH) {
        passError.textContent = `Password must be at least ${MIN_LENGTH} characters long.`;
        isValid = false;
    }

    if (isValid) {
        alert('Login successful! (In a real app, this would submit the form data)');
        
        // OPTIONAL: Clear the fields after a successful "submission"
         usernameInput.value = '';
         passwordInput.value = '';

        // If you actually wanted to submit the form, you would do:
        // document.getElementById('loginForm').submit();
    }
}