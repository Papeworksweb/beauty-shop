let marquee = document.getElementById("topMarquee")
const header = document.querySelector(".navbar")
console.log(header);


window.addEventListener("scroll", () => {

    if (window.scrollY > 10) {
        marquee.style.display = "none";
        header.style.backgroundColor = "#333333"
    }else{
        marquee.style.display = "block";
        header.style.backgroundColor = "white"
    }
})




  const observers = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }else{
        entry.target.classList.remove('visible');
      }
    });
  });

  document.querySelectorAll('.reveal').forEach((section) => {
    observers.observe(section);
  });
