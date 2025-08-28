const pokemonList = document.getElementById('pokemonList')
const loadMoreButton = document.getElementById('loadMoreButton')

const maxRecords = 151
const limit = 10
let offset = 0

function convertPokemonToLi(pokemon) {


    return `
    <li class="pokemon ${pokemon.type}" onclick='openPokemonModal(${JSON.stringify(pokemon)})'>

      <span class="number">#${pokemon.number}</span>
      <span class="name">${pokemon.name}</span>

      <div class="detail">
        <ol class="types">
          ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
        </ol>

        <img src="${pokemon.photo}" alt="${pokemon.name}">
      </div>
    </li>
  `
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map(convertPokemonToLi).join('')
        pokemonList.innerHTML += newHtml
    })
}

loadPokemonItens(offset, limit)

loadMoreButton.addEventListener('click', () => {
    offset += limit
    const qtdRecordsWithNexPage = offset + limit

    if (qtdRecordsWithNexPage >= maxRecords) {
        const newLimit = maxRecords - offset
        loadPokemonItens(offset, newLimit)
        loadMoreButton.parentElement.removeChild(loadMoreButton)
    } else {
        loadPokemonItens(offset, limit)
    }
})


window.openPokemonModal = function (pokemon) {
    const modal = document.getElementById("pokemonModal");
    const profile = document.getElementById("pokemonProfile");
    const mainType = pokemon.type;

    profile.innerHTML = `
        <div class="modal-card ${mainType}">
            <h2>${pokemon.name} <span>#${pokemon.number}</span></h2>
            <img src="${pokemon.photo}" alt="${pokemon.name}">
            
            <div class="info">
                <p><strong>Altura:</strong> ${pokemon.height} m</p>
                <p><strong>Peso:</strong> ${pokemon.weight} kg</p>
            </div>
            
            <div class="types">
                ${pokemon.types.map((t) => `<span class="type ${t}">${t}</span>`).join('')}
            </div>

            <h3>Stats</h3>
            <ul class="stats">
                ${pokemon.stats.map(s => `<li><strong>${s.name}:</strong> ${s.value}</li>`).join('')}
            </ul>
        </div>
    `;

    modal.style.display = "block";
};


pokemonList.addEventListener('click', (e) => {
    const li = e.target.closest('.pokemon')
    if (!li) return
    const number = li.dataset.number
    const name = li.dataset.name
    const photo = li.dataset.photo
    const types = JSON.parse(li.dataset.types)
    openPokemonModal(number, name, photo, types)
})


if (closeBtn) {
    closeBtn.onclick = () => { modal.style.display = "none" }
}
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = "none"
})


window.openPokemonModal = openPokemonModal