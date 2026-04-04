const carousel = document.querySelector(".carousel");
const next =  document.querySelector(".next");
const prev = document.querySelector(".prev");

next.addEventListener("click", () =>{
    carousel.scrollBy({
        left: 300,
        behavior: "smooth"
    });
});

prev.addEventListener("click", () =>{
    carousel.scrollBy({
        left: -300,
        behavior: "smooth"
    });
});

var docWidth = document.documentElement.offsetWidth;

[].forEach.call(
  document.querySelectorAll('*'),
  function(el) {
    if (el.offsetWidth > docWidth) {
      console.log(el);
    }
  }
);