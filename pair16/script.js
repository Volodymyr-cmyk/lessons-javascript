let form = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = "";
    return true;
}
// showError(username, "#username-error", "text");
function validateUsername(){
    if (username.value.trim().length < 3){
        return showError(username, "#username-error", 'Введіть мінімум 3 символи');
    }
    return showSuccess(username, "#username-error");
}

function validateEmail(){
    if (email.value.trim() === "" || !email.checkValidity()){
        return showError(email, "#email-error", "Введіть правильну пошту")
    }
    return showSuccess(email, "#email-error");
}

function validatePassword(){
    if (password.value.trim().length < 3){
        return showError(password, "#password-error", 'Мінімум 3 символи')
    }
    return showSuccess(password, "#password-error");
}

function validateConfirmPassword(){
    if (confirmPassword.value !== "UC24"){
        return showError(confirmPassword, "#confirm-error", "Невірний код заявки")
    }
    return showSuccess(confirmPassword, "#confirm-error");
}

function validateTerms(){
    if (!terms.checked){
        return showError(terms, "#terms-error", "Необхідно погодитись з умовами");
    }
    return showSuccess(terms, "#terms-error");
}

form.addEventListener('submit', function(event){
    event.preventDefault();
    result.textContent = '';

    let nameOk = validateUsername();
    let emailOk = validateEmail();
    let passwordOk = validatePassword();
    let confirmOk = validateConfirmPassword();
    let termsOk = validateTerms();

    if (nameOk && emailOk && passwordOk && confirmOk && termsOk){
        result.textContent = `Вітаємо, ${username.value.trim()}! Вашу заявку на конкурс з предмета ${password.value.trim()} успішно оформлено`;
    }
    else {
        form.querySelector(".invalid").focus()
    }

});
username.addEventListener('input', function(event){
    result.textContent = "";
    validateUsername();
})
email.addEventListener('input', function(event){
    result.textContent = "";
    validateEmail();
})
password.addEventListener('input', function(event){
    result.textContent = "";
    validatePassword();
})
confirmPassword.addEventListener('input', function(event){
    result.textContent = "";
    validateConfirmPassword();
})
terms.addEventListener('input', function(event){
    result.textContent = "";
    validateTerms();
})

