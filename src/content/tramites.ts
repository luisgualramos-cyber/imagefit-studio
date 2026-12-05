/**
 * Páginas de trámites oficiales en España.
 * Regla: cada requisito publicado sale de una fuente oficial leída y enlazada, con su fecha de revisión.
 * Si no se puede verificar un dato en la fuente oficial, no se publica.
 */
export interface Tramite {
  /** Página de ImageFit con la herramienta preparada */
  to: string
  name: string
  /** Texto del botón (descriptivo) */
  cta: string
  /** Resumen de la foto que se pide (solo datos verificados) */
  foto: string
  /** Fuente oficial; ausente cuando la página es una ayuda general y no un requisito oficial */
  source?: { label: string; url: string }
  /** Fecha de la última revisión de la fuente (dd/mm/aaaa) */
  reviewed?: string
}

export interface RelatedLink {
  to: string
  label: string
  /** Para qué sirve en este caso concreto */
  why: string
}

export interface RelatedBlock {
  title: string
  links: RelatedLink[]
}

const HUB: RelatedLink = {
  to: '/fotos-tramites-espana',
  label: 'Fotos para trámites oficiales en España',
  why: 'Resumen de qué foto pide cada trámite, con su fuente oficial.',
}

/**
 * Enlazado interno entre trámites y herramientas:
 * - cada página de trámite enlaza a las herramientas exactas que necesita, a la página central y a trámites relacionados;
 * - cada herramienta enlaza a los trámites en los que se usa.
 * (No se enlaza «quitar el fondo» desde los trámites: una foto oficial con el fondo cambiado podría no ser aceptada.)
 */
export const RELATED: Record<string, RelatedBlock> = {
  '/foto-dni': {
    title: 'Herramientas y trámites relacionados',
    links: [
      { to: '/recortar-imagen', label: 'Recortar una imagen', why: 'Si quieres ajustar el encuadre a mano antes de preparar la foto.' },
      { to: '/redimensionar-imagen-en-cm', label: 'Cambiar el tamaño en cm', why: 'Si necesitas otra medida exacta en milímetros para imprimir.' },
      { to: '/foto-carnet-conducir', label: 'Foto para el carné de conducir', why: 'Misma medida; con fondo blanco te sirve la misma foto.' },
      { to: '/foto-pasaporte', label: 'Foto para el pasaporte', why: 'Misma medida y mismo fondo blanco: te vale la misma foto.' },
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Si el trámite es online y la foto no se acepta.' },
      HUB,
    ],
  },
  '/foto-pasaporte': {
    title: 'Herramientas y trámites relacionados',
    links: [
      { to: '/recortar-imagen', label: 'Recortar una imagen', why: 'Si quieres ajustar el encuadre a mano antes de preparar la foto.' },
      { to: '/redimensionar-imagen-en-cm', label: 'Cambiar el tamaño en cm', why: 'Si necesitas otra medida exacta en milímetros para imprimir.' },
      { to: '/foto-dni', label: 'Foto para el DNI', why: 'Misma medida y mismo fondo; y si lo haces el mismo día, no necesitas foto para el pasaporte.' },
      { to: '/foto-carnet-conducir', label: 'Foto para el carné de conducir', why: 'También de 32 × 26 mm, con fondo liso.' },
      { to: '/foto-tie', label: 'Foto para la TIE (extranjeros)', why: 'La Policía Nacional pide la misma medida y el mismo fondo blanco.' },
      HUB,
    ],
  },
  '/foto-tie': {
    title: 'Herramientas y trámites relacionados',
    links: [
      { to: '/recortar-imagen', label: 'Recortar una imagen', why: 'Si quieres ajustar el encuadre a mano antes de preparar la foto.' },
      { to: '/convertir-heic-a-jpg', label: 'Convertir HEIC a JPG', why: 'Si la foto es de un iPhone y la tienda de impresión no acepta HEIC.' },
      { to: '/foto-pasaporte', label: 'Foto para el pasaporte español', why: 'Misma medida y mismo fondo blanco.' },
      { to: '/redimensionar-imagen-en-cm', label: 'Cambiar el tamaño en cm', why: 'Si necesitas otra medida exacta en milímetros para imprimir.' },
      HUB,
    ],
  },
  '/foto-carnet-conducir': {
    title: 'Herramientas y trámites relacionados',
    links: [
      { to: '/recortar-imagen', label: 'Recortar una imagen', why: 'Si quieres ajustar el encuadre a mano antes de preparar la foto.' },
      { to: '/redimensionar-imagen-en-cm', label: 'Cambiar el tamaño en cm', why: 'Si necesitas otra medida exacta en milímetros para imprimir.' },
      { to: '/foto-dni', label: 'Foto para el DNI', why: 'Misma medida, pero con fondo blanco obligatorio.' },
      { to: '/comprimir-foto-a-100kb', label: 'Comprimir una foto a 100 KB', why: 'Si un formulario online te limita el peso de la foto.' },
      HUB,
    ],
  },
  '/comprimir-foto-a-100kb': {
    title: 'Herramientas y trámites relacionados',
    links: [
      { to: '/comprimir-imagenes', label: 'Comprimir imágenes con otro límite', why: 'Para cualquier peso máximo (50 KB, 200 KB, 1 MB…) o elegir la calidad a mano.' },
      { to: '/convertir-heic-a-jpg', label: 'Convertir HEIC a JPG', why: 'Las fotos del iPhone en HEIC no las acepta casi ninguna sede.' },
      { to: '/redimensionar-imagenes', label: 'Redimensionar una imagen', why: 'Si además te piden unas medidas en píxeles.' },
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Errores típicos («supera el tamaño máximo», «formato no válido») y cómo resolverlos.' },
      { to: '/foto-dni', label: 'Foto para el DNI', why: 'Si la foto es para el documento de identidad.' },
      HUB,
    ],
  },
  '/subir-fotos-sede-electronica': {
    title: 'Herramientas para preparar tu archivo',
    links: [
      { to: '/comprimir-foto-a-100kb', label: 'Comprimir una foto a 100 KB', why: 'El límite de peso más habitual en formularios.' },
      { to: '/convertir-heic-a-jpg', label: 'Convertir HEIC a JPG', why: 'Si la foto es de un iPhone.' },
      { to: '/redimensionar-imagenes', label: 'Redimensionar una imagen', why: 'Si te piden unas medidas en píxeles.' },
      { to: '/foto-dni', label: 'Foto para el DNI', why: 'Foto de 32 × 26 mm según el BOE.' },
      { to: '/foto-carnet-conducir', label: 'Foto para el carné de conducir', why: 'Foto de 32 × 26 mm según la DGT.' },
      HUB,
    ],
  },
  // Herramientas → trámites en los que se usan
  '/recortar-imagen': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/foto-dni', label: 'Foto para el DNI', why: 'Recorte de 32 × 26 mm centrado en la cara, ya configurado.' },
      { to: '/foto-carnet-conducir', label: 'Foto para el carné de conducir', why: 'La misma medida que pide la DGT.' },
      { to: '/foto-pasaporte', label: 'Foto para el pasaporte', why: 'Recorte de 32 × 26 mm según el Real Decreto 896/2003.' },
      { to: '/foto-tie', label: 'Foto para la TIE', why: 'Recorte de 32 × 26 mm que pide la Policía Nacional.' },
      HUB,
    ],
  },
  '/redimensionar-imagen-en-cm': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/foto-dni', label: 'Foto para el DNI', why: 'Tiene ya preparada la medida de 32 × 26 mm a 300 ppp.' },
      { to: '/foto-carnet-conducir', label: 'Foto para el carné de conducir', why: 'Misma medida de impresión.' },
      { to: '/foto-pasaporte', label: 'Foto para el pasaporte', why: 'La misma medida de impresión que el DNI.' },
      { to: '/foto-tie', label: 'Foto para la TIE', why: 'Misma medida de 32 × 26 mm.' },
      HUB,
    ],
  },
  '/comprimir-imagenes': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/comprimir-foto-a-100kb', label: 'Comprimir una foto a 100 KB', why: 'Ya configurada con el límite más habitual de los formularios.' },
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Qué hacer cuando la sede dice que el archivo pesa demasiado.' },
      HUB,
    ],
  },
  '/redimensionar-imagenes': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Cuando el formulario pide unas medidas en píxeles.' },
      { to: '/comprimir-foto-a-100kb', label: 'Comprimir una foto a 100 KB', why: 'Si además hay un límite de peso.' },
      HUB,
    ],
  },
  '/convertir-heic-a-jpg': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Casi ninguna sede acepta HEIC: conviértela antes.' },
      { to: '/comprimir-foto-a-100kb', label: 'Comprimir una foto a 100 KB', why: 'Si además te limitan el peso.' },
      HUB,
    ],
  },
  '/convertir-imagenes': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Cuando el formulario dice «formato no válido».' },
      HUB,
    ],
  },
  '/convertir-webp-a-jpg': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Muchas sedes solo aceptan JPG.' },
      HUB,
    ],
  },
  '/convertir-png-a-jpg': {
    title: 'Trámites en los que se usa',
    links: [
      { to: '/subir-fotos-sede-electronica', label: 'Subir una foto a una sede electrónica', why: 'Un PNG suele pesar demasiado para los formularios: en JPG pesa mucho menos.' },
      HUB,
    ],
  },
  // Redes sociales, vídeo, correo y tiendas: herramientas que se usan juntas
  '/redimensionar-foto-whatsapp': {
    title: 'Herramientas relacionadas',
    links: [
      { to: '/imagenes-para-redes-sociales', label: 'Imágenes para redes sociales', why: 'La misma foto al tamaño exacto de Instagram, TikTok, Facebook, X o LinkedIn.' },
      { to: '/miniatura-youtube', label: 'Miniatura de YouTube', why: 'Si además subes vídeos: 1280 × 720 px y menos de 2 MB.' },
      { to: '/recortar-imagen', label: 'Recortar una imagen', why: 'Para elegir tú el encuadre exacto antes de ponerla de perfil.' },
      { to: '/convertir-heic-a-jpg', label: 'Convertir HEIC a JPG', why: 'Si la foto es de un iPhone y otra aplicación no la abre.' },
    ],
  },
  '/miniatura-youtube': {
    title: 'Herramientas relacionadas',
    links: [
      { to: '/convertir-png-a-jpg', label: 'Convertir PNG a JPG', why: 'Las capturas de vídeo en PNG pesan mucho: en JPG bajan del límite fácilmente.' },
      { to: '/ampliar-imagen', label: 'Ampliar el fondo de una imagen', why: 'Para pasar una foto cuadrada o vertical a 16:9 sin bandas negras.' },
      { to: '/imagenes-para-redes-sociales', label: 'Imágenes para redes sociales', why: 'Para anunciar el vídeo en Instagram, TikTok o X con su tamaño exacto.' },
      { to: '/comprimir-imagenes', label: 'Comprimir imágenes', why: 'Para elegir tú la calidad o un peso máximo en KB.' },
    ],
  },
  '/reducir-fotos-para-email': {
    title: 'Herramientas relacionadas',
    links: [
      { to: '/comprimir-imagenes', label: 'Comprimir imágenes', why: 'Para elegir la calidad a mano o fijar otro peso máximo.' },
      { to: '/convertir-heic-a-jpg', label: 'Convertir HEIC a JPG', why: 'Si las fotos son de un iPhone y quien las recibe no puede abrirlas.' },
      { to: '/redimensionar-imagenes', label: 'Redimensionar imágenes', why: 'Para dejarlas en unas medidas concretas en píxeles.' },
      { to: '/comprimir-foto-a-100kb', label: 'Comprimir una foto a 100 KB', why: 'Si es para un formulario con un límite de peso.' },
    ],
  },
  '/imagenes-para-redes-sociales': {
    title: 'Herramientas relacionadas',
    links: [
      { to: '/redimensionar-foto-whatsapp', label: 'Foto de perfil de WhatsApp', why: 'Para que la cara no se corte en el círculo del perfil.' },
      { to: '/miniatura-youtube', label: 'Miniatura de YouTube', why: '1280 × 720 px y por debajo del límite de 2 MB.' },
      { to: '/ampliar-imagen', label: 'Ampliar el fondo de una imagen', why: 'Para cambiar de cuadrada a horizontal o vertical sin recortar.' },
      { to: '/recortar-imagen', label: 'Recortar una imagen', why: 'Si prefieres elegir el encuadre a mano.' },
    ],
  },
  '/fotos-para-tienda-online': {
    title: 'Herramientas y guías relacionadas',
    links: [
      { to: '/optimizar-imagenes-para-web', label: 'Optimizar imágenes para la web', why: 'Medidas, formato y peso para que el catálogo cargue rápido.' },
      { to: '/comprimir-imagenes', label: 'Comprimir imágenes', why: 'Para reducir aún más el peso de las fotos del catálogo.' },
      { to: '/convertir-imagenes', label: 'Convertir formatos', why: 'Si tu tienda pide JPG, PNG o WEBP.' },
      { to: '/guia-formatos-de-imagen', label: 'Guía de formatos de imagen', why: 'Cuándo usar JPG, PNG o WEBP en fotos de producto.' },
    ],
  },
  '/ampliar-imagen': {
    title: 'Herramientas relacionadas',
    links: [
      { to: '/imagenes-para-redes-sociales', label: 'Imágenes para redes sociales', why: 'Para dejar la imagen ampliada al tamaño exacto de cada red.' },
      { to: '/miniatura-youtube', label: 'Miniatura de YouTube', why: 'Una foto vertical ampliada a 16:9 sirve de miniatura.' },
      { to: '/redimensionar-foto-whatsapp', label: 'Foto de perfil de WhatsApp', why: 'Si lo que necesitas es una foto cuadrada para el perfil.' },
      { to: '/recortar-imagen', label: 'Recortar una imagen', why: 'Lo contrario de ampliar: quitar lo que sobra en lugar de añadir fondo.' },
    ],
  },
}

export const TRAMITES: Tramite[] = [
  {
    to: '/foto-dni',
    name: 'Foto para el DNI',
    cta: 'Preparar la foto del DNI',
    foto: '32 × 26 mm, en color, con fondo uniforme blanco y liso, de frente y con la cabeza descubierta.',
    source: { label: 'BOE · Real Decreto 255/2025, art. 6.2.d', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2025-6601' },
    reviewed: '21/11/2026',
  },
  {
    to: '/foto-pasaporte',
    name: 'Foto para el pasaporte',
    cta: 'Preparar la foto del pasaporte',
    foto: '32 × 26 mm, en color, con fondo uniforme blanco y liso. No hace falta si haces el DNI el mismo día.',
    source: { label: 'BOE · Real Decreto 896/2003, art. 4.1.c', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-13978' },
    reviewed: '22/11/2026',
  },
  {
    to: '/foto-tie',
    name: 'Foto para la TIE (extranjeros)',
    cta: 'Preparar la foto de la TIE',
    foto: '32 × 26 mm, en color, con fondo uniforme blanco y liso y de frente. Se admite una foto de hasta dos años si te sigue representando.',
    source: { label: 'Policía Nacional · Extranjería', url: 'https://www.policia.es/_es/extranjeria_extranjeros.php' },
    reviewed: '22/11/2026',
  },
  {
    to: '/foto-carnet-conducir',
    name: 'Foto para el carné de conducir',
    cta: 'Preparar la foto para la DGT',
    foto: '32 × 26 mm, en color y con fondo liso. Desde noviembre de 2024 la DGT no la vuelve a pedir si ya tiene tu foto.',
    source: {
      label: 'Sede electrónica de la DGT',
      url: 'https://sede.dgt.gob.es/es/permisos-de-conducir/obtencion-y-gestion-de-permisos/duplicado-de-permisos-por-cambio-de-datos/index.html',
    },
    reviewed: '21/11/2026',
  },
  {
    to: '/comprimir-foto-a-100kb',
    name: 'Foto de menos de 100 KB',
    cta: 'Comprimir una foto a 100 KB',
    foto: 'Para formularios y sedes que limitan el peso del archivo: 100 KB, o el límite que te indiquen (50, 200, 500 KB).',
  },
  {
    to: '/subir-fotos-sede-electronica',
    name: 'Subir una foto a una sede electrónica',
    cta: 'Ver cómo subir la foto sin errores',
    foto: 'Qué hacer cuando la sede dice «el archivo supera el tamaño máximo» o «formato no válido».',
  },
]
