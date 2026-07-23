// Splash Screen
// Wait 3 seconds

setTimeout(function(){

    const isLoggedIn =
    localStorage.getItem("isLoggedIn");

    if(isLoggedIn === "true"){

        window.location.href =
        "index.html";

    }else{

        window.location.href =
        "login.html";

    }

},3000);