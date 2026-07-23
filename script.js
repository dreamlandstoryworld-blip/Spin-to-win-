/* =================================
   SPIN TO WIN GAME
================================= */


/* ===============================
   GAME DATA
=============================== */

let coins =
Number(localStorage.getItem("coins")) || 0;


let dailySpins =
Number(localStorage.getItem("dailySpins"));

if(localStorage.getItem("dailySpins") === null){

dailySpins = 10;

}


let extraSpins =
Number(localStorage.getItem("extraSpins")) || 0;


let totalSpins =
Number(localStorage.getItem("totalSpins")) || 0;


let playerName =
localStorage.getItem("playerName")
|| "Player";


let playerAvatar =
localStorage.getItem("playerAvatar")
|| "👤";


let sound = true;

let spinning = false;

let angle = 0;



/* ===============================
   SAVE DATA
=============================== */

function saveData(){

localStorage.setItem(
"coins",
coins
);

localStorage.setItem(
"dailySpins",
dailySpins
);

localStorage.setItem(
"extraSpins",
extraSpins
);

localStorage.setItem(
"totalSpins",
totalSpins
);

}



/* ===============================
   UPDATE UI
=============================== */

function updateUI(){

document.getElementById(
"coins"
).textContent = coins;


document.getElementById(
"walletCoins"
).textContent = coins;


document.getElementById(
"walletMoney"
).textContent =

((coins / 100000) * 5)
.toFixed(2);


document.getElementById(
"dailySpinCount"
).textContent =
dailySpins;


document.getElementById(
"extraSpinCount"
).textContent =
extraSpins;

}


updateUI();



/* ===============================
   SOUND SYSTEM
=============================== */

function playSound(type){

if(!sound)
return;


const audio =
new AudioContext();


const oscillator =
audio.createOscillator();


const gain =
audio.createGain();


oscillator.connect(gain);

gain.connect(
audio.destination
);


if(type === "spin"){

oscillator.frequency.value =
300;

}

else{

oscillator.frequency.value =
800;

}


oscillator.start();


gain.gain.exponentialRampToValueAtTime(

0.001,

audio.currentTime + 0.5

);


oscillator.stop(

audio.currentTime + 0.5

);

}



/* ===============================
   WHEEL
=============================== */

const canvas =
document.getElementById("wheel");


const ctx =
canvas.getContext("2d");


const rewards =
[
10,
20,
50,
100,
200,
500
];


const colors =
[
"#ff1744",
"#ff9800",
"#ffeb3b",
"#00c853",
"#03a9f4",
"#9c27b0"
];



function drawWheel(){

const arc =
2 * Math.PI /
rewards.length;


for(
let i=0;
i<rewards.length;
i++
){

ctx.beginPath();


ctx.moveTo(
160,
160
);


ctx.arc(
160,
160,
150,
i*arc,
(i+1)*arc
);


ctx.fillStyle =
colors[i];


ctx.fill();


ctx.strokeStyle =
"#fff";


ctx.stroke();


ctx.save();


ctx.translate(
160,
160
);


ctx.rotate(
i*arc + arc/2
);


ctx.fillStyle =
"#fff";


ctx.font =
"bold 22px Arial";


ctx.textAlign =
"center";


ctx.fillText(
rewards[i],
95,
8
);


ctx.restore();

}

}


drawWheel();



/* ===============================
   SPIN FUNCTION
=============================== */

function spinWheel(){

if(spinning)
return;


if(dailySpins > 0){

dailySpins--;

}

else if(extraSpins > 0){

extraSpins--;

}

else{

alert(
"❌ No Spins Left!\n\nWatch Ad to get 3 Extra Spins."
);

return;

}


totalSpins++;


saveData();

updateUI();


spinning = true;


playSound(
"spin"
);


const reward =
rewards[
Math.floor(
Math.random() *
rewards.length
)
];


angle +=
1800 +
Math.random() *
360;


canvas.style.transform =
"rotate(" +
angle +
"deg)";


setTimeout(

function(){

coins += reward;


saveData();

updateUI();


playSound(
"win"
);


document.getElementById(
"winCoins"
).textContent =

"🪙 " +
reward +
" Coins";


document.getElementById(
"winnerPopup"
).style.display =
"flex";


if(
typeof confetti ===
"function"
){

confetti({

particleCount:200,

spread:100,

origin:{
y:.6
}

});

}


updateLeaderboard();


spinning = false;


},

4000

);

}



document.getElementById(
"spinBtn"
).onclick =
spinWheel;


document.getElementById(
"centerSpin"
).onclick =
spinWheel;



/* ===============================
   COLLECT
=============================== */

document.getElementById(
"collectBtn"
).onclick =
function(){

document.getElementById(
"winnerPopup"
).style.display =
"none";

};



/* ===============================
   WATCH AD
   EXTRA SPINS
=============================== */

document.getElementById(
"watchAd"
).onclick =
function(){

alert(
"📺 Ad is playing..."
);


setTimeout(

function(){

extraSpins += 3;


saveData();

updateUI();


alert(
"🎉 Ad Completed!\n\n+3 Extra Spins"
);

},

3000

);

};



/* ===============================
   LUCKY BOX
   AD REQUIRED
=============================== */

document.getElementById(
"luckyBox"
).onclick =
function(){

alert(
"📺 Watch the Ad to open Lucky Box!"
);


setTimeout(

function(){

const luckyRewards =
[
50,
100,
200,
500,
1000
];


const prize =
luckyRewards[
Math.floor(
Math.random() *
luckyRewards.length
)
];


coins += prize;


saveData();

updateUI();


playSound(
"win"
);


alert(

"🎉 Ad Completed!\n\n" +

"🎲 Lucky Box Reward\n\n" +

"+" +
prize +
" Coins"

);

},

3000

);

};



/* ===============================
   DAILY BONUS
=============================== */

document.getElementById(
"dailyBonus"
).onclick =
function(){

let last =
Number(
localStorage.getItem(
"dailyBonus"
)
) || 0;


if(
Date.now() -
last <
86400000
){

alert(
"⏳ Come back tomorrow!"
);

return;

}


coins += 500;


localStorage.setItem(
"dailyBonus",
Date.now()
);


saveData();

updateUI();


alert(
"🎁 +500 Coins!"
);

};



/* ===============================
   DAILY CHECK-IN
=============================== */

document.getElementById(
"dailyCheckin"
).onclick =
function(){

let day =
Number(
localStorage.getItem(
"checkinDay"
)
) || 1;


const rewards7 =
[
100,
200,
300,
500,
700,
1000,
2000
];


let last =
Number(
localStorage.getItem(
"checkinLast"
)
) || 0;


if(
Date.now() -
last <
86400000
){

alert(
"⏳ Today's reward already claimed!"
);

return;

}


const prize =
rewards7[
day-1
];


coins += prize;


day++;


if(day > 7)
day = 1;


localStorage.setItem(
"checkinDay",
day
);


localStorage.setItem(
"checkinLast",
Date.now()
);


saveData();

updateUI();


alert(

"📅 Day Reward\n\n+" +

prize +

" Coins"

);

};



/* ===============================
   JACKPOT
=============================== */

document.getElementById(
"jackpotSpin"
).onclick =
function(){

if(
totalSpins < 20
){

alert(

"🎰 Jackpot Locked!\n\n" +

"Need " +

(20-totalSpins) +

" more Spins."

);

return;

}


const jackpot =
[
1000,
2000,
5000,
10000
];


const prize =
jackpot[
Math.floor(
Math.random() *
jackpot.length
)
];


coins += prize;


totalSpins = 0;


saveData();

updateUI();


playSound(
"win"
);


alert(

"🎉 JACKPOT!\n\n+" +

prize +

" Coins!"

);

};



/* ===============================
   PROFILE
=============================== */

document.getElementById(
"playerName"
).textContent =
playerName;


document.getElementById(
"avatar"
).textContent =
playerAvatar;



document.getElementById(
"profileBtn"
).onclick =
function(){

document.getElementById(
"profilePopup"
).style.display =
"flex";


document.getElementById(
"playerNameInput"
).value =
playerName;


document.getElementById(
"profileAvatarPreview"
).textContent =
playerAvatar;

};



/* AVATAR */

document.querySelectorAll(
".avatarChoice"
).forEach(

function(button){

button.onclick =
function(){

playerAvatar =
this.textContent;


document.getElementById(
"profileAvatarPreview"
).textContent =
playerAvatar;

};

}

);



/* SAVE PROFILE */

document.getElementById(
"saveProfile"
).onclick =
function(){

const name =
document.getElementById(
"playerNameInput"
).value.trim();


if(name === ""){

alert(
"Enter your name"
);

return;

}


playerName =
name;


localStorage.setItem(
"playerName",
playerName
);


localStorage.setItem(
"playerAvatar",
playerAvatar
);


document.getElementById(
"playerName"
).textContent =
playerName;


document.getElementById(
"avatar"
).textContent =
playerAvatar;


document.getElementById(
"profilePopup"
).style.display =
"none";


alert(
"✅ Profile Saved!"
);

};



document.getElementById(
"closeProfile"
).onclick =
function(){

document.getElementById(
"profilePopup"
).style.display =
"none";

};



/* ===============================
   LEADERBOARD
=============================== */

function getLeaderboard(){

return JSON.parse(

localStorage.getItem(
"leaderboard"
)

) || [];

}



function updateLeaderboard(){

let list =
getLeaderboard();


const existing =
list.findIndex(

p =>
p.name ===
playerName

);


if(existing >= 0){

list[existing].coins =
coins;

}

else{

list.push({

name:
playerName,

avatar:
playerAvatar,

coins:
coins

});

}


list.sort(

(a,b) =>
b.coins -
a.coins

);


list =
list.slice(
0,
10
);


localStorage.setItem(

"leaderboard",

JSON.stringify(
list
)

);

}



function showLeaderboard(){

let list =
getLeaderboard();


let html =
"";


if(list.length === 0){

html =
"<p>No players yet</p>";

}


list.forEach(

function(player,index){

html +=

`<div class="leaderRow">

<span class="leaderRank">

#${index+1}

</span>

<span>

${player.avatar}
${player.name}

</span>

<span>

🪙
${player.coins}

</span>

</div>`;

}

);


document.getElementById(
"leaderboardList"
).innerHTML =
html;


document.getElementById(
"leaderboardPopup"
).style.display =
"flex";

}



document.getElementById(
"leaderboardBtn"
).onclick =
showLeaderboard;


document.getElementById(
"leaderNav"
).onclick =
showLeaderboard;



document.getElementById(
"closeLeaderboard"
).onclick =
function(){

document.getElementById(
"leaderboardPopup"
).style.display =
"none";

};



/* ===============================
   WALLET NAV
=============================== */

document.getElementById(
"walletNav"
).onclick =
function(){

document.querySelector(
".wallet"
).scrollIntoView({

behavior:
"smooth"

});

};



/* ===============================
   PROFILE NAV
=============================== */

document.getElementById(
"profileNav"
).onclick =
function(){

document.getElementById(
"profileBtn"
).click();

};



/* ===============================
   REDEEM
=============================== */

document.getElementById(
"redeemBtn"
).onclick =
function(){

document.getElementById(
"redeemPopup"
).style.display =
"flex";

};



document.getElementById(
"closeRedeem"
).onclick =
function(){

document.getElementById(
"redeemPopup"
).style.display =
"none";

};



document.getElementById(
"submitRedeem"
).onclick =
function(){

const upi =
document.getElementById(
"upiId"
).value.trim();


const amount =
Number(
document.getElementById(
"redeemAmount"
).value
);


const required =
amount * 20000;


if(upi === ""){

alert(
"⚠️ Enter UPI ID"
);

return;

}


if(coins < required){

alert(

"❌ Not Enough Coins!\n\n" +

"Required: " +
required

);

return;

}


alert(

"✅ Redeem Request Submitted!\n\n" +

"UPI: " +
upi +

"\nAmount: ₹" +
amount

);

};



/* ===============================
   SETTINGS
=============================== */

document.getElementById(
"settingsCard"
).onclick =
function(){

document.getElementById(
"settingsPopup"
).style.display =
"flex";

};



document.getElementById(
"closeSettings"
).onclick =
function(){

document.getElementById(
"settingsPopup"
).style.display =
"none";

};



/* SOUND */

document.getElementById(
"soundBtn"
).onclick =
function(){

sound =
!sound;


this.textContent =

sound

?

"🔊 Sound : ON"

:

"🔇 Sound : OFF";

};



/* THEME */

document.getElementById(
"themeBtn"
).onclick =
function(){

document.body.classList.toggle(
"lightMode"
);

};



/* SHARE */

document.getElementById(
"shareBtn"
).onclick =
function(){

if(
navigator.share
){

navigator.share({

title:
"Spin To Win",

text:
"🎡 Play Spin To Win!"

});

}

else{

alert(
"Share not supported"
);

}

};



/* ABOUT */

document.getElementById(
"aboutBtn"
).onclick =
function(){

alert(

"🎡 Spin To Win\n\n" +

"Version 1.0\n" +

"Developer: Krishna Kumar"

);

};



/* PRIVACY */

document.getElementById(
"privacyBtn"
).onclick =
function(){

alert(

"📜 Your game data is stored " +

"on this device."

);

};



/* RATE */

document.getElementById(
"rateBtn"
).onclick =
function(){

alert(
"⭐ Thank you for rating!"
);

};



/* INITIAL LEADERBOARD */

updateLeaderboard();
// 🚪 Logout

document.getElementById("logoutBtn").onclick = function(){

    localStorage.removeItem("isLoggedIn");

    alert("👋 You have been logged out!");

    window.location.href = "login.html";

};