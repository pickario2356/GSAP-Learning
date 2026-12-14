const menu = document.querySelector(".nav i");
const close = document.querySelector("#full i");

var tl = gsap.timeline();

tl.to("#full", {
  right: 0,
  duration: 0.5,
});
tl.from("#full h4", {
  x: 500,
  duration: 0.5,
  stagger: 0.1,
  opacity: 0,
});
tl.from("#full i", {
  opacity: 0,
  //   duration: 0.1,
});

tl.pause();

menu.addEventListener("click", function () {
  tl.play();
});
close.addEventListener("click", function () {
  tl.reverse();
});
