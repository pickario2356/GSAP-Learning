function splittingText() {
  var h1 = document.querySelector("h1");
  var h1Text = h1.innerText;

  var splittedText = h1Text.split("");

  var clutter = "";

  var halfLength = h1.textContent.length / 2;
  //   console.log(halfLength);
  splittedText.forEach(function (elem, idx) {
    //   console.log(elem);
    console.log(elem, idx);
    if (idx < halfLength) {
      clutter += `<span class="first" >${elem}</span>`;
    } else {
      clutter += `<span class="second" >${elem}</span>`;
    }
  });

  h1.innerHTML = clutter;
}
splittingText();

// gsap.from("h1 span", {
//   y: 100,
//   duration: 0.3,
//   opacity: 0,
//   stagger: 0.1,
// })
gsap.from(".first", {
  y: 100,
  duration: 0.25,
  opacity: 0,
  stagger: 0.1,
});
gsap.from(".second", {
  y: 100,
  duration: 0.25,
  opacity: 0,
  stagger: -0.1,
});
document.querySelector("h1").style.opacity = "1";
