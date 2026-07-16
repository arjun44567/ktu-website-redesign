document.addEventListener("DOMContentLoaded", function(){

    const loggedIn = sessionStorage.getItem("ktuLoggedIn");

    if(loggedIn !== "true"){

        window.location.href = "login.html";

    }

});