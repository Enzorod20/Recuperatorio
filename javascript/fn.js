async function obtenerApiRyM() { //rym de rick y morty
const response = await fetch('https://rickandmortyapi.com/api/character?page=1')
const data = await response.json();
return data.results;    
}

async function obtenerDatos() {
    const response = await fetch('datos.json');
    const datos = await response.json();
    return datos.results;
}

async function mostrarRickMorty() {
    let array =[];
    let lista10=[];
    array = await obtenerApiRyM();
    lista10 = array.slice(0,10); 
    document.getElementById("muestro").innerHTML = lista10.map(u =>
        `<p>nombre: ${u.name}<p>
        <p>stado: ${u.status}<p>
        <img src=${u.image} alt="foto"> 
        <br>`
    ).join('')
}

async function mostrarPersona() {
    let usuario = [];
    let lista10 = [];
    usuario = await obtenerDatos();
    lista10 = usuario.slice(0,10);
    document.getElementById("mostrar").innerHTML = lista10.map(u=>
        `<p>nombre: ${u.name.first}</p>
        <p>email: ${u.email}</p>
        <img src=${u.picture.thumbnail} alt="foto">
        <br>
        `).join('')
}