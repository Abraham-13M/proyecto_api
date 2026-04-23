let personajes = [];


async function cargarPersonajes() {
  const res = await fetch("https://dragonball-api.com/api/characters?limit=58");
  const data = await res.json();

  personajes = data.items;

  const selector = document.getElementById("selector");

  personajes.forEach(p => {
    const option = document.createElement("option");
    option.value = p.name;
    option.textContent = p.name;
    selector.appendChild(option);
  });
}

cargarPersonajes();



async function buscarPersonaje() {
  const nombre = document.getElementById("busqueda").value.toLowerCase();

  const personaje = personajes.find(p =>
    p.name.toLowerCase().includes(nombre)
  );

  mostrarPersonaje(personaje);
}



function buscarPorSelect() {
  const nombre = document.getElementById("selector").value;

  const personaje = personajes.find(p => p.name === nombre);

  mostrarPersonaje(personaje);
}



function mostrarPersonaje(personaje) {
  const resultado = document.getElementById("resultado");

  if (!personaje) {
    resultado.innerHTML = "<p>No encontrado 😢</p>";
    return;
  }

  resultado.innerHTML = `
    <div class="card">
      <h2>${personaje.name}</h2>
      <img src="${personaje.image}" alt="${personaje.name}">
      <p><b>Raza:</b> ${personaje.race}</p>
      <p><b>Género:</b> ${personaje.gender}</p>
      <p><b>Ki:</b> ${personaje.ki}</p>
      <p>${personaje.description}</p>
    </div>
  `;
}