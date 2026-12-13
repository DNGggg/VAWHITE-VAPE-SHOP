/* VAWHITE · datos de la tienda (editar aquí: precios, productos, promos, envíos)
   ⚠ Precios y especificaciones = REFERENCIA para el prototipo. Confirmar con fichas del fabricante (Fase 1). */
window.VW = window.VW || {};
(() => {
  // Precio final con IVA por nivel de puffs (USD) — [confirmar con el negocio]
  const PRICE = { 5000: 10, 7000: 12, 8000: 13, 10000: 15, 20000: 20, 30000: 25 };

  // Especificaciones de referencia por nivel de puffs
  const TIER = {
    5000:  { ml: 12, mah: 500,  coil: 'Mesh 1,0 Ω',      screen: false, modes: 1, shape: 'pen' },
    7000:  { ml: 14, mah: 600,  coil: 'Mesh 1,0 Ω',      screen: false, modes: 1, shape: 'box' },
    8000:  { ml: 16, mah: 650,  coil: 'Mesh 0,8 Ω',      screen: false, modes: 1, shape: 'box' },
    10000: { ml: 18, mah: 650,  coil: 'Mesh 0,8 Ω',      screen: false, modes: 1, shape: 'led' },
    20000: { ml: 24, mah: 850,  coil: 'Dual mesh 0,8 Ω', screen: true,  modes: 2, shape: 'screen' },
    30000: { ml: 28, mah: 1000, coil: 'Dual mesh 0,6 Ω', screen: true,  modes: 2, shape: 'pro' },
  };
  const NIC = '50 mg/ml (5 %)';

  const mk = (sku, nombre, puffs, perfil, notas, c1, c2, icons, extra = {}) => ({
    sku, nombre, puffs, perfil, notas, c1, c2, icons,
    precio: PRICE[puffs], nicotina: NIC, ...TIER[puffs],
    hielo: icons.includes('ice') ? 'Alto' : perfil === 'mentolado' ? 'Medio' : 'Suave',
    ...extra,
  });

  const products = [
    mk('DES-5K-01', 'Sandía Ice', 5000, 'frutal', ['Sandía jugosa', 'Golpe helado'], '#FF4D6D', '#2DD4BF', ['watermelon', 'ice']),
    mk('DES-5K-02', 'Uva', 5000, 'frutal', ['Uva morada', 'Final dulce'], '#9B5DE5', '#4C1D95', ['grape']),
    mk('DES-7K-01', 'Fresa Ice', 7000, 'frutal', ['Fresa madura', 'Frescor ligero'], '#FF5A7A', '#8BF0FA', ['strawberry', 'ice']),
    mk('DES-7K-02', 'Mora Azul', 7000, 'frutal', ['Mora azul', 'Toque ácido'], '#4F6BFF', '#1E2A78', ['blueberry']),
    mk('DES-8K-01', 'Mango Durazno', 8000, 'frutal', ['Mango tropical', 'Durazno suave'], '#FFB703', '#FF7F50', ['mango', 'peach']),
    mk('DES-8K-02', 'Limón Menta', 8000, 'mentolado', ['Limón cítrico', 'Hierbabuena'], '#FFE066', '#52B788', ['lemon', 'mint']),
    mk('DES-10K-01', 'Frutos Rojos', 10000, 'frutal', ['Fresa', 'Cereza', 'Mora'], '#E63946', '#7B2CBF', ['strawberry', 'cherry', 'blueberry']),
    mk('DES-10K-02', 'Menta Fresca', 10000, 'mentolado', ['Menta intensa', 'Hielo'], '#52B788', '#8BF0FA', ['mint', 'ice']),
    mk('DES-20K-01', 'Sandía Fresa', 20000, 'frutal', ['Sandía', 'Fresa'], '#FF4D6D', '#E63946', ['watermelon', 'strawberry']),
    mk('DES-20K-02', 'Uva Ice', 20000, 'frutal', ['Uva', 'Golpe helado'], '#9B5DE5', '#8BF0FA', ['grape', 'ice']),
    mk('DES-30K-01', 'Tropical Mix', 30000, 'frutal', ['Mango', 'Durazno', 'Limón'], '#FFB703', '#FF6B6B', ['mango', 'lemon', 'peach']),
    mk('DES-30K-02', 'Arándano Ice', 30000, 'frutal', ['Arándano', 'Hielo'], '#4F6BFF', '#8BF0FA', ['blueberry', 'ice']),
  ];

  // Edición Navidad (premium) — mismos precios por puffs; nombres = concepto [confirmar]
  const premium = [
    mk('NAV-20K-01', 'Manzana Canela', 20000, 'especiado', ['Manzana roja', 'Canela tibia'], '#E5383B', '#B5651D', ['apple', 'cinnamon'], { xmas: true }),
    mk('NAV-30K-01', 'Cereza Helada', 30000, 'frutal', ['Cereza negra', 'Escarcha'], '#C1121F', '#8BF0FA', ['cherry', 'ice'], { xmas: true }),
    mk('NAV-30K-02', 'Menta Polar', 30000, 'mentolado', ['Menta polar', 'Pino nevado'], '#52B788', '#E0FBFC', ['mint', 'ice', 'pine'], { xmas: true }),
    mk('NAV-20K-02', 'Frutos del Bosque', 20000, 'frutal', ['Arándano', 'Fresa', 'Uva'], '#7B2CBF', '#E63946', ['blueberry', 'strawberry', 'grape'], { xmas: true }),
  ];

  const all = [...products, ...premium];
  const perK = (p) => p.precio / (p.puffs / 1000);
  const bestValue = Math.min(...all.map(perK));

  // Envíos por región — [confirmar tabla y courier]
  const REGION = {
    'Chimborazo': 4,
    'Azuay': 6, 'Bolívar': 6, 'Cañar': 6, 'Carchi': 6, 'Cotopaxi': 6, 'Imbabura': 6, 'Loja': 6, 'Pichincha': 6, 'Tungurahua': 6, 'Santo Domingo de los Tsáchilas': 6,
    'El Oro': 7, 'Esmeraldas': 7, 'Guayas': 7, 'Los Ríos': 7, 'Manabí': 7, 'Santa Elena': 7,
    'Morona Santiago': 8, 'Napo': 8, 'Orellana': 8, 'Pastaza': 8, 'Sucumbíos': 8, 'Zamora Chinchipe': 8,
    'Galápagos': null,
  };

  // Promos automáticas (no usan urgencia ni stock falso) — condiciones [confirmar con abogado/negocio]
  const promos = [
    { id: 'xmas', icon: 'gift', title: 'Edición Navidad ya disponible', text: 'Cuatro sabores de temporada en 20K y 30K puffs.', cta: 'Ver edición', href: '#navidad' },
    { id: 'value', icon: 'bolt', title: `30K puffs desde ${'$'}${bestValue.toFixed(2).replace('.', ',')} por cada 1.000`, text: 'El formato que más rinde por cada dólar.', cta: 'Ver 30K', href: '#catalogo', filter: '30000' },
    { id: 'drop', icon: 'recycle', title: 'Recicla y suma créditos', text: 'Lleva tus desechables usados a un Drop Point.', cta: 'Cómo funciona', href: '#drop-points' },
    { id: 'ship', icon: 'truck', title: 'Envío gratis desde $40', text: 'Condición de prueba, pendiente de confirmar por el negocio.', cta: 'Ver catálogo', href: '#catalogo' },
  ];

  // WhatsApp Business: número en formato internacional sin "+" ni espacios, p. ej. '593991234567' — [PENDIENTE]
  const WHATSAPP = '';
  // Horario de atención (hora de Ecuador, UTC−5) — [confirmar]: lunes(1) a sábado(6), 10:00–19:00
  const HOURS = { days: [1, 2, 3, 4, 5, 6], open: 10, close: 19, tz: 'America/Guayaquil' };

  Object.assign(window.VW, { WHATSAPP, HOURS, PRICE, TIER, products, premium, all, perK, bestValue, REGION, promos, FREE_SHIP: 40, IVA: 0.15 });
})();
