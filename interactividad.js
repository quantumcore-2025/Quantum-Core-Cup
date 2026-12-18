/* =========================================
   QUANTUM CORE CUP 2027
   INTERACTIVIDAD GENERAL
========================================= */

(() => {

    "use strict";

    const E = EDICION;

    const $ = selector =>
        document.querySelector(selector);

    const $$ = selector =>
        document.querySelectorAll(selector);

    const pagina = document.body.dataset.page;

    const niveles = {

        basico: "Básico",
        intermedio: "Intermedio",
        avanzado: "Avanzado"

    };

    const duraciones = {

        basico: [90, 120],
        intermedio: [150, 150],
        avanzado: [180, 180, 240]

    };

    const facebook =
        "https://www.facebook.com/profile.php?id=61597213534616";

    /* =========================================
       NAVEGACIÓN
    ========================================= */

    const paginas = [

        {
            id: "inicio",
            nombre: "Inicio",
            url: "index.html"
        },

        {
            id: "olimpiada",
            nombre: "Olimpiada",
            url: "olimpiada.html"
        },

        {
            id: "categorias",
            nombre: "Categorías",
            url: "categorias.html"
        },

        {
            id: "cronograma",
            nombre: "Cronograma",
            url: "cronograma.html"
        },

        {
            id: "recursos",
            nombre: "Recursos",
            url: "recursos.html"
        },

        {
            id: "resultados",
            nombre: "Resultados",
            url: "resultados.html"
        },

        {
            id: "preguntas",
            nombre: "Ayuda",
            url: "preguntas.html"
        },

        {
            id: "inscripcion",
            nombre: "Inscripción",
            url: "inscripcion.html"
        }

    ];

    const header = $("#header");

    if (header) {

        header.innerHTML = `

            <div class="container navbar">

                <a href="index.html" class="brand">

                    <img src="${E.logotipos.color}"
                         alt="Quantum Core Cup"
                         width="56"
                         height="56">

                    <div>

                        <strong>QUANTUM CORE CUP</strong>

                        <small>Olimpiada de Química</small>

                    </div>

                </a>

                <button class="menu-button"
                        id="menu"
                        type="button"
                        aria-expanded="false"
                        aria-controls="nav">

                    ☰ Menú

                </button>

                <nav class="nav-links"
                     id="nav"
                     aria-label="Navegación principal">

                    ${paginas.map(item => `

                        <a href="${item.url}"

                           class="${
                               item.id === "inscripcion"
                               ? "btn btn-primary"
                               : ""
                           } ${
                               pagina === item.id
                               ? "active"
                               : ""
                           }"

                           ${
                               pagina === item.id
                               ? 'aria-current="page"'
                               : ""
                           }>

                            ${item.nombre}

                        </a>

                    `).join("")}

                </nav>

            </div>

        `;

        const menu = $("#menu");

        const nav = $("#nav");

        function cerrarMenu() {

            nav.classList.remove("open");

            menu.setAttribute("aria-expanded", "false");

            menu.textContent = "☰ Menú";

        }

        menu.addEventListener("click", () => {

            const abierto =
                nav.classList.toggle("open");

            menu.setAttribute(
                "aria-expanded",
                String(abierto)
            );

            menu.textContent =
                abierto ? "✕ Cerrar" : "☰ Menú";

        });

        nav.querySelectorAll("a").forEach(enlace => {

            enlace.addEventListener(
                "click",
                cerrarMenu
            );

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                cerrarMenu();

            }

        });

        document.addEventListener("click", event => {

            if (!header.contains(event.target)) {

                cerrarMenu();

            }

        });

    }

    /* =========================================
       PIE DE PÁGINA
    ========================================= */

    const footer = $("#footer");

    if (footer) {

        footer.innerHTML = `

            <div class="container">

                <div class="footer-grid">

                    <div>

                        <div class="footer-brand">

                            <a href="${E.enlaces.institucional}"
                               target="_blank"
                               rel="noopener">

                                <img src="${E.logotipos.organizador}"
                                     alt="Quantum Core"
                                     width="65"
                                     height="65">

                            </a>

                            <div>

                                <small>ORGANIZADO POR</small>

                                <br>

                                <strong>Quantum Core</strong>

                            </div>

                        </div>

                        <p>

                            Iniciativa de divulgación y formación
                            científica en español que promueve
                            el aprendizaje de la química.

                        </p>

                        <br>

                        <a href="${E.enlaces.institucional}"
                           class="hero-link"
                           target="_blank"
                           rel="noopener">

                            Conoce Quantum Core ↗

                        </a>

                    </div>

                    <div>

                        <h3>Quantum Core Cup</h3>

                        <div class="footer-links">

                            <a href="olimpiada.html">
                                La olimpiada
                            </a>

                            <a href="categorias.html">
                                Categorías
                            </a>

                            <a href="cronograma.html">
                                Cronograma
                            </a>

                            <a href="recursos.html">
                                Bases y temarios
                            </a>

                            <a href="recursos.html#preparatorios">
                                Problemas preparatorios
                            </a>

                            <a href="recursos.html#examenes">
                                Exámenes y soluciones
                            </a>

                            <a href="resultados.html">
                                Resultados
                            </a>

                            <a href="preguntas.html">
                                Preguntas frecuentes
                            </a>

                        </div>

                    </div>

                    <div>

                        <h3>Canales oficiales</h3>

                        <div class="footer-links">

                            <a href="${E.enlaces.instagram}"
                               target="_blank"
                               rel="noopener">

                                Instagram · @quantumcore_2025

                            </a>

                            <a href="${facebook}"
                               target="_blank"
                               rel="noopener">

                                Facebook · Quantum Core

                            </a>

                            <a href="${E.enlaces.linkedin}"
                               target="_blank"
                               rel="noopener">

                                LinkedIn · Quantum Core

                            </a>

                            <a href="${E.enlaces.youtube}"
                               target="_blank"
                               rel="noopener">

                                YouTube · Quantum Core

                            </a>

                            <a href="mailto:${E.enlaces.correo}">

                                ${E.enlaces.correo}

                            </a>

                            <span>

                                ${E.enlaces.ubicacion}

                            </span>

                        </div>

                    </div>

                </div>

                <div class="copyright">

                    © ${E.anio} Quantum Core ·
                    Quantum Core Cup ·
                    Todos los derechos reservados.

                </div>

            </div>

        `;

    }

    /* =========================================
       FUNCIONES GENERALES
    ========================================= */

    function fechaLarga(valor) {

        return new Intl.DateTimeFormat("es-PE", {

            day: "numeric",

            month: "long",

            year: "numeric",

            timeZone: "America/Lima"

        }).format(new Date(valor));

    }

    function fechaFase(fecha) {

        return fechaLarga(

            fecha + "T12:00:00-05:00"

        );

    }

    function fechaHora(fase, nivel) {

        const hora = fase[nivel];

        if (!hora || hora === "No aplica") {

            return null;

        }

        const partes = hora.match(

            /(\d+):(\d+)\s*([ap])/i

        );

        if (!partes) return null;

        const horas =

            Number(partes[1]) % 12 +

            (
                partes[3].toLowerCase() === "p"
                ? 12
                : 0
            );

        const minutos = partes[2];

        return new Date(

            fase.fecha +

            "T" +

            String(horas).padStart(2, "0") +

            ":" +

            minutos +

            ":00-05:00"

        );

    }

    function crearElemento(tipo, clase, texto) {

        const elemento =
            document.createElement(tipo);

        if (clase) {

            elemento.className = clase;

        }

        if (texto !== undefined) {

            elemento.textContent = texto;

        }

        return elemento;

    }

    function crearDocumento(titulo, archivo) {

        if (!archivo) {

            return crearElemento(

                "span",

                "pending",

                titulo + " · Pendiente"

            );

        }

        const enlace = crearElemento(

            "a",

            "text-link",

            titulo + " ↗"

        );

        enlace.href = archivo;

        enlace.target = "_blank";

        enlace.rel = "noopener";

        return enlace;

    }

    /* =========================================
       DOCUMENTOS DINÁMICOS
    ========================================= */

    $$("[data-doc]").forEach(elemento => {

        const clave = elemento.dataset.doc;

        const archivo = E.documentos[clave];

        if (archivo) {

            elemento.href = archivo;

        }

    });

    $$("[data-year]").forEach(elemento => {

        elemento.textContent = E.anio;

    });

    if ($("#edition-label")) {

        $("#edition-label").textContent =

            E.numero.toUpperCase();

    }

    /* =========================================
       CUENTA REGRESIVA INTELIGENTE
    ========================================= */

    if ($("#countdown")) {

        let categoriaActual = "basico";

        const botones =

            $$("#level-selector button");

        function actualizarContador() {

            const ahora = Date.now();

            const evaluaciones = E.fases.map(

                (fase, indice) => {

                    const inicio =

                        fechaHora(fase, categoriaActual);

                    const duracion =

                        duraciones[categoriaActual][indice];

                    if (!inicio || !duracion) {

                        return null;

                    }

                    return {

                        fase,

                        inicio: inicio.getTime(),

                        fin:

                            inicio.getTime() +

                            duracion * 60000

                    };

                }

            ).filter(Boolean);

            const evaluacion = evaluaciones.find(

                item => item.fin > ahora

            );

            const reloj = $("#countdown");

            const mensaje = $("#countdown-finished");

            $("#level-document").href =

                E.documentos[categoriaActual];

            $("#level-document").textContent =

                "Consultar temario de " +

                niveles[categoriaActual] +

                " ↗";

            if (!evaluacion) {

                reloj.hidden = true;

                mensaje.hidden = false;

                mensaje.textContent =

                    "Las evaluaciones de esta categoría han finalizado.";

                $("#countdown-title").textContent =

                    "Evaluaciones finalizadas";

                $("#countdown-date").textContent =

                    "Consulta la sección de resultados.";

                return;

            }

            $("#countdown-title").textContent =

                evaluacion.fase.nombre;

            $("#countdown-date").textContent =

                fechaFase(evaluacion.fase.fecha) +

                " · " +

                evaluacion.fase[categoriaActual] +

                " · Hora de Perú (UTC−5)";

            if (ahora >= evaluacion.inicio) {

                reloj.hidden = true;

                mensaje.hidden = false;

                mensaje.textContent =

                    "La evaluación se encuentra en curso.";

                return;

            }

            reloj.hidden = false;

            mensaje.hidden = true;

            const restante = Math.ceil(

                (evaluacion.inicio - ahora) / 1000

            );

            const dias = Math.floor(

                restante / 86400

            );

            const horas = Math.floor(

                restante / 3600

            ) % 24;

            const minutos = Math.floor(

                restante / 60

            ) % 60;

            const segundos = restante % 60;

            $("#days").textContent = dias;

            $("#hours").textContent =

                String(horas).padStart(2, "0");

            $("#minutes").textContent =

                String(minutos).padStart(2, "0");

            $("#seconds").textContent =

                String(segundos).padStart(2, "0");

        }

        botones.forEach(boton => {

            boton.addEventListener("click", () => {

                categoriaActual =

                    boton.dataset.level;

                botones.forEach(item => {

                    item.setAttribute(

                        "aria-pressed",

                        String(item === boton)

                    );

                });

                actualizarContador();

            });

        });

        actualizarContador();

        setInterval(actualizarContador, 1000);

    }

    /* =========================================
       INSCRIPCIONES AUTOMÁTICAS
    ========================================= */

    if (

        $("#hero-registration") ||

        $("#reg-button")

    ) {

        const qrImagen = $("#qr-image");

        const qrBloque = $("#registration-qr");

        let qrDisponible = Boolean(E.qr);

        if (qrImagen && E.qr) {

            qrImagen.addEventListener("error", () => {

                qrDisponible = false;

                if (qrBloque) {

                    qrBloque.hidden = true;

                }

            });

            qrImagen.src = E.qr;

        }

        function actualizarInscripcion() {

            const ahora = Date.now();

            const apertura = Date.parse(E.apertura);

            const cierre = Date.parse(E.cierre) + 1000;

            const portada = $("#hero-registration");

            const boton = $("#reg-button");

            const estado = $("#reg-status");

            const titulo = $("#reg-title");

            const periodo = $("#reg-period");

            const qrEnlace = $("#qr-link");

            const abierta =

                ahora >= apertura &&

                ahora < cierre &&

                E.inscripcionHabilitada &&

                Boolean(E.formulario);

            if (portada) {

                portada.textContent =

                    ahora >= cierre

                    ? "Inscripciones cerradas"

                    : abierta

                    ? "Inscríbete ahora →"

                    : "Ver inscripción →";

            }

            if (!boton) return;

            periodo.textContent =

                "Del " +

                fechaLarga(E.apertura) +

                " al " +

                fechaLarga(E.cierre) +

                ".";

            if (abierta) {

                estado.textContent =

                    "INSCRIPCIONES ABIERTAS";

                estado.className = "status";

                titulo.textContent =

                    "Inscríbete ahora";

                boton.textContent =

                    "Formulario oficial ↗";

                boton.href = E.formulario;

                boton.target = "_blank";

                boton.rel = "noopener";

                boton.className = "btn btn-primary";

                boton.removeAttribute("aria-disabled");

                boton.removeAttribute("tabindex");

                if (qrEnlace) {

                    qrEnlace.href = E.formulario;

                }

                if (qrBloque) {

                    qrBloque.hidden = !qrDisponible;

                }

            } else {

                boton.removeAttribute("href");

                boton.className = "btn btn-disabled";

                boton.setAttribute(

                    "aria-disabled",

                    "true"

                );

                boton.setAttribute("tabindex", "-1");

                if (qrBloque) {

                    qrBloque.hidden = true;

                }

                if (ahora >= cierre) {

                    estado.textContent =

                        "INSCRIPCIONES CERRADAS";

                    estado.className = "status closed";

                    titulo.textContent =

                        "Periodo finalizado";

                    boton.textContent =

                        "Inscripción cerrada";

                } else if (ahora < apertura) {

                    estado.textContent = "PRÓXIMAMENTE";

                    titulo.textContent =

                        "Apertura el " +

                        fechaLarga(E.apertura);

                    boton.textContent =

                        "Formulario próximamente";

                } else {

                    estado.textContent =

                        "PENDIENTE DE HABILITACIÓN";

                    titulo.textContent =

                        "Inscripción oficial";

                    boton.textContent =

                        "Formulario no disponible";

                }

            }

        }

        actualizarInscripcion();

        setInterval(actualizarInscripcion, 1000);

    }

   /* =========================================
   ORIENTADOR DE CATEGORÍAS
   QCC 2027 — CON EXCEPCIONES
========================================= */

if ($("#origen")) {

    const origen = $("#origen");

    const datos = $("#datos");

    const salida = $("#sugerencia");

    // PREGUNTA SOBRE EXPERIENCIA PREVIA

    const preguntaExperiencia = `

        <label id="experiencia-bloque">

            ¿Has participado anteriormente en alguna
            olimpiada de química?

            <select id="experiencia">

                <option value="">

                    Selecciona una respuesta

                </option>

                <option value="si">

                    Sí, tengo experiencia previa

                </option>

                <option value="no">

                    No, esta sería mi primera participación

                </option>

            </select>

        </label>

    `;

    // SELECCIÓN DE PROCEDENCIA

    origen.addEventListener("change", () => {

        datos.innerHTML = "";

        salida.innerHTML = "";

        // ESTUDIANTES PERUANOS

        if (origen.value === "pe") {

            datos.innerHTML = `

                <label>

                    Grado escolar durante el año 2026

                    <select id="grado">

                        <option value="">

                            Selecciona tu grado

                        </option>

                        <option value="1">

                            6.º de primaria

                        </option>

                        <option value="2">

                            1.º de secundaria

                        </option>

                        <option value="3">

                            2.º de secundaria

                        </option>

                        <option value="4">

                            3.º de secundaria

                        </option>

                        <option value="5">

                            4.º de secundaria

                        </option>

                        <option value="6">

                            5.º de secundaria

                        </option>

                    </select>

                </label>

                <label id="opq" hidden>

                    <span></span>

                    <select id="previa">

                        <option value="">

                            Selecciona una respuesta

                        </option>

                        <option value="si">

                            Sí

                        </option>

                        <option value="no">

                            No

                        </option>

                    </select>

                </label>

                ${preguntaExperiencia}

            `;

        }

        // ESTUDIANTES NO PERUANOS

        if (origen.value === "int") {

            datos.innerHTML = `

                <label>

                    Edad al 1 de enero de 2027

                    <input type="number"
                           id="edad"
                           min="0"
                           max="100"
                           placeholder="Ingresa tu edad">

                </label>

                <label>

                    ¿Has participado anteriormente en
                    olimpiadas internacionales de química?

                    <select id="previa">

                        <option value="">

                            Selecciona una respuesta

                        </option>

                        <option value="si">

                            Sí

                        </option>

                        <option value="no">

                            No

                        </option>

                    </select>

                </label>

                ${preguntaExperiencia}

            `;

        }

    });

    // EVALUACIÓN DE RESPUESTAS

    datos.addEventListener("input", event => {

        salida.innerHTML = "";

        const lista = [];

        const experiencia = $("#experiencia");

        const previa = $("#previa");

        const bloqueExperiencia =

            $("#experiencia-bloque");

        if (!experiencia || !previa) return;

        // REQUISITOS PARA PERUANOS

        if (origen.value === "pe") {

            const grado = Number($("#grado").value);

            if (event.target.id === "grado") {

                previa.value = "";

                experiencia.value = "";

            }

            $("#opq").hidden = grado < 4;

            $("#opq span").textContent =

                "¿Has clasificado alguna vez a la " +

                "segunda fase de la OPQ en el Nivel " +

                (
                    grado === 4
                    ? "Básico"
                    : "Intermedio"
                ) +

                "?";

            if (!grado) return;

            if (grado >= 4 && !previa.value) {

                return;

            }

            // Si clasificó a la OPQ,
            // necesariamente tiene experiencia previa.

            if (grado >= 4 && previa.value === "si") {

                experiencia.value = "si";

                bloqueExperiencia.hidden = true;

            } else {

                if (bloqueExperiencia.hidden) {

                    experiencia.value = "";

                }

                bloqueExperiencia.hidden = false;

            }

            // BÁSICO

            if (grado <= 4) {

                lista.push("basico");

            }

            // INTERMEDIO VOLUNTARIO

            if (

                grado === 4 &&

                previa.value === "si"

            ) {

                lista.push("intermedio");

            }

            // CUARTO Y QUINTO DE SECUNDARIA

            if (grado === 5 || grado === 6) {

                lista.push(

                    previa.value === "si"

                    ? "avanzado"

                    : "intermedio"

                );

            }

        }

        // REQUISITOS PARA NO PERUANOS

        if (origen.value === "int") {

            const edad = $("#edad").valueAsNumber;

            if (

                !Number.isInteger(edad) ||

                edad < 0 ||

                !previa.value

            ) return;

            // Si participó internacionalmente,
            // ya cuenta con experiencia previa.

            if (previa.value === "si") {

                experiencia.value = "si";

                bloqueExperiencia.hidden = true;

            } else {

                if (bloqueExperiencia.hidden) {

                    experiencia.value = "";

                }

                bloqueExperiencia.hidden = false;

            }

            // BÁSICO

            if (

                edad >= 11 &&

                edad <= 14 &&

                previa.value === "no"

            ) {

                lista.push("basico");

            }

            // INTERMEDIO

            if (

                edad >= 14 &&

                edad <= 17 &&

                previa.value === "no"

            ) {

                lista.push("intermedio");

            }

            // AVANZADO

            if (

                edad >= 16 &&

                edad <= 19

            ) {

                lista.push("avanzado");

            }

        }

        if (!experiencia.value) return;

        // SIN CATEGORÍA COMPATIBLE

        if (!lista.length) {

            salida.innerHTML = `

                <div class="exception-box">

                    <h3>

                        Consulta con el Comité Organizador

                    </h3>

                    <p>

                        Según tus respuestas, no encontramos
                        una categoría que cumpla directamente
                        con los requisitos establecidos.

                    </p>

                    <p>

                        Puedes comunicarte con el Comité
                        Organizador para solicitar la
                        evaluación de tu situación particular.

                    </p>

                    <a href="mailto:${E.enlaces.correo}?subject=Consulta%20de%20elegibilidad%20QCC%202027"
                       class="btn btn-primary">

                        Consultar mi situación ↗

                    </a>

                </div>

            `;

            return;

        }

        // RESULTADO PRINCIPAL

        const resultado = document.createElement("div");

        resultado.className = "category-result";

        resultado.innerHTML = `

            <p class="result-label">

                RESULTADO DEL ORIENTADOR

            </p>

            <h3>

                ${
                    lista.length === 1

                    ? "Tu categoría correspondiente"

                    : "Tus categorías disponibles"
                }

            </h3>

            <p>

                Según la información proporcionada,
                puedes participar en:

            </p>

        `;

        lista.forEach(clave => {

            const categoria = document.createElement("div");

            categoria.className =

                "recommended-category " + clave;

            categoria.innerHTML = `

                <h2>

                    ${niveles[clave]}

                </h2>

                <div class="document-actions">

                    <a href="cronograma.html?nivel=${clave}#calendario"
                       class="btn btn-green">

                        Ver horario →

                    </a>

                    <a href="${E.documentos[clave]}"
                       target="_blank"
                       rel="noopener"
                       class="btn btn-light">

                        Consultar temario ↗

                    </a>

                </div>

            `;

            resultado.appendChild(categoria);

        });

        salida.appendChild(resultado);

        // =====================================
        // EXCEPCIONES POR FALTA DE EXPERIENCIA
        // =====================================

        if (experiencia.value === "no") {

            const inferiores = {

                avanzado: "intermedio",

                intermedio: "basico"

            };

            const disponibles = [];

            lista.forEach(clave => {

                const inferior = inferiores[clave];

                if (

                    inferior &&

                    !lista.includes(inferior) &&

                    !disponibles.includes(inferior)

                ) {

                    disponibles.push(inferior);

                }

            });

            disponibles.forEach(inferior => {

                const superior =

                    inferior === "basico"

                    ? "intermedio"

                    : "avanzado";

                const asunto = encodeURIComponent(

                    "Solicitud de cambio de categoría — QCC 2027"

                );

                const cuerpo = encodeURIComponent(

                    "Estimado Comité Organizador de Quantum Core Cup:\\n\\n" +

                    "Me dirijo a ustedes para solicitar la evaluación " +

                    "de un cambio de categoría, debido a que esta " +

                    "sería mi primera participación en una " +

                    "olimpiada de química.\\n\\n" +

                    "Nombre completo: \\n" +

                    "País: \\n" +

                    "Categoría correspondiente: " +

                    niveles[superior] +

                    "\\nCategoría solicitada: " +

                    niveles[inferior] +

                    "\\nMotivo de la solicitud: \\n\\n" +

                    "Agradezco su atención y quedo pendiente " +

                    "de su respuesta.\\n\\n" +

                    "Saludos cordiales."

                ).replaceAll("%5Cn", "%0A");

                const excepcion =

                    document.createElement("div");

                excepcion.className = "exception-box";

                excepcion.innerHTML = `

                    <span class="exception-label">

                        SOLICITUD ESPECIAL

                    </span>

                    <h3>

                        ¿Es tu primera olimpiada de química?

                    </h3>

                    <p>

                        Debido a que no cuentas con experiencia
                        previa en olimpiadas de química, puedes
                        solicitar excepcionalmente tu participación
                        en una categoría inferior.

                    </p>

                    <div class="category-transition">

                        <span>

                            ${niveles[superior]}

                        </span>

                        <strong>→</strong>

                        <span>

                            ${niveles[inferior]}

                        </span>

                    </div>

                    <p>

                        La solicitud será evaluada por el
                        Comité Organizador. El cambio de
                        categoría no es automático.

                    </p>

                    <a href="mailto:${E.enlaces.correo}?subject=${asunto}&body=${cuerpo}"
                       class="btn btn-primary">

                        Solicitar cambio de categoría ↗

                    </a>

                `;

                salida.appendChild(excepcion);

            });

        }

        // INFORMACIÓN FINAL

        const aviso = document.createElement("p");

        aviso.className = "orientation-notice";

        aviso.textContent =

            "Las categorías indicadas son orientativas. " +

            "Toda excepción deberá contar con la aprobación " +

            "del Comité Organizador.";

        salida.appendChild(aviso);

    });

}
    /* =========================================
       CRONOGRAMA OFICIAL
    ========================================= */

    if ($("#schedule")) {

        const tabla = $("#schedule");

        tabla.replaceChildren();

        E.fases.forEach(fase => {

            const fila = document.createElement("tr");

            const nombre = crearElemento(

                "th",

                "",

                fase.nombre

            );

            nombre.scope = "row";

            fila.appendChild(nombre);

            [

                fechaFase(fase.fecha),

                fase.basico,

                fase.intermedio,

                fase.avanzado

            ].forEach(valor => {

                fila.appendChild(

                    crearElemento("td", "", valor)

                );

            });

            tabla.appendChild(fila);

        });

        if ($("#opening-date")) {

            $("#opening-date").textContent =

                fechaLarga(E.apertura);

        }

        if ($("#closing-date")) {

            $("#closing-date").textContent =

                fechaLarga(E.cierre);

        }

    }

    /* =========================================
       GOOGLE CALENDAR
    ========================================= */

    if ($("#nivelCal")) {

        const selector = $("#nivelCal");

        const agenda = $("#agenda");

        const parametro =

            new URLSearchParams(

                window.location.search

            ).get("nivel");

        if (Object.hasOwn(niveles, parametro)) {

            selector.value = parametro;

        }

        function formatoCalendario(fecha) {

            return fecha.toISOString()

                .replace(/[-:]/g, "")

                .replace(/\.\d{3}/, "");

        }

        function actualizarAgenda() {

            agenda.replaceChildren();

            const nivel = selector.value;

            E.fases.forEach((fase, indice) => {

                const inicio = fechaHora(fase, nivel);

                const duracion = duraciones[nivel][indice];

                if (!inicio || !duracion) return;

                const fin = new Date(

                    inicio.getTime() +

                    duracion * 60000

                );

                const parametros = new URLSearchParams({

                    action: "TEMPLATE",

                    text:

                        "QCC " +

                        E.anio +

                        " · " +

                        fase.nombre +

                        " · " +

                        niveles[nivel],

                    dates:

                        formatoCalendario(inicio) +

                        "/" +

                        formatoCalendario(fin),

                    details:

                        "Quantum Core Cup " +

                        E.anio +

                        "\\n" +

                        E.enlaces.olimpiada,

                    location: "Virtual · Zoom",

                    ctz: "America/Lima"

                });

                const bloque = crearElemento(

                    "div",

                    "agenda-item"

                );

                const informacion = crearElemento(

                    "div",

                    ""

                );

                informacion.appendChild(

                    crearElemento(

                        "h3",

                        "",

                        fase.nombre

                    )

                );

                informacion.appendChild(

                    crearElemento(

                        "p",

                        "",

                        fechaFase(fase.fecha) +

                        " · " +

                        fase[nivel] +

                        " · " +

                        duracion +

                        " minutos"

                    )

                );

                const enlace = crearElemento(

                    "a",

                    "btn btn-green",

                    "Google Calendar ↗"

                );

                enlace.href =

                    "https://calendar.google.com/calendar/render?" +

                    parametros.toString();

                enlace.target = "_blank";

                enlace.rel = "noopener";

                bloque.append(informacion, enlace);

                agenda.appendChild(bloque);

            });

        }

        selector.addEventListener(

            "change",

            actualizarAgenda

        );

        actualizarAgenda();

    }

    /* =========================================
       PESTAÑAS DE RECURSOS
    ========================================= */

    if ($("#resource-tabs")) {

        const opciones = [

            "documentos",

            "preparatorios",

            "examenes"

        ];

        function mostrarRecurso() {

            const hash = location.hash.slice(1);

            const activo = opciones.includes(hash)

                ? hash

                : "documentos";

            opciones.forEach(id => {

                const seccion =

                    document.getElementById(id);

                if (seccion) {

                    seccion.hidden = id !== activo;

                }

            });

            $$("#resource-tabs a").forEach(enlace => {

                const seleccionado =

                    enlace.hash === "#" + activo;

                enlace.classList.toggle(

                    "active",

                    seleccionado

                );

                if (seleccionado) {

                    enlace.setAttribute(

                        "aria-current",

                        "page"

                    );

                } else {

                    enlace.removeAttribute("aria-current");

                }

            });

            window.scrollTo({

                top: 0,

                behavior: "instant"

            });

        }

        window.addEventListener(

            "hashchange",

            mostrarRecurso

        );

        mostrarRecurso();

    }

    /* =========================================
       PROBLEMAS PREPARATORIOS
    ========================================= */

    if ($("#prep-list")) {

        const contenedor = $("#prep-list");

        const preparatorios =

            E.preparatorios?.avanzado || {};

        const grupos = [

            {

                nombre: "Problemas preparatorios",

                archivos:

                    preparatorios.problemas || [],

                mensaje:

                    "Se publicarán junto con los " +

                    "resultados de la primera fase."

            },

            {

                nombre: "Soluciones oficiales",

                archivos:

                    preparatorios.soluciones || [],

                mensaje:

                    "La fecha de publicación de las " +

                    "soluciones aún no está establecida."

            }

        ];

        grupos.forEach(grupo => {

            const tarjeta = crearElemento(

                "article",

                "card"

            );

            tarjeta.appendChild(

                crearElemento(

                    "h3",

                    "",

                    grupo.nombre

                )

            );

            const archivos = grupo.archivos.filter(

                item => item.archivo

            );

            if (!archivos.length) {

                tarjeta.appendChild(

                    crearElemento(

                        "p",

                        "",

                        grupo.mensaje

                    )

                );

                tarjeta.appendChild(

                    crearElemento(

                        "span",

                        "pending",

                        "Pendiente de publicación"

                    )

                );

            } else {

                archivos.forEach(item => {

                    const fila = crearElemento("p", "");

                    fila.appendChild(

                        crearDocumento(

                            item.titulo || grupo.nombre,

                            item.archivo

                        )

                    );

                    tarjeta.appendChild(fila);

                });

            }

            contenedor.appendChild(tarjeta);

        });

    }

    /* =========================================
       EXÁMENES Y SOLUCIONES
    ========================================= */

    if ($("#exam-list")) {

        const contenedor = $("#exam-list");

        Object.entries(niveles).forEach(

            ([clave, nombre]) => {

                const tarjeta = crearElemento(

                    "article",

                    "card"

                );

                tarjeta.dataset.category = clave;

                tarjeta.appendChild(

                    crearElemento("h2", "", nombre)

                );

                E.fases.forEach((fase, indice) => {

                    if (fase[clave] === "No aplica") {

                        return;

                    }

                    const registro =

                        E.examenes.find(item =>

                            item.categoria === clave &&

                            item.fase === indice + 1

                        ) || {};

                    const bloque = crearElemento(

                        "div",

                        "exam-block"

                    );

                    bloque.appendChild(

                        crearElemento(

                            "h3",

                            "",

                            fase.nombre

                        )

                    );

                    const documentos = [

                        {

                            titulo: "Examen",

                            archivo: registro.examen

                        },

                        {

                            titulo: "Solución oficial",

                            archivo: registro.solucion

                        }

                    ];

                    if (registro.claves) {

                        documentos.push({

                            titulo: "Claves",

                            archivo: registro.claves

                        });

                    }

                    documentos.forEach(item => {

                        const fila = crearElemento("p", "");

                        fila.appendChild(

                            crearDocumento(

                                item.titulo,

                                item.archivo

                            )

                        );

                        bloque.appendChild(fila);

                    });

                    tarjeta.appendChild(bloque);

                });

                contenedor.appendChild(tarjeta);

            }

        );

        const filtro = $("#exam-filter");

        if (filtro) {

            filtro.addEventListener("change", () => {

                $$("#exam-list article").forEach(card => {

                    card.hidden =

                        filtro.value !== "todos" &&

                        card.dataset.category !== filtro.value;

                });

            });

        }

    }

    /* =========================================
       RESULTADOS OFICIALES
    ========================================= */

    if ($("#result-list")) {

        const contenedor = $("#result-list");

        E.fases.forEach((fase, indice) => {

            const tarjeta = crearElemento(

                "article",

                "card"

            );

            tarjeta.dataset.fase = String(indice + 1);

            tarjeta.appendChild(

                crearElemento(

                    "span",

                    "card-number",

                    String(indice + 1).padStart(2, "0")

                )

            );

            tarjeta.appendChild(

                crearElemento(

                    "h2",

                    "",

                    fase.nombre

                )

            );

            tarjeta.appendChild(

                crearElemento(

                    "p",

                    "",

                    "Evaluación del " +

                    fechaFase(fase.fecha)

                )

            );

            const publicados =

                E.resultados.filter(resultado =>

                    resultado.fase === indice + 1 &&

                    resultado.archivo

                );

            if (!publicados.length) {

                tarjeta.appendChild(

                    crearElemento(

                        "span",

                        "pending",

                        "Pendiente de publicación"

                    )

                );

            } else {

                publicados.forEach(resultado => {

                    const fila = crearElemento("p", "");

                    fila.appendChild(

                        crearDocumento(

                            resultado.titulo ||

                            "Resultados oficiales",

                            resultado.archivo

                        )

                    );

                    tarjeta.appendChild(fila);

                });

            }

            contenedor.appendChild(tarjeta);

        });

        const filtro = $("#result-filter");

        if (filtro) {

            filtro.addEventListener("change", () => {

                $$("#result-list article").forEach(card => {

                    card.hidden =

                        filtro.value !== "todos" &&

                        card.dataset.fase !== filtro.value;

                });

            });

        }

    }

    /* =========================================
       BUSCADOR DE PREGUNTAS FRECUENTES
    ========================================= */

    if ($("#buscar")) {

        const buscador = $("#buscar");

        const preguntas = $$(".faq details");

        function normalizar(texto) {

            return texto

                .toLowerCase()

                .normalize("NFD")

                .replace(/[\u0300-\u036f]/g, "")

                .trim();

        }

        buscador.addEventListener("input", () => {

            const consulta =

                normalizar(buscador.value);

            let total = 0;

            preguntas.forEach(pregunta => {

                const coincide =

                    normalizar(

                        pregunta.textContent

                    ).includes(consulta);

                pregunta.hidden = !coincide;

                if (coincide) total++;

            });

            if ($("#sin-resultados")) {

                $("#sin-resultados").hidden = total > 0;

            }

        });

    }

    /* =========================================
       ENLACES DE LA VERSIÓN ANTERIOR
    ========================================= */

    if (pagina === "inicio") {

        const enlacesAnteriores = {

            competencia: "olimpiada.html",

            categorias: "categorias.html",

            orientador: "categorias.html#orientador",

            documentos: "recursos.html",

            cronograma: "cronograma.html",

            inscripcion: "inscripcion.html",

            preparatorios: "recursos.html#preparatorios",

            examenes: "recursos.html#examenes",

            resultados: "resultados.html",

            premios: "olimpiada.html#premios",

            preguntas: "preguntas.html"

        };

        function redireccionar() {

            const id = location.hash.slice(1);

            if (Object.hasOwn(enlacesAnteriores, id)) {

                location.replace(enlacesAnteriores[id]);

            }

        }

        redireccionar();

        window.addEventListener(

            "hashchange",

            redireccionar

        );

    }

})();
