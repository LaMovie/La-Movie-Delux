// SCROLL
setTimeout(() => {
    var destino = document.querySelector('.dato');
    if (destino) {
        var posicionY = destino.getBoundingClientRect().top + window.scrollY;

        // 1. Baja suavemente hacia .dato
        window.scroll({
            top: posicionY - 20,
            behavior: 'smooth'
        });

        setTimeout(() => {
            window.scroll({
                top: 0,
                behavior: 'smooth'
            });
        }, 600);
    }
}, 800);


// Detectar cuando entra o sale de fullscreen
document.addEventListener('fullscreenchange', function() {
    if (document.fullscreenElement) {
        // Si estamos en pantalla completa, bloquear orientación horizontal
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape');
        }
    } else {
        // Si salimos de pantalla completa, volver a orientación vertical
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('portrait');
        }
    }
});


// ⚠️ ATENCIÓN
function obtenerK() {
    var t1 = atob("YWQ3YjIxNTk=");
    var t2 = atob("MmMwYjk0YzU=");
    var t3 = atob("YzU5YjhiZTY=");
    var t4 = atob("ZWM3MjllMmM=");
    return t2 + t4 + t3 + t1;
}


var params = new URLSearchParams(window.location.search);
var TITULO = params.get('titulo');
var URL_PARAM = params.get('url');

window.addEventListener('DOMContentLoaded', () => {
    // A. Mostrar Título y cargar TMDB inmediatamente
    if (TITULO) {
        let tituloLimpio = TITULO.replace(/🍿|🌐|📺|⚙️|🧋/g, '').trim();
        let ElementoT = document.getElementById('T');
        if (ElementoT) ElementoT.textContent = TITULO;

        cargarTMDB(tituloLimpio);
    }


    (function () {
        var scripts = [
            "https://lamovie.github.io/Buscador/GENEROS/TERROR.js",
            "https://lamovie.github.io/Buscador/GENEROS/ACCION.js",
            "https://lamovie.github.io/Buscador/GENEROS/FICCION.js",
            "https://lamovie.github.io/Buscador/GENEROS/COMEDY.js",
            "https://lamovie.github.io/Buscador/GENEROS/SERIES.js",
            "https://lamovie.github.io/Buscador/GENEROS/ANIME.js",
            "https://lamovie.github.io/Buscador/GENEROS/TV.js"
        ];
        var cargados = 0;

        scripts.forEach(function (src) {
            var el = document.createElement("script");
            el.src = src;
            el.onload = function () {
                cargados++;
                if (cargados === scripts.length) {
                    if (typeof construirLista === "function") construirLista();
                if (URL_PARAM) {
            if (URL_PARAM.includes('solo-latino') && !URL_PARAM.includes('drama')) {
                cargarEpisodiosSoloLatino(URL_PARAM);
            }
            document.getElementById("I").src = formatearEnlace(URL_PARAM);
            var tituloUrl = params.get('titulo') || params.get('nombre') || '';
            if (tituloUrl) actualizarMetadatosEnlace(tituloUrl);
        } else {
                        reproducirDesdeDB(TITULO);
                    }
                }
            };
            document.head.appendChild(el);
        });
    })();

});

// FUNCIÓN PARA BUSCAR Y REPRODUCIR (PELÍCULA O SERIE)
function reproducirDesdeDB(tituloABuscar) {
    if (!tituloABuscar) return;

    var procesarGrupo = (array, tipoDefecto) =>
        (typeof array !== 'undefined' && Array.isArray(array))
            ? array.map(item => ({ ...item, _tipoForzado: tipoDefecto }))
            : [];

    let DB_COMPLETA = [
        ...procesarGrupo(TERROR, 'Terror'),
        ...procesarGrupo(ACCION, 'Acción'),
        ...procesarGrupo(FICCION, 'Ficción'),
        ...procesarGrupo(COMEDY, 'Comedia'),
        ...procesarGrupo(ANIME, 'Anime'),
        ...procesarGrupo(SERIES, 'Serie'),
        ...procesarGrupo(TV, 'Tv')
    ];


    function normalizarTexto(texto) {
        return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/🍿|🌐|📺|⚙️|🧋/g, '').trim().toLowerCase();
    }

    let nombreBusqueda = normalizarTexto(tituloABuscar);

    let itemEncontrado = DB_COMPLETA.find(item => {
        let nombreDB = normalizarTexto(item.NAME || item.name || "");
        return nombreDB === nombreBusqueda;
    });

    let Iframe = document.getElementById('I');
    let Caja = document.getElementById('Caja');

    if (!itemEncontrado) {
        console.warn("No se encontró el título exacto en la base de datos local.");
        return;
    }

    let urlExtraida = itemEncontrado.URL || itemEncontrado.url || "";

    // 📎 MANEJO DE CAPÍTULOS O PELÍCULA
    if (itemEncontrado.CAPS && itemEncontrado.CAPS.length > 0) {
        Caja.innerHTML = '';
        let botones = [];

        itemEncontrado.CAPS.forEach((capitulo, index) => {
            let boton = document.createElement('a');
            boton.textContent = capitulo.cap;
            boton.className = 'Btn';

            boton.onclick = () => {
                Iframe.src = formatearEnlace(capitulo.link);
                botones.forEach(b => {
                    b.style.background = 'blue';
                    b.style.color = 'white';
                    b.style.boxShadow = 'none';
                });
                boton.style.background = '#4f9';
                boton.style.color = '#000';
                boton.style.boxShadow = '0 0 10px rgba(68, 255, 153, 0.8)';
            };

            Caja.appendChild(boton);
            botones.push(boton);

            // Auto-reproducir capítulo 1
            if (index === 0) boton.onclick();
        });
        } else {
        Caja.innerHTML = '';
        Iframe.src = formatearEnlace(urlExtraida);
        if (urlExtraida.includes('solo-latino') && !urlExtraida.includes('drama') && typeof cargarEpisodiosSoloLatino === 'function') {
            cargarEpisodiosSoloLatino(urlExtraida);
        }
    }
}


// FUNCIÓN PARA FORMATEAR ENLACES (Mantiene tu lógica de PC intacta)
function formatearEnlace(enlace) {
    if (!enlace) return "";

    if (enlace.includes('solo-latino')) {
        return "m3u8player.html?src=" + encodeURIComponent(enlace);
    }

    var isMobile = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);


    // 💻 MODO PC
    if (!isMobile && enlace.includes('latino.solo')) {
        enlace = enlace.replace(/latino.*?latino/, 'h5.swplayer');
    }

    if (enlace.includes('file')) {
        let audio = document.getElementById('AA');
        var esMobile = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

        if (esMobile) {
            if (audio) audio.play().catch(e => console.log("Audio bloqueado", e));
        }

        return enlace.replace(/view.*/, 'preview');
    }
    if (enlace.includes('www.dropbox.com')) {
        return enlace.replace('www.dropbox.com', 'dl.dropboxusercontent.com');
    }
    return enlace;
}


// 📜 TMDB API
async function cargarTMDB(N) {
    var Aux = document.getElementById("Aux");
    try {
        var k = obtenerK();
        var searchUrl = "https://api.themoviedb.org/3/search/movie?api_key=" + k + "&query=" + encodeURIComponent(N) + "&language=es-ES";

        var response = await fetch(searchUrl);
        var data = await response.json();

        if (data.results && data.results.length > 0) {
            var peli = data.results[0];
            var movieId = peli.id;
            var detailUrl = "https://api.themoviedb.org/3/movie/" + movieId + "?api_key=" + k + "&language=es-ES&append_to_response=credits,videos&include_video_language=es,en";
            var detailRes = await fetch(detailUrl);
            var detailData = await detailRes.json();

            var titulo = detailData.title;
            var año = detailData.release_date ? detailData.release_date.split('-')[0] : "N/A";
            var sinopsis = detailData.overview || "No hay sinopsis disponible.";
            var genero = detailData.genres && detailData.genres.length > 0 ? detailData.genres.map(g => g.name).join(", ") : "Desconocido";
            var directorObj = detailData.credits.crew.find(miembro => miembro.job === "Director");
            var director = directorObj ? directorObj.name : "Desconocido";
            var poster = detailData.poster_path ? "https://image.tmdb.org/t/p/w500" + detailData.poster_path : "";

            var trailer = detailData.videos && detailData.videos.results ? detailData.videos.results.find(v => v.type === "Trailer" && v.site === "YouTube") : null;
            var trailerKey = trailer ? trailer.key : null;

            var botonTrailerHTML = trailerKey ? `<button class="btn-trailer" style="padding: 3px 10px; font-size: 11px; margin: 0 0 0 10px; box-shadow: none;" onclick="abrirTrailer('${trailerKey}')">▶Tráiler</button>` : '';

            Aux.innerHTML = `
              <div class="result-section">
                <img src="${poster}" alt="${titulo}" style="width: 23%; height: 13vh; border-radius: 12px; margin-right: 15px; margin-bottom: 5px;">
                <div class="result-title" style="font-size: 1.1rem; font-weight: bold; margin-bottom: 5px;">${titulo} (${año})</div>
                <p style="margin: 5px 0; font-size: 0.95rem;"><strong>🎬 Género:</strong> ${genero}</p>
                <p style="margin: 5px 0; font-size: 0.95rem; display: flex; align-items: center;"><strong>🎥 Director:</strong> ${director} ${botonTrailerHTML}</p><br/>
                <div id="S" style="margin-top: 10px;">
                    <p style="margin: 0;"><strong>📝 Sinopsis:</strong> ${sinopsis}</p>
                </div>
              </div>
            `;
        }
    } catch (error) {
        console.error("Error API TMDb:", error);
    }
}

window.abrirTrailer = function(youtubeKey) {
    var modal = document.getElementById("trailerModal");
    var contenedorVideo = document.querySelector(".video-container");
    contenedorVideo.innerHTML = `<iframe id="iframeTrailer" src="https://www.yout-ube.com/embed/${youtubeKey}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    modal.style.display = "block";
};

window.cerrarTrailer = function() {
    var modal = document.getElementById("trailerModal");
    var contenedorVideo = document.querySelector(".video-container");
    modal.style.display = "none";
    contenedorVideo.innerHTML = "";
};


// CARGAR DATOS LOCAL

function cargarSugerencias() {
    const contenedor = document.getElementById('Sugerencias');
    if (!contenedor) return;

    // 2. Mezclar el array aleatoriamente
    let mezcladas = [...baseDePeliculas].sort(() => 0.5 - Math.random());

    var isMobile = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    let seleccionadas;

    if (!isMobile) {
        seleccionadas = mezcladas.slice(0, 8);
    } else {
        seleccionadas = mezcladas.slice(0, 6);
    }

    // AQUÍ SE APLICAN LOS SPANS PARA LA ANIMACIÓN DE SALTOS
    let html = '<h3 class="sug-titulo">🧋 <span class="salto-1">TE</span> <span class="salto-2">PODRÍA</span> <span class="salto-3">INTERESAR</span> 🧋</h3><div class="sug-wrapper">';

    seleccionadas.forEach(peli => {
        let tituloCodificado = encodeURIComponent(peli.titulo);
        let urlCodificada = encodeURIComponent(peli.url);


                    var tituloEscapado = (peli.titulo || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            var urlEscapada = (peli.url || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            var esDriveBool = Boolean(peli.esDrive);
            var accionClick = `onclick="seleccionarSugerencia('${tituloEscapado}', '${urlEscapada}', ${esDriveBool})"`;


        html += `
        <div class="sug-item" ${accionClick}>
            <img src="${peli.img}" alt="${peli.titulo}">
            <h4>${peli.titulo}</h4>
        </div>`;
    });

    html += '</div>';


    contenedor.innerHTML = html;
}

  
  function seleccionarSugerencia(titulo, url, esDrive) {
    var isMobile = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    var tituloCodificado = encodeURIComponent(titulo || "");

    if (titulo && typeof actualizarMetadatosEnlace === "function") {
        actualizarMetadatosEnlace(titulo);
    }

    if (url && url.includes("solo-latino")) {
        if (url.includes("drama")) {
            window.location.href = isMobile ? url : url.replace("latino.solo-latino", "h5.swplayer");
            return;
        }
        var Iframe = document.getElementById("I");
        if (Iframe) {
            Iframe.src = "m3u8player.html?src=" + encodeURIComponent(url);
        }
        if (typeof cargarEpisodiosSoloLatino === "function") {
            cargarEpisodiosSoloLatino(url);
        }
        window.scroll({ top: 0, behavior: "smooth" });
        return;
    }

    if (isMobile) {
        if (esDrive) {
            window.location.href = "?titulo=" + tituloCodificado;
        } else {
            window.location.href = url;
        }
    } else {
        if (!esDrive && url) {
            var ENLACE = url.replace("latino.solo-latino", "h5.swplayer");
            window.location.href = ENLACE;
        } else {
            window.location.href = "?titulo=" + tituloCodificado;
        }
    }
}



// Ejecutar cuando el reproductor termine de cargar
document.addEventListener('DOMContentLoaded', cargarSugerencias);


// ABRIR Y CERRAR MODAL
function abrirModalReporte() {
    let tituloActual = "Título no identificado";
    const elementoTitulo = document.querySelector('#T');

    if (elementoTitulo && elementoTitulo.innerText.trim() !== "") {
        tituloActual = elementoTitulo.innerText.trim();
    } else {
        tituloActual = document.title;
    }

    document.getElementById('titulo-reproduciendo').innerText = tituloActual;
    document.getElementById('modal-reporte').style.display = 'flex';
}

function cerrarModalReporte() {
    document.getElementById('modal-reporte').style.display = 'none';
    // Limpiar campos
    document.getElementById('motivo-reporte').value = "Enlace Caído";
    document.getElementById('pelicula-buscada').value = "";
    document.getElementById('grupo-buscada').style.display = 'none';
}

// MOSTRAR/OCULTAR CAMPO SI ES "Película No Encontrada"
function evaluarMotivo(valor) {
    const grupoBuscada = document.getElementById('grupo-buscada');
    if (valor === "Película No Encontrada") {
        grupoBuscada.style.display = 'block';
        document.getElementById('pelicula-buscada').focus();
    } else {
        grupoBuscada.style.display = 'none';
    }
}

// ENVIAR REPORTE A FORMSUBMIT
function enviarReporte() {
    const titulo = document.getElementById('titulo-reproduciendo').innerText;
    const motivo = document.getElementById('motivo-reporte').value;
    const peliculaBuscada = document.getElementById('pelicula-buscada').value.trim();

    // Validación si eligió "Película No Encontrada" pero no escribió cuál
    if (motivo === "Película No Encontrada" && peliculaBuscada === "") {
        alert("Por favor, escribe el nombre de la película que estabas buscando.");
        document.getElementById('pelicula-buscada').focus();
        return;
    }

    const btnEnviar = document.getElementById('btn-enviar-reporte');
    const textoOriginal = btnEnviar.innerText;
    btnEnviar.innerText = "Enviando... ⏳";
    btnEnviar.disabled = true;

    // Construir los datos para el correo
    const datosEnvio = {
        _subject: `🚩 Reporte de Fallo: ${motivo} - ${titulo}`,
        "Película Afectada": titulo,
        "Motivo del Reporte": motivo
    };

    if (motivo === "Película No Encontrada") {
        datosEnvio["Película que buscaba el usuario"] = peliculaBuscada;
    }


    // ENVÍO SILENCIOSO MEDIANTE FORMSUBMIT CON EXCEPCIÓN DE SEGURIDAD
    fetch("https://formsubmit.co/ajax/lamoviedeoro@gmail.com", {
        method: "POST",
        referrerPolicy: "strict-origin-when-cross-origin",
        // <--- ESTA ES LA LÍNEA MÁGICA

        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(datosEnvio)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success === "true" || data.success === true) {
            Swal.fire({
                title: '📜"¡Muchas Gracias! Tu Reporte Ha Sido Enviado Con Éxito."📜',
                icon: 'info'
            });
            cerrarModalReporte();
        } else {
            alert("🛠️...🛠️");
        }
    })
    .catch(error => {
        alert("Error de conexión. Revisa tu internet o intenta más tarde.");
        console.error(error);
    })
    .finally(() => {
        btnEnviar.innerText = textoOriginal;
        btnEnviar.disabled = false;
    });
}


// BUSCADOR 🔍
var PELI = ['file', 'movie', 'vidyard.com', 'dropbox', 'gallery=open', '.mp4'];
var SERIE = ['folders', 'drama', 'publicfoldergrid'];

function limpiarBuscador() {
    var buscadorInput = document.getElementById("buscador");
    var listaEl = document.getElementById("Lista");
    var noEl = document.getElementById("No");
    var tituloHeader = document.getElementById("HH");

    if (buscadorInput) {
        buscadorInput.value = "";
        buscadorInput.style.display = "none";
    }
    if (tituloHeader) tituloHeader.style.display = "block";
    if (listaEl) listaEl.style.display = "none";
    if (noEl) noEl.style.display = "none";
}


function construirLista() {
    var procesarGrupo = (array, tipoDefecto) =>
        (typeof array !== 'undefined' && Array.isArray(array))
            ? array.map(item => ({ ...item, _tipoForzado: tipoDefecto }))
            : [];

    var PELIS = [
        ...procesarGrupo(TERROR, 'Terror'),
        ...procesarGrupo(ACCION, 'Acción'),
        ...procesarGrupo(FICCION, 'Ficción'),
        ...procesarGrupo(COMEDY, 'Comedia'),
        ...procesarGrupo(ANIME, 'Anime'),
        ...procesarGrupo(SERIES, 'Serie'),
        ...procesarGrupo(TV, 'Tv')
    ];

    var lista = document.getElementById("Lista");
    if (!lista) return;
    lista.innerHTML = "";

    PELIS.forEach(item => {
        var li = document.createElement("li");
        var a = document.createElement("a");

        var url = (item.URL || item.url || '');
        var name = item.NAME || item.name || '';
        var nombreMin = name.toLowerCase();

        var tipo = item._tipoForzado || 'Película';

        if (nombreMin.includes('tv')) {
            tipo = 'TV';
        } else if (url.includes('PRE-ESTRENOS')) {
            tipo = 'Copy';
        } else if (url.includes('lamovie.la')) {
            tipo = 'Aux';
        }

        a.href = "javascript:void(0);";
        a.dataset.tipo = tipo;
        a.dataset.url = url;

        a.innerHTML = `<span class="titulo-txt">${name}</span> <span style="font-size: 11px; color: #f19; font-weight: normal; margin-left: 8px;"><br/>(${tipo})</span>`;
        a.classList.add("Data");

        li.appendChild(a);
        lista.appendChild(li);
    });
}

document.addEventListener("keyup", e => {
    function Tildes(texto, preservarÑ = false) {
        let limpio = texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        if (!preservarÑ) {
            limpio = limpio.replace(/ñ/g, "n");
        }
        return limpio;
    };

    var In = e.target.value.toLowerCase().trim();
    var incluyeÑ = In.includes("ñ");
    var Data = document.querySelectorAll(".Data");
    let foundMatch = false;
    var Input = Tildes(In.replace(/\s+/g, ' '), incluyeÑ);

    if (e.target.matches("#buscador")) {
        var listaEl = document.getElementById("Lista");
        var noEl = document.getElementById("No");
        if (listaEl) listaEl.style.display = Input === '' ? "none" : "block";

        Data.forEach(item => {
            let elTitulo = item.querySelector(".titulo-txt") ? item.querySelector(".titulo-txt").textContent : item.textContent;
            let itemText = Tildes(elTitulo.toLowerCase().trim(), incluyeÑ);

            if (itemText.includes(Input)) {
                item.classList.remove("filtro");
                foundMatch = true;
            } else {
                item.classList.add("filtro");
            }
        });

        if (noEl) noEl.style.display = foundMatch ? "none" : "block";
    }
});


function actualizarMetadatosEnlace(tituloCrudo) {
    if (!tituloCrudo) return;
    var tituloLimpio = tituloCrudo.replace(/🍿|🌐|📺|⚙️|🧋/g, '').trim();
    var elementoT = document.getElementById('T');
    if (elementoT) elementoT.textContent = tituloCrudo;
    if (tituloLimpio && typeof cargarTMDB === 'function') {
        cargarTMDB(tituloLimpio);
    }
}

// FUNCIÓN CENTRALIZADA PARA PROCESAR ENLACES
function procesarEnlace(matchedItem) {
    if (!matchedItem) return;

    var spanTitulo = matchedItem.querySelector(".titulo-txt");
    var NN = spanTitulo ? spanTitulo.textContent : matchedItem.textContent;
    var tituloLimpio = NN.replace(/🍿|🌐|📺|⚙️|🧋/g, '').trim();

    var isMobile = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    var EXE = ['movie', 'pcloud', 'share.vidyard', 'folder', 'drama'];

    var tipo = matchedItem.dataset.tipo;
    var url = matchedItem.dataset.url;
    var PELICULAS = ['Terror', 'Acción', 'Ficción', 'Comedia', 'Anime'];

        limpiarBuscador();
 actualizarMetadatosEnlace(NN);
 window.scroll({ top: 0, behavior: "smooth" });

      
    if (tipo === 'Copy') {
        window.location.href = `${url}?texto=${encodeURIComponent(tituloLimpio)}`;
    } else if (PELICULAS.some(pp => tipo.includes(pp)) && !EXE.some(s => url.includes(s))) {
        window.location.href = `?titulo=${encodeURIComponent(tituloLimpio)}`;
    } else if (tipo === 'Aux') {
        window.location.href = `AUX.html?titulo=${encodeURIComponent(NN)}`;
    } else if (NN.includes('🧋')) {
        window.location.href = `?titulo=${encodeURIComponent(NN)}`;
    } else if (NN.includes('Tv')) {
        window.location.href = `?titulo=${encodeURIComponent(NN)}`;
    } else {
                        if (url.includes('solo-latino')) {
            if (url.includes('drama')) {
                window.location.href = isMobile ? url : url.replace('latino.solo-latino', 'h5.swplayer');
            } else {
                cargarEpisodiosSoloLatino(url);
                var Iframe = document.getElementById('I');
                if (Iframe) {
                    Iframe.src = "m3u8player.html?src=" + encodeURIComponent(url);
                }
            }
        } else if (isMobile) {
            window.location.href = url;
        } else {
            window.location.href = url.replace('latino.solo-latino', 'h5.swplayer');
        }
    }
}


// NUEVA FUNCIÓN PARA EJECUTAR LA BÚSQUEDA (COMPARTIDA POR ENTER Y LUPA)
function ejecutarBusqueda(valorInput) {
    var In = valorInput.toLowerCase().trim();
    if (In === "") return;

    function Tildes(texto, preservarÑ = false) {
        let limpio = texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        if (!preservarÑ) {
            limpio = limpio.replace(/ñ/g, "n");
        }
        return limpio;
    }

    var incluyeÑ = In.includes("ñ");
    var InputLimpiado = Tildes(In.replace(/\s+/g, ' '), incluyeÑ);
    var matchedItem = null;
    var elementosData = document.querySelectorAll(".Data");

    for (var i = 0; i < elementosData.length; i++) {
        var spanTitulo = elementosData[i].querySelector(".titulo-txt");
        var textoCrudo = spanTitulo ? spanTitulo.textContent : elementosData[i].textContent;

        var textoSinEmojis = textoCrudo.replace(/🍿|🌐|📺|⚙️|🧋/g, '').trim();
        var textoItem = Tildes(textoSinEmojis.toLowerCase(), incluyeÑ);

        if (textoItem === InputLimpiado) {
            matchedItem = elementosData[i].tagName.toLowerCase() === 'a' ? elementosData[i] : elementosData[i].querySelector("a") || elementosData[i];
            break;
        }
    }

    if (matchedItem) {
        procesarEnlace(matchedItem);
    } else {
        if (typeof Check === "function") {
            Check();
        }
    }
}

// MANEJO REAL DEL ENTER
document.addEventListener("keydown", function(event) {
    if (event.target.matches("#buscador") && event.key === "Enter") {
        event.preventDefault();
        ejecutarBusqueda(event.target.value);
    }
});


// MANEJO DEL CLICK
document.addEventListener("click", function(event) {
    var matchedItem = event.target.closest("a");

    if (matchedItem && matchedItem.classList.contains("Data")) {
        event.preventDefault();
        procesarEnlace(matchedItem);
    }
});

function Check() {
    var isMobile = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const urlDestino = `${'GOOGLE.html'}?texto=${buscador.value}`;
    var domain = isMobile ? urlDestino : 'https://www.google.com/search?q=site:sololatino.net+' + encodeURIComponent(buscador.value);

    limpiarBuscador();
    window.location.href = domain;
}

// MANEJO DEL CLICK EN LA LUPA (#Search)
Search.onclick = () => {
    var valorInput = buscador.value.trim();
    if (valorInput !== "") {
        // Si hay texto escrito, ejecuta la búsqueda como si se presionara "Enter"
        ejecutarBusqueda(valorInput);
    } else {
        // Si no hay texto, hace el toggle (muestra/oculta el input)
        buscador.style.display = buscador.style.display === 'block' ? 'none' : 'block';
        HH.style.display = buscador.style.display === 'block' ? 'none' : 'block';
        buscador.focus();
    }
};

No.onclick = () => {
    Check();
}


Sug.onclick = () => {
    PANEL.style.display = 'block';
    Sug.style.color = 'blue';
}
Salir.onclick = () => {
    PANEL.style.display = 'none';
    Sug.style.color = 'gray';
}

 
 // 🧋 SOLO LATINO
  function cargarEpisodiosSoloLatino(urlOriginal) {
    var Caja = document.getElementById('Caja');
    var Iframe = document.getElementById('I');
    if (!Caja || !Iframe || !urlOriginal) return;

    fetch("https://awesome-stream-link-flow.base44.app/api/public-routes/get-stream?url=" + encodeURIComponent(urlOriginal))
        .then(function(res) { return res.json(); })
        .then(function(data) {
            if (!data || !Array.isArray(data.episodios) || data.episodios.length === 0) return;

            Caja.innerHTML = '';
            var botones = [];

            data.episodios.forEach(function(ep, idx) {
                var boton = document.createElement('a');
                boton.textContent = ep.cap || ("Cap " + (idx + 1));
                boton.className = 'Btn';

                boton.onclick = function() {
                    Iframe.src = "m3u8player.html?src=" + encodeURIComponent(ep.link);
                    botones.forEach(function(b) {
                        b.style.background = 'blue';
                        b.style.color = 'white';
                        b.style.boxShadow = 'none';
                    });
                    boton.style.background = '#4f9';
                    boton.style.color = '#000';
                    boton.style.boxShadow = '0 0 10px rgba(68, 255, 153, 0.8)';
                };

                Caja.appendChild(boton);
                botones.push(boton);
            });
        })
        .catch(function(err) {
            console.error("Error cargando episodios:", err);
        });
}


// INTENT
function abrirFuera(urlDestino) {
    var urlSinProtocolo = urlDestino.replace("https://", "");

    var intentURL = "intent://" + urlSinProtocolo + "#Intent;scheme=https;action=android.intent.action.VIEW;end;";

    window.location.href = intentURL;
}





