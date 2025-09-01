const alunos = [
  "Ana", "Bruno", "Carlos", "Daniela", "Eduardo", "Fernanda"
];

const container = document.querySelector(".container");
const resultado = document.getElementById("resultado");

alunos.forEach(nome => {
  const div = document.createElement("div");
  div.className = "aluno";
  div.innerHTML = `
    <span>${nome}</span>
    <div>
      <button class="presente">Presente</button>
      <button class="faltou">Faltou</button>
    </div>
  `;
  container.appendChild(div);

  const btnPresente = div.querySelector(".presente");
  const btnFaltou = div.querySelector(".faltou");

  btnPresente.addEventListener("click", () => {
    div.classList.remove("faltouAnimado");
    div.classList.add("presenteAnimado");
  });

  btnFaltou.addEventListener("click", () => {
    div.classList.remove("presenteAnimado");
    div.classList.add("faltouAnimado");
  });
});

const btnFinalizar = document.createElement("button");
btnFinalizar.className = "finalizar";
btnFinalizar.textContent = "Finalizar Chamada";
container.appendChild(btnFinalizar);

btnFinalizar.addEventListener("click", () => {
  const presentes = [];
  const faltantes = [];

  document.querySelectorAll(".aluno").forEach(aluno => {
    const nome = aluno.querySelector("span").textContent;
    if (aluno.classList.contains("presenteAnimado")) {
      presentes.push(nome);
    } else if (aluno.classList.contains("faltouAnimado")) {
      faltantes.push(nome);
    } else {
      faltantes.push(nome); // Não marcou = faltou
    }
  });

  resultado.innerHTML = `
    <h2>Resultado da Chamada</h2>
    <p><strong>Presentes:</strong></p>
    <ul>${presentes.map(n => `<li>${n}</li>`).join("")}</ul>
    <p><strong>Faltaram:</strong></p>
    <ul>${faltantes.map(n => `<li>${n}</li>`).join("")}</ul>
  `;
});
