import type { Messages } from '../messages';

/** Topics 14 and 15 of the prototype, lines 1069 to 1130. */
export const seamanship: Messages['seamanship'] = {
  intro: 'Wie sich ein Boot unter Motor verhält, wie du anlegst und wie du sicher ankerst.',
  cards: [
    {
      // REVIEW(de): "Radeffekt" for učinak vijka.
      title: 'Radeffekt',
      text: 'Ein rechtsgängiger Propeller versetzt das Heck bei Rückwärtsfahrt nach Backbord. Deshalb legt ein Boot mit einem Motor leichter mit der Backbordseite an.',
    },
    {
      title: 'Ein Boot hat keine Bremse',
      text: 'Es wird durch Rückwärtsfahrt gestoppt. Fahr langsam an die Küste heran, nur so schnell, dass das Ruder noch wirkt.',
    },
    {
      title: 'Wind und Strömung',
      text: 'Leg gegen den Wind oder die Strömung an. So hast du mehr Kontrolle und kannst ohne kräftige Rückwärtsfahrt aufstoppen.',
    },
    {
      title: 'Außenbordmotor',
      text: 'Du steuerst, indem du den ganzen Motor drehst. Ohne Gas kannst du auch nicht steuern.',
    },
  ],
  anchoring: {
    title: 'Ankern',
    ariaLabel:
      'Ankern: Boot mit dem Bug im Wind, Anker auf dem Grund vor dem Bug, Kettenlänge drei- bis fünfmal die Wassertiefe',
    depth: 'Tiefe d',
    chain: 'Kette: 3 bis 5 mal d',
    rope: 'Leine: 5 bis 7 mal d, bei starkem Wind mehr',
    bottom: 'Grund: Sand und Schlick halten gut',
    wind: 'Wind',
    steps: [
      'Wähle einen Ankerplatz, der vor dem aktuellen und dem angekündigten Wind geschützt ist, mit Sand- oder Schlickgrund. Meide Seegraswiesen (Posidonia) und Steine.',
      'Fahr langsam mit dem Bug in den Wind an und stopp über der Stelle auf, an der der Anker liegen soll.',
      'Lass den Anker hinunter, bis er den Grund berührt, dann gib Kette, während das Boot langsam rückwärts fährt.',
      'Wenn die Kette gesteckt ist, gib kurz Rückwärtsschub, damit sich der Anker eingräbt.',
      // REVIEW(de): „slippt“ for „ore“ (the anchor drags).
      'Nimm zwei Peilmarken an Land und prüfe, dass sie sich nicht verschieben. Verschieben sie sich, „slippt“ der Anker und du musst neu ankern.',
    ],
  },
  mooring: {
    // REVIEW(de): "römisch-katholisch anlegen" for vez krmom (mediteranski vez), glossary marks it uncertain.
    title: 'Römisch-katholisch anlegen (mit dem Heck zur Pier)',
    // REVIEW(de): "Mooringleine" for muring and "Hilfsleine (Lazyline)" for uzica, glossary marks both uncertain.
    intro:
      'In der Marina wird das Boot mit dem Heck zur Pier mit zwei Heckleinen festgemacht, und den Bug hält die Mooringleine. Das ist eine dickere Leine, die über eine Kette an einem Betonblock auf dem Grund befestigt ist. Von der Mooringleine führt eine dünne Hilfsleine (Lazyline) zur Pier, die an Land direkt neben dem Liegeplatz festgemacht ist.',
    steps: [
      'Fahr langsam rückwärts an. Nahe der Pier den Motor in den Leerlauf.',
      'Mach zuerst die Luv-Heckleine fest, dann die Lee-Heckleine. Lass beide etwas lose.',
      'Nimm die Hilfsleine an der Pier beim Heck auf (mit dem Bootshaken, oder ein Marinero reicht sie dir). Führ sie außen an den Fendern vorbei zum Bug und hol mit ihr die Mooringleine hoch.',
      'Hol die Mooringleine dicht und belege sie auf der Bugklampe.',
      'Erst dann die Heckleinen dichtholen, sodass das Heck etwa einen Meter von der Pier entfernt bleibt.',
    ],
    warning: 'Pass auf, dass weder Hilfsleine noch Mooringleine in den Propeller geraten.',
  },
  knots: {
    title: 'Knoten',
    cards: [
      {
        title: 'Achtknoten',
        text: 'Stopperknoten am Ende einer Leine, damit sie nicht durch einen Block oder Beschlag ausrauscht.',
      },
      {
        title: 'Palstek',
        text: 'Ein Auge, das sich nicht zuzieht und leicht wieder zu lösen ist. Zum Festmachen an einem Poller und zum Retten einer Person aus dem Wasser.',
      },
      {
        title: 'Klampenschlag',
        text: 'Belegen einer Leine auf der Klampe: ein Rundtörn, einige Achten über die Hörner und ein abschließender Kopfschlag.',
      },
      {
        title: 'Rundtörn mit zwei halben Schlägen',
        text: 'Festmachen an einem Ring, Pfahl oder Poller. Hält unter Last und ist leicht wieder zu lösen.',
      },
      { title: 'Schotstek', text: 'Verbindet zwei Leinen, auch wenn sie unterschiedlich dick sind.' },
    ],
  },
};

export const engine: Messages['engine'] = {
  intro: 'Die Grundlagen, die die häufigsten Pannen auf See verhindern.',
  cards: [
    {
      // REVIEW(de): "Kühlwasser-Kontrollstrahl" for kontrolni mlaz vode, "Impeller" for rotor pumpe.
      title: 'Kühlwasser-Kontrollstrahl',
      text: 'Ein seewassergekühlter Motor stößt einen Kontrollstrahl Wasser aus. Fehlt der Strahl, stell den Motor sofort ab: ein verstopfter Einlass (Plastiktüte, Algen) oder ein verschlissener Impeller der Kühlwasserpumpe führen zur Überhitzung.',
    },
    {
      title: 'Benzindämpfe',
      text: 'Sie sind schwerer als Luft und sammeln sich unten im Boot. Lüfte den Motorraum, bevor du einen eingebauten Benzinmotor startest, sonst droht eine Explosion.',
    },
    {
      title: 'Tanken',
      text: 'Motor aus, niemand raucht, Passagiere an Land. Nicht bis zum Rand füllen, weil sich der Kraftstoff in der Sonne ausdehnt. Verschütteten Kraftstoff aufwischen.',
    },
    {
      title: 'Zweitakter und Viertakter',
      text: 'Beim Zweitaktmotor wird das Öl dem Kraftstoff beigemischt oder eine Pumpe mischt es zu. Der Viertakter hat das Öl im Kurbelgehäuse, und du musst den Ölstand prüfen.',
    },
    {
      // REVIEW(de): "Notstoppleine" for sigurnosna narukvica (kill cord on a wrist strap), "Pumpball" for pumpica na crijevu.
      title: 'Starten',
      text: 'Gashebel in Leerlauf, Notstoppleine befestigt, Tankentlüftung offen und Pumpball an der Kraftstoffleitung gedrückt.',
    },
    {
      title: 'Motor geht aus oder springt nicht an',
      text: 'Meistens: kein Kraftstoff, Tankentlüftung zu, Luft in der Leitung, verschmutzter Kraftstofffilter, nasse oder verschlissene Zündkerze.',
    },
  ],
};
