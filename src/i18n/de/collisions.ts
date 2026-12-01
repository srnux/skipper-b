import type { Messages } from '../messages';

export const collisions: Messages['collisions'] = {
  intro:
    'Die KVR (Kollisionsverhütungsregeln, international COLREG) gelten auf der ganzen See. In der Prüfung bekommst du fast immer die Frage „Wer hat Vorfahrt?“.',
  basics: {
    title: 'Drei Grundsituationen zwischen zwei Maschinenfahrzeugen',
    headOn: {
      tab: 'Entgegengesetzte Kurse',
      ariaLabel:
        'Zwei Fahrzeuge fahren aufeinander zu, beide drehen nach Steuerbord und passieren sich Backbord an Backbord',
      boatA: 'Fahrzeug A',
      boatB: 'Fahrzeug B',
      note: 'Beide drehen nach Steuerbord und passieren sich Backbord an Backbord (rot an rot).',
    },
    crossing: {
      tab: 'Kreuzende Kurse',
      ariaLabel:
        'Fahrzeug A sieht Fahrzeug B an seiner Steuerbordseite und muss ausweichen, indem es nach Steuerbord dreht und hinter dem Heck von B passiert',
      giveWay: 'A ist ausweichpflichtig',
      standOn: ['B hält Kurs', 'und Geschwindigkeit'],
      seesRed: 'A sieht das rote Licht von B',
    },
    overtaking: {
      tab: 'Überholen',
      ariaLabel:
        'Das überholende Fahrzeug kommt aus dem Hecksektor und muss sich freihalten, egal auf welcher Seite es überholt',
      overtaken: 'überholtes Fahrzeug',
      overtaking: 'überholendes Fahrzeug',
      sector: 'Hecksektor: 22,5° achterlicher als querab auf jeder Seite',
      note: 'Wer überholt, hält sich immer frei, auch wenn er ein Segelfahrzeug ist.',
    },
  },
  redGreen: {
    title: 'Die Regel Rot und Grün',
    text: 'Siehst du das rote Seitenlicht (Backbord) eines anderen Fahrzeugs, ist es an deiner Steuerbordseite und du musst ausweichen. Siehst du sein grünes Licht, hältst du Kurs und Geschwindigkeit. Kurz: Rot, halt und lass vorbei, Grün, fahr vorsichtig weiter.',
  },
  priority: {
    title: 'Rangfolge der Fahrzeuge',
    intro:
      'Ein Fahrzeug weiter unten auf der Liste weicht einem Fahrzeug weiter oben aus, außer beim Überholen und im engen Fahrwasser.',
    headers: ['Rang', 'Fahrzeug', 'Beispiel'],
    rows: {
      notUnderCommand: { vessel: 'Manövrierunfähiges Fahrzeug', example: 'Ausfall von Ruder oder Motor' },
      restrictedManoeuvre: {
        vessel: 'Manövrierbehindertes Fahrzeug',
        example: 'Kabel legen, Baggern, Taucherarbeiten',
      },
      constrainedByDraught: {
        vessel: 'Tiefgangbehindertes Fahrzeug',
        example: 'Großes Schiff, das das tiefe Fahrwasser nicht verlassen kann',
      },
      fishing: { vessel: 'Fischendes Fahrzeug', example: 'Trawler oder Fahrzeug mit Netzen' },
      sailing: { vessel: 'Segelfahrzeug unter Segel', example: 'Segelboot ohne laufenden Motor' },
      power: { vessel: 'Maschinenfahrzeug', example: 'Dein Motorboot, aber auch ein Segelboot unter Motor' },
    },
  },
  examples: {
    title: 'Beispiele: Wer fährt zuerst?',
    askedNote:
      'In der Prüfung wurden drei Paare gefragt: zwei Maschinenfahrzeuge, ein Segelfahrzeug und ein Maschinenfahrzeug, ein fischendes Fahrzeug und ein Segelfahrzeug.',
    intro:
      'Wähle eine Situation, entscheide, welches Fahrzeug zuerst fährt, und prüfe es dann. Die Lösung zeigt die Reihenfolge, wer ausweicht und wie. Sind mehr als zwei Fahrzeuge beteiligt, wird die Regel auf jedes Paar einzeln angewendet.',
    legend:
      'Klicke das Fahrzeug an, das zuerst fährt, dann das nächste. Jedes richtig gewählte Fahrzeug fährt los und hinterlässt eine Spur: grün für das Fahrzeug mit Vorfahrt, violett für ausweichende Fahrzeuge, rot für ein Fahrzeug, das die Regeln bricht. Gestrichelt ist der geplante Kurs.',
    chooseScenario: 'Wähle eine Situation',
    textbook: 'aus dem Lehrbuch',
    firstPrompt: 'Klicke die Fahrzeuge in der Reihenfolge an, in der sie fahren: Wer fährt zuerst?',
    nextPrompt: 'Wer fährt als Nächstes?',
    allPassed: 'Alle sind durch.',
    notYet: 'Fahrzeug {label} ist noch nicht dran.',
    defaultHint: 'Schau, wer wem an Steuerbord ist und wer in der Rangfolge höher steht.',
    restart: 'Von vorn',
    showSolution: 'Ganze Lösung zeigen',
    boat: 'Fahrzeug {label}',
    doneClean: 'Richtige Reihenfolge auf Anhieb!',
    doneWithErrors: {
      one: 'Geschafft, mit {n} falschem Klick.',
      few: 'Geschafft, mit {n} falschen Klicks.',
      other: 'Geschafft, mit {n} falschen Klicks.',
    },
    allSolutions: 'Alle Situationen mit Lösungen',
    kinds: {
      power: 'Maschine',
      sailing: 'Segler',
      fishing: 'Fischer',
      notUnderCommand: 'manövrierunfähig',
      large: 'großes Schiff',
    },
    channel: 'betonntes Fahrwasser',
    port: { shore: 'Ufer, Hafen', basin: 'Hafenbecken', sea: 'offene See', breakwater: 'Mole' },
    scenarios: {
      threePower: {
        title: 'Drei Maschinenfahrzeuge',
        question: 'Drei Maschinenfahrzeuge fahren auf denselben Punkt zu. Welches fährt zuerst?',
        why: [
          'A hat niemanden an Steuerbord: B und C sind an seiner Backbordseite. A hält Kurs und Geschwindigkeit.',
          'B hatte A an Steuerbord und hat auf A gewartet. C ist an seiner Backbordseite, also fährt jetzt B.',
          'C hatte A und B an Steuerbord, also fährt C als Letztes.',
        ],
        answerTitle: 'Rechts vor links: A fährt zuerst, dann B, C als Letztes',
        answer: [
          'A hat niemanden an Steuerbord. B und C sind an seiner Backbordseite, also hält A Kurs und Geschwindigkeit.',
          'B hat A an Steuerbord und weicht aus, indem es nach Steuerbord dreht und hinter dem Heck von A passiert. C ist an seiner Backbordseite, also hat B Vorfahrt vor C.',
          'C hat A und B an Steuerbord und weicht beiden aus: Es dreht nach Steuerbord oder verringert die Fahrt, bis sie vorbei sind.',
          'Bei mehreren Fahrzeugen fragst du für jedes Paar: „Ist es an meiner Steuerbordseite?“ Zuerst fährt das Fahrzeug, das niemanden an Steuerbord hat.',
        ],
      },
      sailingTwoPower: {
        title: 'Ein Segler und zwei Maschinenfahrzeuge',
        question: 'Ein Segelfahrzeug und zwei Maschinenfahrzeuge. Welches Fahrzeug fährt zuerst?',
        why: [
          'Das Segelfahrzeug unter Segel hat Vorfahrt vor beiden Maschinenfahrzeugen.',
          'Zwischen den beiden Maschinenfahrzeugen: B ist an der Steuerbordseite von C, also fährt B vor C. B dreht nach Steuerbord, hinter das Heck des Seglers.',
          'C ist dem Segler und B ausgewichen. Jetzt fährt C als Letztes.',
        ],
        answerTitle: 'Der Segler hat Vorfahrt, danach gilt rechts vor links',
        answer: [
          'A ist ein Segelfahrzeug unter Segel, und beide Maschinenfahrzeuge weichen ihm aus. A hält Kurs und Geschwindigkeit.',
          'Zwischen den beiden Maschinenfahrzeugen gilt rechts vor links: B ist an der Steuerbordseite von C, also fährt B vor C.',
          'B dreht nach Steuerbord und passiert hinter dem Heck des Seglers.',
          'C weicht dem Segler und B aus: Es verringert die Fahrt oder stoppt, bis beide vorbei sind.',
        ],
        trackLabels: { C: 'langsamer, fährt als Letztes' },
      },
      sailingFromPort: {
        title: 'Segler von Backbord',
        question:
          'Ein Segelfahrzeug kommt von deiner Backbordseite. Dein Maschinenfahrzeug (A) fährt nach Norden. Wer fährt zuerst?',
        why: [
          'Das Segelfahrzeug hat Vorfahrt vor dem Maschinenfahrzeug, egal von welcher Seite es kommt.',
          'A hat nach Steuerbord gedreht und hinter dem Heck des Seglers passiert.',
        ],
        answerTitle: 'B (Segler) fährt zuerst',
        answer: [
          'Rechts vor links gilt nur zwischen zwei Fahrzeugen derselben Art. Ein Maschinenfahrzeug weicht einem Segelfahrzeug unter Segel immer aus, egal von welcher Seite es kommt.',
          'A dreht nach Steuerbord und passiert hinter dem Heck des Seglers. Es kreuzt nie vor seinem Bug.',
        ],
      },
      fishing: {
        title: 'Fischendes Fahrzeug',
        question: 'Ein Trawler beim Fischen, ein Maschinenfahrzeug und ein Segelfahrzeug. Wer fährt zuerst?',
        why: [
          'Das fischende Fahrzeug hat Vorfahrt vor dem Segler und vor dem Maschinenfahrzeug.',
          'Der Segler (C) weicht dem Fischer aus, hat aber Vorfahrt vor dem Maschinenfahrzeug.',
          'Das Maschinenfahrzeug (B) weicht dem Fischer und dem Segler aus, also fährt es als Letztes.',
        ],
        answerTitle: 'A (fischendes Fahrzeug) fährt zuerst',
        answer: [
          'Ein fischendes Fahrzeug (Schleppnetz oder Netze) ist schwer zu manövrieren. Ihm weichen das Maschinenfahrzeug und der Segler aus.',
          'B (Maschine) dreht nach Steuerbord, weg vom Fischer und seinen Netzen. Ein Trawler zieht sein Netz weit hinter dem Heck, darum fährt man nie dicht hinter seinem Heck vorbei.',
          'C (Segler) hat Vorfahrt vor dem Maschinenfahrzeug, weicht aber dem Fischer ebenfalls aus.',
        ],
      },
      notUnderCommand: {
        title: 'Manövrierunfähiges Fahrzeug',
        question:
          'Ein Fahrzeug mit Ruderschaden (zwei schwarze Bälle), ein Segelfahrzeug und ein Maschinenfahrzeug. Wer fährt zuerst?',
        why: [
          'Das manövrierunfähige Fahrzeug steht ganz oben in der Rangfolge.',
          'Der Segler (B) hat Vorfahrt vor dem Maschinenfahrzeug.',
          'Das Maschinenfahrzeug (C) fährt als Letztes.',
        ],
        answerTitle: 'A (manövrierunfähig) fährt zuerst',
        answer: [
          'Das manövrierunfähige Fahrzeug steht ganz oben in der Rangfolge. Alle weichen ihm aus.',
          'B (Segler) dreht nach Steuerbord und passiert hinter seinem Heck. C (Maschine) wird langsamer und wartet, bis es vorbei ist.',
          'Du erkennst es am Tag an zwei schwarzen Bällen, nachts an zwei roten Lichtern senkrecht übereinander.',
        ],
        trackLabels: { C: 'langsamer, warten' },
      },
      sailingOvertakes: {
        title: 'Segler überholt',
        question:
          'Ein Segelfahrzeug (A) ist schneller als ein Motorboot (B) und überholt es. Wer hält sich frei?',
        why: [
          'Das überholte Fahrzeug (B) hält Kurs und Geschwindigkeit.',
          'Der überholende Segler (A) hält sich frei und fährt erst an B vorbei, wenn es sicher ist.',
        ],
        answerTitle: 'B (überholtes Fahrzeug) hält Kurs, A hält sich frei',
        answer: [
          'Das überholende Fahrzeug weicht immer aus, auch wenn es ein Segelfahrzeug ist und auch wenn das überholte Fahrzeug sonst keine Vorfahrt hätte.',
          'Überholen liegt vor, wenn du aus dem Sektor hinter dem Fahrzeug kommst, mehr als 22,5° achterlicher als querab. Nachts siehst du dann nur sein Hecklicht.',
          'Der Überholer bleibt Überholer, bis er ganz vorbei und klar ist.',
        ],
      },
      narrowChannel: {
        title: 'Enges Fahrwasser',
        question:
          'Ein großes Schiff fährt in einem engen Fahrwasser, und du willst mit deinem Motorboot (B) das Fahrwasser queren. Wer fährt zuerst?',
        why: [
          'Das große Schiff, das nur innerhalb des Fahrwassers sicher fahren kann, hat Vorfahrt.',
          'Das Boot quert das Fahrwasser erst, wenn es frei ist, möglichst rechtwinklig zur Richtung des Fahrwassers.',
        ],
        answerTitle: 'A (großes Schiff im Fahrwasser) fährt zuerst',
        answer: [
          'Kleine Boote und Segelfahrzeuge dürfen ein Fahrzeug, das nur innerhalb eines engen Fahrwassers sicher fahren kann, nicht behindern.',
          'Quere das Fahrwasser erst, wenn es frei ist, möglichst rechtwinklig zur Richtung des Fahrwassers.',
          'Wenn du im Fahrwasser fährst, halte dich so nah wie möglich an seiner Steuerbordseite.',
        ],
        trackLabels: { B: 'wartet, bis das große Schiff vorbei ist' },
      },
      noReaction: {
        title: 'Der andere reagiert nicht',
        question:
          'Du bist A und fährst nach Norden. Ein Maschinenfahrzeug B kommt von deiner Backbordseite und müsste dir ausweichen, reagiert aber nicht und fährt geradeaus weiter.',
        hint: 'Nach der Regel hat A Vorfahrt, aber B kümmert sich nicht darum und fährt geradeaus weiter. Wer fährt in Wirklichkeit zuerst?',
        why: [
          'B hätte ausweichen müssen, kümmert sich aber nicht um die Vorfahrt von A und fährt geradeaus weiter. In Wirklichkeit fährt B zuerst.',
          'A hat Vorfahrt, muss aber die Kollision vermeiden: A gibt fünf kurze Töne, dreht nach Steuerbord oder wird langsamer und fährt erst weiter, wenn B vorbei ist. A dreht nie nach Backbord, auf B zu.',
        ],
        answerTitle:
          'B fährt zuerst, weil es die Vorfahrt missachtet. A hat Vorfahrt, muss aber die Kollision vermeiden.',
        answer: [
          'Nach der Regel hat A Vorfahrt: B kommt von seiner Backbordseite, also müsste B ausweichen. Darum hält A zunächst Kurs und Geschwindigkeit.',
          'Sieht A, dass B nicht reagiert, gibt A mindestens fünf kurze Töne (Zweifel an den Absichten des anderen) und darf selbst manövrieren.',
          'Wenn die Kollision durch ein Manöver von B allein nicht mehr vermieden werden kann, **muss** A alles tun, um sie zu vermeiden. Vorfahrt gibt kein Recht auf eine Kollision.',
          'A dreht dabei nicht nach Backbord, auf das Fahrzeug zu, das von Backbord kommt. A dreht nach Steuerbord oder verringert die Fahrt und stoppt, dann fährt A weiter, wenn B vorbei ist.',
          'B hat die Regeln gebrochen und ist verantwortlich, aber auch A würde haften, wenn A nicht alles tut, was möglich ist, um die Kollision zu vermeiden.',
        ],
        trackLabels: { A: 'fünf kurze, Steuerbord oder langsamer', B: 'B missachtet die Vorfahrt' },
      },
      harbourExit: {
        title: 'Hafenausfahrt',
        question:
          'Fahrzeug A läuft aus dem Hafen aus, Fahrzeug B läuft ein. Die Einfahrt zwischen den Molen ist eng.',
        hint: 'In der Hafeneinfahrt gilt eine besondere Regel: Wer läuft aus, wer läuft ein?',
        why: [
          'Das auslaufende Fahrzeug hat Vorfahrt vor dem einlaufenden.',
          'B hat außerhalb der Einfahrt gewartet, nach Steuerbord versetzt, und läuft erst ein, wenn die Einfahrt frei ist.',
        ],
        answerTitle: 'A (läuft aus) fährt zuerst, B (läuft ein) wartet',
        answer: [
          // REVIEW(de): "Hafenordnung" for red u luci (port regulations), no specific article is cited on purpose.
          'Ein Fahrzeug, das aus dem Hafen ausläuft, hat Vorfahrt vor einem Fahrzeug, das in den Hafen einläuft. Diese Regel stammt aus der Hafenordnung, nicht aus den KVR.',
          'Der Grund: Das Fahrzeug im Hafen hat wenig Platz zum Manövrieren und kann weder stoppen noch wenden, das Fahrzeug draußen kann auf offenem Wasser warten.',
          'B hält sich nach Steuerbord von der Einfahrt weg, versperrt sie nicht, wird langsamer oder stoppt und läuft erst ein, wenn die Einfahrt frei ist.',
          'In der Einfahrt selbst und im Fahrwasser halten sich beide Fahrzeuge an ihrer Steuerbordseite und fahren mit der geringsten Geschwindigkeit, bei der sie noch steuern können.',
        ],
        trackLabels: { B: 'wartet draußen, rechts der Einfahrt' },
      },
    },
  },
  sailing: {
    title: 'Zwei Segelfahrzeuge',
    ariaLabel: 'Regeln für zwei Segelfahrzeuge: Backbordbug weicht Steuerbordbug aus, Luv weicht Lee aus',
    wind: 'Wind',
    differentTacks: 'Verschiedene Bugs',
    sameTack: 'Gleicher Bug',
    portTack: ['A: Backbordbug, weicht aus', 'Wind kommt von Backbord'],
    starboardTack: ['B: Steuerbordbug', 'hält Kurs und Geschwindigkeit'],
    windward: ['A: in Luv', 'näher am Wind, weicht aus'],
    leeward: ['B: in Lee', 'hält Kurs'],
    caption:
      'Die violette Linie ist das Großsegel. Es steht immer auf der Leeseite, gegenüber der Seite, von der der Wind kommt.',
    cards: [
      {
        title: 'Verschiedene Bugs',
        text: 'Ein Segelfahrzeug mit Wind von Backbord (Backbordbug) weicht einem Segelfahrzeug mit Wind von Steuerbord (Steuerbordbug) aus.',
      },
      {
        title: 'Gleicher Bug',
        text: 'Das Segelfahrzeug in Luv (näher am Wind) weicht dem Segelfahrzeug in Lee aus.',
      },
      {
        title: 'Welche Seite ist Luv',
        text: 'Nach den Regeln ist die Luvseite die Seite, die der Seite des Großsegels gegenüberliegt. Bei Rahsegeln ist es die Seite gegenüber dem größten Schratsegel.',
      },
      {
        title: 'Wenn du unsicher bist',
        text: 'Hast du den Wind von Backbord und kannst nicht erkennen, von welcher Seite ein Segelfahrzeug in Luv von dir den Wind hat, weich ihm aus.',
      },
      {
        title: 'Segelboot unter Motor',
        text: 'Sobald der Motor läuft, ist das Segelboot ein Maschinenfahrzeug, auch wenn die Segel gesetzt sind. Es verliert seine Vorfahrt vor Seglern und Fischern.',
      },
      {
        title: 'Enges Fahrwasser',
        text: 'Fahr so nah wie möglich an der Steuerbordseite des Fahrwassers. Kleine Boote und Segelfahrzeuge dürfen ein großes Schiff, das nur innerhalb des Fahrwassers sicher fahren kann, nicht behindern.',
      },
      {
        title: 'Das ausweichpflichtige Fahrzeug',
        text: 'Es manövriert frühzeitig und entschlossen, mit einer großen Kursänderung, die der andere klar erkennt. Es kreuzt nicht vor dem Bug des anderen Fahrzeugs.',
      },
    ],
  },
};
