let slideIndex = 0;
let slides = document.getElementsByClassName("mySlides");
let dotsContainer = document.querySelector(".dots-container");

// cria dots automaticamente
for (let i = 0; i < slides.length; i++) {
  let dot = document.createElement("span");
  dot.classList.add("dot");
  dotsContainer.appendChild(dot);
}

let dots = document.getElementsByClassName("dot");

showSlides();

function showSlides() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    dots[i].classList.remove("active");
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active");
  
  setTimeout(showSlides, 4000);
}

// botão de play da música
document.getElementById("btn-play").addEventListener("click", function() {
  const audio = document.getElementById("musica-fundo");
  audio.play();
  this.style.display = "none";
});
