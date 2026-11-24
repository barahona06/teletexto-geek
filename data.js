/* Teletexto Geek — feed definitions and bundled sample data.
   The sample data is ONLY a fallback for when no feed can be fetched;
   the UI always labels it clearly as demonstration data. */

const FEEDS = {
  tecnologia: {
    page: 101,
    url: "https://tecnologiageek.com/feed/",
    source: "Tecnología Geek",
  },
  noticias: {
    page: 102,
    url: "https://enminutos.net/feed/",
    source: "EnMinutos",
  },
  deportes: {
    page: 104,
    url: "https://enminutos.net/category/deportes/feed/",
    source: "EnMinutos Deportes",
  },
};

/* Relay used when a direct fetch is blocked by CORS. */
const CORS_RELAY = "https://api.allorigins.win/raw?url=";

/* Sample headlines shown (labelled as demo) when the network fails. */
const SAMPLE_FEEDS = {
  tecnologia: [
    {
      title: "La inteligencia artificial llega a los móviles de gama media",
      summary:
        "Los nuevos procesadores llevan funciones de IA generativa a teléfonos por debajo de los 300 dólares, con traducción en vivo y edición de fotos avanzada.",
      link: "https://tecnologiageek.com/",
    },
    {
      title: "Ciberseguridad: cómo proteger tu cuenta de WhatsApp en 2026",
      summary:
        "La verificación en dos pasos y las claves de acceso se vuelven imprescindibles ante la nueva ola de robos de cuentas por ingeniería social.",
      link: "https://tecnologiageek.com/",
    },
    {
      title: "El regreso de los formatos físicos: el teletexto inspira a los desarrolladores",
      summary:
        "Una generación de programadores redescubre las interfaces de texto de los años ochenta y las convierte en proyectos de código abierto.",
      link: "https://tecnologiageek.com/",
    },
  ],
  noticias: [
    {
      title: "Santo Domingo estrena su nueva línea de transporte masivo",
      summary:
        "Las autoridades inauguraron el tramo con la promesa de reducir el tiempo de viaje de miles de residentes de la zona oriental.",
      link: "https://enminutos.net/",
    },
    {
      title: "La diáspora dominicana marca récord de remesas este trimestre",
      summary:
        "El Banco Central reportó un aumento sostenido de los envíos desde Estados Unidos y Europa hacia las familias en el país.",
      link: "https://enminutos.net/",
    },
    {
      title: "Temporada ciclónica: el COE llama a la prevención en las provincias costeras",
      summary:
        "El Centro de Operaciones de Emergencias recordó los planes de evacuación y la importancia de seguir los boletines oficiales.",
      link: "https://enminutos.net/",
    },
  ],
  deportes: [
    {
      title: "LIDOM: la serie final se decide en un séptimo partido",
      summary:
        "La pelota invernal dominicana vivirá una noche decisiva con el estadio lleno y la serie empatada a tres juegos por bando.",
      link: "https://enminutos.net/category/deportes/",
    },
    {
      title: "Dominicanos en Grandes Ligas: noche de jonrones en la jornada",
      summary:
        "Los bates dominicanos volvieron a ser protagonistas con varias actuaciones destacadas en la jornada de las Mayores.",
      link: "https://enminutos.net/category/deportes/",
    },
    {
      title: "La selección de fútbol presenta su convocatoria para la fecha FIFA",
      summary:
        "El cuerpo técnico apostó por una mezcla de jugadores de la liga local y legionarios para los próximos amistosos.",
      link: "https://enminutos.net/category/deportes/",
    },
  ],
};
