// Deutsch
export default {
  name: 'Deutsch',
  nav: { lv: 'landview', sn: 'landview-sionna', ab: 'Über das Projekt' },
  langLabel: 'Sprache',
  theme: { label: 'Design', hint: 'zum Wechseln klicken', names: ['System', 'Hell', 'Dunkel'] },
  foot: (osm, vw) => `Karte © ${osm} contributors · Gebäude ${vw} · Die Videos sind ungeschnittene Bildschirmaufnahmen`,
  vworld: 'VWorld',
  footOrg: 'GitHub-Organisation',
  uiNote: 'Die Anwendung läuft in den Videos mit koreanischer Oberfläche.',
  index: {
    title: 'landview: ein echtes Stadtviertel in Echtzeit-3D',
    desc: 'Eine Echtzeit-3D-Ansicht von 41,7 km² der Seouler Bezirke Seodaemun-gu und Mapo-gu, gebaut aus echten Daten, in der Menschen und Autos ihren Alltag leben. Externe Simulationen wie Sionna RT lassen sich darauf aufsetzen.',
    h1: ['Ein echtes Viertel', 'in Echtzeit-3D'],
    sub: 'Seodaemun-gu und Mapo-gu in Seoul, gebaut aus offenen Karten und dem amtlichen Gebäuderegister. Menschen und Autos leben auf den Straßen ihren eigenen Tag, und externe Simulationen wie die Funkausbreitung zeichnen ihre Ergebnisse direkt auf die Stadt.',
    facts: ['<b>41,7 km²</b> von Seoul', '<b>über 48.000</b> Gebäude', '<b>WebGPU</b> im Browser'],
    cta: ['landview entdecken', 'landview-sionna'],
    repos: { label: 'Repositorys', h: 'Eine Ansicht, viele Simulationen', lead: 'landview liefert die Stadt und ihre Bewegung, Adapter rechnen darauf ihre Simulationen.', more: 'Über das Projekt →' },
    cards: [
      { label: 'Ansicht', p: 'Eine Echtzeit-3D-Ansicht, um ein echtes Viertel von oben zu sehen, zu Fuß zu erkunden und zu befahren.', li: ['Kamerabewegung ohne Ruckeln', 'Jeder Mensch hat ein Szenario, Autos halten Spur und Ampel ein', 'Spazierrouten, ein Café, Gehen und Fahren aus der Ich-Perspektive', 'Ein KI-Assistent per Sprache, mit Ollama'] },
      { label: 'Externe Simulation', p: 'Ein Funkausbreitungs-Adapter, der NVIDIA Sionna RT an landview anbindet.', li: ['Basisstationen, Versorgungskarten, Funklöcher, Zellgrenzen', 'Signale, die Fußgängern und fahrenden Autos folgen', 'An Autos reflektierte Pfade', 'Basisstationen per Sprache aufstellen'] },
    ],
    go: 'Funktionen und Videos →',
    flow: {
      label: 'Aufbau', h: 'Viele Simulationen auf einer Stadt',
      lead: 'landview gibt Welt und Bewegung in einem festen Format aus und zeichnet die zurückgelieferten Ergebnisebenen. Mit einem Adapter pro Simulator laufen verschiedene Simulationen auf derselben Stadt.',
      lv: 'Zeichnet die Stadt und bewegt Menschen und Autos',
      out: 'Welt: Szenendatei (glTF)<br>Bewegung: Blickmitte, Menschen, Autos',
      back: 'Ergebnisse: Ebenenpakete (LVX)<br>Steuerung: Einstellungen, Aktionen',
      ad: ['Adapter', 'Python auf landview-ext, verbindet Simulation und Ansicht'],
      sim: ['Simulator', 'Sionna RT und weitere'],
    },
  },
  lv: {
    title: 'landview: Funktionen',
    desc: 'Funktionen von landview im Video: flüssige Kamera, Szenarien für jeden Menschen, Verkehr, Spazierrouten, Café, Gehen und Fahren aus der Ich-Perspektive, KI-Assistent',
    h1: 'Ein echtes Viertel begehen, befahren und von oben sehen',
    sub: "Alle Videos sind ungeschnittene Bildschirmaufnahmen. (Chrome auf einem Linux-Server mit RTX 3090, Qualität „Hoch“)",
  },
  sn: {
    title: 'landview-sionna: Funktionen',
    desc: 'Funktionen des Funkausbreitungs-Adapters, der Sionna RT an landview anbindet, im Video',
    h1: 'Funkausbreitung über der Stadt',
    sub: (rt) => `landview übergibt Stadt und Bewegung an NVIDIA ${rt}, das Versorgungskarten und Ausbreitungspfade berechnet; die Ergebnisse erscheinen in derselben Ansicht.`,
  },
  LV: [
    { t: 'Eine Ansicht, die nie wartet', p: ['Die gesamten 41,7 km² sind vorab in 512-m-Kacheln gebacken; geladen und wieder freigegeben wird nur die Umgebung der Kamera. Ziehen, drehen, zoomen – die Ansicht kommt mit.', 'Gebäude entstehen nach Regeln aus Geschosszahl, Nutzung und Baujahr im Register, und jede Straße ist bis auf die einzelne Fahrspur neu gezeichnet.'] },
    { t: 'Jeder hat seinen eigenen Tag', p: ['Jeder Mensch auf der Straße hat einen Namen und etwas vor: zur Arbeit, ins Café, einkaufen, spazieren, nach Hause – was zur Uhrzeit passt – und geht dorthin über echte Straßen.', 'Ein Klick zeigt, was jemand gerade vorhat und wohin es geht; dann lässt sich von hinten oder auf Augenhöhe folgen.'] },
    { t: 'Autos, die Spur und Ampel einhalten', p: ['Autos fahren in ihrer Spur, warten an Ampeln, wechseln die Spur und fahren auf Parkplätze und wieder hinaus. Busse lassen an Haltestellen Fahrgäste ein- und aussteigen.', 'Ampeln, Autos und Menschen stammen aus einem einzigen Bewegungsmodell, daher widerspricht sich nichts, was man sieht.'] },
    { t: 'Spazierrouten', p: ['Nennen Sie ein Ziel oder die gewünschte Gehzeit, und eine Route wird auf echten Straßen angelegt. Vorgefertigte Routen stehen ebenfalls zur Wahl.', 'Unterwegs zeigt die Karte den zurückgelegten Weg und die verbleibende Strecke.'] },
    { t: 'Im Café verweilen', p: ['Betreten Sie ein von Hand gebautes Café und bleiben Sie eine Weile. Vor dem Fenster liegt die echte Straße zur selben Tageszeit, um Sie herum Gäste und Baristas.', 'Bestellen, einen Platz nehmen oder um andere Musik bitten.'] },
    { t: 'Gehen aus der Ich-Perspektive', p: ['Erkunden Sie das Viertel auf Augenhöhe. Folgen Sie einer Route automatisch und übernehmen Sie jederzeit selbst.', 'Der Detailgrad ändert sich mit der Entfernung, sodass Schilder, Ladeninneres und Straßenmöblierung auch aus der Nähe bestehen.'] },
    { t: 'Fahren aus der Ich-Perspektive', p: ['Folgen Sie einem Auto oder fahren Sie selbst – vom Fahrersitz, durch die Windschutzscheibe oder von hinten, mit Instrumenten, Navigation und Spiegeln.', 'Sie teilen dieselben Straßen und dieselben Ampeln mit allen anderen Autos.'] },
    { t: 'Ein KI-Assistent, mit dem man spricht', p: ['Sagen Sie einem Ollama-Modell auf Ihrem eigenen Rechner, was Sie möchten, und es ruft die Werkzeuge von landview auf: „Bring mich in die Nähe der Yonsei-Universität“, „Mach es 17 Uhr und regnerisch“, „Dreh die Kamera langsam“.', 'Ortsnamen werden in einem Ortsverzeichnis nachgeschlagen, daher erfindet das Modell keine Koordinaten. Gespräch und Ansicht verlassen Ihren Rechner nicht.'] },
  ],
  SN: [
    { t: 'Basisstationen aufstellen, Versorgung zeichnen', p: ['Per Klick eine Basisstation setzen oder sie automatisch auf hohen Dächern rund um die Blickmitte platzieren lassen. Sionna RT berechnet Empfangsleistung, Funklöcher und Zellgrenzen mit allen Gebäuden der Stadt und zeichnet sie auf die Stadt.', 'Alle Einstellungen und Legenden schickt der Adapter; landview zeichnet nur die empfangenen Ebenen.'] },
    { t: 'Ein Signal, das Fußgängern folgt', p: ['Ein Klick auf einen Menschen oder ein Auto macht es zum Endgerät (UE). Während es sich bewegt, werden die Pfade von den Basisstationen laufend neu berechnet: Empfangsleistung, versorgende Zelle, LOS und Laufzeitstreuung.', 'Beim Folgen aus der Ich-Perspektive lassen sich auch andere Menschen und Autos in der Nähe greifen.'] },
    { t: 'Ein fahrendes Auto und an Autos reflektierte Pfade', p: ['Wählen Sie ein fahrendes Auto als UE, und seine Pfade werden während der Fahrt laufend neu berechnet – samt Dopplerverschiebung der Pfade, die an fahrenden Autos abprallen.', 'Autos (Metall) und Menschen (Körper) in der Umgebung gehören zur Szene, daher werden Pfade nicht nur an Gebäuden, sondern auch an vorbeifahrenden Autos reflektiert. Reflexion, Beugung, Transmission und Streuung sind farbig unterschieden und im Ausbreitungsmodell einzeln schaltbar.'] },
    { t: 'Basisstationen per Sprache aufstellen', p: ['Ist ein Adapter verbunden, ruft der KI-Assistent auch dessen Einstellungen und Aktionen auf: „Stell 8 Antennen auf die hohen Gebäude um die Mitte“, „Zeichne auch die Versorgungskarte“.', 'Der Adapter teilt dem Assistenten mit, was er versteht, sodass landview nichts über die Simulation wissen muss. Im Video lief das Modell auf der CPU, daher sind die Wartezeiten im Zeitraffer (so steht es in der koreanischen Einblendung).'] },
  ],
  about: {
    title: 'landview: Über das Projekt',
    desc: 'Was landview und landview-sionna sind und wie sie aufgebaut sind',
    label: 'Über das Projekt',
    h1: 'Was ist landview?',
    lead: 'Eine glaubwürdige virtuelle Stadt, gebaut aus den Daten eines echten Viertels.',
    body: (L) => `
<h2>Was es macht</h2>
<p>landview zeigt 41,7 km² der Seouler Bezirke Seodaemun-gu und Mapo-gu in Echtzeit-3D. Ziel ist nicht, die Wirklichkeit exakt zu kopieren, sondern aus echten Daten eine überzeugende Stadt zu bauen: Was falsch aussieht, fällt weg, auch wenn es in den Daten steht, und Lücken werden mit dem gefüllt, was im Viertel üblich ist.</p>
<p>Durch die Stadt bewegen sich Menschen und Autos. Menschen gehen mit einem zur Uhrzeit passenden Tagesplan, Autos halten Spur und Ampel ein. Die zweite Aufgabe von landview: diese Stadt und ihre Bewegung an andere Simulationen übergeben und deren Ergebnisse zeichnen.</p>

<h2>Wie es gebaut wird</h2>
<table>
<tr><th>Schritt</th><th>Was passiert</th></tr>
<tr><td>Daten</td><td>Straßen, Geschäfte und Namen aus OpenStreetMap; das Gebäuderegister (Geschosse, Nutzung, Bauweise, Baujahr) von VWorld; offene Höhendaten</td></tr>
<tr><td>Straßen zuerst</td><td>Die Straßenlinien der Karte sind nur ein Entwurf. Ein Straßennetz auf Spurebene mit Kreuzungen, Zebrastreifen und Ampeln wird nach Regeln neu aufgebaut, die Gebäude kommen außerhalb davon</td></tr>
<tr><td>Gebäude</td><td>Geschosse, Fensterachsen, Dächer, Läden im Erdgeschoss und Schilder entstehen nach Regeln aus Grundriss und Geschosszahl</td></tr>
<tr><td>Backen</td><td>Beim Build wird alles bis zu Meshes in 512-m-Kacheln × Ebenen gebacken; die Ansicht lädt und verwirft nur die Umgebung der Kamera</td></tr>
<tr><td>Rendern</td><td>WebGPU im Browser (three.js): Schatten, indirektes Licht, Spiegelungen, Wetter und Jahreszeiten, nächtliche Lichter</td></tr>
<tr><td>Bewegung</td><td>Menschen, Autos und Züge werden in einem Worker simuliert; die Ansicht zeichnet nur, was sie erhält</td></tr>
</table>
<p>Fragen wie „Was ist gerade wo, hat dieser Laden offen, wer sitzt in dem Bus?“ werden an genau einer Stelle beantwortet; Bild und Ton geben diese Antwort nur wieder. So bleibt alles Sichtbare stimmig, und was an eine externe Simulation geht, passt zur Ansicht.</p>

<h2>Externe Simulationen anbinden</h2>
<p>landview spricht mit externen Simulationen über WebSocket.</p>
<ul>
<li>landview → Adapter: eine Szenendatei (glTF, nach Mesh-Art gruppiert, mit der Angabe „woraus gebaut“) und Bewegung (Blickmitte, Positionen und Geschwindigkeiten von Menschen und Autos)</li>
<li>Adapter → landview: Ergebnisebenen (LVX: Flächen, Linien, Punkte) sowie Einstellungen, Namen und Legenden</li>
</ul>
<p>Materialwerte für die Berechnung und die Zuordnung zu Standardmaterialien liegen beim Adapter, weil jeder Simulator eigene Material-IDs und Modelle hat. landview-sionna ist der erste Adapter und bindet NVIDIA Sionna RT an; andere Simulatoren lassen sich auf dieselbe Weise anschließen.</p>

<h2>Voraussetzungen</h2>
<ul>
<li>Ein Browser mit WebGPU (etwa Chrome) und eine Grafikkarte</li>
<li>Für den KI-Assistenten: ${L.ollama} auf demselben Rechner und ein Modell mit Tool-Calling</li>
<li>Für landview-sionna: Python und eine GPU für Sionna RT (NVIDIA unter Linux, Metal auf dem Mac)</li>
</ul>

<h2>Repositorys</h2>
<p>Beide Repositorys sind derzeit privat. Wenn Sie zusammenarbeiten oder sie für die Forschung nutzen möchten, melden Sie sich bitte über die <a href="${L.org}">GitHub-Organisation</a>.</p>

<h2>Daten und Lizenzen</h2>
<ul>
<li>Karten: © ${L.osm} contributors (${L.odbl}); Gebäudeinformationen und Vektorkarten von ${L.vworld} (Ministerium für Land, Infrastruktur und Verkehr, Korea)</li>
<li>Höhen: ${L.terrain} (AWS Open Data)</li>
<li>Materialien, Modelle, Klänge und Musik: CC0-Assets von ${L.cc0}</li>
<li>Schriften der Schilder: Schriften unter der SIL OFL 1.1</li>
<li>Gesprächston: synthetische Sprache (${L.qwen})</li>
<li>Laden- und Gebäudenamen auf Schildern stammen nur aus Kartendaten; erfundene verwenden nie echte Marken</li>
</ul>`,
  },
};
