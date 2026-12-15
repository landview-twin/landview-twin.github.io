// Español
export default {
  name: 'Español',
  nav: { lv: 'landview', sn: 'landview-sionna', ab: 'Acerca de' },
  langLabel: 'Idioma',
  theme: { label: 'Tema', hint: 'haz clic para cambiar', names: ['Sistema', 'Claro', 'Oscuro'] },
  foot: (osm, vw) => `Mapa © ${osm} contributors · Edificios ${vw} · Los vídeos son grabaciones de pantalla sin editar`,
  vworld: 'VWorld',
  footOrg: 'Organización en GitHub',
  uiNote: 'La aplicación de los vídeos funciona con su interfaz en coreano.',
  index: {
    title: 'landview: un barrio real en 3D en tiempo real',
    desc: 'Una vista 3D en tiempo real de 41,7 km² de Seodaemun-gu y Mapo-gu (Seúl), construida con datos reales, donde personas y coches viven su día. Sobre ella pueden ejecutarse simulaciones externas como Sionna RT.',
    h1: ['Un barrio real', 'en 3D en tiempo real'],
    sub: 'Seodaemun-gu y Mapo-gu, en Seúl, construidos a partir de mapas abiertos y del registro oficial de edificios. Por sus calles, personas y coches viven su propio día, y simulaciones externas como la propagación de radio dibujan sus resultados directamente sobre la ciudad.',
    facts: ['<b>41,7 km²</b> de Seúl', '<b>más de 48.000</b> edificios', '<b>WebGPU</b> en el navegador'],
    cta: ['Explorar landview', 'landview-sionna'],
    repos: { label: 'Repositorios', h: 'Una vista, muchas simulaciones', lead: 'landview aporta la ciudad y su movimiento; los adaptadores ejecutan simulaciones sobre ella.', more: 'Acerca de →' },
    cards: [
      { label: 'Vista', p: 'Una vista 3D en tiempo real para contemplar desde arriba, recorrer a pie y conducir por un barrio real.', li: ['Movimiento de cámara sin tirones', 'Cada persona tiene su escenario; los coches respetan carriles y semáforos', 'Rutas a pie, una cafetería, caminar y conducir en primera persona', 'Un asistente de IA al que se le habla, con Ollama'] },
      { label: 'Simulación externa', p: 'Un adaptador de propagación de radio que conecta NVIDIA Sionna RT con landview.', li: ['Estaciones base, mapas de cobertura, zonas sin señal, límites de celda', 'Señales que siguen a peatones y coches en marcha', 'Trayectorias reflejadas en coches', 'Colocar estaciones base hablando'] },
    ],
    go: 'Funciones y vídeos →',
    flow: {
      label: 'Arquitectura', h: 'Muchas simulaciones sobre una ciudad',
      lead: 'landview exporta el mundo y su movimiento en un formato fijo y dibuja las capas de resultados que recibe. Con un adaptador por simulador, distintas simulaciones pueden ejecutarse sobre la misma ciudad.',
      lv: 'Dibuja la ciudad y mueve a personas y coches',
      out: 'Mundo: archivo de escena (glTF)<br>Movimiento: centro de vista, personas, coches',
      back: 'Resultados: paquetes de capas (LVX)<br>Control: ajustes del panel, acciones',
      ad: ['Adaptador', 'Python sobre landview-ext; une simulación y vista'],
      sim: ['Simulador', 'Sionna RT y otros'],
    },
  },
  lv: {
    title: 'landview: funciones',
    desc: 'Funciones de landview en vídeo: cámara fluida, escenarios por persona, tráfico, rutas a pie, cafetería, caminar y conducir en primera persona, asistente de IA',
    h1: 'Camina, conduce y contempla un barrio real',
    sub: "Todos los vídeos son grabaciones de pantalla sin editar. (Chrome en un servidor Linux con una RTX 3090, calidad «Alta»)",
  },
  sn: {
    title: 'landview-sionna: funciones',
    desc: 'Funciones del adaptador de propagación de radio que conecta Sionna RT con landview, en vídeo',
    h1: 'Propagación de radio sobre la ciudad',
    sub: (rt) => `landview entrega su ciudad y su movimiento a NVIDIA ${rt}, que calcula mapas de cobertura y trayectorias de propagación; los resultados se dibujan en la misma vista.`,
  },
  LV: [
    { t: 'Una vista que nunca espera', p: ['Los 41,7 km² completos se precalculan en teselas de 512 m, y solo se carga y libera el entorno de la cámara. Arrastra, gira o haz zoom: la vista te sigue.', 'Los edificios se generan con reglas a partir del número de plantas, el uso y el año de construcción del registro, y cada calle se ha redibujado hasta el último carril.'] },
    { t: 'Cada persona tiene su propio día', p: ['Cada persona en la calle tiene un nombre y algo que hacer: ir al trabajo, a una cafetería, a la compra, de paseo o a casa, lo que tenga sentido a esa hora, y camina hasta allí por calles reales.', 'Haz clic en alguien para ver qué hace y adónde va, y síguelo desde atrás o a la altura de los ojos.'] },
    { t: 'Coches que respetan carriles y semáforos', p: ['Los coches siguen su carril, esperan en los semáforos, cambian de carril y entran y salen de los aparcamientos. Los autobuses recogen y dejan pasajeros en las paradas.', 'Semáforos, coches y personas salen de un único modelo de movimiento, así que nada de lo que ves se contradice.'] },
    { t: 'Rutas a pie', p: ['Indica un lugar o cuánto tiempo quieres caminar y se traza una ruta por calles reales. También puedes elegir una ruta ya preparada.', 'Mientras caminas, el mapa muestra el camino recorrido y la distancia restante.'] },
    { t: 'Quedarse en una cafetería', p: ['Entra en una cafetería construida a mano y quédate un rato. Tras la ventana está la calle real a la misma hora, con clientes y baristas a tu alrededor.', 'Pide algo, siéntate o pide que cambien la música.'] },
    { t: 'Caminar en primera persona', p: ['Recorre el barrio a la altura de los ojos. Sigue una ruta automáticamente y toma el control cuando quieras.', 'El nivel de detalle cambia con la distancia, de modo que letreros, interiores de tiendas y mobiliario urbano aguantan de cerca.'] },
    { t: 'Conducir en primera persona', p: ['Sigue un coche o condúcelo tú desde el asiento del conductor, a través del parabrisas o con vista trasera, con instrumentos, navegador y retrovisores.', 'Compartes las mismas calles y los mismos semáforos con todos los demás coches.'] },
    { t: 'Un asistente de IA al que se le habla', p: ['Dile a un modelo de Ollama que se ejecuta en tu propio ordenador lo que quieres y llamará a las herramientas de landview para mover la vista: «Llévame cerca de la Universidad Yonsei», «Pon las 5 de la tarde y lluvia», «Gira la cámara despacio».', 'Los nombres de lugares se buscan en un nomenclátor, así que el modelo nunca inventa coordenadas. La conversación y la vista no salen de tu ordenador.'] },
  ],
  SN: [
    { t: 'Coloca estaciones base y dibuja la cobertura', p: ['Haz clic para colocar una estación base o deja que se coloquen solas en azoteas altas alrededor del centro de la vista. Sionna RT calcula la potencia recibida, las zonas sin señal y los límites de celda con todos los edificios de la ciudad, y se dibujan sobre ella.', 'Todos los ajustes del panel y las leyendas los envía el adaptador; landview solo dibuja las capas que recibe.'] },
    { t: 'Una señal que sigue a un peatón', p: ['Haz clic en una persona o un coche para convertirlo en equipo de usuario (UE). Mientras se mueve, las trayectorias desde las estaciones base se recalculan sin parar: potencia recibida, celda servidora, LOS y dispersión de retardo.', 'Al seguirlo en primera persona también puedes atrapar a otras personas y coches cercanos.'] },
    { t: 'Un coche en marcha y trayectorias reflejadas en coches', p: ['Elige un coche en marcha como UE y sus trayectorias se recalculan mientras circula, incluido el desplazamiento Doppler de las que rebotan en coches en movimiento.', 'Los coches (metal) y las personas (cuerpos) del entorno forman parte de la escena, así que las trayectorias se reflejan no solo en edificios sino también en los coches que pasan. Reflexión, difracción, transmisión y dispersión se distinguen por colores y se pueden activar una a una en el modelo de propagación.'] },
    { t: 'Coloca estaciones base hablando', p: ['Con un adaptador conectado, el asistente de IA también puede llamar a sus ajustes y acciones: «Pon 8 antenas en los edificios altos alrededor del centro», «Dibuja también el mapa de cobertura».', 'El adaptador le dice al asistente qué entiende, así que landview no necesita saber nada de la simulación. En el vídeo el modelo se ejecutó en la CPU, así que las esperas van aceleradas (es lo que indica el rótulo en coreano).'] },
  ],
  about: {
    title: 'landview: acerca de',
    desc: 'Qué son landview y landview-sionna y cómo están construidos',
    label: 'Acerca de',
    h1: '¿Qué es landview?',
    lead: 'Una ciudad virtual verosímil construida con los datos de un barrio real.',
    body: (L) => `
<h2>Qué hace</h2>
<p>landview muestra en 3D en tiempo real 41,7 km² de Seodaemun-gu y Mapo-gu, en Seúl. El objetivo no es copiar la realidad al pie de la letra, sino construir una ciudad convincente a partir de datos reales: lo que queda raro se descarta aunque esté en los datos, y los huecos se rellenan con lo que es habitual en el barrio.</p>
<p>Por la ciudad se mueven personas y coches. Las personas caminan con un plan para su día acorde a la hora, y los coches respetan carriles y semáforos. El otro uso de landview es entregar esta ciudad y su movimiento a otras simulaciones y dibujar sus resultados.</p>

<h2>Cómo se construye</h2>
<table>
<tr><th>Etapa</th><th>Qué se hace</th></tr>
<tr><td>Datos</td><td>Calles, tiendas y nombres de OpenStreetMap; el registro de edificios (plantas, uso, estructura, año de construcción) de VWorld; datos abiertos de elevación</td></tr>
<tr><td>Primero las calles</td><td>Las líneas de calle del mapa son solo un borrador. Se reconstruye con reglas una red viaria a nivel de carril, con cruces, pasos de peatones y semáforos, y los edificios se colocan fuera de ella</td></tr>
<tr><td>Edificios</td><td>Plantas, vanos de ventanas, cubiertas, locales en planta baja y letreros se generan con reglas a partir de la huella y el número de plantas</td></tr>
<tr><td>Precálculo</td><td>Al compilar, todo se precalcula hasta mallas en teselas de 512 m × capas; la vista solo carga y libera el entorno de la cámara</td></tr>
<tr><td>Render</td><td>WebGPU en el navegador (three.js): sombras, luz indirecta, reflejos, clima y estaciones, luces nocturnas</td></tr>
<tr><td>Movimiento</td><td>Personas, coches y trenes se simulan en un worker; la vista solo dibuja lo que recibe</td></tr>
</table>
<p>Preguntas como «qué hay dónde ahora mismo, si esta tienda está abierta o quién va en ese autobús» se responden en un único lugar; la imagen y el sonido solo reproducen la respuesta. Así todo lo que se ve es coherente, y lo que se entrega a una simulación externa coincide con la vista.</p>

<h2>Conectar simulaciones externas</h2>
<p>landview se comunica con las simulaciones externas por WebSocket.</p>
<ul>
<li>landview → adaptador: un archivo de escena (glTF, agrupado por tipo de malla con «de qué está hecho») y el movimiento (centro de la vista, posiciones y velocidades de personas y coches)</li>
<li>adaptador → landview: capas de resultados (LVX: campos, líneas, puntos) y los ajustes, nombres y leyendas del panel</li>
</ul>
<p>Los valores de materiales para el cálculo y su correspondencia con materiales estándar pertenecen al adaptador, porque cada simulador tiene sus propios identificadores y modelos de material. landview-sionna es el primer adaptador y conecta NVIDIA Sionna RT; otros simuladores pueden conectarse del mismo modo.</p>

<h2>Requisitos</h2>
<ul>
<li>Un navegador con WebGPU (como Chrome) y una tarjeta gráfica</li>
<li>Para el asistente de IA: ${L.ollama} en el mismo ordenador y un modelo compatible con llamadas a herramientas</li>
<li>Para landview-sionna: Python y una GPU capaz de ejecutar Sionna RT (NVIDIA en Linux, Metal en Mac)</li>
</ul>

<h2>Repositorios</h2>
<p>Ambos repositorios son privados por ahora. Si quieres colaborar o usarlos en investigación, escríbenos a través de la <a href="${L.org}">organización en GitHub</a>.</p>

<h2>Datos y licencias</h2>
<ul>
<li>Mapas: © ${L.osm} contributors (${L.odbl}); información de edificios y mapas vectoriales de ${L.vworld} (Ministerio de Territorio, Infraestructura y Transporte de Corea)</li>
<li>Elevación: ${L.terrain} (AWS Open Data)</li>
<li>Materiales, modelos, sonidos y música: recursos CC0 de ${L.cc0}</li>
<li>Tipografías de los letreros: fuentes bajo la SIL OFL 1.1</li>
<li>Audio de conversaciones: voz sintetizada (${L.qwen})</li>
<li>Los nombres de tiendas y edificios en los letreros proceden solo de datos cartográficos; los inventados nunca usan marcas reales</li>
</ul>`,
  },
};
