/* =========================
   LOGIN SYSTEM
========================= */


/* SHOW SIGNUP */

document.getElementById(
"showSignup"
).onclick = function(){

document.getElementById(
"loginForm"
).style.display =
"none";


document.getElementById(
"signupForm"
).style.display =
"block";


document.getElementById(
"message"
).textContent =
"";

};



/* SHOW LOGIN */

document.getElementById(
"showLogin"
).onclick = function(){

document.getElementById(
"signupForm"
).style.display =
"none";


document.getElementById(
"loginForm"
).style.display =
"block";


document.getElementById(
"message"
).textContent =
"";

};



/* =========================
   SIGN UP
========================= */

document.getElementById(
"signupBtn"
).onclick = function(){

const username =
document.getElementById(
"signupUsername"
).value.trim();


const password =
document.getElementById(
"signupPassword"
).value;


const confirmPassword =
document.getElementById(
"confirmPassword"
).value;


const message =
document.getElementById(
"message"
);



if(username === "" ||
password === ""){

message.textContent =
"⚠️ Fill all fields";

return;

}



if(password !== confirmPassword){

message.textContent =
"❌ Passwords do not match";

return;

}



if(password.length < 4){

message.textContent =
"⚠️ Password must be 4+ characters";

return;

}



/* SAVE ACCOUNT */

localStorage.setItem(
"username",
username
);


localStorage.setItem(
"password",
password
);


message.textContent =
"✅ Account Created!";


setTimeout(

function(){

document.getElementById(
"signupForm"
).style.display =
"none";


document.getElementById(
"loginForm"
).style.display =
"block";


document.getElementById(
"loginUsername"
).value =
username;

},

1000

);

};



/* =========================
   LOGIN
========================= */

document.getElementById(
"loginBtn"
).onclick = function(){

const username =
document.getElementById(
"loginUsername"
).value.trim();


const password =
document.getElementById(
"loginPassword"
).value;


const savedUsername =
localStorage.getItem(
"username"
);


const savedPassword =
localStorage.getItem(
"password"
);


const message =
document.getElementById(
"message"
);



if(
username === savedUsername &&
password === savedPassword
){

/* LOGIN SUCCESS */

localStorage.setItem(
"isLoggedIn",
"true"
);


message.textContent =
"✅ Login Successful!";


setTimeout(

function(){

window.location.href =
"index.html";

},

700

);

}

else{

message.textContent =
"❌ Wrong Username or Password";

}

};