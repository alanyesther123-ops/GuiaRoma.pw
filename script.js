var slideIndex = 1;
var slides = document.getElementsByClassName("slide");
var pontosBox = document.querySelector(".pontos");

for (var i = 1; i <= slides.length; i++) {
  var ponto = document.createElement("span");
  ponto.className = "ponto";
  ponto.setAttribute("data-n", i);
  ponto.onclick = function () {
    slideIndex = Number(this.getAttribute("data-n"));
    mostrarSlide(slideIndex);
  };
  pontosBox.appendChild(ponto);
}

function mudarSlide(n) {
  mostrarSlide((slideIndex += n));
}

function mostrarSlide(n) {
  var pontos = document.getElementsByClassName("ponto");
  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }
  for (var i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    pontos[i].className = "ponto";
  }
  slides[slideIndex - 1].style.display = "block";
  pontos[slideIndex - 1].className = "ponto ativo";
}

mostrarSlide(slideIndex);
setInterval(function () { mudarSlide(1); }, 5000); // troca sozinho a cda 5 seg

// Se uma foto não carregar, esconde o ícone de imagem quebrada
var fotos = document.querySelectorAll(".slide img");
for (var f = 0; f < fotos.length; f++) {
  fotos[f].onerror = function () { this.style.display = "none"; };
}


var atracoes = [
  {
    nome: "Coliseu", cats: ["História"], lat: 41.8902, lng: 12.4922,
    desc: "O maior anfiteatro do Império Romano, usado para lutas de gladiadores e espetáculos."
  },
  {
    nome: "Fórum Romano", cats: ["História"], lat: 41.8925, lng: 12.4853,
    desc: "O centro político e religioso da Roma antiga, hoje um grande sítio de ruínas."
  },
  {
    nome: "Panteão", cats: ["História", "Religião"], lat: 41.8986, lng: 12.4769,
    desc: "Templo romano com uma cúpula impressionante e um óculo aberto no topo."
  },
  {
    nome: "Fontana di Trevi", cats: ["Praças e fontes"], lat: 41.9009, lng: 12.4833,
    desc: "A fonte mais famosa de Roma. A tradição é jogar uma moeda de costas."
  },
  {
    nome: "Praça Navona", cats: ["Praças e fontes", "Gratuito"], lat: 41.8992, lng: 12.4730,
    desc: "Praça barroca com fontes de Bernini, artistas de rua e cafés."
  },
  {
    nome: "Escadaria da Praça de Espanha", cats: ["Praças e fontes", "Gratuito"], lat: 41.9060, lng: 12.4828,
    desc: "Escadaria de 135 degraus, bom ponto para ver o movimento do centro."
  },
  {
    nome: "Basílica de São Pedro", cats: ["Religião", "Gratuito"], lat: 41.9022, lng: 12.4539,
    desc: "A maior igreja do mundo católico, com a cúpula projetada por Michelangelo. A entrada na basílica é gratuita."
  },
  {
    nome: "Museus do Vaticano", cats: ["Religião", "História"], lat: 41.9065, lng: 12.4536,
    desc: "Grande acervo de arte, incluindo a Capela Sistina. Compre o ingresso com antecedência."
  },
  {
    nome: "Castelo Sant'Angelo", cats: ["História"], lat: 41.9031, lng: 12.4663,
    desc: "Antigo mausoléu do imperador Adriano, depois fortaleza e refúgio dos papas."
  },
  {
    nome: "Trastevere", cats: ["Bairros e natureza", "Gratuito"], lat: 41.8869, lng: 12.4694,
    desc: "Bairro de ruas de pedra, restaurantes e vida noturna."
  },
  {
    nome: "Villa Borghese", cats: ["Bairros e natureza", "Gratuito"], lat: 41.9142, lng: 12.4923,
    desc: "O grande parque de Roma, bom para passear, andar de bicicleta e descansar."
  }
];

var categorias = ["Todas", "História", "Religião", "Praças e fontes", "Bairros e natureza", "Gratuito"];


var mapa = L.map("mapa").setView([41.8986, 12.4769], 13);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; Colaboradores do OpenStreetMap"
}).addTo(mapa);
var camadaMarcadores = L.layerGroup().addTo(mapa);

var filtrosBox = document.getElementById("filtros");
var listaBox = document.getElementById("lista");

categorias.forEach(function (cat) {
  var botao = document.createElement("button");
  botao.textContent = cat;
  botao.onclick = function () { filtrar(cat); };
  filtrosBox.appendChild(botao);
});

function filtrar(categoria) {
  var botoes = filtrosBox.getElementsByTagName("button");
  for (var i = 0; i < botoes.length; i++) {
    botoes[i].classList.toggle("ativo", botoes[i].textContent === categoria);
  }

  // filtra o array
  var resultado = atracoes.filter(function (a) {
    return categoria === "Todas" || a.cats.indexOf(categoria) !== -1;
  });

  listaBox.innerHTML = "";
  camadaMarcadores.clearLayers();

  resultado.forEach(function (a) {
    var card = document.createElement("div");
    card.className = "col";
    card.innerHTML = "<div class='card h-100'><div class='card-body'><h3>" + a.nome + "</h3><p>" + a.desc + "</p><p class='tag'>" + a.cats.join(", ") + "</p></div></div>";
    listaBox.appendChild(card);

    L.marker([a.lat, a.lng]).addTo(camadaMarcadores)
      .bindPopup("<b>" + a.nome + "</b><br>" + a.desc);
  });
}

filtrar("Todas");

var meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
var temperaturas = [8, 9, 11, 14, 18, 22, 25, 25, 21, 17, 12, 9]; // valores aproximados
var climaBox = document.getElementById("clima");

for (var m = 0; m < meses.length; m++) {
  var mes = document.createElement("div");
  mes.className = "mes";
  mes.innerHTML = "<div class='barra' style='height:" + temperaturas[m] * 5 + "px'>" + temperaturas[m] + "</div>" + meses[m];
  climaBox.appendChild(mes);
}


var TAXA = 6.0;
document.getElementById("taxa").textContent = TAXA.toFixed(2).replace(".", ",");

function converter() {
  var campo = document.getElementById("valor");
  var valor = parseFloat(document.getElementById("valor").value);
  var direcao = document.getElementById("direcao").value;
  var saida = document.getElementById("resultado");

  var invalido = isNaN(valor) || valor < 0;
  campo.classList.toggle("is-invalid", invalido);
  if (invalido) {
    saida.textContent = "Digite um valor válido.";
    return;
  }

  if (direcao === "eur-brl") {
    saida.textContent = "€ " + valor.toFixed(2) + " = R$ " + (valor * TAXA).toFixed(2);
  } else {
    saida.textContent = "R$ " + valor.toFixed(2) + " = € " + (valor / TAXA).toFixed(2);
  }
}

document.getElementById("formConversor").addEventListener("submit", function (e) {
  e.preventDefault();
  converter();
});
converter();

// fecha o menu do celular depois de clicar em um link
document.querySelectorAll("#links .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    var menu = document.getElementById("links");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});


var alvos = document.querySelectorAll("section h2, .card, .evento");
var observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.classList.add("visivel");
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

alvos.forEach(function (el) {
  el.classList.add("revelar");
  observador.observe(el);
});

new MutationObserver(function () {
  document.querySelectorAll("#lista .card:not(.revelar)").forEach(function (el) {
    el.classList.add("revelar", "visivel");
  });
}).observe(listaBox, { childList: true });


document.getElementById("ano").textContent = new Date().getFullYear();