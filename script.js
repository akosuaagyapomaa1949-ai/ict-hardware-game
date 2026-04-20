let score = 0;
let time = 30;
let timer;

const devices = [
{ name:"Keyboard", type:"Input", img:"images/keyboard.png"},
{ name:"Mouse", type:"Input", img:"images/mouse.png"},
{ name:"Monitor", type:"Output", img:"images/monitor.png"},
{ name:"Printer", type:"Output", img:"images/printer.png"},
{ name:"CPU", type:"Processing", img:"images/cpu.png"},
{ name:"Hard Disk", type:"Storage", img:"images/harddisk.png"},
{ name:"Flash Drive", type:"Storage", img:"images/flashdrive.png"}
];

let currentDevice;

/* START GAME */
function startGame(){

const name=document.getElementById("playerName").value;

if(name===""){
alert("Please enter your name");
return;
}

document.getElementById("startScreen").style.display="none";
document.getElementById("gameContainer").style.display="block";

document.getElementById("playerDisplay").innerText="Player: "+name;

nextQuestion();

timer=setInterval(()=>{
time--;
document.getElementById("timer").innerText="Time: "+time;

if(time<=0){
endGame();
}
},1000);
}

/* NEXT QUESTION */
function nextQuestion(){

currentDevice=devices[Math.floor(Math.random()*devices.length)];

document.getElementById("deviceImage").src=currentDevice.img;

document.getElementById("question").innerText=
"Classify: "+currentDevice.name;

document.getElementById("feedback").innerText="";
}

/* CHECK ANSWER */
function checkAnswer(answer, button){

if(answer===currentDevice.type){

score++;
document.getElementById("feedback").innerText="✅ Correct!";
launchConfetti(button);

}else{
document.getElementById("feedback").innerText="❌ Wrong!";
}

document.getElementById("score").innerText=score;

setTimeout(nextQuestion,800);
}

/* END GAME */
function endGame(){

clearInterval(timer);

document.getElementById("gameContainer").style.display="none";
document.getElementById("endScreen").style.display="block";

document.getElementById("finalResult").innerText=
"Final Score: "+score;
}

/* LOCAL CONFETTI EFFECT */
function launchConfetti(button){

const rect = button.getBoundingClientRect();

for(let i=0;i<70;i++){

const confetti=document.createElement("div");
confetti.className="confetti-piece";

/* Start from button center */
confetti.style.left =
(rect.left + rect.width/2)+"px";

confetti.style.top =
(rect.top + rect.height/2 + window.scrollY)+"px";

/* RANDOM BURST DIRECTION */
const angle=Math.random()*2*Math.PI;
const distance=Math.random()*150+50;

const x=Math.cos(angle)*distance+"px";
const y=Math.sin(angle)*distance+"px";

confetti.style.setProperty("--x",x);
confetti.style.setProperty("--y",y);

/* Bright celebration colors */
const colors=[
"#ff0000","#ff9900","#ffff00",
"#00ff00","#00ffff","#0000ff",
"#ff00ff","#ff1493"
];

confetti.style.backgroundColor=
colors[Math.floor(Math.random()*colors.length)];

document.body.appendChild(confetti);

/* Remove after animation */
setTimeout(()=>{
confetti.remove();
},900);
}
}