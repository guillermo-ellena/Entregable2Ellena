let juegos = JSON.parse(localStorage.getItem("videojuegos"));

const input = document.getElementById("juego");
const btn = document.getElementById("btnAgregar");
const buscar = document.getElementById("buscar");
const lista = document.getElementById("listaJuegos");

function mostrarJuegos(array) {
  lista.innerHTML = "";
  array.forEach(function (juego) {
    const li = document.createElement("li");
    li.textContent = juego;
    lista.appendChild(li);
  });
}

mostrarJuegos(juegos);

btn.addEventListener("click", function () {
  const val = input.value;
  if (val !== "") {
    juegos.push(val);
    localStorage.setItem("videojuegos", JSON.stringify(juegos));
    mostrarJuegos(juegos);
    input.value = "";
  }
});

buscar.addEventListener("input", function () {
  const filtro = buscar.value.toLowerCase();
  const filtrados = juegos.filter(function (juego) {
    return juego.toLowerCase().includes(filtro);
  });
  mostrarJuegos(filtrados);
});
