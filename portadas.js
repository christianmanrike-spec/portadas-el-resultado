// ==========================================================
//  CONFIGURACIÓN DE PORTADAS
//
//  Para cambiar el diseño de una portada:
//    reemplaza su imagen en assets/bases/ con el MISMO nombre.
//    (1280x720 o 1672x941, con la franja de arriba vacía y el logo ER ya puesto)
//
//  Para agregar una portada nueva: sube la imagen y copia una línea.
//
//  dias:     0 = domingo, 1 = lunes, 2 = martes, 3 = miércoles,
//            4 = jueves, 5 = viernes, 6 = sábado
//  festivo:  "juega"   -> sale igual aunque el día sea festivo
//            "no"      -> no sale los festivos
//            "domingo" -> sale los festivos (con el horario del domingo)
//            "martes"  -> si su día es festivo, pasa al día siguiente
//  hora:     texto, o una hora distinta por día:
//            { def: "7:00 PM", 6: "10:00 PM", festivo: "8:00 PM" }
//  fechaY:   (opcional) altura del centro de la fecha si esa portada
//            tiene la franja en otra posición
// ==========================================================
window.PORTADAS = [
  // ---- Chances ----
  { id: "dorado-manana",   nombre: "Dorado Mañana",   base: "assets/bases/dorado-manana.jpg",   dias: [1,2,3,4,5,6],   festivo: "no",      hora: "10:55 AM" },
  { id: "chontico-dia",    nombre: "Chontico Día",    base: "assets/bases/chontico-dia.jpg",    dias: [0,1,2,3,4,5,6], festivo: "juega",   hora: "1:00 PM" },
  { id: "cafeterito-dia",  nombre: "Cafeterito Día",  base: "assets/bases/cafeterito-dia.jpg",  dias: [1,2,3,4,5,6],   festivo: "no",      hora: { def: "12:00 PM", 2: "11:58 AM" } },
  { id: "dorado-tarde",    nombre: "Dorado Tarde",    base: "assets/bases/dorado-tarde.jpg",    dias: [1,2,3,4,5,6],   festivo: "no",      hora: { def: "3:25 PM", 6: "3:30 PM" } },
  { id: "astro-sol",       nombre: "Astro Sol",       base: "assets/bases/astro-sol.jpg",       dias: [1,2,3,4,5,6],   festivo: "no",      hora: "4:00 PM" },
  { id: "chontico-noche",  nombre: "Chontico Noche",  base: "assets/bases/chontico-noche.jpg",  dias: [0,1,2,3,4,5,6], festivo: "juega",   hora: { def: "7:00 PM", 6: "10:00 PM", 0: "8:00 PM", festivo: "8:00 PM" } },
  { id: "cafeterito-noche",nombre: "Cafeterito Noche",base: "assets/bases/cafeterito-noche.jpg",dias: [0,1,2,3,4,5,6], festivo: "juega",   hora: { def: "7:55 PM", 6: "8:00 PM", 0: "9:10 PM", festivo: "9:10 PM" } },
  { id: "dorado-noche",    nombre: "Dorado Noche",    base: "assets/bases/dorado-noche.jpg",    dias: [0,6],           festivo: "domingo", hora: { def: "7:26 PM", 6: "10:15 PM" } },
  { id: "astro-luna",      nombre: "Astro Luna",      base: "assets/bases/astro-luna.jpg",      dias: [0,1,2,3,4,5,6], festivo: "juega",   hora: { def: "10:50 PM", 0: "8:30 PM", festivo: "8:30 PM" } },
  // Dorado Noche de lunes a viernes (sábado, domingo y festivos usan la línea "dorado-noche")
  { id: "dorado-noche-semana", nombre: "Dorado Noche", base: "assets/bases/dorado-noche-semana.jpg", dias: [1,2,3,4,5], festivo: "no", hora: "10:05 PM" },

  // ---- Chances de plantilla ----
  { id: "antioquenita-1",     nombre: "Antioqueñita 1",     base: "assets/bases/antioquenita-1.jpg",     dias: [0,1,2,3,4,5,6], festivo: "juega", hora: "10:00 AM" },
  { id: "fantastica-dia",     nombre: "Fantástica Día",     base: "assets/bases/fantastica-dia.jpg",     dias: [1,2,3,4,5,6],   festivo: "no",    hora: "1:00 PM" },
  { id: "paisita-1-dia",      nombre: "Paisita 1 Día",      base: "assets/bases/paisita-1-dia.jpg",      dias: [0,1,2,3,4,5,6], festivo: "juega", hora: "1:00 PM" },
  { id: "saman-de-la-suerte", nombre: "Samán de la Suerte", base: "assets/bases/saman-de-la-suerte.jpg", dias: [0,1,2,3,4,5,6], festivo: "juega", hora: { def: "12:55 PM", 0: "5:58 PM", festivo: "5:58 PM" } },
  { id: "pijao-de-oro",       nombre: "Pijao de Oro",       base: "assets/bases/pijao-de-oro.jpg",       dias: [0,1,2,3,4,5,6], festivo: "juega", hora: { def: "2:00 PM", 6: "9:00 PM", 0: "8:00 PM" } },
  { id: "sinuano-dia",        nombre: "Sinuano Día",        base: "assets/bases/sinuano-dia.jpg",        dias: [0,1,2,3,4,5,6], festivo: "juega", hora: "2:30 PM" },
  { id: "caribena-dia",       nombre: "Caribeña Día",       base: "assets/bases/caribena-dia.jpg",       dias: [0,1,2,3,4,5,6], festivo: "juega", hora: "2:30 PM" },
  { id: "culona-dia",         nombre: "Culona Día",         base: "assets/bases/culona-dia.jpg",         dias: [0,1,2,3,4,5,6], festivo: "juega", hora: "2:30 PM" },
  { id: "motilon-tarde",      nombre: "Motilón Tarde",      base: "assets/bases/motilon-tarde.jpg",      dias: [0,1,2,3,4,5,6], festivo: "juega", hora: "3:00 PM" },
  { id: "antioquenita-2",     nombre: "Antioqueñita 2",     base: "assets/bases/antioquenita-2.jpg",     dias: [0,1,2,3,4,5,6], festivo: "juega", hora: "4:00 PM" },

  // ---- Juegos de Baloto ----
  { id: "miloto",          nombre: "MiLoto",          base: "assets/bases/miloto.jpg",          dias: [1,2,4,5],       festivo: "juega",   hora: "10:00 PM" },
  { id: "baloto-revancha", nombre: "Baloto y Revancha",base: "assets/bases/baloto-revancha.jpg",dias: [1,3,6],         festivo: "juega",   hora: "11:00 PM", fechaY: 90 },

  // ---- Loterías ----
  { id: "loteria-cundinamarca", nombre: "Lotería de Cundinamarca", base: "assets/bases/loteria-cundinamarca.jpg", dias: [1], festivo: "martes", hora: "10:30 PM" },
  { id: "loteria-tolima",       nombre: "Lotería del Tolima",      base: "assets/bases/loteria-tolima.jpg",       dias: [1], festivo: "martes", hora: "10:30 PM" },
  { id: "loteria-cruz-roja",    nombre: "Lotería de la Cruz Roja", base: "assets/bases/loteria-cruz-roja.jpg",    dias: [2], festivo: "juega",  hora: "10:30 PM" },
  { id: "loteria-huila",        nombre: "Lotería del Huila",       base: "assets/bases/loteria-huila.jpg",        dias: [2], festivo: "juega",  hora: "10:49 PM", fechaY: 72 },
  { id: "loteria-meta",         nombre: "Lotería del Meta",        base: "assets/bases/loteria-meta.jpg",         dias: [3], festivo: "juega",  hora: "10:34 PM" },
  { id: "loteria-valle",        nombre: "Lotería del Valle",       base: "assets/bases/loteria-valle.jpg",        dias: [3], festivo: "juega",  hora: "10:35 PM" },
  { id: "loteria-manizales",    nombre: "Lotería de Manizales",    base: "assets/bases/loteria-manizales.jpg",    dias: [3], festivo: "juega",  hora: "11:08 PM" },
  { id: "loteria-bogota",       nombre: "Lotería de Bogotá",       base: "assets/bases/loteria-bogota.jpg",       dias: [4], festivo: "juega",  hora: "10:30 PM" },
  { id: "loteria-quindio",      nombre: "Lotería del Quindío",     base: "assets/bases/loteria-quindio.jpg",      dias: [4], festivo: "juega",  hora: "10:35 PM" },
  { id: "loteria-medellin",     nombre: "Lotería de Medellín",     base: "assets/bases/loteria-medellin.jpg",     dias: [5], festivo: "juega",  hora: "11:00 PM" },
  { id: "loteria-santander",    nombre: "Lotería de Santander",    base: "assets/bases/loteria-santander.jpg",    dias: [5], festivo: "juega",  hora: "11:02 PM" },
  { id: "loteria-risaralda",    nombre: "Lotería de Risaralda",    base: "assets/bases/loteria-risaralda.jpg",    dias: [5], festivo: "juega",  hora: "11:15 PM" },
  { id: "loteria-boyaca",       nombre: "Lotería de Boyacá",       base: "assets/bases/loteria-boyaca.jpg",       dias: [6], festivo: "juega",  hora: "10:40 PM" },
  { id: "loteria-cauca",        nombre: "Lotería del Cauca",       base: "assets/bases/loteria-cauca.jpg",        dias: [6], festivo: "juega",  hora: "11:00 PM" }
];

// Logo ER: ya viene puesto en las bases. Si algún día quieres que la web
// lo ponga sola, cambia null por { archivo: "assets/marca/er.png", x: 22, y: 609, tamano: 100 }
window.LOGO_CONFIG = null;

// Texto de la fecha en la franja superior
window.FECHA_CONFIG = {
  incluirAnio: true,       // "20 DE NOVIEMBRE 2026" o "20 DE NOVIEMBRE"
  centroY: 84,             // altura (px) del centro del texto, en la imagen de 1280x720
  anchoMax: 1150,          // ancho máximo del texto
  tamanoMax: 108,          // tamaño máximo de letra
  relleno: "#FFFFFF",
  borde: "#111111",
  grosorBorde: 26,         // borde negro (más grueso = número más alto)
  espaciado: 3             // espacio extra entre letras (px)
};
