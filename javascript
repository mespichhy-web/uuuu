function validateField(field) {
        const value = field.value.trim();
        let error = "";

        if (field.required && !value) {
            error = "This field is required.";
        } else if (field.dataset.validation === "name" && value.length < 4) {
            error = "Enter at least 4 characters.";
        } else if (field.dataset.validation === "name" && value.length > 10) {
            error = "Enter no more than 10 characters.";
        } else if (field.type === "email" && field.validity.typeMismatch) {
            error = "Enter a valid email address.";
        }

        field.setAttribute("aria-invalid", String(Boolean(error)));
        const message = document.getElementById(`${field.id}-message`);
        message.textContent = error || "Looks good.";
        message.className = `validation-message ${error ? "error" : "success"}`;
        return !error;
    }

    fields.forEach((field) => {
        const eventName = field.tagName === "SELECT" ? "change" : "input";
        field.addEventListener(eventName, () => validateField(field));
    });

    registrationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const isValid = fields.map(validateField).every(Boolean);
        const result = document.getElementById("form-result");
        result.textContent = isValid
            ? "All fields are valid."
            : "Please correct the invalid fields.";
        result.className =

        field.setAttribute("aria-invalid", String(Boolean(error)));
    });
</script>
