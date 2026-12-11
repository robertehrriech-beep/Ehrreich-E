function capitalizeFirstLetters(text) {
    return text
        .trim()
        .replace(/\s+/g, " ")
        .replace(/(^|[\s'-])([a-z])/g, function (match, separator, char) {
            return separator + char.toUpperCase();
        });
}

function setFieldState(inputEl, errorEl, errorMessage) {
    if (errorMessage) {
        errorEl.textContent = errorMessage;
        inputEl.classList.add("input-error");
        inputEl.classList.remove("input-valid");
        inputEl.setAttribute("aria-invalid", "true");
        return false;
    } else {
        errorEl.textContent = "";
        inputEl.classList.remove("input-error");
        inputEl.classList.add("input-valid");
        inputEl.removeAttribute("aria-invalid");
        return true;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("enrollmentForm");
    if (!form) {
        return;
    }
    var firstNameInput = document.getElementById("firstName");
    var lastNameInput = document.getElementById("lastName");
    var cityInput = document.getElementById("city");
    var zipInput = document.getElementById("zipCode");
    var emailInput = document.getElementById("email");
    var phoneInput = document.getElementById("phone");
    var orgInput = document.getElementById("organization");
    var courseSelect = document.getElementById("courseSelect");
    var teamSizeInput = document.getElementById("teamSize");
    var startDateInput = document.getElementById("startDate");
    var goalsInput = document.getElementById("goals");
    var consentInput = document.getElementById("consent");
    var feedbackBox = document.getElementById("formFeedback");

    // Automatically capitalize First Name, Last Name, and City when user leaves field
    [firstNameInput, lastNameInput, cityInput].forEach(function (field) {
        field.addEventListener("blur", function () {
            if (field.value.trim() !== "") {
                field.value = capitalizeFirstLetters(field.value);
            }
        });
    });
    form.addEventListener("reset", function () {
        var errorSpans = form.querySelectorAll(".error-message");
        errorSpans.forEach(function (span) {
            span.textContent = "";
        });
        var inputs = form.querySelectorAll("input, select, textarea");
        inputs.forEach(function (el) {
            el.classList.remove("input-error", "input-valid");
            el.removeAttribute("aria-invalid");
        });
        feedbackBox.textContent = "";
        feedbackBox.className = "form-feedback";
    });
    form.addEventListener("submit", function (event) {
        var isValid = true;
        var firstInvalidField = null;

        function trackField(valid, field) {
            if (!valid) {
                isValid = false;
                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            }
        }

        firstNameInput.value = capitalizeFirstLetters(firstNameInput.value);
        lastNameInput.value = capitalizeFirstLetters(lastNameInput.value);
        cityInput.value = capitalizeFirstLetters(cityInput.value);
        var namePattern = /^[A-Za-z][A-Za-z\s'-]{1,39}$/;
        if (firstNameInput.value === "") {
            trackField(setFieldState(firstNameInput, document.getElementById("firstNameError"), "First name is required."), firstNameInput);
        } else if (!namePattern.test(firstNameInput.value)) {
            trackField(setFieldState(firstNameInput, document.getElementById("firstNameError"), "Please enter a valid first name (letters only, at least 2 characters)."), firstNameInput);
        } else {
            setFieldState(firstNameInput, document.getElementById("firstNameError"), "");
        }

        if (lastNameInput.value === "") {
            trackField(setFieldState(lastNameInput, document.getElementById("lastNameError"), "Last name is required."), lastNameInput);
        } else if (!namePattern.test(lastNameInput.value)) {
            trackField(setFieldState(lastNameInput, document.getElementById("lastNameError"), "Please enter a valid last name (letters only, at least 2 characters)."), lastNameInput);
        } else {
            setFieldState(lastNameInput, document.getElementById("lastNameError"), "");
        }

        var cityPattern = /^[A-Za-z][A-Za-z\s'.-]{1,49}$/;
        if (cityInput.value === "") {
            trackField(setFieldState(cityInput, document.getElementById("cityError"), "City is required."), cityInput);
        } else if (!cityPattern.test(cityInput.value)) {
            trackField(setFieldState(cityInput, document.getElementById("cityError"), "Please enter a valid city name."), cityInput);
        } else {
            setFieldState(cityInput, document.getElementById("cityError"), "");
        }
        var zipValue = zipInput.value.trim();
        zipInput.value = zipValue;
        var zipPattern = /^\d{5}(-\d{4})?$/;
        if (zipValue === "") {
            trackField(setFieldState(zipInput, document.getElementById("zipCodeError"), "ZIP code is required."), zipInput);
        } else if (!zipPattern.test(zipValue)) {
            trackField(setFieldState(zipInput, document.getElementById("zipCodeError"), "Enter a valid 5-digit ZIP code (e.g., "02110"), zipInput);
        } else {
            setFieldState(zipInput, document.getElementById("zipCodeError"), "");
        }
        var emailValue = emailInput.value.trim();
        emailInput.value = emailValue;
        var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (emailValue === "") {
            trackField(setFieldState(emailInput, document.getElementById("emailError"), "Work email address is required."), emailInput);
        } else if (!emailPattern.test(emailValue)) {
            trackField(setFieldState(emailInput, document.getElementById("emailError"), "Please enter a valid email address (e.g., name@company.com)."), emailInput);
        } else {
            setFieldState(emailInput, document.getElementById("emailError"), "");
        }
        var phoneValue = phoneInput.value.trim();
        phoneInput.value = phoneValue;
        var phonePattern = /^\d{3}-\d{3}-\d{4}$/;
        if (phoneValue === "") {
            trackField(setFieldState(phoneInput, document.getElementById("phoneError"), "Phone number is required."), phoneInput);
        } else if (!phonePattern.test(phoneValue)) {
            trackField(setFieldState(phoneInput, document.getElementById("phoneError"), "Use format 618-123-4567."), phoneInput);
        } else {
            setFieldState(phoneInput, document.getElementById("phoneError"), "");
        }

        orgInput.value = orgInput.value.trim();
        if (orgInput.value.length < 2) {
            trackField(setFieldState(orgInput, document.getElementById("organizationError"), "Organization and title are required."), orgInput);
        } else {
            setFieldState(orgInput, document.getElementById("organizationError"), "");
        }

        if (courseSelect.value === "") {
            trackField(setFieldState(courseSelect, document.getElementById("courseSelectError"), "Please select a course or service."), courseSelect);
        } else {
            setFieldState(courseSelect, document.getElementById("courseSelectError"), "");
        }
        var teamSizeNum = parseInt(teamSizeInput.value, 10);
        if (isNaN(teamSizeNum) || teamSizeNum < 1 || teamSizeNum > 500) {
            trackField(setFieldState(teamSizeInput, document.getElementById("teamSizeError"), "Enter a participant count between 1 and 500."), teamSizeInput);
        } else {
            setFieldState(teamSizeInput, document.getElementById("teamSizeError"), "");
        }

        if (startDateInput.value === "") {
            trackField(setFieldState(startDateInput, document.getElementById("startDateError"), "Please select a target start date."), startDateInput);
        } else {
            setFieldState(startDateInput, document.getElementById("startDateError"), "");
        }
        goalsInput.value = goalsInput.value.trim();
        if (goalsInput.value.length < 15) {
            trackField(setFieldState(goalsInput, document.getElementById("goalsError"), "Please enter at least 15 characters describing your goals or challenges."), goalsInput);
        } else {
            setFieldState(goalsInput, document.getElementById("goalsError"), "");
        }

        var consentError = document.getElementById("consentError");
        if (!consentInput.checked) {
            consentError.textContent = "Please confirm your information and consent to be contacted.";
            trackField(false, consentInput);
        } else {
            consentError.textContent = "";
        }
        if (!isValid) {
            event.preventDefault();
            feedbackBox.textContent = "Please correct the highlighted fields below before submitting.";
            feedbackBox.className = "form-feedback error";
            if (firstInvalidField) {
                firstInvalidField.focus();
            }
            return;
        }

        feedbackBox.textContent = "Validation passed for " + firstNameInput.value + " " + lastNameInput.value +
            " (" + cityInput.value + ", " + zipInput.value + "). Preparing your inquiry...";
        feedbackBox.className = "form-feedback success";

        alert(
            "Thank you, " + firstNameInput.value + " " + lastNameInput.value + "!\n" +
            "City: " + cityInput.value + "\n" +
            "ZIP Code: " + zipInput.value + "\n" +
            "Email: " + emailInput.value + "\n\n" +
            "All fields have been validated and formatted."
        );
    });
});
