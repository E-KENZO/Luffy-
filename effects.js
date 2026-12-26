'use strict';

// =========================
// ❄️ Snow Effect
// =========================
const snowContainer = document.createElement("div");
snowContainer.style.position = "fixed";
snowContainer.style.top = "0";
snowContainer.style.left = "0";
snowContainer.style.width = "100%";
snowContainer.style.height = "100%";
snowContainer.style.pointerEvents = "none";
snowContainer.style.overflow = "hidden";
snowContainer.style.zIndex = "9998";
document.body.appendChild(snowContainer);

function createSnowflake() {

    const snow = document.createElement("div");

    snow.innerHTML = "❄";

    snow.style.position = "absolute";
    snow.style.left = Math.random() * window.innerWidth + "px";
    snow.style.top = "-30px";
    snow.style.color = "#fff";
    snow.style.fontSize = (10 + Math.random() * 18) + "px";
    snow.style.opacity = Math.random();

    const duration = 5 + Math.random() * 5;
    const drift = (Math.random() - .5) * 200;

    snow.animate([
        {
            transform: "translate(0,0)"
        },
        {
            transform: `translate(${drift}px,${window.innerHeight + 40}px)`
        }
    ],{
        duration: duration * 1000,
        easing:"linear"
    });

    snowContainer.appendChild(snow);

    setTimeout(()=>{
        snow.remove();
    },duration*1000);

}

setInterval(createSnowflake,180);
// =========================
// 🎆 Firework Effect
// =========================

const fireCanvas = document.createElement("canvas");
fireCanvas.style.position = "fixed";
fireCanvas.style.top = "0";
fireCanvas.style.left = "0";
fireCanvas.style.width = "100%";
fireCanvas.style.height = "100%";
fireCanvas.style.pointerEvents = "none";
fireCanvas.style.zIndex = "9999";

document.body.appendChild(fireCanvas);

const ctx = fireCanvas.getContext("2d");

function resizeCanvas(){
    fireCanvas.width = window.innerWidth;
    fireCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];

function createFirework(){

    const x = Math.random() * fireCanvas.width;
    const y = Math.random() * fireCanvas.height * 0.45;

    for(let i=0;i<80;i++){

        particles.push({

            x:x,
            y:y,

            dx:Math.cos((Math.PI*2/80)*i)*(2+Math.random()*4),
            dy:Math.sin((Math.PI*2/80)*i)*(2+Math.random()*4),

            life:80,

            color:`hsl(${Math.random()*360},100%,60%)`

        });

    }

}
function animateFireworks() {

    ctx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        p.dy += 0.03;     // ទំនាញ
        p.life--;

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

// ផ្ទុះរៀងរាល់ 3 វិនាទី
setInterval(createFirework, 3000);

// ផ្ទុះភ្លាម 1 ដងពេលបើកវេបសាយ
createFirework();
