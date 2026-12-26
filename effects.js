// ❄️ Snow Effect
(function () {
    const snowContainer = document.createElement("div");
    snowContainer.style.position = "fixed";
    snowContainer.style.top = "0";
    snowContainer.style.left = "0";
    snowContainer.style.width = "100%";
    snowContainer.style.height = "100%";
    snowContainer.style.pointerEvents = "none";
    snowContainer.style.zIndex = "9998";
    document.body.appendChild(snowContainer);

    function createSnow() {
        const snow = document.createElement("div");
        snow.innerHTML = "❄";
        snow.style.position = "absolute";
        snow.style.left = Math.random() * 100 + "vw";
        snow.style.top = "-20px";
        snow.style.fontSize = (10 + Math.random() * 20) + "px";
        snow.style.opacity = Math.random();
        snow.style.animation = `fall ${5 + Math.random() * 5}s linear forwards`;

        snowContainer.appendChild(snow);

        setTimeout(() => snow.remove(), 10000);
    }

    const style = document.createElement("style");
    style.innerHTML = `
    @keyframes fall{
        to{
            transform:translateY(110vh);
        }
    }`;
    document.head.appendChild(style);

    setInterval(createSnow, 250);
})();
// 🎆 Firework Effect
(function () {

    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9997";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function firework() {

        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height / 2);

        for (let i = 0; i < 40; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 2;

            const color =
                `hsl(${Math.random() * 360},100%,60%)`;

            let px = x;
            let py = y;

            const dx = Math.cos
