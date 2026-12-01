import type { Messages } from '../messages';

/**
 * Impressum and Datenschutzerklärung. Operator details as on luka-engels.de
 * (srnux/cv-2026, public/impressum.html and public/datenschutz.html),
 * adapted to this site: no contact form, no embedded code, local storage keys.
 * The German version is binding.
 */
export const legal: Messages['legal'] = {
  bindingNote: 'Diese Seite gibt es auch auf Englisch und Kroatisch. Maßgeblich ist die deutsche Fassung.',
  updated: 'Stand: Dezember 2026.',
  imprint: [
    {
      heading: 'Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)',
      paragraphs: ['Luka Engels', 'Hamburg, Deutschland'],
    },
    {
      heading: 'Kontakt',
      paragraphs: [],
      links: [
        { label: 'E-Mail: luka.engels@outlook.de', href: 'mailto:luka.engels@outlook.de' },
        { label: 'Website: luka-engels.de', href: 'https://luka-engels.de' },
      ],
    },
    {
      heading: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV (Medienstaatsvertrag)',
      paragraphs: ['Luka Engels, Anschrift wie oben.'],
    },
    {
      heading: 'Art des Angebots',
      paragraphs: [
        'Diese Website ist ein privates, nicht kommerzielles und kostenloses Lernangebot zur Vorbereitung auf die kroatische Prüfung für Bootsführer der Kategorie B (Voditelj brodice B). Es werden keine Waren oder Dienstleistungen angeboten oder beworben.',
        'Die Inhalte sind kein amtliches Prüfungsmaterial. Vorschriften ändern sich. Maßgeblich sind die geltenden Vorschriften und die Auskunft des zuständigen Hafenkapitanats.',
      ],
    },
    {
      heading: 'Haftung für Inhalte',
      paragraphs: [
        'Die Inhalte dieser Seiten wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG bin ich als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.',
      ],
    },
    {
      heading: 'Haftung für Links',
      paragraphs: [
        'Dieses Angebot enthält Links zu externen Websites Dritter, zum Beispiel zu GitHub für Fehlermeldungen. Auf deren Inhalte habe ich keinen Einfluss. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar. Bei Bekanntwerden von Rechtsverletzungen werden entsprechende Links umgehend entfernt.',
      ],
    },
    {
      heading: 'Urheberrecht',
      paragraphs: [
        'Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung.',
        'Die Übungskarten und alle Zeichnungen sind selbst erstellt. Die Gebiete auf den Übungskarten sind erfunden, es wurde nichts aus amtlichen Seekarten oder Lehrbüchern übernommen.',
      ],
    },
  ],
  privacy: [
    {
      heading: 'Verantwortlicher',
      paragraphs: [
        'Verantwortlicher im Sinne der DSGVO (Datenschutz-Grundverordnung) ist Luka Engels. Die vollständigen Kontaktdaten stehen im Impressum.',
      ],
      links: [{ label: 'Impressum', href: 'route:imprint' }],
    },
    {
      heading: 'Grundsatz',
      paragraphs: [
        'Diese Website verzichtet bewusst auf Tracking. Es werden keine Cookies gesetzt, keine Analyse- oder Reichweitenmessdienste eingebunden, keine Werbenetzwerke verwendet und keine Profile über Besucherinnen und Besucher gebildet.',
        'Alle Inhalte kommen von diesem Server: Schriftarten, Übungskarten und Grafiken. Schriftarten werden nicht von Google Fonts nachgeladen, es findet daher keine Übermittlung deiner IP-Adresse (Internetprotokoll-Adresse) an Google statt. Die Schallsignale erzeugt dein Browser selbst, es werden keine Tondateien von Dritten geladen.',
      ],
    },
    {
      heading: 'Hosting und Server-Logfiles',
      paragraphs: [
        'Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, USA. Beim Aufruf der Seiten verarbeitet GitHub technisch notwendige Verbindungsdaten, insbesondere:',
        'Diese Verarbeitung ist für den Betrieb und die Sicherheit der Website technisch erforderlich. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, mein berechtigtes Interesse an einer stabilen und sicheren Bereitstellung des Angebots. Auf Speicherdauer und Umfang dieser Logs habe ich keinen Einfluss. Da GitHub Daten auch in den USA verarbeitet, stützt sich die Übermittlung auf die Standardvertragsklauseln der Europäischen Kommission sowie auf die Zertifizierung von GitHub unter dem EU-US Data Privacy Framework.',
      ],
      list: [
        'IP-Adresse des anfragenden Geräts',
        'Datum und Uhrzeit des Zugriffs',
        'aufgerufene Datei und übertragene Datenmenge',
        'Referrer-URL und Angaben zu Browser und Betriebssystem',
      ],
      links: [
        {
          label: 'Datenschutzerklärung von GitHub',
          href: 'https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement',
        },
      ],
    },
    {
      heading: 'Fehlermeldungen über GitHub',
      paragraphs: [
        'Für Korrekturen gibt es kein Kontaktformular. Der Link zur Fehlermeldung am Seitenende führt zu GitHub Issues. Daten werden erst an GitHub übertragen, wenn du diesen Link anklickst. Was du dort schreibst, ist öffentlich sichtbar und unterliegt der Datenschutzerklärung von GitHub.',
      ],
    },
    {
      heading: 'Speicherung in deinem Browser',
      paragraphs: [
        'Einige Einstellungen speichert die Website im lokalen Speicher deines Browsers (Local Storage), damit sie beim nächsten Besuch noch gelten. Gespeichert wird erst, wenn du die jeweilige Funktion selbst benutzt. Die Angaben bleiben auf deinem Gerät und werden weder an mich noch an Dritte übermittelt:',
        'Die Speicherung ist unbedingt erforderlich, um die von dir ausdrücklich gewünschte Funktion bereitzustellen, und erfolgt daher ohne Einwilligung auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG (Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz). Du kannst die Einträge jederzeit entfernen, indem du die Websitedaten für skipper.luka-engels.de in deinem Browser löschst.',
      ],
      list: [
        '„skipper-theme“: das gewählte Farbschema, hell oder dunkel. Bei „Auto“ wird nichts gespeichert.',
        '„skipper-learned“: die Themen, die du als gelernt markiert hast',
        '„skipper-quiz-size“: die gewählte Anzahl der Fragen im Quiz',
        '„skipper-trainer-mode“: der gewählte Modus im Lichter-Trainer',
      ],
    },
    {
      heading: 'Deine Rechte',
      paragraphs: [
        'Du hast das Recht auf Auskunft über die zu deiner Person gespeicherten Daten (Art. 15 DSGVO), auf Berichtigung (Art. 16 DSGVO), auf Löschung (Art. 17 DSGVO), auf Einschränkung der Verarbeitung (Art. 18 DSGVO), auf Datenübertragbarkeit (Art. 20 DSGVO) sowie ein Widerspruchsrecht gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO).',
        'Zur Ausübung dieser Rechte genügt eine formlose Nachricht an die im Impressum genannte E-Mail-Adresse. Unabhängig davon steht dir ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde zu, für Hamburg beim Hamburgischen Beauftragten für Datenschutz und Informationsfreiheit.',
      ],
    },
    {
      heading: 'Verschlüsselung',
      paragraphs: [
        'Diese Website wird ausschließlich über HTTPS (verschlüsseltes Hypertext-Übertragungsprotokoll) ausgeliefert. Die Verbindung zwischen deinem Browser und dem Server ist damit transportverschlüsselt.',
      ],
    },
  ],
};
