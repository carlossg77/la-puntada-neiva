// =========================================================
// CONFIGURACIÓN GENERAL DE LA EMPRESA
// =========================================================
const CONFIG = {
  nombreEmpresa: "La Puntada",
  whatsappNumero: "573204074828"
};

function foto(ruta) {
  return encodeURI(`img/catalogo/${ruta}`);
}

// =========================================================
// BASE DE DATOS DE PRODUCTOS (21 REFERENCIAS)
// =========================================================
const PRODUCTOS = [
  // ================= MÁQUINAS INDUSTRIALES =================
  {
    id: 1,
    nombre: "Máquina Plana Industrial Mecatrónica KINGTER KT-D3A",
    sku: "KT-D3A",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.57 PM (4).jpeg"),
    galeria: [
      foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.57 PM (4).jpeg"),
      foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.57 PM (1).jpeg"),
      foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.56 PM.jpeg"),
      foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.56 PM (1).jpeg"),
      foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.57 PM.jpeg"),
      foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.57 PM (2).jpeg"),
      foto("maquinas industriales_/plana mecatrónica kingter_/WhatsApp Image 2026-11-30 at 7.54.57 PM (3).jpeg")
    ],
    descripcion: "Plana industrial de costura recta de una aguja con motor Direct Drive incorporado de 550 W, luz LED y posicionador de aguja.",
    specs: [
      "Motor Direct Drive incorporado de 550 W (500 a 3.700 RPM)",
      "Posicionador automático de aguja (arriba/abajo) e iluminación LED",
      "Longitud de puntada ajustable hasta 5 mm | Aguja ref. DBx1",
      "Incluye mueble industrial completo y devanador incorporado"
    ]
  },
  {
    id: 2,
    nombre: "Máquina Plana Industrial Mecatrónica JONTEX JT-S310",
    sku: "JT-S310",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas industriales_/plana mecatronica jontex_/WhatsApp Image 2026-12-01 at 12.26.42 PM (3).jpeg"),
    galeria: [
      foto("maquinas industriales_/plana mecatronica jontex_/WhatsApp Image 2026-12-01 at 12.26.42 PM (3).jpeg"),
      foto("maquinas industriales_/plana mecatronica jontex_/WhatsApp Image 2026-12-01 at 12.26.42 PM.jpeg"),
      foto("maquinas industriales_/plana mecatronica jontex_/WhatsApp Image 2026-12-01 at 12.26.42 PM (1).jpeg"),
      foto("maquinas industriales_/plana mecatronica jontex_/WhatsApp Image 2026-12-01 at 12.26.42 PM (2).jpeg")
    ],
    descripcion: "Plana industrial de alta velocidad con motor Direct Drive integrado y transporte paso a paso para telas livianas y semipesadas.",
    specs: [
      "Motor Direct Drive incorporado de 550 W (500 a 3.700 RPM)",
      "Posicionador de aguja, luz LED integrada y devanador incorporado",
      "Longitud de puntada hasta 5 mm | Aguja DBx1 (cubo delgado)",
      "Incluye mueble industrial completo"
    ]
  },
  {
    id: 3,
    nombre: "Máquina Plana Mecánica Industrial KINGTER (Motor Ahorrador 550W)",
    sku: "KT-PL550",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: false,
    oferta: false,
    imagen: foto("maquinas industriales_/plana mecanica kingter_/WhatsApp Image 2026-11-30 at 8.16.44 PM (3).jpeg"),
    galeria: [
      foto("maquinas industriales_/plana mecanica kingter_/WhatsApp Image 2026-11-30 at 8.16.44 PM (3).jpeg"),
      foto("maquinas industriales_/plana mecanica kingter_/WhatsApp Image 2026-11-30 at 8.16.44 PM.jpeg"),
      foto("maquinas industriales_/plana mecanica kingter_/WhatsApp Image 2026-11-30 at 8.16.44 PM (1).jpeg"),
      foto("maquinas industriales_/plana mecanica kingter_/WhatsApp Image 2026-11-30 at 8.16.44 PM (2).jpeg"),
      foto("maquinas industriales_/plana mecanica kingter_/WhatsApp Image 2026-11-30 at 8.16.45 PM.jpeg")
    ],
    descripcion: "Plana industrial convencional con motor ahorrador independiente de 550 W (4.500 RPM) y transmisión por correa de lona.",
    specs: [
      "Motor ahorrador independiente de 550 W y hasta 4.500 RPM",
      "Transmisión de fuerza mediante correa de lona resistente",
      "Longitud máxima de puntada ajustable hasta 5 mm",
      "Ideal para talleres de confección y emprendimientos textiles"
    ]
  },
  {
    id: 4,
    nombre: "Fileteadora Industrial Mecatrónica KINGTER KT-757F-DD (5 Hilos)",
    sku: "KT-757F-DD",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas industriales_/fileteadora 5 hilos kingter_/fileteadora de 5 hilos kingter .jpeg"),
    galeria: [
      foto("maquinas industriales_/fileteadora 5 hilos kingter_/fileteadora de 5 hilos kingter .jpeg"),
      foto("maquinas industriales_/fileteadora 5 hilos kingter_/fileteadora kingter 1.jpeg"),
      foto("maquinas industriales_/fileteadora 5 hilos kingter_/fileteadora kingter 2.jpeg"),
      foto("maquinas industriales_/fileteadora 5 hilos kingter_/Captura de pantalla 2026-12-01 125432.png")
    ],
    descripcion: "Overlock industrial mecatrónica de 5 hilos (2 agujas) con puntada de seguridad y hasta 71% de ahorro energético.",
    specs: [
      "Motor Direct Drive sin correas | Velocidad hasta 3.700 RPM",
      "Panel LED digital con control de velocidad y posicionador de aguja",
      "Lubricación automática, luz LED y arrastre diferencial ajustable",
      "Voltaje 110 V | Aguja ref. B27 | Incluye mueble y portaconos de 5 puestos"
    ]
  },
  {
    id: 5,
    nombre: "Fileteadora Industrial Mecatrónica JONTEX de 5 Hilos",
    sku: "JT-757D-5H",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas industriales_/fileteadora 5 hilos  mecatrónica jontex/WhatsApp Image 2026-12-01 at 12.49.38 PM.jpeg"),
    galeria: [
      foto("maquinas industriales_/fileteadora 5 hilos  mecatrónica jontex/WhatsApp Image 2026-12-01 at 12.49.38 PM.jpeg"),
      foto("maquinas industriales_/fileteadora 5 hilos  mecatrónica jontex/WhatsApp Image 2026-12-01 at 12.49.38 PM (1).jpeg"),
      foto("maquinas industriales_/fileteadora 5 hilos  mecatrónica jontex/imagen_2026-12-01_125440691.png")
    ],
    descripcion: "Fileteadora industrial mecatrónica de 2 agujas y 5 hilos con puntada de seguridad y motor Direct Drive de 550 W.",
    specs: [
      "Motor Direct Drive incorporado de 550 W (200 a 4.500 RPM) - 110 V",
      "Panel multifunción, posicionador de aguja e iluminación LED",
      "Lubricación automática | Tipo de aguja: B27",
      "Incluye mueble industrial completo"
    ]
  },
  {
    id: 6,
    nombre: "Fileteadora Industrial Mecánica JONTEX de 5 Hilos",
    sku: "JT-757M-5H",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: false,
    oferta: false,
    imagen: foto("maquinas industriales_/fileteadora de 5 hilos mecánica jontex/WhatsApp Image 2026-12-02 at 1.01.35 PM (3).jpeg"),
    galeria: [
      foto("maquinas industriales_/fileteadora de 5 hilos mecánica jontex/WhatsApp Image 2026-12-02 at 1.01.35 PM (3).jpeg"),
      foto("maquinas industriales_/fileteadora de 5 hilos mecánica jontex/WhatsApp Image 2026-12-02 at 1.01.35 PM.jpeg"),
      foto("maquinas industriales_/fileteadora de 5 hilos mecánica jontex/WhatsApp Image 2026-12-02 at 1.01.35 PM (1).jpeg"),
      foto("maquinas industriales_/fileteadora de 5 hilos mecánica jontex/WhatsApp Image 2026-12-02 at 1.01.35 PM (2).jpeg")
    ],
    descripcion: "Fileteadora industrial mecánica de 2 agujas y 5 hilos con puntada de seguridad y motor ahorrador independiente por correa.",
    specs: [
      "Configuración de 2 agujas y 5 hilos con puntada de seguridad",
      "Motor eléctrico ahorrador independiente con transmisión por correa",
      "Sistema de cuchillas para corte y acabado limpio de bordes",
      "Estructura industrial resistente de fácil mantenimiento"
    ]
  },
  {
    id: 7,
    nombre: "Máquina Collarín Recubridora Mecatrónica KINGTER KT-500",
    sku: "KT-500",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas industriales_/collarín o recubridora mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.09.06 PM.jpeg"),
    galeria: [
      foto("maquinas industriales_/collarín o recubridora mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.09.06 PM.jpeg"),
      foto("maquinas industriales_/collarín o recubridora mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.09.06 PM (1).jpeg")
    ],
    descripcion: "Collarín recubridora industrial mecatrónica de hasta 3 agujas y 5 hilos para tejidos de punto, ropa deportiva y camisetas.",
    specs: [
      "Motor mecatrónico Direct Drive de 550 W con control de velocidad",
      "Configuración de hasta 3 agujas y 5 hilos (puntada de cobertura y cadeneta)",
      "Panel multifunción, posicionador de aguja y luz LED integrada",
      "Sistema de lubricación automática"
    ]
  },
  {
    id: 8,
    nombre: "Máquina Plana y Zigzadora Industrial Mecatrónica JONTEX 20U",
    sku: "JT-20U53D",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas industriales_/20U jontex mecatrónica_/WhatsApp Image 2026-12-01 at 12.42.20 PM (4).jpeg"),
    galeria: [
      foto("maquinas industriales_/20U jontex mecatrónica_/WhatsApp Image 2026-12-01 at 12.42.20 PM (4).jpeg"),
      foto("maquinas industriales_/20U jontex mecatrónica_/WhatsApp Image 2026-12-01 at 12.42.20 PM.jpeg"),
      foto("maquinas industriales_/20U jontex mecatrónica_/WhatsApp Image 2026-12-01 at 12.42.20 PM (1).jpeg"),
      foto("maquinas industriales_/20U jontex mecatrónica_/WhatsApp Image 2026-12-01 at 12.42.20 PM (2).jpeg"),
      foto("maquinas industriales_/20U jontex mecatrónica_/WhatsApp Image 2026-12-01 at 12.42.20 PM (3).jpeg")
    ],
    descripcion: "Dos funciones en un solo equipo industrial: costura recta (hasta 5 mm) y zigzag (hasta 9 mm) con motor Direct Drive de 550 W.",
    specs: [
      "Motor Direct Drive de 550 W | Velocidad variable: 500 a 4.500 RPM",
      "Costura recta (largo máx. 5 mm) y zigzag (ancho máx. 9 mm)",
      "Posicionador de aguja, luz LED y alimentación paso a paso",
      "Aguja DPx5 (135x5) | Devanador de bobina incorporado"
    ]
  },
  {
    id: 9,
    nombre: "Máquina Plana Triple Transporte Dos Agujas KINGTER Mecatrónica",
    sku: "KT-TT2A",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas industriales_/plana triple transporte mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.26.31 PM (2).jpeg"),
    galeria: [
      foto("maquinas industriales_/plana triple transporte mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.26.31 PM (2).jpeg"),
      foto("maquinas industriales_/plana triple transporte mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.26.30 PM.jpeg"),
      foto("maquinas industriales_/plana triple transporte mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.26.30 PM (1).jpeg"),
      foto("maquinas industriales_/plana triple transporte mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.26.31 PM.jpeg"),
      foto("maquinas industriales_/plana triple transporte mecatrónica kingter_/WhatsApp Image 2026-11-30 at 8.26.31 PM (1).jpeg")
    ],
    descripcion: "Plana industrial de trabajo pesado con arrastre sincronizado y doble aguja para cuero, marroquinería, tapicería y denim grueso.",
    specs: [
      "Sistema de triple transporte (diente, prensatelas y aguja) para telas gruesas",
      "Configuración de dos agujas para costuras paralelas uniformes",
      "Tecnología mecatrónica con motor electrónico ahorrador",
      "Ideal para marroquinería, bolsos, tapicería y calzado"
    ]
  },
  {
    id: 11,
    nombre: "Cosedora Portátil de Costales y Sacos",
    sku: "LP-CC01",
    categoria: "industriales",
    categoriaNombre: "Máquinas Industriales",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: false,
    oferta: false,
    imagen: foto("cosedora de costales_/WhatsApp Image 2026-12-02 at 2.52.11 PM.jpeg"),
    galeria: [
      foto("cosedora de costales_/WhatsApp Image 2026-12-02 at 2.52.11 PM.jpeg"),
      foto("cosedora de costales_/WhatsApp Image 2026-12-02 at 2.24.47 PM.jpeg"),
      foto("cosedora de costales_/WhatsApp Image 2026-12-02 at 2.24.48 PM.jpeg"),
      foto("cosedora de costales_/WhatsApp Image 2026-12-02 at 2.24.48 PM (1).jpeg")
    ],
    descripcion: "Cerradora portátil de uso pesado para bultos, lonas, sacos de polipropileno, papel kraft y yute en agroindustria y bodegas.",
    specs: [
      "Cuerpo metálico resistente con agarre ergonómico de trabajo continuo",
      "Puntada de cadeneta de alta seguridad y corte automático de hilo",
      "Ideal para sacos de café, arroz, granos, concentrados y abonos",
      "Incluye agujas de repuesto, aceite lubricante y herramientas"
    ]
  },

  // ================= MÁQUINAS FAMILIARES =================
  {
    id: 10,
    nombre: "Máquina de Coser Familiar KINGTER 393 (23 Puntadas)",
    sku: "KT-393",
    categoria: "familiares",
    categoriaNombre: "Máquinas Familiares",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas familiares_/maquina familiar kingter 393/WhatsApp Image 2026-12-02 at 12.52.46 PM.jpeg"),
    galeria: [
      foto("maquinas familiares_/maquina familiar kingter 393/WhatsApp Image 2026-12-02 at 12.52.46 PM.jpeg"),
      foto("maquinas familiares_/maquina familiar kingter 393/WhatsApp Image 2026-12-02 at 12.52.47 PM.jpeg")
    ],
    descripcion: "Máquina familiar multifunción con 23 puntadas (recta, zigzag, tres pasos, ojalado y pegado de botones) con motor y pedal.",
    specs: [
      "23 patrones de puntadas: recta, zigzag, tres pasos, invisible y decorativas",
      "Sistema de ojalado, función para pegar botones y costura en reversa",
      "Motor eléctrico independiente con pedal acelerador e iluminación",
      "Incluye kit de accesorios y prensatelas intercambiables"
    ]
  },
  {
    id: 12,
    nombre: "Fileteadora Familiar de 4 Hebras MILENIO con Puntada de Refuerzo",
    sku: "ML-OV4H",
    categoria: "familiares",
    categoriaNombre: "Máquinas Familiares",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas familiares_/Fileteadora familiar de 4 hilos Milenio/WhatsApp Image 2026-12-02 at 2.52.11 PM.jpeg"),
    galeria: [
      foto("maquinas familiares_/Fileteadora familiar de 4 hilos Milenio/WhatsApp Image 2026-12-02 at 2.52.11 PM.jpeg"),
      foto("maquinas familiares_/Fileteadora familiar de 4 hilos Milenio/WhatsApp Image 2026-12-02 at 2.23.25 PM.jpeg"),
      foto("maquinas familiares_/Fileteadora familiar de 4 hilos Milenio/WhatsApp Image 2026-12-02 at 2.23.25 PM (1).jpeg"),
      foto("maquinas familiares_/Fileteadora familiar de 4 hilos Milenio/WhatsApp Image 2026-12-02 at 2.23.25 PM (2).jpeg")
    ],
    descripcion: "Fileteadora familiar diseñada para realizar acabados profesionales y unir telas con mayor resistencia evitando el deshilachado.",
    specs: [
      "Sistema de 4 hilos con puntada de refuerzo para costuras firmes",
      "Ideal para ropa deportiva, camisetas, licra y prendas de vestir en casa",
      "Cuchilla recortadora de bordes y enhebrado práctico",
      "Incluye pedal acelerador y kit de accesorios"
    ]
  },
  {
    id: 13,
    nombre: "Máquina de Coser Familiar MILENIO 2036 (15 Puntadas)",
    sku: "ML-2036",
    categoria: "familiares",
    categoriaNombre: "Máquinas Familiares",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas familiares_/maquina familiar milenio 2036/blanco 2036.jpeg"),
    galeria: [
      foto("maquinas familiares_/maquina familiar milenio 2036/blanco 2036.jpeg"),
      foto("maquinas familiares_/maquina familiar milenio 2036/WhatsApp Image 2026-12-02 at 2.23.42 PM.jpeg"),
      foto("maquinas familiares_/maquina familiar milenio 2036/WhatsApp Image 2026-12-02 at 2.23.42 PM (1).jpeg"),
      foto("maquinas familiares_/maquina familiar milenio 2036/WhatsApp Image 2026-12-02 at 2.23.42 PM (2).jpeg")
    ],
    descripcion: "Máquina de coser familiar multifuncional con estructura interna metálica, bobina y gancho metálicos, ideal para confección y arreglos.",
    specs: [
      "15 tipos de puntadas: recta, zigzag, ojales, pegado de botones y tres pasos",
      "Estructura con marco de aluminio, bobina y gancho metálicos",
      "Motor eléctrico con pedal acelerador e iluminación integrada",
      "Incluye juego de prensatelas y accesorios"
    ]
  },
  {
    id: 14,
    nombre: "Máquina de Coser Familiar MILENIO 2030 (15 Puntadas)",
    sku: "ML-2030",
    categoria: "familiares",
    categoriaNombre: "Máquinas Familiares",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: false,
    oferta: false,
    imagen: foto("maquinas familiares_/maquina familiar milenio 2030/WhatsApp Image 2026-12-02 at 2.24.08 PM.jpeg"),
    galeria: [
      foto("maquinas familiares_/maquina familiar milenio 2030/WhatsApp Image 2026-12-02 at 2.24.08 PM.jpeg"),
      foto("maquinas familiares_/maquina familiar milenio 2030/WhatsApp Image 2026-12-02 at 2.24.08 PM (1).jpeg"),
      foto("maquinas familiares_/maquina familiar milenio 2030/WhatsApp Image 2026-12-02 at 2.24.09 PM.jpeg")
    ],
    descripcion: "Máquina de coser familiar multifuncional en diseño color azul con 15 puntadas y componentes internos metálicos de alta estabilidad.",
    specs: [
      "15 tipos de puntadas: costura recta, zigzag, ojales, botones y bordados",
      "Marco de aluminio con bobina y gancho metálicos",
      "Motor eléctrico, pedal acelerador e iluminación integrada",
      "Excelente opción para hogar, principiantes y arreglos"
    ]
  },
  {
    id: 15,
    nombre: "Máquina de Coser Familiar SINGER 1412 Promise (Edición Floral)",
    sku: "SG-1412",
    categoria: "familiares",
    categoriaNombre: "Máquinas Familiares",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("maquinas familiares_/singer promise 1412_/WhatsApp Image 2026-12-02 at 4.19.14 PM.jpeg"),
    galeria: [
      foto("maquinas familiares_/singer promise 1412_/WhatsApp Image 2026-12-02 at 4.19.14 PM.jpeg"),
      foto("maquinas familiares_/singer promise 1412_/WhatsApp Image 2026-12-02 at 4.19.14 PM (1).jpeg")
    ],
    descripcion: "Máquina familiar mecánica portátil en color blanco con decoración floral, 11 puntadas, brazo libre y estructura interna metálica.",
    specs: [
      "11 puntadas utilitarias, flexibles y decorativas",
      "Función para hacer ojales en 4 pasos y prensatelas para botones",
      "Brazo libre para coser mangas, puños y prendas tubulares",
      "Estructura interna metálica, luz integrada y pedal acelerador"
    ]
  },

  // ================= CORTE Y VAPOR =================
  {
    id: 16,
    nombre: "Plancha Industrial a Vapor JONTEX (Tanque de 3 Litros)",
    sku: "JTX-PL3L",
    categoria: "corte",
    categoriaNombre: "Corte y Vapor",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.31 PM.jpeg"),
    galeria: [
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.31 PM.jpeg"),
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.32 PM.jpeg"),
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.32 PM (1).jpeg"),
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.32 PM (2).jpeg"),
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.33 PM.jpeg"),
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.33 PM (1).jpeg"),
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.33.33 PM (2).jpeg"),
      foto("planchas y cortadoras_/planchas_/WhatsApp Image 2026-12-02 at 4.34.33 PM.jpeg")
    ],
    descripcion: "Plancha industrial a vapor diseñada para talleres de confección, sastrerías y lavanderías, con tanque aéreo de 3 litros y zapato de teflón.",
    specs: [
      "Tanque de agua con capacidad de 3 litros para gran autonomía",
      "Base de planchado con recubrimiento de teflón",
      "Incluye zapato de teflón protector contra quemaduras y brillos",
      "Ideal para camisas, pantalones, uniformes y telas delicadas"
    ]
  },
  {
    id: 17,
    nombre: "Cortadora Textil Vertical Industrial de 8 Pulgadas",
    sku: "LP-CT8",
    categoria: "corte",
    categoriaNombre: "Corte y Vapor",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("planchas y cortadoras_/cortadoras_/cortadora de 8 pulgadas_/WhatsApp Image 2026-12-02 at 2.52.10 PM.jpeg"),
    galeria: [
      foto("planchas y cortadoras_/cortadoras_/cortadora de 8 pulgadas_/WhatsApp Image 2026-12-02 at 2.52.10 PM.jpeg"),
      foto("planchas y cortadoras_/cortadoras_/cortadora de 8 pulgadas_/WhatsApp Image 2026-12-02 at 2.24.54 PM.jpeg"),
      foto("planchas y cortadoras_/cortadoras_/cortadora de 8 pulgadas_/WhatsApp Image 2026-12-02 at 2.24.55 PM.jpeg"),
      foto("planchas y cortadoras_/cortadoras_/cortadora de 8 pulgadas_/WhatsApp Image 2026-12-02 at 2.24.55 PM (1).jpeg")
    ],
    descripcion: "Cortadora industrial de cuchilla recta de 8 pulgadas con afilador automático integrado para tendidos altos de tela en producción.",
    specs: [
      "Cuchilla vertical de 8 pulgadas de acero de alta velocidad",
      "Sistema de afilado automático por bandas abrasivas",
      "Base delgada con rodillos deslizantes de baja fricción",
      "Lubricación automática y protector frontal de seguridad"
    ]
  },
  {
    id: 18,
    nombre: "Cortadora Textil Circular Eléctrica de 4 Pulgadas",
    sku: "LP-CT4",
    categoria: "corte",
    categoriaNombre: "Corte y Vapor",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: false,
    oferta: false,
    imagen: foto("planchas y cortadoras_/cortadoras_/cortadora de 4 pulgadas_/WhatsApp Image 2026-12-02 at 2.52.11 PM.jpeg"),
    galeria: [
      foto("planchas y cortadoras_/cortadoras_/cortadora de 4 pulgadas_/WhatsApp Image 2026-12-02 at 2.52.11 PM.jpeg"),
      foto("planchas y cortadoras_/cortadoras_/cortadora de 4 pulgadas_/WhatsApp Image 2026-12-02 at 2.24.30 PM.jpeg"),
      foto("planchas y cortadoras_/cortadoras_/cortadora de 4 pulgadas_/WhatsApp Image 2026-12-02 at 2.24.30 PM (1).jpeg"),
      foto("planchas y cortadoras_/cortadoras_/cortadora de 4 pulgadas_/WhatsApp Image 2026-12-02 at 2.24.30 PM (2).jpeg"),
      foto("planchas y cortadoras_/cortadoras_/cortadora de 4 pulgadas_/WhatsApp Image 2026-12-02 at 2.24.31 PM.jpeg")
    ],
    descripcion: "Cortadora eléctrica portátil de cuchilla circular/octagonal de 4 pulgadas, liviana y maniobrable para cortes curvos y capas medianas.",
    specs: [
      "Cuchilla de 4 pulgadas con piedra afiladora incorporada",
      "Ideal para cortes curvos, moldes, muestras y talleres",
      "Guarda protectora ajustable frontal para mayor seguridad",
      "Diseño ergonómico y ligero de fácil manejo"
    ]
  },

  // ================= REPUESTOS Y MOTORES =================
  {
    id: 19,
    nombre: "Motor Ahorrador Servo Industrial KINGTER",
    sku: "KT-MTR550",
    categoria: "repuestos",
    categoriaNombre: "Repuestos y Accesorios",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: true,
    oferta: false,
    imagen: foto("motores_/motor industrial_/motor ahorrador marca kingter_/WhatsApp Image 2026-12-02 at 2.40.51 PM.jpeg"),
    galeria: [
      foto("motores_/motor industrial_/motor ahorrador marca kingter_/WhatsApp Image 2026-12-02 at 2.40.51 PM.jpeg"),
      foto("motores_/motor industrial_/motor ahorrador marca kingter_/WhatsApp Image 2026-12-02 at 2.40.51 PM (1).jpeg"),
      foto("motores_/motor industrial_/motor ahorrador marca kingter_/WhatsApp Image 2026-12-02 at 2.40.52 PM.jpeg")
    ],
    descripcion: "Motor electrónico ahorrador de energía para máquinas planas, fileteadoras y collarines industriales con regulador digital de velocidad.",
    specs: [
      "Ahorro de hasta un 70% de energía frente a motores de embrague",
      "Funcionamiento silencioso: solo consume al pisar el pedal",
      "Caja de control digital con regulación de velocidad y sentido de giro",
      "Incluye varilla de accionamiento, tornillería y accesorios de montaje"
    ]
  },
  {
    id: 20,
    nombre: "Motor Ahorrador Servo Industrial ANYSEW",
    sku: "ANY-MTR550",
    categoria: "repuestos",
    categoriaNombre: "Repuestos y Accesorios",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: false,
    oferta: false,
    imagen: foto("motores_/motor industrial_/motor ahorrador marca anysew_/WhatsApp Image 2026-12-02 at 2.40.39 PM.jpeg"),
    galeria: [
      foto("motores_/motor industrial_/motor ahorrador marca anysew_/WhatsApp Image 2026-12-02 at 2.40.39 PM.jpeg"),
      foto("motores_/motor industrial_/motor ahorrador marca anysew_/WhatsApp Image 2026-12-02 at 2.40.41 PM.jpeg"),
      foto("motores_/motor industrial_/motor ahorrador marca anysew_/WhatsApp Image 2026-12-02 at 2.40.43 PM.jpeg")
    ],
    descripcion: "Motor servo industrial Anysew de bajo consumo y arranque suave, compatible con muebles de máquinas planas, fileteadoras y recubridoras.",
    specs: [
      "Control digital de velocidad máxima para mayor precisión",
      "Operación sin vibraciones ni ruido continuo",
      "Compatible con la mayoría de muebles de máquinas industriales",
      "Incluye kit completo de instalación"
    ]
  },
  {
    id: 21,
    nombre: "Motor para Máquina de Coser Familiar con Pedal",
    sku: "LP-MTRFAM",
    categoria: "repuestos",
    categoriaNombre: "Repuestos y Accesorios",
    precio: "Cotizar precio",
    precioAnterior: null,
    descuento: null,
    destacado: false,
    oferta: false,
    imagen: foto("motores_/motor familiar_/WhatsApp Image 2026-12-02 at 2.41.15 PM.jpeg"),
    galeria: [
      foto("motores_/motor familiar_/WhatsApp Image 2026-12-02 at 2.41.15 PM.jpeg"),
      foto("motores_/motor familiar_/WhatsApp Image 2026-12-02 at 2.41.15 PM (1).jpeg"),
      foto("motores_/motor familiar_/WhatsApp Image 2026-12-02 at 2.41.15 PM (2).jpeg")
    ],
    descripcion: "Kit completo de motor eléctrico externo para máquinas familiares y negritas tradicionales, incluye pedal acelerador, correa y soporte.",
    specs: [
      "Compatible con máquinas familiares domésticas y negritas",
      "Incluye pedal controlador de velocidad y cableado listo para conectar",
      "Viene con correa dentada, tornillo de fijación y carbones de repuesto",
      "Fácil instalación en pocos minutos"
    ]
  }
];

// =========================================================
// LÓGICA DEL CATÁLOGO Y WHATSAPP
// =========================================================
const gridProductos = document.getElementById("productos-grid");
const sinResultados = document.getElementById("sin-resultados");
const contadorResultados = document.getElementById("contador-resultados");
const inputBuscador = document.getElementById("input-buscador");
const selectCategoria = document.getElementById("select-categoria-buscador");
const btnBuscar = document.getElementById("btn-buscar");
const tabsFiltro = document.querySelectorAll(".tab-btn");

let estadoFiltro = {
  categoria: "todas",
  tab: "todos",
  texto: ""
};

function crearEnlaceWhatsApp(producto) {
  const textoPrecio = producto.precio && producto.precio !== "Cotizar precio"
    ? `\n• *Precio catálogo:* ${producto.precio}`
    : "";
  const mensaje = `Hola ${CONFIG.nombreEmpresa}, estoy interesado en cotizar el siguiente producto:\n\n• *Producto:* ${producto.nombre}\n• *Ref:* ${producto.sku}${textoPrecio}\n\n¿Me podrían brindar más información y disponibilidad?`;
  return `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
}

function renderizarProductos(lista) {
  gridProductos.innerHTML = "";

  if (lista.length === 0) {
    sinResultados.classList.remove("oculto");
    contadorResultados.textContent = "0 productos encontrados";
    return;
  }

  sinResultados.classList.add("oculto");
  contadorResultados.textContent = `Mostrando ${lista.length} producto${lista.length === 1 ? "" : "s"}`;

  lista.forEach((prod) => {
    const linkWA = crearEnlaceWhatsApp(prod);

    const card = document.createElement("article");
    card.className = "producto-card";
    card.innerHTML = `
      ${prod.descuento ? `<span class="card-badge">${prod.descuento}</span>` : ""}
      <div>
        <div class="card-img-link" onclick="abrirModal(${prod.id})">
          <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
        </div>
        <div class="card-categoria">${prod.categoriaNombre}</div>
        <h3 class="card-titulo" onclick="abrirModal(${prod.id})">${prod.nombre}</h3>
        <div class="card-sku">Ref: ${prod.sku}</div>
        <p class="card-resumen" style="font-size:0.84rem;color:#52525B;line-height:1.45;margin:8px 0 4px;">${prod.descripcion}</p>
      </div>

      <div>
        <div class="card-precios">
          <span class="precio-actual">${prod.precio}</span>
          ${prod.precioAnterior ? `<span class="precio-anterior">${prod.precioAnterior}</span>` : ""}
        </div>
        <div class="card-acciones">
          <a href="${linkWA}" target="_blank" class="btn-whatsapp-card">
            Cotizar por WhatsApp
          </a>
          <button class="btn-detalle-secundario" onclick="abrirModal(${prod.id})">
            Ver especificaciones
          </button>
        </div>
      </div>
    `;
    gridProductos.appendChild(card);
  });
}

function aplicarFiltros() {
  const filtrados = PRODUCTOS.filter((prod) => {
    let coincideCategoria =
      estadoFiltro.categoria === "todas" || prod.categoria === estadoFiltro.categoria;

    if (estadoFiltro.categoria === "bordadoras") {
      coincideCategoria = prod.categoria === "bordadoras" || prod.sku === "JT-20U53D";
    }

    let coincideTab = true;
    if (estadoFiltro.tab === "destacados") coincideTab = prod.destacado;
    if (estadoFiltro.tab === "ofertas") coincideTab = prod.oferta;
    if (estadoFiltro.tab === "repuestos") coincideTab = prod.categoria === "repuestos";

    const texto = estadoFiltro.texto.toLowerCase().trim();
    const coincideTexto =
      texto === "" ||
      prod.nombre.toLowerCase().includes(texto) ||
      prod.sku.toLowerCase().includes(texto) ||
      prod.categoriaNombre.toLowerCase().includes(texto) ||
      prod.descripcion.toLowerCase().includes(texto);

    return coincideCategoria && coincideTab && coincideTexto;
  });

  document.querySelectorAll(".cat-tile").forEach((tile) => {
    tile.classList.toggle("activo", tile.dataset.catTile === estadoFiltro.categoria);
  });

  renderizarProductos(filtrados);
}

inputBuscador.addEventListener("input", (e) => {
  estadoFiltro.texto = e.target.value;
  aplicarFiltros();
});

btnBuscar.addEventListener("click", () => {
  estadoFiltro.texto = inputBuscador.value;
  aplicarFiltros();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
});

selectCategoria.addEventListener("change", (e) => {
  estadoFiltro.categoria = e.target.value;
  aplicarFiltros();
});

tabsFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabsFiltro.forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    estadoFiltro.tab = btn.dataset.tab;
    aplicarFiltros();
  });
});

document.querySelectorAll(".cat-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    const cat = tile.dataset.catTile || "todas";
    estadoFiltro.categoria = cat;
    selectCategoria.value = cat;
    selectCategoria.dispatchEvent(new Event("change"));
    estadoFiltro.tab = "todos";
    tabsFiltro.forEach((b) => b.classList.toggle("activo", b.dataset.tab === "todos"));
    aplicarFiltros();
  });
});

const btnToggleCategorias = document.getElementById("btn-toggle-categorias");
const dropdownCategorias = document.getElementById("dropdown-categorias");

btnToggleCategorias.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdownCategorias.classList.toggle("abierto");
});

document.addEventListener("click", () => {
  dropdownCategorias.classList.remove("abierto");
});

document.querySelectorAll("[data-cat]").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    const cat = enlace.dataset.cat;
    estadoFiltro.categoria = cat;
    selectCategoria.value = cat;
    selectCategoria.dispatchEvent(new Event("change"));
    estadoFiltro.tab = "todos";
    tabsFiltro.forEach((b) => b.classList.toggle("activo", b.dataset.tab === "todos"));
    aplicarFiltros();
  });
});

document.getElementById("btn-limpiar-filtros").addEventListener("click", () => {
  estadoFiltro = { categoria: "todas", tab: "todos", texto: "" };
  inputBuscador.value = "";
  selectCategoria.value = "todas";
  selectCategoria.dispatchEvent(new Event("change"));
  tabsFiltro.forEach((b) => b.classList.toggle("activo", b.dataset.tab === "todos"));
  aplicarFiltros();
});

// =========================================================
// MODAL DE VISTA RÁPIDA (CON GALERÍA DE FOTOS)
// =========================================================
const modalOverlay = document.getElementById("modal-producto");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");

function abrirModal(idProducto) {
  const prod = PRODUCTOS.find((p) => p.id === idProducto);
  if (!prod) return;

  const modalImg = document.getElementById("modal-img");
  const imgBox = modalImg.parentElement;
  modalImg.src = prod.imagen;
  modalImg.alt = prod.nombre;

  let galeriaCont = document.getElementById("modal-galeria-thumbs");
  if (!galeriaCont) {
    galeriaCont = document.createElement("div");
    galeriaCont.id = "modal-galeria-thumbs";
    galeriaCont.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px;";
    imgBox.appendChild(galeriaCont);
  }
  galeriaCont.innerHTML = "";

  if (Array.isArray(prod.galeria) && prod.galeria.length > 1) {
    prod.galeria.forEach((fotoUrl, index) => {
      const thumb = document.createElement("img");
      thumb.src = fotoUrl;
      thumb.alt = `${prod.nombre} vista ${index + 1}`;
      thumb.style.cssText = `width:52px;height:52px;object-fit:cover;border-radius:6px;cursor:pointer;border:2px solid ${index === 0 ? "#D4AF37" : "transparent"};opacity:${index === 0 ? "1" : "0.75"};transition:all .2s;`;
      thumb.addEventListener("click", () => {
        modalImg.src = thumb.src;
        galeriaCont.querySelectorAll("img").forEach((t) => {
          t.style.borderColor = "transparent";
          t.style.opacity = "0.75";
        });
        thumb.style.borderColor = "#D4AF37";
        thumb.style.opacity = "1";
      });
      galeriaCont.appendChild(thumb);
    });
  }

  document.getElementById("modal-cat").textContent = prod.categoriaNombre;
  document.getElementById("modal-titulo").textContent = prod.nombre;
  document.getElementById("modal-sku").textContent = `Referencia: ${prod.sku}`;
  document.getElementById("modal-precio").textContent = prod.precio;

  const modalPrecioAnt = document.getElementById("modal-precio-ant");
  if (prod.precioAnterior) {
    modalPrecioAnt.textContent = prod.precioAnterior;
    modalPrecioAnt.classList.remove("oculto");
  } else {
    modalPrecioAnt.textContent = "";
    modalPrecioAnt.classList.add("oculto");
  }

  document.getElementById("modal-desc").textContent = prod.descripcion;

  const listaSpecs = document.getElementById("modal-specs");
  listaSpecs.innerHTML = "";
  prod.specs.forEach((spec) => {
    const li = document.createElement("li");
    li.textContent = spec;
    listaSpecs.appendChild(li);
  });

  document.getElementById("modal-btn-wa").href = crearEnlaceWhatsApp(prod);
  modalOverlay.classList.remove("oculto");
}

btnCerrarModal.addEventListener("click", () => {
  modalOverlay.classList.add("oculto");
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.add("oculto");
  }
});

// Inicializar catálogo al cargar la página
aplicarFiltros();

// Compatibilidad universal para WhatsApp en MacBook (Safari/Chrome) y móviles
document.addEventListener('click', function (e) {
  const enlace = e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
  if (!enlace) return;

  e.preventDefault();
  try {
    const urlOriginal = new URL(enlace.href);
    const texto = urlOriginal.searchParams.get('text') || 'Hola La Puntada, me gustaría cotizar un producto.';
    const urlSegura = `https://api.whatsapp.com/send?phone=573204074828&text=${encodeURIComponent(texto)}`;
    window.open(urlSegura, '_blank', 'noopener,noreferrer');
  } catch (err) {
    window.open('https://api.whatsapp.com/send?phone=573204074828', '_blank', 'noopener,noreferrer');
  }
});