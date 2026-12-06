
/*
=====================================
QUANTUM CORE CUP
CONFIGURACIÓN DE LA EDICIÓN 2027
=====================================
*/

const EDICION = {

    nombre: "Quantum Core Cup",
    sigla: "QCC",
    anio: 2027,
    numero: "Primera edición",

    // INSCRIPCIONES

    inscripcionHabilitada: true,

    apertura: "2026-12-05T00:00:00-05:00",
    cierre: "2027-01-14T23:59:59-05:00",

    formulario: "https://docs.google.com/forms/d/e/1FAIpQLScnMIM09l9XoHSWQnir-Ic3WbFQXNyaxqlCnRXhKEyez1GdCg/viewform",

    // CÓDIGO QR DEL FORMULARIO DE INSCRIPCIÓN

    qr: "qr-inscripcion.png",

    // DOCUMENTOS OFICIALES

    documentos: {

        bases: "bases-2027.pdf",
        basico: "temario-basico-2027.pdf",
        intermedio: "temario-intermedio-2027.pdf",
        avanzado: "temario-avanzado-2027.pdf"

    },

    // LOGOTIPOS

    logotipos: {

        color: "qcc-color.png",
        monocromo: "qcc-monocromo.png",
        organizador: "quantum-core.png"

    },

    // CANALES OFICIALES

    enlaces: {

        institucional: "https://quantumcore-2025.github.io/",
        olimpiada: "https://quantumcore-2025.github.io/Quantum-Core-Cup/",
        instagram: "https://www.instagram.com/quantumcore_2025/",
        youtube: "https://www.youtube.com/channel/UCrTZycLzpES6k3M2YcFCOWw",
        linkedin: "https://www.linkedin.com/company/quantum-core-peru/",
        correo: "quantumcore2025@gmail.com",
        ubicacion: "Lima, Perú"

    },

    // CRONOGRAMA OFICIAL

    fases: [

        {
            nombre: "Primera fase",
            fecha: "2027-01-16",
            basico: "8:00 a. m.",
            intermedio: "10:00 a. m.",
            avanzado: "3:00 p. m."
        },

        {
            nombre: "Segunda fase",
            fecha: "2027-02-06",
            basico: "8:00 a. m.",
            intermedio: "10:00 a. m.",
            avanzado: "3:00 p. m."
        },

        {
            nombre: "Tercera fase",
            fecha: "2027-03-06",
            basico: "No aplica",
            intermedio: "No aplica",
            avanzado: "9:00 a. m."
        }

    ],

    // PROBLEMAS PREPARATORIOS
    // Exclusivos de Avanzado - Segunda y tercera fase.
    // Publicación junto con los resultados de la primera fase.
    // Soluciones sin fecha de publicación establecida.

    preparatorios: {

        avanzado: {

            problemas: [],

            soluciones: []

        }

    },

    // EXÁMENES Y SOLUCIONES OFICIALES
    // Los campos vacíos permanecen pendientes.
    // Las claves son opcionales.

    examenes: [

        // CATEGORÍA BÁSICO

        {
            categoria: "basico",
            fase: 1,
            examen: "",
            solucion: "",
            claves: ""
        },

        {
            categoria: "basico",
            fase: 2,
            examen: "",
            solucion: "",
            claves: ""
        },

        // CATEGORÍA INTERMEDIO

        {
            categoria: "intermedio",
            fase: 1,
            examen: "",
            solucion: "",
            claves: ""
        },

        {
            categoria: "intermedio",
            fase: 2,
            examen: "",
            solucion: "",
            claves: ""
        },

        // CATEGORÍA AVANZADO

        {
            categoria: "avanzado",
            fase: 1,
            examen: "",
            solucion: "",
            claves: ""
        },

        {
            categoria: "avanzado",
            fase: 2,
            examen: "",
            solucion: "",
            claves: ""
        },

        {
            categoria: "avanzado",
            fase: 3,
            examen: "",
            solucion: "",
            claves: ""
        }

    ],

    // RESULTADOS OFICIALES

    resultados: []

};
