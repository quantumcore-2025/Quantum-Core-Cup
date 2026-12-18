/* =========================================
   QUANTUM CORE CUP 2027
   INTERACTIVIDAD
========================================= */

(() => {

    "use strict";

    const $ = selector =>
        document.querySelector(selector);

    const E = EDICION;

    const niveles = [

        "Básico",
        "Intermedio",
        "Avanzado"

    ];

    const claves = [

        "basico",
        "intermedio",
        "avanzado"

    ];

    const duracion = [

        [90, 120],

        [150, 150],

        [180, 180, 240]

    ];

    const antes = (selector, html) => {

        $(selector).insertAdjacentHTML(
            "beforebegin",
            html
        );

    };

    const despues = (selector, html) => {

        $(selector).insertAdjacentHTML(
            "afterend",
            html
        );

    };

    function opciones(items) {

        return items.map((item, index) =>

            `<option value="${index}">
                ${item}
            </option>`

        ).join("");

    }

    /* =====================================
       PORTADA
    ==================================== */

    $(".hero .lead").textContent =

        "Desafía tus conocimientos, desarrolla " +
        "tu razonamiento científico y descubre " +
        "hasta dónde puede llevarte tu pasión " +
        "por la química.";

    despues(

        ".hero .buttons",

        `<a class="atajo" href="#orientador">
            ¿Qué categoría me corresponde? →
        </a>`

    );

    despues(

        ".hero-credit",

        `<a class="atajo"
            href="https://quantumcore-2025.github.io/equipo.html"
            target="_blank"
            rel="noopener">
            Conoce al equipo organizador ↗
        </a>`

    );

    /* =====================================
       CONTADOR POR CATEGORÍA
    ==================================== */

    const reloj = $("#countdown");

    const aviso = $("#countdown-finished");

    $(".countdown-title").textContent =

        "Primera fase";

    $(".countdown-description").textContent =

        "Selecciona tu categoría para consultar " +
        "el horario de evaluación y el temario.";

    antes(

        "#countdown",

        `<div class="turnos"
              role="group"
              aria-label="Categoría de participación">
        </div>`

    );

    despues(

        "#countdown-finished",

        `<a class="temario"
            target="_blank"
            rel="noopener">
        </a>`

    );

    let inicio;

    let temporizador;

    /* HORA OFICIAL DE PERÚ */

    function fecha(fase, clave) {

        const coincidencia =

            fase[clave].match(
                /(\d+):(\d+)\s*([ap])/i
            );

        if (!coincidencia) return null;

        const [, h, m, periodo] = coincidencia;

        const hora =

            Number(h) % 12 +

            (
                periodo.toLowerCase() === "p"

                    ? 12

                    : 0
            );

        return Date.parse(

            fase.fecha +

            "T" +

            String(hora).padStart(2, "0") +

            ":" + m + ":00-05:00"

        );

    }

    function actualizar() {

        const segundos = Math.max(

            0,

            Math.ceil(
                (inicio - Date.now()) / 1000
            )

        );

        reloj.hidden = segundos === 0;

        aviso.hidden = segundos !== 0;

        if (segundos === 0) {

            clearInterval(temporizador);

        }

        const valores = [

            Math.floor(segundos / 86400),

            Math.floor(segundos / 3600) % 24,

            Math.floor(segundos / 60) % 60,

            segundos % 60

        ];

        const numeros =

            reloj.querySelectorAll(
                ".countdown-number"
            );

        numeros.forEach((numero, index) => {

            numero.textContent =

                String(valores[index]).padStart(

                    index === 0 ? 1 : 2,

                    "0"

                );

        });

    }

    /* BOTONES DE CATEGORÍA */

    claves.forEach((clave, index) => {

        const boton =

            document.createElement("button");

        boton.type = "button";

        boton.textContent = niveles[index];

        $(".turnos").appendChild(boton);

        boton.addEventListener("click", () => {

            clearInterval(temporizador);

            for (const item of $(".turnos").children) {

                item.setAttribute(

                    "aria-pressed",

                    String(item === boton)

                );

            }

            const fase = E.fases[0];

            inicio = fecha(fase, clave);

            const dia =

                new Date(inicio).toLocaleDateString(

                    "es-PE",

                    {

                        dateStyle: "long",

                        timeZone: "America/Lima"

                    }

                );

            $(".countdown-date").textContent =

                dia +

                " · " +

                fase[clave] +

                " · Hora de Perú (UTC−5)";

            aviso.textContent =

                "Ya pasó la hora de inicio de la " +

                "primera fase de la categoría " +

                niveles[index] + ".";

            $(".temario").href =

                E.documentos[clave];

            $(".temario").textContent =

                "Consultar temario de " +

                niveles[index] + " ↗";

            temporizador =

                setInterval(actualizar, 1000);

            actualizar();

        });

    });

    $(".turnos button").click();

    /* =====================================
       ORIENTADOR DE CATEGORÍAS
    ==================================== */

    antes(

        "#categorias .cards",

        `
        <div id="orientador" class="panel">

            <p class="kicker">
                Orientador interactivo
            </p>

            <h3>
                ¿Qué categoría me corresponde?
            </h3>

            <p>
                Responde las siguientes preguntas
                para conocer las categorías que
                se ajustan a tu perfil según las
                bases de participación de QCC 2027.
            </p>

            <label>

                Requisitos de participación

                <select id="origen">

                    <option value="">
                        Selecciona una opción
                    </option>

                    <option value="pe">
                        Estudiantes peruanos
                    </option>

                    <option value="int">
                        Estudiantes no peruanos
                    </option>

                </select>

            </label>

            <div id="datos"></div>

            <div id="sugerencia"
                 role="status"
                 aria-live="polite">
            </div>

            <p class="note">

                Esta herramienta es orientativa.
                Consulta las bases oficiales para
                conocer todos los requisitos.

            </p>

        </div>
        `

    );

    const datos = $("#datos");

    const salida = $("#sugerencia");

    $("#origen").addEventListener("change", () => {

        const tipo = $("#origen").value;

        salida.replaceChildren();

        datos.replaceChildren();

        if (tipo === "pe") {

            datos.innerHTML = `

                <label>

                    ¿Qué grado cursaste en 2026?

                    <select id="grado">

                        ${opciones([

                            "Selecciona tu grado",

                            "6.º de primaria",

                            "1.º de secundaria",

                            "2.º de secundaria",

                            "3.º de secundaria",

                            "4.º de secundaria",

                            "5.º de secundaria",

                            "Otro"

                        ])}

                    </select>

                </label>

                <label id="opq" hidden>

                    <span></span>

                    <select id="previa">

                        ${opciones([

                            "Selecciona",

                            "Sí",

                            "No"

                        ])}

                    </select>

                </label>

            `;

        }

        if (tipo === "int") {

            datos.innerHTML = `

                <label>

                    Edad al 1 de enero de 2027

                    <input type="number"
                           min="0"
                           step="1"
                           id="edad"
                           placeholder="Ingresa tu edad">

                </label>

                <label>

                    ¿Has participado anteriormente
                    en olimpiadas internacionales
                    de química?

                    <select id="previa">

                        ${opciones([

                            "Selecciona",

                            "Sí",

                            "No"

                        ])}

                    </select>

                </label>

            `;

        }

    });

    /* DETERMINAR ELEGIBILIDAD */

    datos.addEventListener("input", event => {

        salida.replaceChildren();

        const lista = [];

        if ($("#grado")) {

            const grado = Number($("#grado").value);

            $("#opq").hidden =

                grado < 4 || grado > 6;

            if (event.target.id === "grado") {

                $("#previa").value = "0";

            }

            $("#opq span").textContent =

                "¿Has clasificado alguna vez a la " +

                "segunda fase de la OPQ en el Nivel " +

                (grado === 4

                    ? "Básico"

                    : "Intermedio") +

                "?";

            if (!grado) return;

            const respuesta =

                Number($("#previa").value);

            if (

                grado >= 4 &&

                grado <= 6 &&

                !respuesta

            ) return;

            if (grado <= 4) {

                lista.push(0);

            }

            if (

                grado === 4 &&

                respuesta === 1

            ) {

                lista.push(1);

            }

            if (

                grado === 5 ||

                grado === 6

            ) {

                lista.push(

                    respuesta === 1 ? 2 : 1

                );

            }

        } else if ($("#edad")) {

            const edad =

                $("#edad").valueAsNumber;

            const respuesta =

                Number($("#previa").value);

            if (

                !Number.isInteger(edad) ||

                edad < 0 ||

                !respuesta

            ) return;

            if (

                edad >= 11 &&

                edad <= 14 &&

                respuesta === 2

            ) {

                lista.push(0);

            }

            if (

                edad >= 14 &&

                edad <= 17 &&

                respuesta === 2

            ) {

                lista.push(1);

            }

            if (

                edad >= 16 &&

                edad <= 19

            ) {

                lista.push(2);

            }

        }

        salida.textContent = lista.length

            ? "Categorías disponibles según tus respuestas: "

            : "No encontramos una categoría compatible. " +
              "Consulta las bases oficiales o comunícate " +
              "con el comité organizador.";

        lista.forEach(index => {

            const boton =

                document.createElement("button");

            boton.type = "button";

            boton.className = "btn btn-primary";

            boton.textContent =

                niveles[index] + " · Ver horario";

            boton.addEventListener("click", () => {

                $(".turnos").children[index].click();

                location.hash = "cuenta-regresiva";

            });

            salida.appendChild(boton);

        });

    });

    /* =====================================
       INFORMACIÓN DE CATEGORÍAS
    ==================================== */

    document.querySelectorAll(

        "#categorias .category"

    ).forEach((card, index) => {

        const preguntas = [30, 40, 40];

        card.querySelector("ul").insertAdjacentHTML(

            "beforeend",

            `<li>

                Primera fase:
                ${preguntas[index]} preguntas
                · ${duracion[index][0]} minutos.

            </li>`

        );

        card.insertAdjacentHTML(

            "beforeend",

            `<a class="text-link"
                href="#inscripcion">

                Ir a inscripción →

            </a>`

        );

    });

    /* =====================================
       CALENDARIO PERSONALIZADO
    ==================================== */

    despues(

        "#cronograma .table-wrap",

        `
        <div class="panel">

            <p class="kicker">
                Organiza tu participación
            </p>

            <h3>Mi calendario</h3>

            <p>
                Selecciona tu categoría para agregar
                las fechas de evaluación a Google Calendar.
                Los horarios del sitio corresponden a Perú.
            </p>

            <label>

                Categoría

                <select id="nivelCal">

                    ${opciones(niveles)}

                </select>

            </label>

            <div id="agenda"></div>

        </div>
        `

    );

    function actualizarAgenda() {

        const index = Number($("#nivelCal").value);

        const clave = claves[index];

        $("#agenda").replaceChildren();

        E.fases.forEach((fase, numero) => {

            if (!duracion[index][numero]) return;

            const comienzo = fecha(fase, clave);

            const fin = comienzo +

                duracion[index][numero] * 60000;

            function iso(valor) {

                return new Date(valor)

                    .toISOString()

                    .replace(/[-:]/g, "")

                    .replace(".000", "");

            }

            const enlace =

                document.createElement("a");

            enlace.target = "_blank";

            enlace.rel = "noopener noreferrer";

            const parametros = new URLSearchParams({

                action: "TEMPLATE",

                text:

                    "QCC 2027 · " +

                    niveles[index] +

                    " · " +

                    fase.nombre,

                dates:

                    iso(comienzo) +

                    "/" +

                    iso(fin),

                details: E.enlaces.olimpiada

            });

            enlace.href =

                "https://calendar.google.com/calendar/render?" +

                parametros.toString();

            const estado =

                Date.now() < comienzo

                    ? "Programada"

                    : Date.now() < fin

                    ? "En horario de evaluación"

                    : "Horario finalizado";

            const dia =

                new Date(comienzo).toLocaleDateString(

                    "es-PE",

                    {

                        timeZone: "America/Lima",

                        day: "numeric",

                        month: "long"

                    }

                );

            enlace.textContent =

                fase.nombre +

                " · " + dia +

                " · " + fase[clave] +

                " · " + estado +

                " · Google Calendar ↗";

            $("#agenda").appendChild(enlace);

        });

    }

    $("#nivelCal").addEventListener(

        "change",

        actualizarAgenda

    );

    actualizarAgenda();

    setInterval(actualizarAgenda, 60000);

    /* =====================================
       PREMIACIÓN OFICIAL
    ==================================== */

    antes(

        "#preguntas",

        `
        <section class="section" id="premios">

            <div class="wrap">

                <p class="kicker">

                    Reconocimientos oficiales

                </p>

                <h2>Premiación</h2>

                <p class="lead">

                    Los diplomas se distribuirán en cada
                    categoría según el orden de mérito
                    de la fase final.

                </p>

                <div class="medallas">

                    <article>

                        <h3>Grado oro</h3>

                        <strong>10 % superior</strong>

                    </article>

                    <article>

                        <h3>Grado plata</h3>

                        <strong>20 % siguiente</strong>

                    </article>

                    <article>

                        <h3>Grado bronce</h3>

                        <strong>30 % siguiente</strong>

                    </article>

                    <article>

                        <h3>Mención honrosa</h3>

                        <strong>10 % siguiente</strong>

                    </article>

                </div>

                <p>

                    Los porcentajes se calculan sobre
                    el número de participantes que
                    rindieron la primera fase de
                    cada categoría.

                </p>

                <p>

                    En caso de empate en el límite
                    de una distinción, todos los
                    participantes empatados recibirán
                    la misma distinción.

                </p>

                <a class="text-link"
                   href="bases-2027.pdf"
                   target="_blank"
                   rel="noopener">

                    Consultar las bases oficiales ↗

                </a>

            </div>

        </section>
        `

    );

    /* =====================================
       BUSCADOR DE PREGUNTAS FRECUENTES
    ==================================== */

    antes(

        "#preguntas .faq",

        `
        <input
            id="buscar"
            type="search"
            placeholder="Busca por tema o palabra..."
            aria-label="Buscar preguntas frecuentes">

        <p id="sin" hidden>

            No encontramos coincidencias.
            Intenta con otra palabra.

        </p>
        `

    );

    function normal(texto) {

        return texto

            .toLowerCase()

            .normalize("NFD")

            .replace(/[\u0300-\u036f]/g, "");

    }

    $("#buscar").addEventListener("input", () => {

        let total = 0;

        const palabra =

            normal($("#buscar").value.trim());

        document.querySelectorAll(

            "#preguntas details"

        ).forEach(item => {

            item.hidden =

                !normal(item.textContent)

                    .includes(palabra);

            if (!item.hidden) {

                total++;

            }

        });

        $("#sin").hidden = total > 0;

    });

    /* =====================================
       FILTROS DE EXÁMENES Y RESULTADOS
    ==================================== */

    function filtro(id, nombres, label) {

        const caja = $(id);

        const select =

            document.createElement("select");

        select.setAttribute("aria-label", label);

        select.innerHTML =

            opciones([label, ...nombres]);

        caja.before(select);

        select.addEventListener("change", () => {

            [...caja.children].forEach(

                (card, index) => {

                    card.hidden =

                        Number(select.value) !== 0 &&

                        Number(select.value) !== index + 1;

                }

            );

        });

    }

    filtro(

        "#exam-list",

        niveles,

        "Todas las categorías"

    );

    filtro(

        "#result-list",

        E.fases.map(fase => fase.nombre),

        "Todas las fases"

    );

    /* =====================================
       FACEBOOK OFICIAL
    ==================================== */

    $(".official-channels").insertAdjacentHTML(

        "beforeend",

        `
        <a href="https://www.facebook.com/profile.php?id=61597213534616"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="Facebook de Quantum Core">

            <svg viewBox="0 0 24 24"
                 width="22"
                 height="22"
                 fill="currentColor"
                 aria-hidden="true">

                <path d="
                    M14 22V13H17L17.5 9H14V7
                    C14 5.8 14.4 5 16 5H18V2
                    C17.5 1.9 16.4 1.8 15 1.8
                    C11.8 1.8 10 3.7 10 7V9
                    H7V13H10V22Z
                "/>

            </svg>

            <span>Facebook</span>

        </a>
        `

    );

})();
