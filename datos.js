// Todo el contenido de la web en español (la clave del diccionario EN es el texto en español: ver textos.js).
// Datos reales: número, IG, ciudades, estilos de sus destacadas, Animal Tattoo Fest, la sesión de 8 horas.
// Los servicios son PROPUESTA para que Alejandro los corrija.
window.AM = {
  nombre: "Alejandro Mora",
  whatsapp: "316 870 7088",
  waNumero: "573168707088",
  ig: "@alejandromora.tattoo",
  igUrl: "https://www.instagram.com/alejandromora.tattoo/",
  seguidores: "6.432",
  estilos: ["Black & grey", "Blackwork", "Fine Line"],
  sobre: "Soy Alejandro Mora, tatuador del Valle del Cauca. Mi trabajo va del black & grey realista al blackwork y los trazos delicados. Cada pieza empieza con una conversación, se diseña a tu medida y termina cuando sana.",
  hechos: [
    { n: 6.4, dec: 1, suf: "K", t: "personas siguen mi trabajo en Instagram" },
    { n: 8, dec: 0, suf: " h", t: "en una sola sesión para un castillo medieval" },
    { n: 3, dec: 0, suf: "+", t: "ciudades base, y la tuya si me llamas" },
  ],
  // mensajes de WhatsApp ya escritos (se traducen)
  msg: {
    base: "Hola Alejandro, vi tu página y quiero cotizar un tatuaje.",
    serv: "Hola Alejandro, me interesa el servicio: ",
    viaje: "Hola Alejandro, quiero que vengas a tatuar a mi ciudad: ",
  },
  // servicios: textos de Alejandro (08/12/2026), tal cual los mandó; "lugar" y fotos son nuestros.
  // "video" = media/video/<v>.mp4 con portada media/video/portada/<v>.jpg (si no, va la foto)
  servicios: [
    { id: "medida", foto: "resultado-1", nombre: "Tatuaje a tu medida", lugar: "En el estudio", gancho: "Creamos una pieza única a partir de tus ideas.",
      incluye: ["Diseños personalizados según tu estilo", "Asesoría sobre tamaño y ubicación", "Arte pensado exclusivamente para ti"] },
    { id: "viaje", video: "terraza", nombre: "Llevamos el tatuaje a tu ciudad", lugar: "A domicilio", gancho: "Una experiencia artística sin importar dónde estés.", estrella: true,
      incluye: ["Agenda de visitas a diferentes ciudades", "Atención personalizada", "Fechas y disponibilidad programadas"] },
    { id: "distancia", video: "referencia", nombre: "Diseñamos contigo", lugar: "Desde cualquier lugar", gancho: "Tu idea toma forma, estés donde estés.",
      incluye: ["Diseño personalizado a distancia", "Comunicación directa durante el proceso", "Ajustes y adaptación de tu idea"] },
    { id: "eventos", video: "animal-fest", nombre: "Eventos y convenciones", lugar: "En vivo", gancho: "Llevamos nuestro arte a nuevos escenarios.",
      incluye: ["Participación en convenciones de tatuajes", "Reservas para eventos especiales", "Proyectos artísticos exclusivos"] },
    { id: "cover", video: "cover", nombre: "Cover Up & Renovación", lugar: "Segunda vida", gancho: "Transformamos tatuajes antiguos en nuevas historias.",
      incluye: ["Cubrimiento de tatuajes anteriores", "Renovación de piezas desgastadas", "Rediseño y transformación artística"] },
    { id: "bono", foto: "proceso-1", nombre: "Regala arte", lugar: "Para regalar", gancho: "Una experiencia diferente para alguien especial.",
      incluye: ["Bonos de regalo personalizados", "Diferentes valores disponibles", "Un regalo que puede durar toda la vida"] },
  ],
  // el tiquete: destinos que pasan en el letrero (el último es "tu ciudad")
  destinos: [["BOG", "Bogotá"], ["MDE", "Medellín"], ["CTG", "Cartagena"], ["BAQ", "Barranquilla"], ["MIA", "Miami"], ["MAD", "Madrid"], ["???", "Tu ciudad"]],
  proceso: [
    { n: "01", t: "Cuéntame tu idea", d: "Por WhatsApp o videollamada, desde cualquier ciudad." },
    { n: "02", t: "Diseño a tu medida", d: "Boceto en iPad y ajustes hasta que te encante." },
    { n: "03", t: "Agendamos", d: "En el estudio, a domicilio o en tu ciudad." },
    { n: "04", t: "La sesión", d: "Equipo profesional, bioseguridad y calma." },
    { n: "05", t: "Curación", d: "Te acompaño hasta que sane del todo." },
  ],
  // trabajos: los videos que mandó Alejandro (08/12/2026), nombrados por estilo. "estilo" arma los filtros
  // y los chips de la portada llevan a su filtro. v = media/video/<v>.mp4 + portada/<v>.jpg
  filtros: ["Black & grey", "Blackwork", "Fine Line", "Lettering"],
  trabajos: [
    { v: "castillo", estilo: "Black & grey", t: "Castillo medieval", d: "8 horas en una sola sesión" },
    { v: "versage", estilo: "Black & grey", t: "Sol en el pecho", d: "Pecho completo" },
    { v: "blackwork", estilo: "Blackwork", t: "Calavera con corona", d: "Hombro" },
    { v: "delicado", estilo: "Fine Line", t: "Letras finas en rojo", d: "Manos y brazo" },
    { v: "lettering", estilo: "Lettering", t: "Ser verdad, vencer mentira", d: "Antebrazo" },
    { v: "dragon", estilo: "Black & grey", t: "Dragón y hannya", d: "Antebrazo y mano" },
    { v: "blackout", estilo: "Blackwork", t: "Espalda en blackwork", d: "Gran formato" },
    { v: "codo-delicado", estilo: "Fine Line", t: "Ornamento en el codo", d: "Brazo" },
    { v: "black-grey-2", estilo: "Black & grey", t: "Cristo y rosetón", d: "Antebrazo" },
    { v: "cuello-delicado", estilo: "Fine Line", t: "Daga en el cuello", d: "Cuello y clavícula" },
    { v: "black-grey-1", estilo: "Black & grey", t: "Rostro velado", d: "Antebrazo" },
    { v: "red-hot", estilo: "Lettering", t: "Red Hot Chili Peppers", d: "Lettering en rojo" },
  ],
  // su feed de Instagram (solo publicaciones, sin reels): media/ig/feed-NN.jpg + el código de cada post
  igPosts: ["Df4Bgyey_8S", "Df1OdfeFnZt", "DeehZBNoCy8", "DK07hL7szhu", "DIe3ArNT8Bk", "DFghi8OOYPu", "DCxlF65vI3M", "C_TwbaIyc5P", "C3gGvD2PkLT", "CncR2nAOs6a", "Cm_FOzgu913", "ClHozP7OkNH"],
};
