// ---------- LOGIN ----------
const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if(email && senha){
      // login fake
      localStorage.setItem("logado", "true");
      window.location.href = "dashboard.html";
    } else {
      alert("Preencha email e senha!");
    }
  });
}

// ---------- PROTEÇÃO DE PÁGINA ----------
if(!loginForm){
  if(localStorage.getItem("logado") !== "true"){
    window.location.href = "index.html";
  }
}

// ---------- LOGOUT ----------
document.querySelectorAll("#logout").forEach(btn=>{
  btn.addEventListener("click",()=>{
    localStorage.removeItem("logado");
    window.location.href = "index.html";
  });
});

// ---------- CRUD PETS ----------
const petForm = document.getElementById("petForm");
if(petForm){
  const lista = document.getElementById("listaPets");
  petForm.addEventListener("submit", function(e){
    e.preventDefault();
    const nome = document.getElementById("nomePet").value;
    const especie = document.getElementById("especie").value;
    const idade = document.getElementById("idade").value;

    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${nome}</td><td>${especie}</td><td>${idade}</td>`;
    lista.appendChild(tr);
    petForm.reset();
  });
}

// ---------- CRUD CONSULTAS ----------
const consultaForm = document.getElementById("consultaForm");
if(consultaForm){
  const lista = document.getElementById("listaConsultas");
  consultaForm.addEventListener("submit", function(e){
    e.preventDefault();
    const pet = document.getElementById("petConsulta").value;
    const data = document.getElementById("dataConsulta").value;
    const diag = document.getElementById("diagnostico").value;

    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${pet}</td><td>${data}</td><td>${diag}</td>`;
    lista.appendChild(tr);
    consultaForm.reset();
  });
}

// ---------- CRUD RECEITAS ----------
const receitaForm = document.getElementById("receitaForm");
if(receitaForm){
  const lista = document.getElementById("listaReceitas");
  receitaForm.addEventListener("submit", function(e){
    e.preventDefault();
    const pet = document.getElementById("petReceita").value;
    const med = document.getElementById("medicamento").value;
    const dose = document.getElementById("dosagem").value;

    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${pet}</td><td>${med}</td><td>${dose}</td>`;
    lista.appendChild(tr);
    receitaForm.reset();
  });
}
