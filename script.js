const rightEye = document.getElementById("rightEye");
const leftEye = document.getElementById("leftEye");
const face = document.getElementById("face");
// move eyes toward cursor
document.addEventListener("mousemove", (event) => {
    const eyes = [rightEye, leftEye];
    eyes.forEach((eye) => {
        const parent = eye.parentElement;
        const rect = parent.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;
        const dx = event.clientX - eyeCenterX;
        const dy = event.clientY - eyeCenterY;
        const angle = Math.atan2(dy, dx);
        const distance = Math.min(20, Math.hypot(dx, dy) / 10); // limit movement
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        eye.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
});
setInterval(() => {
    face.classList.add("blink");
    setTimeout(() => {
        face.classList.remove("blink");
    }, 1000);
}, 9000);
