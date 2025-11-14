
function validateAdminLogin(event) {
    event.preventDefault();

    const form = event.target.closest('form');
    const usernameInput = form.querySelector('input[name="username"]');
    const passwordInput = form.querySelector('input[name="password"]');

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    const MIN_LENGTH = 6; // Set a minimum length for admin credentials
    let isValid = true;
    let errorMessage = '';

    // --- Validation Logic ---

    // 1. Check for empty fields
    if (username === '' || password === '') {
        errorMessage += 'Both Username and Password fields are required.\n';
        isValid = false;
    }

    // 2. Check minimum length
    if (username !== '' && username.length < MIN_LENGTH) {
        errorMessage += `Username must be at least ${MIN_LENGTH} characters long.\n`;
        isValid = false;
    }

    if (password !== '' && password.length < MIN_LENGTH) {
        errorMessage += `Password must be at least ${MIN_LENGTH} characters long.\n`;
        isValid = false;
    }

    // --- Handling Validation Result ---

    if (!isValid) {
        // Display a combined alert for all errors
        alert('Validation Errors:\n' + errorMessage);
        
        // Optionally focus on the first invalid field
        if (username === '' || username.length < MIN_LENGTH) {
            usernameInput.focus();
        } else {
            passwordInput.focus();
        }
    } else {
        // If validation passes, you can proceed with form submission
        // In a real application, you would make an AJAX call here.
        // For this simple example, we'll alert success and then submit the form.
        alert('Validation Successful! Submitting form...');
        
        // This line submits the form to the URL specified in the 'action' attribute
        form.submit();
    }
}