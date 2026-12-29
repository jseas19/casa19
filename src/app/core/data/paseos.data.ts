import { Paseo } from '../models/paseo.model';

const mapsCoords = (lat: number, lng: number) =>
  `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}`;

const wazeCoords = (lat: number, lng: number) =>
  `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;

const mapsQuery = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const wazeQuery = (q: string) =>
  `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`;

export const INITIAL_PASEOS: Paseo[] = [
  {
    id: 'casa-paraiso-ene-2027',
    year: 2027,
    title: 'Casa Paraíso • Enero (Descanso)',
    location: 'Paraíso, Santa Cruz, Guanacaste',
    datesLabel: 'Vie. 8 al Mié. 13 de enero de 2027',
    nightsLabel: '5 noches / 6 días',
    travelers: 'Ilse & Jeffry',
    status: 'upcoming',
    heroImage: 'paseos/2027/casa-perro-loco/casa-exterior.jpeg',
    accentColor: '#6366F1',
    gradient: 'linear-gradient(135deg, #4F46E5 0%, #0EA5E9 100%)',
    houseName: 'Paraíso',
    platform: 'Airbnb',
    hosts: 'Roger y Cristina',
    checkIn: 'Vie. 8 ene • llegada nocturna (~7:30 – 9:30 PM)',
    checkOut: 'Mié. 13 ene • salida 4:00 AM',
    departureFrom: 'Santo Tomás de Santo Domingo, Heredia (cerca del Hotel Bougainvillea)',
    address: 'Calle Perro Loco, 500 m SO plaza de deportes Paraíso, Guanacaste',
    mapsUrl: mapsCoords(10.1817507, -85.79993743299997),
    wazeUrl: wazeCoords(10.1817507, -85.79993743299997),
    importantNote:
      'Itinerario adaptado por cuidados post-láser CO₂ en los ojos de Ilse: cero exposición al sol (permanecer dentro de la casa de día), viajes a la playa pospuestos para julio, piscina para Ilse únicamente después de las 5:00 PM y sin sumergirse (Jeffry puede usarla en cualquier momento). Salida el viernes 3:00–5:00 PM y regreso el miércoles a las 4:00 AM para evitar el sol en carretera. Coordinar llegada nocturna y salida de madrugada con Roger y Cristina.',
    routine: [
      'Cuidado solar (Ilse): Permanecer únicamente dentro de la casa durante el día, sin exponerse al sol. Viajes a la playa pospuestos para julio.',
      'Piscina (Jeffry): Acceso libre en cualquier momento del día.',
      'Piscina (Ilse): Únicamente después de las 5:00 PM y sin sumergirse (evitar mojar rostro y ojos).',
      'Desayunos y almuerzos: Preparados en Casa Paraíso por Ilse y Jeffry.',
      'Noche (única salida): Salida opcional después del atardecer para cenar en distintas zonas (8 min hasta 1 h máx).'
    ],
    days: [
      {
        id: 'd1',
        short: 'V8',
        label: 'Vie. 8 ene',
        badge: 'Día 1 • Viernes 8 de enero',
        title: 'Viaje al atardecer y llegada',
        shortPlace: 'Salida 3–5 PM',
        subtitle: 'Salida 3:00 – 5:00 PM desde Santo Domingo para evitar el sol fuerte (~4 h 30 min)',
        grad: 'linear-gradient(135deg, #4F46E5 0%, #0284C7 100%)',
        accent: '#4F46E5',
        morningIcon: 'car',
        morningTitle: '3:00 – 5:00 PM • Salida hacia Guanacaste al caer la tarde',
        morningText:
          'Salir entre las 3:00 y 5:00 PM para proteger los ojos de Ilse del sol. Ruta: Circunvalación Norte → Ruta 27 → Ruta 23 → Ruta 1 → Puente La Amistad → Nicoya → Santa Cruz → 27 de Abril → Paraíso.',
        extra: {
          icon: 'cart',
          title: 'Compras de desayunos y almuerzos (GAM o Santa Cruz)',
          text: 'Ideal llevar lo principal desde Santo Domingo en hielera para llegar directo de noche. Si pasan por Maxi Palí Santa Cruz, recordar que suele cerrar a las 9:00 PM.',
          mapsUrl: mapsQuery('Maxi Pali Santa Cruz Guanacaste Costa Rica'),
          wazeUrl: wazeQuery('Maxi Pali Santa Cruz Guanacaste Costa Rica'),
          mapsLabel: 'Maxi Palí'
        },
        checkinNote:
          '7:30 – 9:30 PM • Check-in nocturno en Casa Paraíso: coordinar ingreso autónomo con Roger y Cristina, instalarse y descansar.',
        foodLabel: '🌙 Cena',
        foodTime: 'En ruta o en casa',
        foods: [],
        beaches: [],
        night: 'Cena ligera en ruta o en Casa Paraíso al llegar, y a descansar del viaje.'
      },
      {
        id: 'd2',
        short: 'S9',
        label: 'Sáb. 9 ene',
        badge: 'Día 2 • Sábado 9 de enero',
        title: 'Descanso + Cena cercana (Junquillal / P. Negra)',
        shortPlace: 'Cena: P. Negra',
        subtitle: 'Día tranquilo en casa • Restaurantes muy cerca (8–15 min)',
        grad: 'linear-gradient(135deg, #0EA5E9 0%, #6366F1 100%)',
        accent: '#0284C7',
        morningIcon: 'sun',
        morningTitle: 'Día en Casa Paraíso (6:00 AM – 6:00 PM)',
        morningText:
          'Mañana libre de piscina para Jeffry mientras Ilse descansa bajo techo sin sol. Desayuno y almuerzo preparados por Ilse y Jeffry. Después de las 5:00 PM, Ilse puede disfrutar la piscina sin sumergirse.',
        foodLabel: '🌙 Opciones para cenar',
        foodTime: '6:30 – 8:30 PM',
        foods: [
          {
            id: 'e-d2-fA',
            letter: 'A',
            title: 'La Fogata Bar & Grill (Playa Junquillal)',
            chips: [
              { label: '$$ ~$12–$20/plato', tone: 'price-low' },
              { label: 'Fusión / Parrilla', tone: 'neutral' },
              { label: '8 min', tone: 'time' },
              { label: 'Hasta 11:00 PM', tone: 'price-low' }
            ],
            desc: 'Restaurante familiar muy bien reseñado a pocos minutos de la casa: cocina tica con toques colombianos y peruanos, parrilla y mariscos en ambiente cálido y relajado.',
            mapsUrl: mapsQuery('La Fogata Bar and Grill Playa Junquillal Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('La Fogata Bar and Grill Playa Junquillal Guanacaste Costa Rica')
          },
          {
            id: 'e-d2-fB',
            letter: 'B',
            title: 'Café Playa Negra / Leche de Tigre (Playa Negra)',
            chips: [
              { label: '$$ ~$14–$24/plato', tone: 'price-mid' },
              { label: 'Fusión peruana / Mariscos', tone: 'neutral' },
              { label: '12 min', tone: 'time' },
              { label: 'Todos los días • 9:00 PM', tone: 'price-low' }
            ],
            desc: 'Muy popular para cenar en Los Pargos / Playa Negra: fusión peruana, ceviches, mariscos frescos y platos internacionales con excelente ambiente nocturno.',
            mapsUrl: mapsQuery('Cafe Playa Negra Leche de Tigre Playa Negra Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Cafe Playa Negra Leche de Tigre Playa Negra Guanacaste Costa Rica')
          },
          {
            id: 'e-d2-fC',
            letter: 'C',
            title: 'Villa Deevena (Playa Negra)',
            chips: [
              { label: '$$$ Caro • ~$25–$45/plato', tone: 'price-mid' },
              { label: 'Cocina francesa / Autor', tone: 'neutral' },
              { label: '12–15 min', tone: 'time' },
              { label: 'Reservar • 5–9 PM', tone: 'price-low' }
            ],
            desc: 'Experiencia gastronómica íntima y especial en pareja: chef francés, pesca local fresca y cocina de autor. Abre mar–sáb; reservar al +506 2653 2328.',
            mapsUrl: mapsQuery('Villa Deevena Playa Negra Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Villa Deevena Playa Negra Guanacaste Costa Rica')
          }
        ],
        beaches: [],
        night: 'Regreso corto a Casa Paraíso (~8–15 min) y noche tranquila.'
      },
      {
        id: 'd3',
        short: 'D10',
        label: 'Dom. 10 ene',
        badge: 'Día 3 • Domingo 10 de enero',
        title: 'Domingo en casa + Cena en Avellanas',
        shortPlace: 'Cena: Avellanas',
        subtitle: 'Piscina sin prisa, cocina en casa y noche en Playa Avellanas (~25 min)',
        grad: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
        accent: '#7C3AED',
        morningIcon: 'sun',
        morningTitle: 'Día en Casa Paraíso (6:00 AM – 6:00 PM)',
        morningText:
          'Jeffry disfruta la piscina a gusto; Ilse se mantiene dentro de la casa protegida del sol. Desayuno y almuerzo preparados entre ambos. A partir de las 5:00 PM, rato de piscina para Ilse sin sumergirse.',
        foodLabel: '🌙 Opciones para cenar (Avellanas)',
        foodTime: '6:30 – 8:30 PM',
        foods: [
          {
            id: 'e-d3-fA',
            letter: 'A',
            title: 'Il Rustico (Playa Avellanas)',
            chips: [
              { label: '$$ ~$12–$22/plato', tone: 'price-low' },
              { label: 'Italiano / Pizza', tone: 'neutral' },
              { label: '25 min', tone: 'time' },
              { label: '5:30 – 9:00 PM', tone: 'price-low' }
            ],
            desc: 'Auténtico restaurante italiano y pizzería artesanal sobre la calle principal de Avellanas; pastas caseras y pizzas recién salidas del horno en ambiente acogedor (cierra martes).',
            mapsUrl: mapsQuery('Il Rustico Playa Avellanas Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Il Rustico Playa Avellanas Guanacaste Costa Rica')
          },
          {
            id: 'e-d3-fB',
            letter: 'B',
            title: 'La Esquina de Avellanas / Fuego Vivo',
            chips: [
              { label: '$$ ~$10–$20/plato', tone: 'price-low' },
              { label: 'Asado / Patio gourmet', tone: 'neutral' },
              { label: '25 min', tone: 'time' },
              { label: 'Todos los días • 9:00 PM', tone: 'price-low' }
            ],
            desc: 'Patio al aire libre iluminado con luces cálidas y varios puestos: destaca Fuego Vivo (asado argentino a la leña y empanadas), además de pizza, poke y gelato artesanal.',
            mapsUrl: mapsQuery('La Esquina de Avellanas Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('La Esquina de Avellanas Guanacaste Costa Rica')
          },
          {
            id: 'e-d3-fC',
            letter: 'C',
            title: 'Barumis (Playa Avellanas)',
            chips: [
              { label: '$$ ~$10–$18/plato', tone: 'price-low' },
              { label: 'Burgers / Cocteles', tone: 'neutral' },
              { label: '25 min', tone: 'time' },
              { label: 'Jue–Mar • 9:00 PM', tone: 'price-low' }
            ],
            desc: 'Terraza relajada con buena música y ambiente nocturno: famoso por sus hamburguesas gourmet, pescados, coctelería artesanal y postres hechos en casa.',
            mapsUrl: mapsQuery('Barumis Playa Avellanas Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Barumis Playa Avellanas Guanacaste Costa Rica')
          }
        ],
        beaches: [],
        night: 'Regreso a Casa Paraíso (~25 min) y descanso.'
      },
      {
        id: 'd4',
        short: 'L11',
        label: 'Lun. 11 ene',
        badge: 'Día 4 • Lunes 11 de enero',
        title: 'Lunes en casa + Cena en Tamarindo',
        shortPlace: 'Cena: Tamarindo',
        subtitle: 'Ritmo lento bajo techo • Gran oferta nocturna abierta lunes (~35–40 min)',
        grad: 'linear-gradient(135deg, #14B8A6 0%, #0284C7 100%)',
        accent: '#0D9488',
        morningIcon: 'sun',
        morningTitle: 'Día en Casa Paraíso (6:00 AM – 6:00 PM)',
        morningText:
          'Desayuno y almuerzo caseros preparados por Ilse y Jeffry. Piscina libre todo el día para Jeffry; Ilse dentro de la casa sin sol y piscina después de las 5:00 PM sin sumergirse.',
        tip: 'Los lunes muchos locales pequeños de pueblos cercanos cierran; Tamarindo es ideal ese día porque casi todos los restaurantes operan con normalidad en la noche.',
        foodLabel: '🌙 Opciones para cenar (Tamarindo)',
        foodTime: '6:30 – 8:30 PM',
        foods: [
          {
            id: 'e-d4-fA',
            letter: 'A',
            title: 'Pangas Beach Club (Tamarindo)',
            chips: [
              { label: '$$$ Caro • ~$23–$45/plato', tone: 'price-mid' },
              { label: 'Frente al mar / Mariscos', tone: 'neutral' },
              { label: '40 min', tone: 'time' },
              { label: 'Todos los días • 5–9 PM', tone: 'price-low' }
            ],
            desc: 'Icónico restaurante frente al mar junto al estero de Tamarindo; ambiente elegante y relajado con mariscos frescos, carnes y excelentes cocteles. Conviene reservar.',
            mapsUrl: mapsQuery('Pangas Beach Club Tamarindo Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Pangas Beach Club Tamarindo Guanacaste Costa Rica')
          },
          {
            id: 'e-d4-fB',
            letter: 'B',
            title: 'El Mercadito de Tamarindo',
            chips: [
              { label: '$–$$ ~$8–$18/plato', tone: 'price-low' },
              { label: 'Food court gourmet', tone: 'neutral' },
              { label: '35 min', tone: 'time' },
              { label: 'Abierto lunes', tone: 'price-low' }
            ],
            desc: 'Mercado gastronómico al aire libre con ambiente nocturno muy agradable: tacos, poke, pizza a la leña, burgers, arepas y barra de bebidas para elegir sin complicaciones.',
            mapsUrl: mapsQuery('El Mercadito de Tamarindo Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('El Mercadito de Tamarindo Guanacaste Costa Rica')
          },
          {
            id: 'e-d4-fC',
            letter: 'C',
            title: 'Patagonia Argentinian Grill (Tamarindo)',
            chips: [
              { label: '$$$ Caro • ~$22–$45/plato', tone: 'price-mid' },
              { label: 'Cortes argentinos / Vinos', tone: 'neutral' },
              { label: '35–40 min', tone: 'time' },
              { label: 'Clásico de Tamarindo', tone: 'price-low' }
            ],
            desc: 'Uno de los restaurantes más tradicionales de Tamarindo para cenar: cortes argentinos a la parrilla, pastas caseras, mariscos y una excelente selección de vinos.',
            mapsUrl: mapsQuery('Patagonia Argentinian Grill and Restaurant Tamarindo Costa Rica'),
            wazeUrl: wazeQuery('Patagonia Argentinian Grill and Restaurant Tamarindo Costa Rica')
          }
        ],
        beaches: [],
        night: 'Regreso a Casa Paraíso (~35–40 min) y descanso.'
      },
      {
        id: 'd5',
        short: 'M12',
        label: 'Mar. 12 ene',
        badge: 'Día 5 • Martes 12 de enero',
        title: 'Último día + Cena en Flamingo / Potrero',
        shortPlace: 'Cena: Flamingo',
        subtitle: 'Cierre especial en Costa Norte (~50–60 min por asfalto) y maletas listas',
        grad: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
        accent: '#D97706',
        morningIcon: 'sun',
        morningTitle: 'Día en Casa Paraíso (6:00 AM – 5:30 PM)',
        morningText:
          'Último día completo en la casa: desayuno y almuerzo preparados por Ilse y Jeffry, piscina libre para Jeffry y último baño después de las 5:00 PM para Ilse sin sumergirse. Dejar gran parte del equipaje adelantado antes de salir a cenar.',
        tip: 'Trayecto de 50–60 min por carretera asfaltada. Regresar a buena hora para dormir bien antes de salir a las 4:00 AM.',
        foodLabel: '🌙 Cena de despedida (Costa Norte)',
        foodTime: '6:30 – 8:30 PM',
        foods: [
          {
            id: 'e-d5-fA',
            letter: 'A',
            title: 'Coco Loco (Playa Flamingo)',
            chips: [
              { label: '$$–$$$ ~$15–$35/plato', tone: 'price-mid' },
              { label: 'Mariscos / Cocteles', tone: 'neutral' },
              { label: '55 min', tone: 'time' },
              { label: 'Reservar', tone: 'price-low' }
            ],
            desc: 'Clásico sobre la arena de Playa Flamingo: mariscos frescos, pescado entero, ceviches y coctelería tropical en un ambiente nocturno inolvidable junto al mar.',
            mapsUrl: mapsQuery('Coco Loco Playa Flamingo Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Coco Loco Playa Flamingo Guanacaste Costa Rica')
          },
          {
            id: 'e-d5-fB',
            letter: 'B',
            title: 'La Forketta (Playa Potrero / Surfside)',
            chips: [
              { label: '$–$$ ~$11–$20/plato', tone: 'price-low' },
              { label: 'Italiano artesanal', tone: 'neutral' },
              { label: '60 min', tone: 'time' },
              { label: 'Favorito local', tone: 'price-low' }
            ],
            desc: 'Restaurante italiano muy querido en Potrero: pastas frescas hechas a mano, pizzas a la leña y una excelente cava de vinos en ambiente cálido y relajado.',
            mapsUrl: mapsQuery('La Forketta Playa Potrero Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('La Forketta Playa Potrero Guanacaste Costa Rica')
          },
          {
            id: 'e-d5-fC',
            letter: 'C',
            title: 'Patagonia del Mar (Playa Brasilito)',
            chips: [
              { label: '$$$ Caro • ~$22–$45/plato', tone: 'price-mid' },
              { label: 'Carnes / Mariscos / Vinos', tone: 'neutral' },
              { label: '50 min', tone: 'time' },
              { label: 'Ambiente tranquilo', tone: 'price-low' }
            ],
            desc: 'Fusión de cortes a la parrilla y mariscos frescos en Brasilito con carta de vinos muy cuidada; excelente cierre de viaje sin entrar hasta Potrero.',
            mapsUrl: mapsQuery('Patagonia del Mar Playa Brasilito Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Patagonia del Mar Playa Brasilito Guanacaste Costa Rica')
          }
        ],
        beaches: [],
        night: 'Dejar maletas, hielera y café listos para salir temprano a las 4:00 AM.'
      },
      {
        id: 'd6',
        short: 'M13',
        label: 'Mié. 13 ene',
        badge: 'Día 6 • Miércoles 13 de enero',
        title: 'Regreso de madrugada (4:00 AM)',
        shortPlace: 'Salida 4:00 AM',
        subtitle: 'Salida 4:00 AM para evitar el sol en carretera (~4 h 30 min)',
        grad: 'linear-gradient(135deg, #334155 0%, #6366F1 100%)',
        accent: '#475569',
        morningIcon: 'car',
        morningTitle: '4:00 AM • Check-out temprano y regreso al GAM',
        morningText:
          'Salir de Casa Paraíso alrededor de las 4:00 AM para avanzar casi todo el trayecto sin sol y llegar a Santo Domingo cerca de las 8:30 AM. Llevar café, agua y snacks listos desde la noche anterior.',
        foodLabel: '☕ En ruta',
        foodTime: 'Madrugada',
        foods: [],
        beaches: [],
        night: 'Llegada en la mañana (~8:30 AM) a Santo Tomás de Santo Domingo, Heredia.'
      }
    ],
    checklist: [
      { id: 'c1', text: 'Coordinar con Roger y Cristina llegada nocturna (vie. ~7:30–9:30 PM) y salida 4:00 AM (mié.)' },
      { id: 'c2', text: 'Confirmar el pin exacto de Casa Paraíso y descargar mapa offline de Guanacaste' },
      { id: 'c3', text: 'Kit post-láser CO₂ de Ilse: crema/ungüento recetado, gotas o lágrimas artificiales sin conservantes, suero fisiológico/agua termal y contacto del médico' },
      { id: 'c4', text: 'Protección solar para traslados: parasol/cortina para ventana del carro, sombrero de ala ancha, lentes UV400 envolventes (sin roce) y bloqueador mineral (solo si el médico autorizó)' },
      { id: 'c5', text: 'Higiene facial: fundas de almohada limpias extra (algodón suave o satén) y toalla limpia exclusiva para el rostro' },
      { id: 'c6', text: 'Compras de desayunos y almuerzos (Ilse y Jeffry) + hielera lista desde Santo Domingo' },
      { id: 'c7', text: 'Reservar mesa con anticipación en restaurantes especiales (Villa Deevena, Pangas o Coco Loco) y pedir mesa bajo techo lejos de humo/viento' },
      { id: 'c8', text: 'Repelente de zancudos (aplicar lejos del rostro), entretenimiento bajo techo y efectivo/SINPE/tarjeta' }
    ],
    gallery: [
      {
        src: 'paseos/2027/casa-perro-loco/check-in-check-out.jpeg',
        caption: 'Reserva vie. 8 al mié. 13 ene • Salida vie. 3–5 PM y regreso mié. 4:00 AM'
      },
      {
        src: 'paseos/2027/casa-perro-loco/lugares-anfitriones.jpeg',
        caption: 'Piscina infinita de agua salada • Anfitriones Roger y Cristina'
      },
      {
        src: 'paseos/2027/casa-perro-loco/direccion.jpeg',
        caption: 'Dirección registrada en Airbnb'
      }
    ],
    generalTips: [
      'Sol indirecto y traslados (3–5 PM y 4:00 AM): Los rayos UVA atraviesan vidrios del carro; usar parasol en la ventana de Ilse, lentes UV400 envolventes sin presión y cortinas cerradas en la casa de 9:00 AM a 4:00 PM.',
      'Polvo, viento y A/C: En carretera y calles de lastre viajar con ventanas cerradas y A/C en recirculación (sin chorro directo a la cara). Usar lágrimas artificiales sin conservantes o agua termal si hay resequedad.',
      'Calor, vapor y humo: Al cocinar evitar que Ilse reciba vapor caliente, calor del horno o salpicaduras; en restaurantes nocturnos elegir mesa bajo techo, lejos de parrillas/humo y del viento.',
      'Piscina de agua salada (después de 5:00 PM): Ilse sin sumergirse y evitando cualquier salpicadura (la sal irrita mucho); secar siempre a toquecitos con toalla limpia exclusiva y tener suero fisiológico a mano.',
      'Higiene y cicatrización: Dormir con cabeza elevada (2 almohadas), cambiar funda de almohada limpia con frecuencia, NO tocar ni arrancar costritas, y aplicar repelente solo en cuerpo/ropa lejos de la cara.',
      'Cenas nocturnas variadas: Cada noche tiene una zona distinta (Junquillal/Playa Negra 8–15 min, Avellanas 25 min, Tamarindo 35–40 min y Flamingo/Potrero/Brasilito 50–60 min). Reservar con tiempo en temporada alta.',
      'Respaldo médico: Tener guardado el WhatsApp del médico (consultar si hay dolor creciente, secreción o inflamación que empeora). Hay farmacias completas en Santa Cruz y Tamarindo.'
    ]
  },
  {
    id: 'casa-perro-loco-2027',
    year: 2027,
    title: 'Casa Paraíso • Julio (Playas)',
    location: 'Paraíso, Santa Cruz, Guanacaste',
    datesLabel: 'Julio de 2027 (fechas por definir)',
    nightsLabel: '5 noches / 6 días',
    travelers: 'Ilse & Jeffry',
    status: 'upcoming',
    heroImage: 'paseos/2027/casa-perro-loco/casa-exterior.jpeg',
    accentColor: '#0284C7',
    gradient: 'linear-gradient(135deg, #06B6D4 0%, #F97316 100%)',
    houseName: 'Paraíso',
    platform: 'Airbnb',
    hosts: 'Roger y Cristina',
    checkIn: 'Día 1 • desde las 2:00 PM (por definir)',
    checkOut: 'Día 6 • antes de las 10:00 AM (por definir)',
    departureFrom: 'Santo Tomás de Santo Domingo, Heredia (cerca del Hotel Bougainvillea)',
    address: 'Calle Perro Loco, 500 m SO plaza de deportes Paraíso, Guanacaste',
    mapsUrl: mapsCoords(10.1817507, -85.79993743299997),
    wazeUrl: wazeCoords(10.1817507, -85.79993743299997),
    importantNote:
      'El resumen automático de Airbnb dice "2 min a pie" a Playa Blanca, pero las coordenadas en Paraíso están a ~3 km (6–8 min en carro). Confirmar pin exacto con Roger y Cristina.',
    routine: [
      '6:00 – 8:30 AM: Mañana tranquila para Jeffry (café, piscina) mientras Ilse descansa.',
      '8:30 – 10:00 AM: Desayuno en casa (encargada: Ilse).',
      '10:00 AM – 12:30 PM: Piscina infinita de agua salada y relax.',
      '12:30 – 5:45 PM: Almuerzo (restaurantes casuales o sodas) + una playa nueva cada día.',
      '6:30 PM+: Regreso a casa y cena (encargado: Jeffry).'
    ],
    days: [
      {
        id: 'd1',
        short: 'D1',
        label: 'Día 1',
        badge: 'Día 1 • Julio 2027',
        title: 'Llegada + Playa cercana',
        shortPlace: 'Llegada + P. Blanca',
        subtitle: 'Salida 7:30–8:00 AM desde Santo Domingo (~4 h 30 min)',
        grad: 'linear-gradient(135deg, #06B6D4 0%, #0284C7 100%)',
        accent: '#0284C7',
        morningIcon: 'car',
        morningTitle: '7:30 – 8:00 AM • Ruta hacia Guanacaste',
        morningText:
          'Circunvalación Norte → Ruta 27 → Ruta 23 → Ruta 1 → Puente La Amistad → Nicoya → Santa Cruz → 27 de Abril → Paraíso.',
        extra: {
          icon: 'cart',
          title: '12:30 PM • Súper grande en Santa Cruz',
          text: 'Comprar todo lo de los desayunos (Ilse) y cenas (Jeffry) antes de bajar a la costa.',
          mapsUrl: mapsQuery('Maxi Pali Santa Cruz Guanacaste Costa Rica'),
          wazeUrl: wazeQuery('Maxi Pali Santa Cruz Guanacaste Costa Rica'),
          mapsLabel: 'Maxi Palí'
        },
        checkinNote:
          '2:00 PM • Check-in en Casa Paraíso: instalarse y estrenar la piscina infinita de agua salada.',
        foodTime: '12:30 PM',
        foods: [
          {
            id: 'd1-fA',
            letter: 'A',
            title: 'Soda La Salvadita (Santa Cruz)',
            chips: [
              { label: '$ Económico', tone: 'price-low' },
              { label: 'Típico a leña', tone: 'neutral' },
              { label: 'En ruta', tone: 'time' }
            ],
            desc: 'Fogón guanacasteco tradicional: casados, olla de carne, gallina achiotada y chorreadas.',
            mapsUrl: mapsQuery('Soda La Salvadita Santa Cruz Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Soda La Salvadita Santa Cruz Guanacaste Costa Rica')
          },
          {
            id: 'd1-fB',
            letter: 'B',
            title: 'Marisquería La Flaca (Paraíso)',
            chips: [
              { label: '$–$$ Accesible', tone: 'price-low' },
              { label: 'Mariscos • 4.8★', tone: 'neutral' },
              { label: '2 min', tone: 'time' }
            ],
            desc: 'Justo al llegar a Paraíso. Ceviches y mariscos frescos en ambiente local.',
            mapsUrl: mapsQuery('Marisqueria y Taberna La Flaca Paraiso Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Marisqueria y Taberna La Flaca Paraiso Guanacaste Costa Rica')
          },
          {
            id: 'd1-fC',
            letter: 'C',
            title: 'La Fogata Bar & Grill (Junquillal)',
            chips: [
              { label: '$$ Moderado', tone: 'price-mid' },
              { label: 'Fusión / Grill', tone: 'neutral' },
              { label: '8 min', tone: 'time' }
            ],
            desc: 'Restaurante familiar muy bien reseñado: cocina tica con toques colombianos y peruanos.',
            mapsUrl: mapsQuery('La Fogata Bar and Grill Playa Junquillal Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('La Fogata Bar and Grill Playa Junquillal Guanacaste Costa Rica')
          }
        ],
        beachTime: '4:30 – 5:45 PM',
        beaches: [
          {
            id: 'd1-bA',
            letter: 'A',
            title: 'Playa Blanca',
            chips: [
              { label: '6–8 min', tone: 'time' },
              { label: 'Arena clara', tone: 'neutral' },
              { label: 'Muy tranquila', tone: 'neutral' }
            ],
            desc: 'La más cercana a la casa; perfecta para relajarse en el primer atardecer.',
            mapsUrl: mapsCoords(10.176, -85.815),
            wazeUrl: wazeCoords(10.176, -85.815)
          },
          {
            id: 'd1-bB',
            letter: 'B',
            title: 'Playa Junquillal',
            chips: [
              { label: '8–10 min', tone: 'time' },
              { label: 'Amplia y natural', tone: 'neutral' },
              { label: 'Poca gente', tone: 'neutral' }
            ],
            desc: 'Extensa, virgen y con atardeceres espectaculares.',
            mapsUrl: mapsCoords(10.16204, -85.80854),
            wazeUrl: wazeCoords(10.16204, -85.80854)
          },
          {
            id: 'd1-bC',
            letter: 'C',
            title: 'Playa Callejones',
            chips: [
              { label: '8–12 min', tone: 'time' },
              { label: 'Calmada', tone: 'neutral' }
            ],
            desc: 'Muy bonita y cercana subiendo por Carretera Callejones.',
            mapsUrl: mapsCoords(10.18838, -85.82577),
            wazeUrl: wazeCoords(10.18838, -85.82577)
          }
        ],
        night: 'Cena en Casa Paraíso preparada por Jeffry.'
      },
      {
        id: 'd2',
        short: 'D2',
        label: 'Día 2',
        badge: 'Día 2 • Julio 2027',
        title: 'Playa Negra y Callejones',
        shortPlace: 'Callejones y P. Negra',
        subtitle: 'Zona cercana (10–20 min) para descansar del viaje',
        grad: 'linear-gradient(135deg, #FB7185 0%, #F97316 100%)',
        accent: '#EA580C',
        morningIcon: 'sun',
        morningTitle: '6:00 AM – 12:30 PM • Mañana en casa',
        morningText: 'Mañana tranquila para Jeffry, desayuno de Ilse y piscina infinita.',
        foodTime: '1:00 PM',
        foods: [
          {
            id: 'd2-fA',
            letter: 'A',
            title: 'Restaurante Latino (Playa Negra)',
            chips: [
              { label: '$–$$ 3 B', tone: 'price-low' },
              { label: 'Mariscos / Local', tone: 'neutral' },
              { label: '12 min', tone: 'time' }
            ],
            desc: 'Muy querido por locales: arroz con camarones, pescado a la plancha y pargo entero.',
            mapsUrl: mapsQuery('Restaurante Latino Playa Negra Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Restaurante Latino Playa Negra Guanacaste Costa Rica')
          },
          {
            id: 'd2-fB',
            letter: 'B',
            title: 'Jalapeños (Playa Negra)',
            chips: [
              { label: '$–$$ Accesible', tone: 'price-low' },
              { label: 'Tacos / Burritos', tone: 'neutral' },
              { label: '12 min', tone: 'time' }
            ],
            desc: 'Favorito casual para tacos y burritos frescos (o Pizzería Kon-Tiki para pizza a la leña).',
            mapsUrl: mapsQuery('Jalapenos Playa Negra Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Jalapenos Playa Negra Guanacaste Costa Rica')
          },
          {
            id: 'd2-fC',
            letter: 'C',
            title: 'Grill Alvarito Q Tuanis (27 de Abril)',
            chips: [
              { label: '$–$$ Justo', tone: 'price-low' },
              { label: 'Grill típico', tone: 'neutral' },
              { label: '15 min', tone: 'time' }
            ],
            desc: 'Bar-restaurante típico guanacasteco muy valorado por sabor casero y precio justo.',
            mapsUrl: mapsQuery('Grill Alvarito Q Tuanis 27 de Abril Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Grill Alvarito Q Tuanis 27 de Abril Guanacaste Costa Rica')
          }
        ],
        beachTime: '2:30 – 5:45 PM',
        beaches: [
          {
            id: 'd2-bA',
            letter: 'A',
            title: 'Playa Callejones',
            chips: [
              { label: '10–12 min', tone: 'time' },
              { label: 'Ideal para nadar', tone: 'neutral' }
            ],
            desc: 'Amplia, calmada y muy bonita para caminar y meterse al mar.',
            mapsUrl: mapsCoords(10.18838, -85.82577),
            wazeUrl: wazeCoords(10.18838, -85.82577)
          },
          {
            id: 'd2-bB',
            letter: 'B',
            title: 'Playa Negra',
            chips: [
              { label: '12–15 min', tone: 'time' },
              { label: 'Surf y pozas', tone: 'neutral' }
            ],
            desc: 'Formaciones rocosas, pozas en marea baja y ambiente surfista.',
            mapsUrl: mapsCoords(10.19515, -85.83061),
            wazeUrl: wazeCoords(10.19515, -85.83061)
          },
          {
            id: 'd2-bC',
            letter: 'C',
            title: 'Playa Lagartillo',
            chips: [
              { label: '18–20 min', tone: 'time' },
              { label: 'Joya escondida', tone: 'neutral' },
              { label: 'SUV / 4x4', tone: 'neutral' }
            ],
            desc: 'Casi solitaria con pozas de marea; sensación de playa privada.',
            mapsUrl: mapsCoords(10.21476, -85.83604),
            wazeUrl: wazeCoords(10.21476, -85.83604)
          }
        ],
        night: '6:00 PM • Regreso corto a Casa Paraíso y cena preparada por Jeffry.'
      },
      {
        id: 'd3',
        short: 'D3',
        label: 'Día 3',
        badge: 'Día 3 • Julio 2027',
        title: 'Avellanas y Villarreal',
        shortPlace: 'Avellanas y Norte',
        subtitle: 'Restaurantes variados sin precios inflados (~25–35 min)',
        grad: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
        accent: '#D97706',
        morningIcon: 'sun',
        morningTitle: '6:00 AM – 12:30 PM • Mañana en casa',
        morningText: 'Mañana relajada, desayuno de Ilse y piscina infinita.',
        foodTime: '1:00 PM',
        foods: [
          {
            id: 'd3-fA',
            letter: 'A',
            title: 'La Esquina de Avellanas',
            chips: [
              { label: '$$ Razonable', tone: 'price-mid' },
              { label: 'Food court', tone: 'neutral' },
              { label: '25 min', tone: 'time' }
            ],
            desc: 'Espacio abierto entre árboles con varios puestos de burritos, bowls y comida fresca.',
            mapsUrl: mapsQuery('La Esquina de Avellanas Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('La Esquina de Avellanas Guanacaste Costa Rica')
          },
          {
            id: 'd3-fB',
            letter: 'B',
            title: 'Soda El Guanacaste (Villarreal)',
            chips: [
              { label: '$ Económico', tone: 'price-low' },
              { label: 'Soda tradicional', tone: 'neutral' },
              { label: '30 min', tone: 'time' }
            ],
            desc: 'Clásica soda de carretera con porciones enormes: casados, pescado al ajillo y camarones.',
            mapsUrl: mapsQuery('Soda El Guanacaste Villarreal Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Soda El Guanacaste Villarreal Guanacaste Costa Rica')
          },
          {
            id: 'd3-fC',
            letter: 'C',
            title: 'El Mercadito de Tamarindo',
            chips: [
              { label: '$$ $6–$15', tone: 'price-mid' },
              { label: 'Food court gourmet', tone: 'neutral' },
              { label: '35 min', tone: 'time' }
            ],
            desc: 'Tacos, burgers, poke, arepas y pizza a la leña (alternativa: Little Lucha Libre para tacos).',
            mapsUrl: mapsQuery('El Mercadito de Tamarindo Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('El Mercadito de Tamarindo Guanacaste Costa Rica')
          }
        ],
        beachTime: '2:30 – 5:45 PM',
        beaches: [
          {
            id: 'd3-bA',
            letter: 'A',
            title: 'Playa Avellanas',
            chips: [
              { label: '25 min', tone: 'time' },
              { label: 'Manglar y surf', tone: 'neutral' }
            ],
            desc: 'Extensa, arena clara, sendero de manglar súper fotogénico y gran atardecer.',
            mapsUrl: mapsCoords(10.2275, -85.836689),
            wazeUrl: wazeCoords(10.2275, -85.836689)
          },
          {
            id: 'd3-bB',
            letter: 'B',
            title: 'Playa Langosta',
            chips: [
              { label: '30–35 min', tone: 'time' },
              { label: 'Tranquila', tone: 'neutral' }
            ],
            desc: 'Al sur de Tamarindo; más calma, con estero y buena sombra.',
            mapsUrl: mapsCoords(10.287547, -85.850669),
            wazeUrl: wazeCoords(10.287547, -85.850669)
          },
          {
            id: 'd3-bC',
            letter: 'C',
            title: 'Playa Grande',
            chips: [
              { label: '40–45 min', tone: 'time' },
              { label: 'Parque marino', tone: 'neutral' }
            ],
            desc: 'Enorme y muy natural al norte de Tamarindo, sin bullicio.',
            mapsUrl: mapsCoords(10.334675, -85.847822),
            wazeUrl: wazeCoords(10.334675, -85.847822)
          }
        ],
        night: '6:00 PM • Regreso a Casa Paraíso y cena preparada por Jeffry.'
      },
      {
        id: 'd4',
        short: 'D4',
        label: 'Día 4',
        badge: 'Día 4 • Julio 2027',
        title: 'Ruta Sur: Marbella y S. Juanillo',
        shortPlace: 'Marbella y S. Juanillo',
        subtitle: 'Costa virgen, aguas turquesa y poco turismo (~25–45 min)',
        grad: 'linear-gradient(135deg, #10B981 0%, #0D9488 100%)',
        accent: '#059669',
        morningIcon: 'sun',
        morningTitle: '6:00 AM – 12:00 PM • Mañana en casa',
        morningText: 'Desayuno de Ilse y piscina. Salir tipo 12:00–12:15 PM para aprovechar bien el sur.',
        tip: 'En julio suele darse el veranillo de San Juan, pero conviene confirmar con Roger y Cristina el estado de los caminos de lastre al sur antes de salir.',
        foodTime: '1:00 PM',
        foods: [
          {
            id: 'd4-fA',
            letter: 'A',
            title: 'The Tiki Hut (Playa Marbella)',
            chips: [
              { label: '$$ Moderado', tone: 'price-mid' },
              { label: 'Frente al mar', tone: 'neutral' },
              { label: '25–30 min', tone: 'time' }
            ],
            desc: 'Icónico restaurante/bar abierto justo en la playa, ambiente súper chill y bebidas frías.',
            mapsUrl: mapsQuery('The Tiki Hut Playa Marbella Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('The Tiki Hut Playa Marbella Guanacaste Costa Rica')
          },
          {
            id: 'd4-fB',
            letter: 'B',
            title: 'Soda Victoria (Marbella)',
            chips: [
              { label: '$ Económico', tone: 'price-low' },
              { label: 'Soda tradicional', tone: 'neutral' },
              { label: '25–30 min', tone: 'time' }
            ],
            desc: 'Parada clásica de locales y surfistas en el pueblo: casados y picadillos a precio justo.',
            mapsUrl: mapsQuery('Soda Victoria Marbella Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Soda Victoria Marbella Guanacaste Costa Rica')
          },
          {
            id: 'd4-fC',
            letter: 'C',
            title: 'Soda Casa de Doña Marta (Ostional)',
            chips: [
              { label: '$ Económico', tone: 'price-low' },
              { label: 'Cocina casera', tone: 'neutral' },
              { label: '50 min', tone: 'time' }
            ],
            desc: 'Muy elogiada por sus casados, fajitas, frescos naturales y salsa picante casera.',
            mapsUrl: mapsQuery('Soda Casa de Dona Marta Ostional Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Soda Casa de Dona Marta Ostional Guanacaste Costa Rica')
          }
        ],
        beachTime: '2:15 – 5:30 PM',
        beaches: [
          {
            id: 'd4-bA',
            letter: 'A',
            title: 'Playa San Juanillo',
            chips: [
              { label: '40 min', tone: 'time' },
              { label: 'Agua turquesa', tone: 'neutral' },
              { label: 'Snorkel', tone: 'neutral' }
            ],
            desc: 'Dos bahías de arena blanca divididas por una península rocosa; espectacular para nadar.',
            mapsUrl: mapsCoords(10.035003, -85.737156),
            wazeUrl: wazeCoords(10.035003, -85.737156)
          },
          {
            id: 'd4-bB',
            letter: 'B',
            title: 'Playa Marbella',
            chips: [
              { label: '25–30 min', tone: 'time' },
              { label: 'Virgen y amplia', tone: 'neutral' }
            ],
            desc: 'Más cercana, muy natural y con poca gente.',
            mapsUrl: mapsCoords(10.08425, -85.76506),
            wazeUrl: wazeCoords(10.08425, -85.76506)
          },
          {
            id: 'd4-bC',
            letter: 'C',
            title: 'Playa Pitahaya',
            chips: [
              { label: '25 min', tone: 'time' },
              { label: 'Solitaria', tone: 'neutral' }
            ],
            desc: 'Enmarcada por acantilados y vegetación para desconexión total.',
            mapsUrl: mapsCoords(10.068344, -85.767172),
            wazeUrl: wazeCoords(10.068344, -85.767172)
          }
        ],
        night: '5:30 PM • Salir al caer el sol (evitar lastre de noche) y cena de Jeffry.'
      },
      {
        id: 'd5',
        short: 'D5',
        label: 'Día 5',
        badge: 'Día 5 • Julio 2027',
        title: 'Norte: Brasilito y Conchal',
        shortPlace: 'Brasilito y Conchal',
        subtitle: 'Cierre con broche de oro (~50–55 min por asfalto)',
        grad: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
        accent: '#2563EB',
        morningIcon: 'sun',
        morningTitle: '6:00 AM – 12:00 PM • Última mañana de piscina',
        morningText: 'Disfrutar la piscina infinita con calma y desayuno preparado por Ilse.',
        foodTime: '1:00 PM',
        foods: [
          {
            id: 'd5-fA',
            letter: 'A',
            title: 'Ander’s Restaurant (Brasilito)',
            chips: [
              { label: '$$ Justo', tone: 'price-mid' },
              { label: 'Mariscos / Fusión', tone: 'neutral' },
              { label: '50–55 min', tone: 'time' }
            ],
            desc: 'Restaurante familiar muy bien reseñado: pargo a la parrilla y camarones sin precios de lujo.',
            mapsUrl: mapsQuery('Anders Restaurant Brasilito Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Anders Restaurant Brasilito Guanacaste Costa Rica')
          },
          {
            id: 'd5-fB',
            letter: 'B',
            title: 'Potrero Brewing Co. (Potrero)',
            chips: [
              { label: '$$ Razonable', tone: 'price-mid' },
              { label: 'Cervecería + Food trucks', tone: 'neutral' },
              { label: '60 min', tone: 'time' }
            ],
            desc: 'Ambiente alegre al aire libre con tacos, sliders y parrilla (o Las Brisas para ceviche frente al mar).',
            mapsUrl: mapsQuery('Potrero Brewing Co Playa Potrero Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Potrero Brewing Co Playa Potrero Guanacaste Costa Rica')
          },
          {
            id: 'd5-fC',
            letter: 'C',
            title: 'Soda Brasilito',
            chips: [
              { label: '$ Económico', tone: 'price-low' },
              { label: 'Soda tradicional', tone: 'neutral' },
              { label: '50–55 min', tone: 'time' }
            ],
            desc: 'Frente a la plaza de fútbol; porciones grandes de casados y arroz con mariscos.',
            mapsUrl: mapsQuery('Soda Brasilito Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Soda Brasilito Guanacaste Costa Rica')
          }
        ],
        beachTime: '2:15 – 5:30 PM',
        beaches: [
          {
            id: 'd5-bA',
            letter: 'A',
            title: 'Playa Conchal',
            chips: [
              { label: '50 min + 10 min pie', tone: 'time' },
              { label: 'Conchitas', tone: 'neutral' },
              { label: 'Snorkel', tone: 'neutral' }
            ],
            desc: 'Arena de conchitas trituradas y agua cristalina turquesa; cierre inolvidable.',
            mapsUrl: mapsCoords(10.404174, -85.796313),
            wazeUrl: wazeCoords(10.404174, -85.796313)
          },
          {
            id: 'd5-bB',
            letter: 'B',
            title: 'Playa Flamingo',
            chips: [
              { label: '55–60 min', tone: 'time' },
              { label: 'Arena blanca fina', tone: 'neutral' }
            ],
            desc: 'Bahía amplia de arena súper fina y agua muy calmada.',
            mapsUrl: mapsCoords(10.439006, -85.793009),
            wazeUrl: wazeCoords(10.439006, -85.793009)
          },
          {
            id: 'd5-bC',
            letter: 'C',
            title: 'Playa Penca (o Junquillal)',
            chips: [
              { label: '60 min / 10 min', tone: 'time' },
              { label: 'Cala escondida', tone: 'neutral' }
            ],
            desc: 'Playa Penca en Potrero es una cala turquesa preciosa (o Junquillal a 10 min si prefieren cerca).',
            mapsUrl: mapsCoords(10.460002, -85.775671),
            wazeUrl: wazeCoords(10.460002, -85.775671)
          }
        ],
        night: '5:45 PM • Regreso a Casa Paraíso y cena de despedida preparada por Jeffry.'
      },
      {
        id: 'd6',
        short: 'D6',
        label: 'Día 6',
        badge: 'Día 6 • Julio 2027',
        title: 'Regreso a Santo Domingo',
        shortPlace: 'Regreso al GAM',
        subtitle: 'Check-out antes de las 10:00 AM (~4 h 30 min)',
        grad: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
        accent: '#DB2777',
        morningIcon: 'sun',
        morningTitle: '6:30 – 9:30 AM • Última mañana',
        morningText:
          'Café en la terraza, último chapuzón, desayuno de Ilse y empacar. Check-out antes de las 10:00 AM.',
        foodTime: '12:00 – 1:00 PM (En ruta)',
        foods: [
          {
            id: 'd6-fA',
            letter: 'A',
            title: 'Santa Cruz (Soda La Salvadita)',
            chips: [
              { label: '$ Económico', tone: 'price-low' },
              { label: 'Típico a leña', tone: 'neutral' }
            ],
            desc: 'Cocina guanacasteca tradicional (o Mercado Municipal si no pasaron el Día 1).',
            mapsUrl: mapsQuery('Soda La Salvadita Santa Cruz Guanacaste Costa Rica'),
            wazeUrl: wazeQuery('Soda La Salvadita Santa Cruz Guanacaste Costa Rica')
          },
          {
            id: 'd6-fB',
            letter: 'B',
            title: 'Limonal o Esparza',
            chips: [
              { label: '$–$$', tone: 'price-low' },
              { label: 'Mitad de camino', tone: 'neutral' }
            ],
            desc: 'Restaurantes y sodas de carretera para partir el viaje a la mitad.',
            mapsUrl: mapsQuery('Esparza Puntarenas Costa Rica'),
            wazeUrl: wazeQuery('Esparza Puntarenas Costa Rica')
          },
          {
            id: 'd6-fC',
            letter: 'C',
            title: 'Orotina',
            chips: [
              { label: '$–$$', tone: 'price-low' },
              { label: 'Tramo final', tone: 'neutral' }
            ],
            desc: 'Restaurantes típicos y puestos de frutas antes de subir por Ruta 27.',
            mapsUrl: mapsQuery('Orotina Alajuela Costa Rica'),
            wazeUrl: wazeQuery('Orotina Alajuela Costa Rica')
          }
        ],
        beaches: [],
        night: 'Llegada por la tarde a Santo Tomás de Santo Domingo, Heredia.'
      }
    ],
    hikingTip:
      'En julio el bosque de Guanacaste está verde y las cataratas llevan muy buen caudal. Ideal iniciar temprano (7:00 – 9:30 AM) para aprovechar la mañana fresca antes de posibles lluvias de tarde, llevando agua, calzado antideslizante, lentes UV400 y repelente.',
    hikes: [
      {
        id: 'hike-B',
        letter: 'A',
        title: 'Reserva Biológica Nosara (Lagarta Lodge)',
        chips: [
          { label: '⭐ Más cercana · Recomendada para Ilse', tone: 'price-low' },
          { label: '$10–$15 pase', tone: 'price-mid' },
          { label: '55 min – 1 h 05 min', tone: 'time' },
          { label: 'Plano y sin polvo', tone: 'neutral' }
        ],
        desc: 'La opción más cercana y más recomendable para proteger los ojos y la piel sensible: sombra constante bajo manglares centenarios y árboles enormes de Guanacaste y Panamá, terreno plano (menos sudor) y acceso temprano desde las 7:00 AM directo en recepción. Senderos Los Árboles y Los Congos (~1.5–2 h, dificultad baja); combina perfecto con el Día 4 (Ruta Sur). Horario: 7:00 AM – 5:00 PM.',
        mapsUrl: mapsQuery('Nosara Biological Reserve Lagarta Lodge Guanacaste Costa Rica'),
        wazeUrl: wazeQuery('Nosara Biological Reserve Lagarta Lodge Guanacaste Costa Rica')
      },
      {
        id: 'hike-A',
        letter: 'B',
        title: 'Parque Nacional Diriá (Catarata Quebrada Brasil)',
        chips: [
          { label: '💧 Catarata más cercana', tone: 'price-low' },
          { label: '₡1,000 nac.', tone: 'price-low' },
          { label: '1 h – 1 h 15 min', tone: 'time' },
          { label: '4x4 último tramo', tone: 'neutral' }
        ],
        desc: 'La opción más fresca y sombreada de Santa Cruz y la catarata más cercana: bosque de transición a húmedo y bosque de galería junto al río Brasil con árboles gigantes (pochotes, cedros y tempisques). Sendero El Venado (1.6 km) y ruta hacia la catarata (~15 m) y pozas cristalinas (~3.5 km), con monos congos y aves. En enero baja un poco el caudal pero sigue corriendo. Horario SINAC: 8:00 AM – 3:00/4:00 PM.',
        mapsUrl: mapsQuery('Parque Nacional Diria Santa Cruz Guanacaste Costa Rica'),
        wazeUrl: wazeQuery('Parque Nacional Diria Santa Cruz Guanacaste Costa Rica')
      },
      {
        id: 'hike-C',
        letter: 'C',
        title: 'Senderos de Las Catalinas (Valles Zapotal y Guachipelín)',
        chips: [
          { label: 'Gratis', tone: 'price-low' },
          { label: 'Túneles de bosque', tone: 'neutral' },
          { label: '1 h 10 min (asfalto)', tone: 'time' },
          { label: 'Bien señalizado', tone: 'neutral' }
        ],
        desc: 'Red gratuita de senderos muy bien cuidados al norte de Potrero. Para evitar el sol de las crestas altas, elegir los circuitos internos de valle (Zapotal, El Cielo y Punta Guachipelín), que avanzan bajo túneles de bosque tropical con abundante sombra y permiten cerrar con baño en Playa Danta o Dantita. Combina muy bien con el Día 5 (Norte).',
        mapsUrl: mapsQuery('Las Catalinas Trailhead Guanacaste Costa Rica'),
        wazeUrl: wazeQuery('Las Catalinas Trailhead Guanacaste Costa Rica')
      }
    ],
    waterfallHikes: [
      {
        id: 'hike-D',
        letter: 'A',
        title: 'Catarata Belén (Belén de Nosarita, Nicoya/Sámara)',
        chips: [
          { label: '⭐ Más cercana · Más recomendada', tone: 'price-low' },
          { label: '~₡1,000 entrada', tone: 'price-low' },
          { label: '1 h 15 min – 1 h 25 min', tone: 'time' },
          { label: 'Caminata corta', tone: 'neutral' }
        ],
        desc: 'La catarata más cercana después de Diriá: pozas naturales escalonadas rodeadas de vegetación y buena sombra. Caminata corta y sencilla, ideal para refrescarse sin tanto esfuerzo físico; en enero todavía mantiene agua agradable. Camino rural de lastre en el tramo final.',
        mapsUrl: mapsQuery('Catarata Belen Samara Nicoya Guanacaste Costa Rica'),
        wazeUrl: wazeQuery('Catarata Belen Samara Nicoya Guanacaste Costa Rica')
      },
      {
        id: 'hike-E',
        letter: 'B',
        title: 'Catarata Llanos de Cortés (Bagaces)',
        chips: [
          { label: 'Más lejos', tone: 'price-mid' },
          { label: '1 h 45 min', tone: 'time' },
          { label: 'Agua abundante en enero', tone: 'price-low' },
          { label: '5–10 min a pie', tone: 'neutral' }
        ],
        desc: 'Catarata grande con excelente caudal todo enero. El acceso es un descenso corto (5–10 min por gradas y sendero) con árboles que dan sombra alrededor de la poza. Buena opción si Ilse prefiere poco esfuerzo y menos sudor, aunque implica un trayecto más largo en carro.',
        mapsUrl: mapsQuery('Catarata Llanos de Cortes Bagaces Guanacaste Costa Rica'),
        wazeUrl: wazeQuery('Catarata Llanos de Cortes Bagaces Guanacaste Costa Rica')
      },
      {
        id: 'hike-F',
        letter: 'C',
        title: 'Catarata Oropéndola (Rincón de la Vieja)',
        chips: [
          { label: 'Más lejos', tone: 'price-mid' },
          { label: '~2 h', tone: 'time' },
          { label: 'Bosque denso y sombra', tone: 'price-low' },
          { label: 'Caída de 25 m', tone: 'neutral' }
        ],
        desc: 'La mejor combinación de catarata turquesa grande y sendero muy sombreado (~20–30 min dentro de bosque espeso con puente colgante hasta una caída de 25 m). Vale la pena si dedican toda una mañana saliendo temprano (~7:00 AM).',
        mapsUrl: mapsQuery('Catarata Oropendola Rincon de la Vieja Guanacaste Costa Rica'),
        wazeUrl: wazeQuery('Catarata Oropendola Rincon de la Vieja Guanacaste Costa Rica')
      },
      {
        id: 'hike-G',
        letter: 'D',
        title: 'Catarata La Leona (Curubandé, Liberia)',
        chips: [
          { label: 'Más lejos', tone: 'price-mid' },
          { label: '1 h 45 min – 2 h', tone: 'time' },
          { label: 'Guía obligatorio', tone: 'neutral' },
          { label: 'Aventura en cañón', tone: 'neutral' }
        ],
        desc: 'Caminata de ~2 km (ida) hacia un cañón de roca volcánica y agua turquesa, con guía local y chaleco salvavidas. Nota para Ilse: implica cruzar el río, nadar en el último tramo y tiene partes abiertas al sol, por lo que es menos cómoda si necesita protegerse los ojos.',
        mapsUrl: mapsQuery('La Leona Waterfall Curubande Liberia Guanacaste Costa Rica'),
        wazeUrl: wazeQuery('La Leona Waterfall Curubande Liberia Guanacaste Costa Rica')
      }
    ],
    checklist: [
      { id: 'c1', text: 'Confirmar con Roger y Cristina el pin exacto de Casa Paraíso' },
      { id: 'c2', text: 'Descargar mapa offline de Guanacaste en Google Maps' },
      { id: 'c3', text: 'Lista de compras de desayunos (Ilse) para el súper en Santa Cruz' },
      { id: 'c4', text: 'Lista de compras de cenas (Jeffry) para el súper en Santa Cruz' },
      { id: 'c5', text: 'Bloqueador solar, sombreros, lentes y paños de playa' },
      { id: 'c6', text: 'Sillas o pareo, hielera pequeña y visor de snorkel' },
      { id: 'c7', text: 'Colones en efectivo / SINPE Móvil listo para sodas locales' },
      { id: 'c8', text: 'Repelente de zancudos (para atardeceres, terraza y senderismo)' }
    ],
    gallery: [
      {
        src: 'paseos/2027/casa-perro-loco/check-in-check-out.jpeg',
        caption: 'Referencia de horarios de Casa Paraíso (fechas de julio por confirmar)'
      },
      {
        src: 'paseos/2027/casa-perro-loco/lugares-anfitriones.jpeg',
        caption: 'Piscina infinita de agua salada • Anfitriones Roger y Cristina'
      },
      {
        src: 'paseos/2027/casa-perro-loco/direccion.jpeg',
        caption: 'Dirección registrada en Airbnb'
      }
    ],
    generalTips: [
      'Clima de julio: Temporada verde / veranillo en Guanacaste (mañanas soleadas y posibles aguaceros en la tarde). Llevar bloqueador, sombrero, agua y capas livianas.',
      'Repelente de zancudos: Llevar buen repelente para el atardecer en la playa, la terraza/piscina y las caminatas en bosque.',
      'Almuerzos: Llegar entre 12:30 y 1:15 PM para agarrar mesa fácil en temporada alta.',
      'Pagos: Tarjeta en restaurantes; colones en efectivo o SINPE Móvil en sodas.',
      'Equipo: Paños, sillas/pareo, hielera y visor de snorkel (San Juanillo, Conchal, Penca).',
      'Mapa offline: Descargar Guanacaste sin conexión en Google Maps antes de salir.'
    ]
  }
];
