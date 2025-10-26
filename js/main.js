var signupNameInput = document.getElementById("signupName");
var signupEmailInput = document.getElementById("signupEmail");
var signupPasswordInput = document.getElementById("signupPassword");
var accounts = JSON.parse(localStorage.getItem("allAccounts")) || [];
var ancor = document.querySelector('a')

var signUpBtn = document.getElementById("signUp");
signUpBtn.addEventListener("click", function () {
    var error = validateInput();
    var unvalidEmail = existedEmail();
    if (Object.keys(error).length > 0) {
        var contentError = Object.values(error);
        document.getElementById("error-wrapper").innerHTML = contentError.map(function (err) {
            return `<div class="alert alert-danger">${err}</div>`;
        }).join("");

        return;
    }
    else if (unvalidEmail) {
        document.getElementById("error-wrapper").innerHTML =
            `<div class="alert alert-danger">this is an existed Email</div>`;
        return
    }

    document.getElementById("error-wrapper").innerHTML = "";

    var account = {
        name: signupNameInput.value,
        email: signupEmailInput.value,
        password: signupPasswordInput.value
    };
    accounts.push(account);
    updatelocalstorage();
    document.getElementById("error-wrapper").innerHTML =
        `<div class="alert alert-success">successful sign up</div>`;
    signupNameInput.value = ""
    signupEmailInput.value = ""
    signupPasswordInput.value = ""
});

function updatelocalstorage() {
    localStorage.setItem('allAccounts', JSON.stringify(accounts));
}

function validateInput() {
    var errors = {};
    var regex = {
        name: /^\w{2,10}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        password: /^.{8,}$/
    };

    if (!regex.name.test(signupNameInput.value)) {
        errors.name = "Enter a valid name";
    }
    if (!regex.email.test(signupEmailInput.value)) {
        errors.email = "Enter a valid email";
    }
    if (!regex.password.test(signupPasswordInput.value)) {
        errors.password = "Enter a valid password (min 8 chars)";
    }
    return errors;
}


function existedEmail() {
    var unvalidEmali = ""
    for (let i = 0; i < accounts.length; i++) {
        if (signupEmailInput.value == accounts[i].email) {
            unvalidEmali = signupEmailInput.value
            return unvalidEmali;
        }

    }
    return false
}


function clickedBtn() {
    window.location.href = 'login.html'
}




