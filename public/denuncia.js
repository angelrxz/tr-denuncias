const token = sessionStorage.getItem('token');
// antes de permitir el ingreso al formulario de denuncia, se valida que exista un token en sessionStorage, si no existe se redirige a index.html (ley 21.459)
if (!token) {
  window.location.href = 'index.html';
}

const NUCLEO_URL = 'https://nucleo-tr.onrender.com';
const ESPECIE_ID = { perro: 'ESP-PERRO', gato: 'ESP-GATO' };

document.getElementById('saludo').textContent = 'Vecino/a: ' + sessionStorage.getItem('nombre');

// Buscador de animales
async function cargarRazas() {
  const especie = document.getElementById('filtroEspecie').value;
  const selectRaza = document.getElementById('filtroRaza');
  selectRaza.length = 1;

  let url = NUCLEO_URL + '/api/nucleo/catalogos/razas?limit=100';
  if (especie) {
    url += '&especieId=' + ESPECIE_ID[especie];
  }

  try {
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    for (const raza of datos.datos) {
      const opcion = document.createElement('option');
      opcion.value = raza.nombre;
      opcion.textContent = raza.nombre;
      selectRaza.appendChild(opcion);
    }
  } catch (e) {
    // Si el catálogo no responde, igual se puede buscar sin raza
  }
}

function seleccionarAnimal(animal) {
  document.getElementById('animalId').value = animal.animalId;
  document.getElementById('resultados').textContent = 'Seleccionado: ' + animal.nombre + ' (' + animal.raza + ')';
}

async function buscarAnimales() {
  const resultados = document.getElementById('resultados');
  const parametros = new URLSearchParams();

  const especie = document.getElementById('filtroEspecie').value;
  const raza = document.getElementById('filtroRaza').value;
  const sexo = document.getElementById('filtroSexo').value;
  const nombre = document.getElementById('filtroNombre').value.trim();
  if (especie) parametros.append('especie', especie);
  if (raza) parametros.append('raza', raza);
  if (sexo) parametros.append('sexo', sexo);
  if (nombre) parametros.append('nombre', nombre);

  resultados.textContent = 'Buscando...';

  try {
    const respuesta = await fetch('/api/denuncias/animales?' + parametros.toString(), {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const datos = await respuesta.json();

    if (respuesta.status === 401) {
      sessionStorage.clear();
      window.location.href = 'index.html';
      return;
    }

    if (!respuesta.ok) {
      resultados.textContent = datos.error.mensaje;
      return;
    }

    resultados.textContent = '';

    if (datos.total === 0) {
      resultados.textContent = 'No hay resultados. Pruebe quitando filtros o marque "No encuentro al animal".';
      return;
    }

    for (const animal of datos.datos) {
      const tarjeta = document.createElement('div');
      tarjeta.className = 'item-denuncia';

      const texto = document.createElement('p');
      texto.textContent = animal.nombre + ' · ' + animal.especie + ' · ' + animal.raza + ' · ' + animal.sexo + ' · ' + animal.edadAproximada + ' años' + (animal.comunitario ? ' · comunitario' : '');

      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = 'btn-chico';
      boton.textContent = 'Seleccionar';
      boton.addEventListener('click', () => seleccionarAnimal(animal));

      tarjeta.appendChild(texto);
      tarjeta.appendChild(boton);
      resultados.appendChild(tarjeta);
    }

    if (datos.total > datos.datos.length) {
      const aviso = document.createElement('p');
      aviso.textContent = 'Hay ' + datos.total + ' resultados y se muestran ' + datos.datos.length + '. Agregue filtros para acotar.';
      resultados.appendChild(aviso);
    }
  } catch (e) {
    resultados.textContent = 'No se pudo conectar con el servidor';
  }
}

document.getElementById('filtroEspecie').addEventListener('change', cargarRazas);
document.getElementById('btnBuscar').addEventListener('click', buscarAnimales);
cargarRazas();

// Si el vecino no encuentra al animal, se oculta el buscador y se muestra la descripción
document.getElementById('noEncuentro').addEventListener('change', (evento) => {
  const noEncuentra = evento.target.checked;
  document.getElementById('buscador').classList.toggle('oculto', noEncuentra);
  document.getElementById('campoAnimal').classList.toggle('oculto', noEncuentra);
  document.getElementById('descripcionAnimal').classList.toggle('oculto', !noEncuentra);
  if (noEncuentra) {
    document.getElementById('animalId').value = '';
    document.getElementById('resultados').textContent = '';
  }
});

// Envío de la denuncia
document.getElementById('formDenuncia').addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const mensaje = document.getElementById('mensaje');

  const denuncia = {
    tipo: document.getElementById('tipo').value,
    descripcion: document.getElementById('descripcion').value.trim(),
    ubicacion: document.getElementById('ubicacion').value.trim()
  };

  if (document.getElementById('noEncuentro').checked) {
    const color = document.getElementById('descColor').value.trim();
    if (!color) {
      mensaje.textContent = 'Indique el color del animal';
      return;
    }
    denuncia.descripcionAnimal = {
      especie: document.getElementById('descEspecie').value,
      color: color,
      tamano: document.getElementById('descTamano').value,
      senas: document.getElementById('descSenas').value.trim()
    };
  } else {
    const animalId = document.getElementById('animalId').value.trim();
    if (!animalId) {
      mensaje.textContent = 'Primero busque y seleccione el animal, o marque "No encuentro al animal"';
      return;
    }
    denuncia.animalId = animalId;
  }
  const microchip = document.getElementById('microchip').value.trim();
  if (microchip) {
    denuncia.microchip = microchip;
  }

  mensaje.textContent = 'Enviando...';

  try {
    const respuesta = await fetch('/api/denuncias/denuncias', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify(denuncia)
    });
    const datos = await respuesta.json();

// Cuando el backend responde HTTP 401. Cómo: Limpia sessionStorage (sessionStorage.clear()) y corta el acceso, 
// evitando que credenciales caducadas o manipuladas traspasen la seguridad que implementamos (Ley 21.459)
// esto es correlativo a la linea 65 -73 del archivo funcionario.js, donde se valida el token y el perfil del usuario
    if (respuesta.status === 401) {
      sessionStorage.clear();
      window.location.href = 'index.html';
      return;
    }

    if (!respuesta.ok) {
      mensaje.textContent = datos.error.mensaje;
      return;
    }

    mensaje.textContent = 'Denuncia registrada con N° ' + datos._id + '. Estado: ' + datos.estado;
    document.getElementById('formDenuncia').reset();
    document.getElementById('resultados').textContent = '';
  } catch (e) {
    mensaje.textContent = 'No se pudo conectar con el servidor';
  }
});

document.getElementById('btnSalir').addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'index.html';
});