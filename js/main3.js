var username = document.getElementById("username");
var currentUserName = localStorage.getItem("currentUserName");


if (!currentUserName) {
    window.location.href = "index.html";
} else {
    username.innerHTML = `Welcome ${currentUserName}`;
}


function logout() {
    localStorage.removeItem("currentUserName");
    window.location.href = "index.html";
}
