const btn = document.getElementById("startBtn");
const sound = document.getElementById("duckSound");
const hint = document.getElementById("hint");

btn.addEventListener("click", async () => {
  try {
    sound.currentTime = 0;
    await sound.play();
    btn.textContent = "🦆 كوااااااك! 😂🎉";
    hint.textContent = "ألف مبروك يا يوسف! 🎓🥳";
    burst();
  } catch (e) {
    hint.textContent = "اضغط مرة ثانية لتشغيل الصوت 🦆";
  }
});

function burst() {
  for (let i = 0; i < 28; i++) {
    const el = document.createElement("span");
    el.textContent = ["🎉","🎊","✨","🦆","🎓","🥳"][Math.floor(Math.random()*6)];
    el.style.position = "fixed";
    el.style.left = (Math.random()*100) + "vw";
    el.style.top = "45vh";
    el.style.fontSize = (18 + Math.random()*22) + "px";
    el.style.zIndex = 10;
    el.style.pointerEvents = "none";
    document.body.appendChild(el);

    const dx = (Math.random() - .5) * 500;
    const dy = -100 - Math.random() * 500;
    el.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(.5)`, opacity: 0 }
      ],
      { duration: 1200 + Math.random()*700, easing: "cubic-bezier(.2,.7,.3,1)" }
    ).onfinish = () => el.remove();
  }
}
