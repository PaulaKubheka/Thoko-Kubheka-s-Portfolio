const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "#f9b3d6"; 
  } else {
    navbar.style.backgroundColor = "black";
  }
});
let projects = document.querySelectorAll(".project-card");
let currentIndex = 0;

setInterval(() => {
  projects.forEach(project => {
    project.classList.remove("active");
  });

  projects[currentIndex].classList.add("active");

  currentIndex = (currentIndex + 1) % projects.length;
}, 3000);

