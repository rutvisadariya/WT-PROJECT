/**
 * Client-side validation for the Add Product form.
 * Prevents form submission if validation fails.
 */
function validateAddProduct(event) {
    // Prevent the default form submission action
    event.preventDefault();

    // Get the form and input elements
    const form = event.target.closest('form');
    const nameInput = form.querySelector('input[name="name"]');
    const categoryInput = form.querySelector('select[name="category"]');
    const priceInput = form.querySelector('input[name="price"]');
    const descriptionInput = form.querySelector('textarea[name="description"]');

    // Get trimmed values
    const name = nameInput.value.trim();
    const category = categoryInput.value;
    const price = priceInput.value.trim();
    const description = descriptionInput.value.trim();

    const MIN_NAME_LENGTH = 3;
    let isValid = true;
    let errorMessage = '';

    // --- Validation Logic ---

    // 1. Validate Product Name
    if (name === '') {
        errorMessage += 'Product Name is required.\n';
        isValid = false;
    } else if (name.length < MIN_NAME_LENGTH) {
        errorMessage += `Product Name must be at least ${MIN_NAME_LENGTH} characters long.\n`;
        isValid = false;
    }

    // 2. Validate Category Selection
    if (category === '') {
        errorMessage += 'Please select a Category.\n';
        isValid = false;
    }

    // 3. Validate Price
    const numericPrice = parseFloat(price);
    if (price === '') {
        errorMessage += 'Price is required.\n';
        isValid = false;
    } else if (isNaN(numericPrice) || numericPrice <= 0) {
        errorMessage += 'Price must be a positive number.\n';
        isValid = false;
    }

    // 4. Validate Description (Optional: set a max length if needed)
    // For now, we'll only enforce the 'required' attribute on name, category, and price.
    
    // --- Handling Validation Result ---

    if (!isValid) {
        // Display a combined alert for all errors
        alert('Validation Errors:\n' + errorMessage);
    } else {
        // If validation passes
        alert(`Product "${name}" added successfully! (Simulated submission)`);
        
        // This line submits the form to the URL specified in the 'action' attribute
        form.submit();
    }
}