  const phrases = [
    "Notre mission : sublimer votre beauté.",
    "Des produits naturels et éthiques.",
    "La beauté commence ici.",
    "Prenez soin de vous, naturellement."
  ];

  let index = 0;
  const textElement = document.getElementById("changing-text");

  function changeText() {
    textElement.classList.remove("show");

    setTimeout(() => {
      textElement.textContent = phrases[index];
      textElement.classList.add("show");
      index = (index + 1) % phrases.length;
    }, 500);
  }

  textElement.classList.add("show");
  setInterval(changeText, 3000);