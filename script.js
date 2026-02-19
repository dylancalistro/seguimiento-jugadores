let jugadores = JSON.parse(localStorage.getItem("jugadores")) || [];
let mostrandoTodos = false;

// GUARDAR JUGADOR
function guardarJugador() {
  const archivo = document.getElementById("foto").files[0];

  if (archivo) {
    const reader = new FileReader();
    reader.onload = e => crearJugador(e.target.result);
    reader.readAsDataURL(archivo);
  } else {
    crearJugador("");
  }
}

function crearJugador(imagen) {
  const jugador = {
    id: Date.now(), // ID único
    nombre: document.getElementById("nombre").value,
    posicionPrincipal: document.getElementById("posicionPrincipal").value,
    posicionSecundaria: document.getElementById("posicionSecundaria").value,
    pierna: document.getElementById("pierna").value,
    nivel: document.getElementById("nivel").value,
    observaciones: document.getElementById("observaciones").value,
    foto: imagen
  };

  jugadores.push(jugador);
  localStorage.setItem("jugadores", JSON.stringify(jugadores));

  alert("Jugador guardado correctamente ✅");
}

// RENDERIZAR
function renderizar(lista) {
  const contenedor = document.getElementById("listaJugadores");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  lista.forEach(j => {
    contenedor.innerHTML += `
      <div class="jugador-card">
        ${j.foto ? `<img src="${j.foto}">` : ""}

        <h3>${j.nombre}</h3>
        <p><b>Posición:</b> ${j.posicionPrincipal}</p>
        <p><b>Secundaria:</b> ${j.posicionSecundaria}</p>
        <p><b>Pierna:</b> ${j.pierna}</p>
        <p><b>Nivel:</b> ${j.nivel}</p>

        <div class="obs">${j.observaciones}</div>

        <button class="btn-eliminar" onclick="eliminarJugador(${j.id})">
          Eliminar
        </button>
      </div>
    `;
  });
}

// ELIMINAR
function eliminarJugador(id) {
  if (!confirm("¿Eliminar jugador?")) return;

  jugadores = jugadores.filter(j => j.id !== id);
  localStorage.setItem("jugadores", JSON.stringify(jugadores));

  if (mostrandoTodos) renderizar(jugadores);
}

// BUSCAR
function filtrarJugadores() {
  const texto = document.getElementById("buscar").value.toLowerCase().trim();

  const filtrados = jugadores.filter(j =>
    j.nombre.toLowerCase().includes(texto)
  );

  renderizar(filtrados);
}

// MOSTRAR TODOS (TOGGLE)
function toggleMostrarTodos() {
  const btn = document.getElementById("btnMostrar");

  mostrandoTodos = !mostrandoTodos;

  if (mostrandoTodos) {
    renderizar(jugadores);
    btn.classList.add("activo");
  } else {
    document.getElementById("listaJugadores").innerHTML = "";
    btn.classList.remove("activo");
  }
}
