const container = document.querySelector('.cards-container');
const searchInput = document.querySelector('#pokemon-search');
const typeFilter = document.querySelector('#type-filter');
const sortSelect = document.querySelector('#sort-order');

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function renderPokemons(list) {
    if (list.length === 0) {
        container.innerHTML = '<p class="empty-state">No Pokémon found. Try another search.</p>';
        return;
    }

    container.innerHTML = list.map(pokemon => {
        const imageUrl = pokemon.img.replace(/^http:/, 'https:');
        const types = pokemon.type.map(type =>
            `<span class="type-badge">${escapeHtml(type)}</span>`
        ).join('');
        const weaknesses = pokemon.weaknesses.length
            ? pokemon.weaknesses.map(escapeHtml).join(' · ')
            : 'None';
        const candyCount = pokemon.candy_count === undefined
            ? 'None'
            : pokemon.candy_count;

        return `
            <article class="card">
                <span class="badge-num">#${escapeHtml(pokemon.num)}</span>
                <h2 class="pokemon-name">${escapeHtml(pokemon.name)}</h2>
                <img class="pokemon-image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(pokemon.name)}" loading="lazy">
                <div class="pokemon-types">${types}</div>
                <div class="pokemon-details">
                    <p class="pokemon-info">Candy count: ${escapeHtml(candyCount)}</p>
                    <p class="pokemon-info">${escapeHtml(pokemon.weight)}</p>
                    <p class="pokemon-weaknesses"><strong>Weaknesses:</strong> ${weaknesses}</p>
                </div>
            </article>
        `;
    }).join('');
}

const types = [...new Set(pokemons.flatMap(pokemon => pokemon.type))]
    .sort((first, second) => first.localeCompare(second));

types.forEach(type => {
    const option = document.createElement('option');
    option.value = type;
    option.textContent = type;
    typeFilter.append(option);
});

function updatePokemons() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const selectedType = typeFilter.value;
    const sortOrder = sortSelect.value;

    const filteredPokemons = pokemons
        .filter(pokemon =>
            pokemon.name.toLocaleLowerCase().includes(query) &&
            (selectedType === 'all' || pokemon.type.includes(selectedType))
        )
        .slice();

    if (sortOrder === 'number-desc') {
        filteredPokemons.sort((first, second) => Number(second.num) - Number(first.num));
    } else if (sortOrder === 'name-asc') {
        filteredPokemons.sort((first, second) => first.name.localeCompare(second.name));
    } else if (sortOrder === 'name-desc') {
        filteredPokemons.sort((first, second) => second.name.localeCompare(first.name));
    } else {
        filteredPokemons.sort((first, second) => Number(first.num) - Number(second.num));
    }

    renderPokemons(filteredPokemons);
}

searchInput.addEventListener('input', updatePokemons);
typeFilter.addEventListener('change', updatePokemons);
sortSelect.addEventListener('change', updatePokemons);

updatePokemons();
