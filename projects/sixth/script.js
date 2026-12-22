function page1Animaiton() {
  var tl = gsap.timeline();

  tl.from("nav h1, nav h4, nav button", {
    y: -100,
    duration: 0.7,
    opacity: 0,
    stagger: 0.11,
    delay: 0.5,
  });
  tl.from(".center-part1 h1 ", {
    x: -200,
    opacity: 0,
    duration: 0.5,
  });
  tl.from(".center-part1 p", {
    x: -100,
    opacity: 0,
    duration: 0.4,
  });
  tl.from(".center-part1 button", {
    opacity: 0,
    duration: 0.4,
  });
  tl.from(
    ".center-part2 img",
    {
      x: 100,
      opacity: 0,
      duration: 0.3,
    },
    "-=0.8",
  );
  tl.from(".section1bottom img", {
    y: 30,
    opacity: 0,
    duration: 0.5,
    stagger: 0.15,
    scrollTrigger: {
      trigger: ".section1bottom",
      start: "top 90%",
      end: "top 0% ",
      //   markers: true,
      scrub: 1,
    },
  });
}
function page2Animaiton() {
  var tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".section2",
      scroller: "body",
      // markers: true,
      start: "top 40%",
      end: "top 0%",
      scrub: 1,
    },
  });
  tl2.from(".services", {
    y: 50,
    opacity: 0,
    duration: 0.2,
  });
  tl2.from(
    ".elem.top.left",
    {
      x: -100,
      opacity: 0,
      duration: 0.5,
    },
    "batch1",
  );

  tl2.from(
    ".elem.top.right",
    {
      x: 100,
      opacity: 0,
      duration: 0.5,
    },
    "batch1",
  );
  tl2.from(
    ".elem.bottom.left",
    {
      x: -100,
      opacity: 0,
      duration: 0.5,
    },
    "batch2",
  );
  tl2.from(
    ".elem.bottom.right",
    {
      x: 100,
      opacity: 0,
      duration: 0.5,
    },
    "batch2",
  );
}
page1Animaiton();
page2Animaiton();
