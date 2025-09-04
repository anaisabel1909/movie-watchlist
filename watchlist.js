const watchlist = document.getElementById("watchlist")


function getMovieByID(idArray) {
    /**
     * map -> percorre o array movies e cria um novo apenas com os ids - ex: ['tt0083658', 'tt1856101', 'tt7428594', 'tt1080585', 'tt14730032', 'tt14730032' // <-- Duplicado ainda está aqui]
     * new Set -> uma coleção que não admite valores iguais (então automaticamente descarta as duplicatas sem precisar de uma função especifica para fazer isso) - ex: Set {'tt0083658', 'tt1856101', 'tt7428594', 'tt1080585', 'tt14730032'}
     * [...] -> desempacota o Set e transforma em array
     */
    
    //const uniqueIDs = [...new Set(searchResults.map(movie => movie.imdbID))]
    
    /**
     * percorre uniqueIDs e faz uma chamada fetch para cada id
     * promises é um array de Promises, onde cada promessa está no estado "pendente" -> esperando para ser concluída em algum momento
     */
    const promises = idArray.map(id => {
        return fetch(`https://www.omdbapi.com/?apikey=f273a108&i=${id}`)
        .then(res => res.json())
    })
    
    /**
     * Promise.all(...) recebe um array de promessas e cria uma única e nova promessa que será resolvida quando todas as promessas do array recebido forem concluídas.
     * se todas as promessas forem resolvidas com sucesso, vai retornar um array com os resultados de cada promessa
     */
    return Promise.all(promises)
}

function renderMovies(moviesArray) {
    const moviesHTML = moviesArray.map(movie => getMovieHTML(movie)).join('')
    watchlist.innerHTML = moviesHTML
}

function getMovieHTML(movieObj) {
    const poster = movieObj.Poster === "N/A" ? 'https://placehold.co/125x185.png?text=Poster+Not+Found' : movieObj.Poster
   return  `
                    <div class="movie-container flex">
                        <div class="movie-poster-container">
                            <img class="movie-poster" src="${poster}" onerror="this.onerror=null; this.src='https://placehold.co/125x185.png?text=Poster+Not+Found';">
                        </div>
                        <div class="movie-info">
                            <div class="movie-header flex">
                                <p class='movie-title'>${movieObj.Title}</p>
                                <svg class='star-icon' width="12" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M5.78671 1.19529C6.01122 0.504306 6.98878 0.504305 7.21329 1.19529L8.01547 3.66413C8.11588 3.97315 8.40384 4.18237 8.72876 4.18237H11.3247C12.0512 4.18237 12.3533 5.11208 11.7655 5.53913L9.66537 7.06497C9.40251 7.25595 9.29251 7.59447 9.39292 7.90349L10.1951 10.3723C10.4196 11.0633 9.62875 11.6379 9.04097 11.2109L6.94084 9.68503C6.67797 9.49405 6.32203 9.49405 6.05916 9.68503L3.95903 11.2109C3.37125 11.6379 2.58039 11.0633 2.8049 10.3723L3.60708 7.90349C3.70749 7.59448 3.59749 7.25595 3.33463 7.06497L1.2345 5.53914C0.646715 5.11208 0.948796 4.18237 1.67534 4.18237H4.27124C4.59616 4.18237 4.88412 3.97315 4.98453 3.66414L5.78671 1.19529Z" fill="#FEC654"/>
                                </svg>
                                <p class='font-size-12 movie-rating'>${movieObj.imdbRating}</p>
                            </div>
                            <div class="movie-details flex">
                                <p class='font-size-12'>${movieObj.Runtime}</p>
                                <p class='font-size-12'>${movieObj.Genre}</p>
                                <div class="remove-movie flex" data-imdbid="${movieObj.imdbID}">
                                    <svg class='remove-icon' width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16ZM5 7C4.44772 7 4 7.44772 4 8C4 8.55228 4.44772 9 5 9H11C11.5523 9 12 8.55229 12 8C12 7.44772 11.5523 7 11 7H5Z" fill="#111827"/>
                                    </svg>
                                    <p class='font-size-12'> Remove</p>
                                </div>
                            </div>
                            <p class="font-size-14 movie-plot">${movieObj.Plot}</p>
                        </div>
                    </div>
                `
}

async function initializePage() {
    const idsFromStorage = JSON.parse(localStorage.getItem('watchlist')) || []
    
    if (idsFromStorage.length > 0) {
        // 1. ESPERA os detalhes dos filmes serem buscados
        const movies = await getMovieByID(idsFromStorage)
        
        // 2. SÓ DEPOIS de ter os dados, renderiza na tela
        renderMovies(movies)
    } else {
        watchlist.innerHTML =
        `
            <div class="watchlist-placeholder">
                <h2>Your watchlist is looking a little empty...</h2>
                <div class="lets-add-movies-div">
                    <a class="lets-add-movies" href="index.html">
                        <svg class='add-icon' width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M25 50C38.8071 50 50 38.8071 50 25C50 11.1929 38.8071 0 25 0C11.1929 0 0 11.1929 0 25C0 38.8071 11.1929 50 25 50ZM28.125 15.625C28.125 13.8991 26.7259 12.5 25 12.5C23.2741 12.5 21.875 13.8991 21.875 15.625V21.875H15.625C13.8991 21.875 12.5 23.2741 12.5 25C12.5 26.7259 13.8991 28.125 15.625 28.125H21.875V34.375C21.875 36.1009 23.2741 37.5 25 37.5C26.7259 37.5 28.125 36.1009 28.125 34.375V28.125H34.375C36.1009 28.125 37.5 26.7259 37.5 25C37.5 23.2741 36.1009 21.875 34.375 21.875H28.125V15.625Z" fill="white"/>
                        </svg>
                        <h4>Let's add some movies!</h4>
                    </a>
                </div>
            </div>
        `
    }
}

function removeFromWatchlist(id) {
    const idsArrayFromStorage = JSON.parse(localStorage.getItem('watchlist')) || []
    //console.log("watchlist antes de excluir: " + idsArrayFromStorage)
    const index = idsArrayFromStorage.indexOf(id)
    idsArrayFromStorage.splice(index, 1)
    localStorage.setItem('watchlist', JSON.stringify(idsArrayFromStorage))
    //console.log("watchlist depois de excluir: " + idsArrayFromStorage)
    initializePage()
}

watchlist.addEventListener('click', function(e) {
    if (e.target.closest('.remove-icon')){
        const imdbID = e.target.closest('.remove-movie').dataset.imdbid;
        removeFromWatchlist(imdbID);
    }
})

initializePage();
