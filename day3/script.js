var path = `M 10 100 Q 250 100 490 100`;
var finalPath = `M 10 100 Q 250 100 490 100`;
var string = document.querySelector("#string");

string.addEventListener("mousemove", (dets) => {
  //   console.log(dets.y);
  path = `M 10 100 Q ${dets.x} ${dets.y} 490 100`;

  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.5,
    ease: "power3.out",
  });
});
string.addEventListener("mouseleave", (dets) => {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 1.5,
    ease: "elastic.out(1,0.1)",
  });
});
