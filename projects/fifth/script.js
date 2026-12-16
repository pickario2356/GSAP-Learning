const marque = gsap.to(".marque", {
  xPercent: -100,
  duration: 4,
  ease: "none",
  repeat: -1,
});
const arrow = gsap.to(".marque img", {
  rotate: 180,
});
let scrollDown = true;

window.addEventListener("wheel", function (dets) {
  if (dets.deltaY > 0 && !scrollDown) {
    scrollDown = true;
    marque.play();
    arrow.play();
  } else if (dets.deltaY < 0 && scrollDown) {
    scrollDown = false;
    marque.reverse();
    arrow.reverse();
  }
});

/* old
window.addEventListener("wheel", function (dets) {
  if (dets.deltaY > 0) {
    gsap.to("#marque", {...});
    gsap.to("#marque img", {...});
  } else {
    gsap.to("#marque", {...});
    gsap.to("#marque img", {...});
  }
});

🔴 What’s going wrong

Every time you scroll:

A new GSAP animation is created
Old animations are still running
Multiple animations fight over the same element

👉 Result: jitter, lag, inconsistent motion

const marque = gsap.to("#marque", {...});
const arrow = gsap.to("#marque img", {...});

🟢 What’s happening here
Animations are created only once

On scroll, you just control them:

marque.play();
marque.reverse();
No stacking, no conflicts

👉 Result: smooth, controlled animation */
