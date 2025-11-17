var userNameInput = document.getElementById("userNameInput");
var userEmailInput = document.getElementById("userEmailInput");
var userPasswordInput = document.getElementById("userPasswordInput");
var accountExistMsg = document.getElementById("accountExistMsg");
var tryAgainMsg = document.getElementById("tryAgainMsg");
var userNameAlert = document.getElementById("userNameAlert");
var userEmailAlert = document.getElementById("userEmailAlert");
var userPasswordAlert = document.getElementById("userPasswordAlert");
var userName = localStorage.getItem("sessionUserName")

var userInfo = [];

if (localStorage.getItem("users") !== null) {
    userInfo = JSON.parse(localStorage.getItem("users"));
}

function signUp() {
    // userInputValidation();
    // isExist();

    if (userInputsValidation() == true && isExist() == false) {
        var users = {
            name: userNameInput.value,
            email: userEmailInput.value,
            password: userPasswordInput.value
        }
        userInfo.push(users);
        localStorage.setItem("users", JSON.stringify(userInfo));
        var confirmMsg = document.getElementById("confirmMsg");
        confirmMsg.classList.replace("d-none", "d-block");
        var signin = document.getElementById("signin");
        signin.classList.replace("d-none", "d-block");
        clear()
    }
    else {
        tryAgainMsg.classList.replace("d-none", "d-block");
    }


}


function clear() {
    userNameAlert.classList.replace("d-block", "d-none");
    userPasswordAlert.classList.replace("d-block", "d-none");
    userEmailAlert.classList.replace("d-block", "d-none");
    accountExistMsg.classList.replace("d-block", "d-none");
    tryAgainMsg.classList.replace("d-block", "d-none");
}

function userNameValidation() {
    var regex = /^[A-Za-z]{3,10}(\s?[A-Za-z]{3,10})?$/
    if (regex.test(userNameInput.value) == true && userNameInput.value !== "") {
        userNameInput.classList.add("is-valid")
        userNameInput.classList.remove("is-invalid")
        userNameAlert.classList.replace("d-block", "d-none");
        return true;
    }
    else {
        userNameInput.classList.add("is-invalid")
        userNameInput.classList.remove("is-valid")
        userNameAlert.classList.replace("d-none", "d-block");
        return false
    }
}

function userPasswordValidation() {
    var regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/
    if (regex.test(userPasswordInput.value) == true && userPasswordInput.value !== "") {
        userPasswordInput.classList.add("is-valid")
        userPasswordInput.classList.remove("is-invalid")
        userPasswordAlert.classList.replace("d-block", "d-none");
        return true;
    }
    else {
        userPasswordInput.classList.add("is-invalid")
        userPasswordInput.classList.remove("is-valid")
        userPasswordAlert.classList.replace("d-none", "d-block");
        return false
    }
}

function userEmailValidation() {
    var regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.com$/i
    if (regex.test(userEmailInput.value) == true && userEmailInput.value !== "") {
        userEmailInput.classList.add("is-valid")
        userEmailInput.classList.remove("is-invalid")
        userEmailAlert.classList.replace("d-block", "d-none");
        return true;
    }
    else {
        userEmailInput.classList.add("is-invalid")
        userEmailInput.classList.remove("is-valid")
        userEmailAlert.classList.replace("d-none", "d-block");
        return false
    }
}

function userInputsValidation() {
    userNameValidation();
    userEmailValidation();
    userPasswordValidation();
    if (userNameValidation() && userEmailValidation() && userPasswordValidation()) {
        return true;
    }
    else {
        return false
    }
}

// function isExist() {
//     for (var i = 0; i < userInfo.length; i++) {
//         if (
//             userInfo[i].email.toLowerCase() == userEmailInput.value.toLowerCase() ||
//             userInfo[i].name.toLowerCase() == userNameInput.value.toLowerCase()
//         ) {
//             accountExistMsg.classList.replace("d-none", "d-block");
//             userEmailInput.classList.remove("is-valid");
//             userNameInput.classList.remove("is-valid");
//             userEmailInput.classList.add("is-invalid");
//             userNameInput.classList.add("is-invalid");
//             return true;
//         }
//     }
//     return false;
// }

function isExist() {
    let emailExists = false;
    let nameExists = false;

    for (var i = 0; i < userInfo.length; i++) {
        if (userInfo[i].email.toLowerCase() === userEmailInput.value.toLowerCase()) {
            emailExists = true;
        }
        if (userInfo[i].name.toLowerCase() === userNameInput.value.toLowerCase()) {
            nameExists = true;
        }
    }

    accountExistMsg.classList.add("d-none");

    if (emailExists) {
        userEmailInput.classList.add("is-invalid");
        userEmailInput.classList.remove("is-valid");
    } else {
        userEmailInput.classList.remove("is-invalid");
        userEmailInput.classList.add("is-valid");
    }

    if (nameExists) {
        userNameInput.classList.add("is-invalid");
        userNameInput.classList.remove("is-valid");
    } else {
        userNameInput.classList.remove("is-invalid");
        userNameInput.classList.add("is-valid");
    }

    if (emailExists || nameExists) {
        accountExistMsg.classList.replace("d-none", "d-block");
        return true;
    }

    return false;
}


function login() {
    var loginEmail = document.getElementById("loginEmail");
    var loginPassword = document.getElementById("loginPassword");
    var fillMsg = document.getElementById("fillMsg");
    var wrongMsg = document.getElementById("wrongMsg");
    var loginBtn = document.getElementById("loginBtn");

    fillMsg.classList.add("d-none");
    wrongMsg.classList.add("d-none");

    if (loginEmail.value === "" || loginPassword.value === "") {
        fillMsg.classList.replace("d-none", "d-block");
        return;
    }

    for (var i = 0; i < userInfo.length; i++) {
        if (
            userInfo[i].email.toLowerCase() === loginEmail.value.toLowerCase() &&
            userInfo[i].password === loginPassword.value
        ) {
            localStorage.setItem("sessionUserName", userInfo[i].name);
            window.location.href = "welcome.html";
            return;
        }
    }

    // If loop finishes → wrong login
    wrongMsg.classList.replace("d-none", "d-block");
}



function displayWelcomeUser() {
    document.getElementById("userName").innerHTML = "Welcome " + userName;
}


function logout() {
    localStorage.removeItem("sessionUserName")
}



// Loader functionality
var loader = document.getElementById("loader");
var bgVideo = document.getElementById("bgVideo");

bgVideo.addEventListener("canplaythrough", function () {
    // Fade out loader
    loader.style.transition = "opacity 0.5s ease";
    loader.style.opacity = "0";

    // Remove loader after fade-out
    setTimeout(function () {
        loader.style.display = "none";
    }, 500);
});

