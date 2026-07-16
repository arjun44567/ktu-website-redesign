document.addEventListener("DOMContentLoaded", function(){


    const loginForm = document.getElementById("loginForm");


    loginForm.addEventListener("submit", function(e){


        e.preventDefault();


        const username =
        document.getElementById("username").value.trim();


        const password =
        document.getElementById("password").value.trim();



        if(username === "admin" && password === "ktu123"){


            sessionStorage.setItem(
                "ktuLoggedIn",
                "true"
            );


            window.location.href = "index.html";


        }

        else{


            document.getElementById("loginMessage").innerHTML =
            "Invalid Username or Password";


        }


    });


});