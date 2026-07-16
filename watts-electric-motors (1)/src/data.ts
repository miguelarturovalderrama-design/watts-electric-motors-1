import { MotorService, GalleryItem, Metric, Testimony, FAQItem } from "./types";

export const SERVICES: MotorService[] = [
  {
    id: "mantenimiento",
    title: "Mantenimiento Preventivo y Correctivo",
    shortDescription: "Ajuste estructural, calibración de frenos, lubricación y puesta a punto completa a domicilio.",
    description: "Ofrecemos mantenimiento completo preventivo y correctivo para motocicletas y bicicletas eléctricas de cualquier modelo. Corregimos holguras de dirección, calibramos transmisiones mecánicas o por correa, purgamos frenos hidráulicos y realizamos torque general de tornillería estructural, garantizando la seguridad en cada trayecto. Puedes solicitar este servicio directamente a domicilio.",
    icon: "Wrench",
    features: [
      "Purga de frenos hidráulicos y cambio de pastillas/calipers",
      "Eliminación de holguras estructurales en el mástil y suspensiones",
      "Lubricación de rodamientos sellados y puesta a punto de cadena/correa",
      "Diagnósticos correctivos en taller o directo en tu domicilio"
    ],
    specs: [
      { label: "Servicios Incluidos", value: "Alineación, frenado, suspensión, ajuste general" },
      { label: "Cobertura", value: "Barranquilla y áreas metropolitanas a domicilio" },
      { label: "Garantía de Ajuste", value: "Garantía total de satisfacción en el frenado y ajuste" }
    ],
    image: "https://images.unsplash.com/photo-1620428268482-cf1851a36764?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "reparacion",
    title: "Reparación Mecánica y Electrónica",
    shortDescription: "Diagnóstico computarizado de fallas en controladoras, displays, motores de rueda hub y baterías de litio.",
    description: "Abordamos fallas mecánicas y electrónicas complejas en motores eléctricos integrados en rueda (BLDC hub), fallas de controladoras (mosfets quemados) y displays analógicos o digitales. Reparamos de forma científica el tren motriz de tu motocicleta o bicicleta, restableciendo su funcionamiento óptimo de fábrica con repuestos calificados.",
    icon: "Cpu",
    features: [
      "Diagnóstico computarizado de fallas electrónicas del sistema de potencia",
      "Reemplazo de sensores Hall dañados y reparación de bobinados de motor",
      "Reparación de placas electrónicas y soldadura de componentes lógicos",
      "Análisis profundo de celdas de litio y reemplazo selectivo de celdas"
    ],
    specs: [
      { label: "Sistemas de Control", value: "Reparación de controladoras de 24V a 84V CC" },
      { label: "Equipos de Prueba", value: "Osciloscopios digitales, probadores de motor y sensores Hall" },
      { label: "Repuestos Disponibles", value: "Displays, aceleradores analógicos, sensores y cableado" }
    ],
    image: "https://images.unsplash.com/photo-1557053503-0c252e5c8244?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "conversiones",
    title: "Conversión de Gasolina a Eléctrico",
    shortDescription: "Transformación profesional de motos o bicicletas de combustión a energías limpias y sostenibles.",
    description: "Especialistas en convertir tu motocicleta o bicicleta convencional de gasolina a un sistema de propulsión eléctrica 100% limpia. Instalamos kits de motor central o hub homologados, controladoras de alto rendimiento y diseñamos una batería de litio personalizada adaptada al chasis original de tu vehículo.",
    icon: "Flame",
    features: [
      "Conversión de motores de gasolina a propulsión eléctrica limpia",
      "Adaptación a medida de la batería de litio en el chasis del vehículo",
      "Homologación del cableado eléctrico, displays y controles de aceleración",
      "Prueba de dinamómetro y entrega de curvas de torque y autonomía"
    ],
    specs: [
      { label: "Potencia Soportada", value: "Desde kits de 500W hasta motores de 5000W para motos de alto desempeño" },
      { label: "Autonomías Estimadas", value: "De 60 km a más de 120 km según la batería configurada" },
      { label: "Ahorro Financiero", value: "Reducción de hasta el 90% en gastos de combustible y cambios de aceite" }
    ],
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "lavados",
    title: "Lavado Especializado Dieléctrico",
    shortDescription: "Limpieza profunda libre de humedad en chasis, batería y componentes eléctricos.",
    description: "La alta presión convencional destruye la electrónica de motos y bicicletas eléctricas. Nuestro lavado especializado utiliza limpiadores dieléctricos biodegradables y técnicas libres de exceso de humedad para eliminar barro, polvo y grasa de la controladora, motor y caja de batería con total seguridad.",
    icon: "Sparkles",
    features: [
      "Limpieza de motores y terminales eléctricos con agentes dieléctricos",
      "Remoción de grasa y suciedad profunda sin agua a alta presión directa",
      "Secado neumático de alta presión para eliminar humedad residual",
      "Aplicación de capas repelentes al agua y protectoras contra oxidación"
    ],
    specs: [
      { label: "Seguridad Eléctrica", value: "Cero riesgo de cortocircuito o sulfatación de terminales" },
      { label: "Insumos Utilizados", value: "Solventes dieléctricos de evaporación rápida y protectores UV" },
      { label: "Recomendación", value: "Ideal después de temporadas lluviosas o trayectos en lodo" }
    ],
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "impermeabilizacion",
    title: "Impermeabilización y Sellado IP66",
    shortDescription: "Protección avanzada contra lluvias y charcos para la batería, controladora y cableado.",
    description: "Las calles de Barranquilla pueden verse afectadas por lluvias fuertes y charcos profundos. Aplicamos sellados herméticos marinos y capas protectoras dieléctricas de grado aeronáutico en las tarjetas electrónicas y el pack de batería de litio para blindar tu vehículo contra ingresos de agua destructivos.",
    icon: "ShieldAlert",
    features: [
      "Barnizado dieléctrico protector en placas de controladoras y displays",
      "Sellado perimetral de la base y tapas de batería con empaques de silicona neutra",
      "Termoencogible con adhesivo interno en empalmes de conectores de potencia",
      "Protección garantizada contra salpicaduras y charcos prolongados"
    ],
    specs: [
      { label: "Certificación de Protección", value: "Grado de protección mejorado a clasificación IP66" },
      { label: "Sustancias Utilizadas", value: "Uretano dieléctrico de alta rigidez y silicona marina especial" },
      { label: "Tiempo de Aplicación", value: "Curado térmico completo en un lapso de 12 horas" }
    ],
    image: "https://images.unsplash.com/photo-150905988049a-200724095e22?auto=format&fit=crop&q=80&w=800"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Reconstrucción de Batería de Litio de Patineta Eléctrica",
    category: "repair",
    description: "Reparación de soldaduras de níquel rotas debido a vibraciones urbanas en una patineta Xiaomi. Se reemplazaron celdas degradadas por celdas Samsung de alta descarga y se reforzó el empaque contra impactos.",
    beforeImage: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&q=80&w=600",
    afterImage: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
    specifications: "Xiaomi M365 / Pro | Celdas Samsung 29E | Refuerzo Antivibración"
  },
  {
    id: "g2",
    title: "Diagnóstico e Impermeabilización de Motocicleta Eléctrica",
    category: "diagnostics",
    description: "Ingreso de moto eléctrica con falla intermitente tras días lluviosos en San Luis Potosí. Diagnóstico mediante osciloscopio detectando sulfatación de sensores Hall. Reparación, sellado y barnizado dieléctrico del motor.",
    beforeImage: "https://images.unsplash.com/photo-150905988049a-200724095e22?auto=format&fit=crop&q=80&w=600",
    afterImage: "https://images.unsplash.com/photo-1620428268482-cf1851a36764?auto=format&fit=crop&q=80&w=600",
    specifications: "Moto Eléctrica Super Soco | Motor Hub 3000W | Sellado IP66"
  },
  {
    id: "g3",
    title: "Instalación de Neumáticos Macizos Antipinchazos para Scooters",
    category: "parts",
    description: "Instalación hidráulica de neumáticos macizos alveolares en patineta de dos ruedas. Olvídate para siempre de las cámaras pinchadas y la pérdida de presión en tus trayectos diarios.",
    beforeImage: "https://images.unsplash.com/photo-1557053503-0c252e5c8244?auto=format&fit=crop&q=80&w=600",
    afterImage: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=600",
    specifications: "Ninebot Max G30 | Neumáticos Alveolares de 10 pulgadas | Cero Pinchazos"
  },
  {
    id: "g4",
    title: "Servicio a Vehículo Eléctrico de Movilidad Restringida",
    category: "maintenance",
    description: "Revisión técnica de scooter de movilidad de 4 ruedas para persona de movilidad restringida. Reemplazo del potenciómetro de velocidad, ajuste de frenos electromagnéticos de emergencia y calibración de baterías.",
    beforeImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600",
    afterImage: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=600",
    specifications: "Scooter Pride Mobility | Frenos Electromagnéticos | Calibración de Batería"
  }
];

export const METRICS: Metric[] = [
  {
    id: "experiencia",
    value: 4,
    suffix: "Años",
    label: "Experiencia en el Sector",
    icon: "Award"
  },
  {
    id: "vehiculos",
    value: 1200,
    suffix: "+",
    label: "Motos, Patinetas y Equipos Reparados",
    icon: "Flame"
  },
  {
    id: "precision",
    value: 100,
    suffix: "%",
    label: "Aislamiento de Baterías de Litio",
    icon: "Target"
  },
  {
    id: "soporte",
    value: 100,
    suffix: "%",
    label: "Servicios Disponibles a Domicilio",
    icon: "Activity"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "f1",
    question: "¿Qué marcas de patinetas, scooters y motocicletas eléctricas reparan?",
    answer: "Reparamos y damos mantenimiento a prácticamente cualquier marca del mercado, incluyendo Xiaomi, Segway Ninebot, Minimotors (Dualtron), Kaabo, Vsett, Kugoo, Super Soco, Sur-ron, así como marcas genéricas de patinetas y bicicletas eléctricas. Al contar con herramientas de diagnóstico avanzadas, podemos intervenir cualquier controladora de motor y batería."
  },
  {
    id: "f2",
    question: "¿Es posible recuperar una batería de litio de patineta o moto que ya no carga?",
    answer: "Sí, en muchos casos. Cuando una batería de litio se descarga por debajo de su umbral de seguridad, el BMS entra en modo de bloqueo para evitar riesgos de sobrecalentamiento. En Watts Electric Motors, evaluamos el voltaje real de cada celda; si las celdas están sanas, podemos revivirlas de manera controlada y balanceada, o bien reemplazar únicamente las celdas degradadas para que el pack vuelva a operar con total seguridad."
  },
  {
    id: "f3",
    question: "¿Qué tipo de soporte o mantenimiento ofrecen para vehículos de personas con movilidad restringida?",
    answer: "Ofrecemos diagnóstico de palanca de mando (joystick), calibración de frenos electromagnéticos de seguridad, reemplazo de motores de escobillas, y regeneración o reemplazo de baterías de gel o litio para sillas de ruedas eléctricas y scooters de movilidad de 3 y 4 ruedas. Entendemos la importancia de estos equipos para la independencia de las personas y les damos prioridad de atención urgente."
  },
  {
    id: "f4",
    question: "¿Por qué es importante realizar mantenimiento preventivo e impermeabilización en patinetas?",
    answer: "Las vibraciones de las calles de Barranquilla pueden aflojar componentes estructurales del mástil de plegado y romper soldaduras internas de la batería. Asimismo, la lluvia y los charcos pueden penetrar el compartimento inferior, provocando cortocircuitos letales para la electrónica. Nuestro servicio preventivo soluciona holguras mecánicas y mejora de forma activa la impermeabilización."
  }
];

export const TESTIMONIES: Testimony[] = [
  {
    id: "t1",
    name: "helcias castilla",
    rating: 5,
    text: "Excelente servicio y muy amables 10/10.",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#ec4899"
  },
  {
    id: "t2",
    name: "Joyce Cervantes Obregon",
    rating: 5,
    text: "Me realizaron una extensión de 30mts, excelente. Le había enviado dinero de más y me lo regreso.",
    time: "Hace un año",
    opinionsCountText: "Local Guide · 19 opiniones · 2 fotos",
    likes: 1,
    avatarColor: "#8b5cf6"
  },
  {
    id: "t3",
    name: "Daniel Sierra",
    rating: 5,
    text: "Siempre traigo mi moto electrica y cuentan con un excelente servicio, lo recomiendo",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#3b82f6"
  },
  {
    id: "t4",
    name: "Miguel Valderrama “El Electromecánico”",
    rating: 5,
    text: "Buen servicio...responden rapido, recomendado🫡",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#10b981"
  },
  {
    id: "t5",
    name: "Angel Cuentas",
    rating: 5,
    text: "Muy bueno y recomendado",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#f59e0b"
  },
  {
    id: "t6",
    name: "Maria Rivera",
    rating: 5,
    text: "Excelente producto",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#f43f5e"
  },
  {
    id: "t7",
    name: "Diego Valderrama",
    rating: 5,
    text: "Los mejores en lo q hacen",
    time: "Hace un año",
    opinionsCountText: "5 opiniones",
    avatarColor: "#14b8a6"
  },
  {
    id: "t8",
    name: "Hshehhw Ußususuus",
    rating: 5,
    text: "Excelente",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#6366f1"
  },
  {
    id: "t9",
    name: "Laudry Caraballo",
    rating: 5,
    text: "Excelente",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#a855f7"
  },
  {
    id: "t10",
    name: "aleja espinosa",
    rating: 5,
    text: "Excelente ✨",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#06b6d4"
  },
  {
    id: "t11",
    name: "Jhon González",
    rating: 4,
    text: "Bien",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    translated: true,
    avatarColor: "#84cc16"
  },
  {
    id: "t12",
    name: "Dayana Rivera",
    rating: 5,
    text: "",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#f43f5e"
  },
  {
    id: "t13",
    name: "Kevin Torres",
    rating: 5,
    text: "",
    time: "Hace un año",
    opinionsCountText: "Local Guide · 16 opiniones · 92 fotos",
    avatarColor: "#3b82f6"
  },
  {
    id: "t14",
    name: "Genesis Caraballo",
    rating: 5,
    text: ".",
    time: "Hace un año",
    opinionsCountText: "1 opinión",
    avatarColor: "#8b5cf6"
  }
];
