var signinEmailInput = document.getElementById("signinEmail")
var signinPasswordInput = document.getElementById("signinPassword")
var loginBtn = document.getElementById("loginBtn")
var accounts = JSON.parse(localStorage.getItem("allAccounts")) || [];
var currentUserName = ""
var alert = document.querySelector("#alertt")

console.log(accounts);
console.log(currentUserName);

loginBtn.addEventListener("click", function () {
    for (let i = 0; i < accounts.length; i++) {
        if (accounts[i].email == signinEmailInput.value && accounts[i].password == signinPasswordInput.value) {
            currentUserName = accounts[i].name;
            localStorage.setItem("currentUserName", currentUserName);
            window.location.href = "main.html";
            break;
        }
        else {
            alert.innerHTML = 'All inputs is required'
            alert.style.color = "red"
        }
    }

})







function clickedBtn() {
    window.location.href = 'index.html'
}






