// CHANGE THESE PERSONAL DETAILS
const HER_NAME = "Eaman";
const FINAL_MESSAGE = "Happy birthday! May this new chapter bring you kind people, brave beginnings, peaceful nights, and a thousand little reasons to smile. I hope you feel celebrated today and every day. ♡";
document.getElementById("herName").textContent=HER_NAME;
document.getElementById("finalText").textContent=FINAL_MESSAGE;

const modal=document.getElementById("modal");
function showNote(title,text,emoji="💌"){
 document.getElementById("modalTitle").textContent=title;
 document.getElementById("modalText").textContent=text;
 document.getElementById("modalEmoji").textContent=emoji;
 modal.classList.add("show");
}
function closeNote(){modal.classList.remove("show")}
document.getElementById("close").onclick=closeNote;
document.getElementById("okay").onclick=closeNote;
modal.addEventListener("click",e=>{if(e.target===modal)closeNote()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNote()});

document.getElementById("begin").onclick=()=>document.getElementById("intro").scrollIntoView({behavior:"smooth"});
let no=0;
const noLines=["A tiny hint: the surprises are really cute. 🥺","The birthday girl deserves all the surprises! 🎀","I'll keep them ready. Tap YES whenever you're ready. 💗"];
document.getElementById("no").onclick=()=>{document.getElementById("quizReply").textContent=noLines[Math.min(no++,2)]};
document.getElementById("yes").onclick=()=>{document.getElementById("quizReply").textContent="YAY! Let the surprises begin! 💗";document.getElementById("gallery").scrollIntoView({behavior:"smooth"})};

document.querySelectorAll(".envelope").forEach(b=>b.onclick=()=>showNote(b.dataset.title,b.dataset.text,"💌"));
document.querySelectorAll(".gift").forEach(b=>b.onclick=()=>{b.querySelector("b").textContent="♡";b.style.background="#fff0f6";showNote(b.dataset.title,b.dataset.text,"🎁")});

const compliments=[
 "Your smile deserves its own little sunshine. ☀️",
 "You make ordinary moments feel a little more special. 🌷",
 "There is something lovely about the way you are simply yourself. ♡",
 "I hope you see yourself with the same kindness you give others. 💗",
 "You deserve good days, gentle people, and beautiful surprises. ✨",
 "The world has one original you. Never forget that. 🦋",
 "May your confidence grow as beautifully as your dreams. 🎀"
];
document.getElementById("complimentBtn").onclick=()=>{
 const el=document.getElementById("compliment");
 let next=compliments[Math.floor(Math.random()*compliments.length)];
 el.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:350});
 el.textContent=next;
};

let blown=false;
function blowCake(){
 if(blown)return;
 blown=true;
 document.getElementById("cake").textContent="🍰";
 document.getElementById("cakeText").textContent="Wish sent into the universe. May it find its way to you. ✨";
 document.getElementById("blow").textContent="Wish made! ♡";
 burst();
}
document.getElementById("blow").onclick=blowCake;
document.getElementById("cake").onclick=blowCake;

function burst(){
 const bits=["💗","🌸","✨","🎀","💕","⭐","🦋"];
 for(let i=0;i<65;i++){
  const p=document.createElement("span");p.className="confetti";
  p.textContent=bits[Math.floor(Math.random()*bits.length)];
  p.style.left=Math.random()*100+"vw";p.style.animationDelay=Math.random()*.8+"s";
  p.style.fontSize=14+Math.random()*19+"px";document.body.appendChild(p);
  setTimeout(()=>p.remove(),3800);
 }
}
document.getElementById("celebrate").onclick=burst;

const petalLayer=document.getElementById("petals");
for(let i=0;i<24;i++){
 const p=document.createElement("span");p.className="petal";p.textContent=["♡","✿","✧"][i%3];
 p.style.left=Math.random()*100+"vw";p.style.animationDuration=9+Math.random()*13+"s";
 p.style.animationDelay=Math.random()*12+"s";p.style.fontSize=12+Math.random()*16+"px";petalLayer.appendChild(p);
}

const music=document.getElementById("bgMusic"),sound=document.getElementById("soundToggle");
sound.onclick=async()=>{
 if(music.paused){try{await music.play();sound.textContent="♫ Sound: on"}catch(e){sound.textContent="♫ Add song.mp3 first"}}
 else{music.pause();sound.textContent="♫ Sound: off"}
};