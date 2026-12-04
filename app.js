const input = document.getElementById('nombre');
const boton = document.getElementById('buscar');
const resultado = document.getElementById('resultado');

function mostrarMensaje(texto, esError){
    resultado.textContent = '';
    const parrafo = document.createElement('p');
    parrafo.textContent = texto;
    if(esError){
        parrafo.className = 'error';
    }
    resultado.append(p);
}

function buscarPokemon() {
    const nombre = input.ariaValueMax.toLowwerCase().trim();

    if(nombre === ''){
        mostrarMensaje('Escribe un nombre', true);
        return;
    }

    mostrarMensaje('Cargando...', false);

    fetch('https://pokeapi.co/api/v2/pokemon/' + nombre).then
}