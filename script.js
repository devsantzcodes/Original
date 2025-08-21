const simBtn = document.getElementById("sim");
const naoBtn = document.getElementById("nao");
const feedback = document.getElementById("feedback");

// Botão "Sim" foge do cursor
simBtn.addEventListener("mouseover", () => {
  const largura = window.innerWidth - simBtn.offsetWidth;
  const altura = window.innerHeight - simBtn.offsetHeight;
  const novaX = Math.random() * largura;
  const novaY = Math.random() * altura;

  simBtn.style.left = novaX + "px";
  simBtn.style.top = novaY + "px";
});

// Botão "Não" mostra mensagem
naoBtn.addEventListener("click", () => {
  feedback.hidden = false;
  feedback.textContent = "Zoeira professor! kkk";
});
