function validateForm() {
    const errorSpans = document.getElementsByClassName("error-msg");
    for (let i = 0; i < errorSpans.length; i++) {
        errorSpans[i].innerHTML = "";
    }
    document.getElementById("successMessage").innerHTML = "";

    let isValid = true;

    const name = document.getElementById("fullName").value.trim();
    if (name === "" || name.length < 2) {
        document.getElementById("nameError").innerHTML = "Full name must be at least 2 characters.";
        isValid = false;
    }

    const bdayInput = document.getElementById("birthdate").value;
    if (bdayInput === "") {
        document.getElementById("dateError").innerHTML = "Please select your birthdate.";
        isValid = false;
    } else {
        const birthDate = new Date(bdayInput);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        if (age < 13) {
            document.getElementById("dateError").innerHTML = "You must be 13 years old or older.";
            isValid = false;
        }
    }

    const sexGroup = document.getElementsByName("sex");
    let sexChecked = false;
    for (let i = 0; i < sexGroup.length; i++) {
        if (sexGroup[i].checked) {
            sexChecked = true;
        }
    }
    if (!sexChecked) {
        document.getElementById("sexError").innerHTML = "Please select your sex.";
        isValid = false;
    }

    const email = document.getElementById("email").value;
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Email must contain '@' and a dot.";
        isValid = false;
    }

    const userRegex = /^[a-zA-Z0-9]+$/;
    if (user.length < 8 || user.length > 20 || !userRegex.test(user)) {
        document.getElementById("userError").innerHTML = "Username must be 8-20 characters (letters/digits only).";
        isValid = false;
    }

    const pass = document.getElementById("password").value;
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasDigit = /[0-9]/.test(pass);

    if (pass.length < 10) {
        document.getElementById("passError").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    } else if (!hasUpper || !hasLower || !hasDigit) {
        document.getElementById("passError").innerHTML = "Must include uppercase, lowercase, and a digit.";
        isValid = false;
    }

    const confirm = document.getElementById("confirmPassword").value;
    if (confirm !== pass) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    const interest = document.getElementById("interest").value;
    if (interest === "") {
        document.getElementById("selectError").innerHTML = "Please select an interest area.";
        isValid = false;
    }

    const actions = document.getElementsByName("action");
    let actionChecked = false;
    for (let j = 0; j < actions.length; j++) {
        if (actions[j].checked) {
            actionChecked = true;
        }
    }
    if (!actionChecked) {
        document.getElementById("checkError").innerHTML = "Please select at least one method.";
        isValid = false;
    }

    const pledge = document.getElementById("pledge").value.trim();
    if (pledge === "") {
        document.getElementById("pledgeError").innerHTML = "Please enter your pledge.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMessage").innerHTML = "Welcome aboard! Together, we make equality matter.";
        return false;
    }

    return isValid; 
}