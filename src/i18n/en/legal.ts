import type { Messages } from '../messages';

/** Legal notice and privacy policy, translated from the binding German version (de/legal.ts). */
export const legal: Messages['legal'] = {
  bindingNote: 'This is a translation. The German version is legally binding.',
  updated: 'Last updated: December 2026.',
  imprint: [
    {
      heading: 'Information according to § 5 DDG (German Digital Services Act)',
      paragraphs: ['Luka Engels', 'Hamburg, Germany'],
    },
    {
      heading: 'Contact',
      paragraphs: [],
      links: [
        { label: 'Email: luka.engels@outlook.de', href: 'mailto:luka.engels@outlook.de' },
        { label: 'Website: luka-engels.de', href: 'https://luka-engels.de' },
      ],
    },
    {
      heading: 'Responsible for the content according to § 18 (2) MStV (German Interstate Media Treaty)',
      paragraphs: ['Luka Engels, address as above.'],
    },
    {
      heading: 'Nature of this website',
      paragraphs: [
        'This website is a private, non-commercial and free study aid for the Croatian exam for boat skippers, category B (Voditelj brodice B). No goods or services are offered or advertised.',
        'The content is not official exam material. Regulations change. The regulations in force and the information given by the competent harbour master’s office are what count.',
      ],
    },
    {
      heading: 'Liability for content',
      paragraphs: [
        'The content of these pages was written with care. No guarantee can be given, however, that it is correct, complete and up to date. As a service provider I am responsible for my own content on these pages under the general laws according to § 7 (1) DDG. According to §§ 8 to 10 DDG I am not obliged, however, to monitor third party information that is transmitted or stored, or to look for circumstances that indicate unlawful activity.',
      ],
    },
    {
      heading: 'Liability for links',
      paragraphs: [
        'This website contains links to external websites of third parties, for example to GitHub for error reports. I have no influence on their content. The provider or operator of a linked page is always responsible for its content. No legal violations were apparent at the time of linking. Links will be removed immediately if violations become known.',
      ],
    },
    {
      heading: 'Copyright',
      paragraphs: [
        'The content and works created by the site operator on these pages are subject to German copyright law. Contributions by third parties are marked as such. Copying, editing, distribution and any kind of use beyond the limits of copyright law require written consent.',
        'The practice charts and all drawings are my own work. The areas on the practice charts are invented, nothing was taken from official nautical charts or textbooks.',
      ],
    },
  ],
  privacy: [
    {
      heading: 'Controller',
      paragraphs: [
        'The controller within the meaning of the GDPR (General Data Protection Regulation) is Luka Engels. The full contact details are in the legal notice.',
      ],
      links: [{ label: 'Legal notice', href: 'route:imprint' }],
    },
    {
      heading: 'Principle',
      paragraphs: [
        'This website deliberately does without tracking. It sets no cookies, uses no analytics or audience measurement, no advertising networks, and builds no profiles of its visitors.',
        'All content comes from this server: fonts, practice charts and graphics. Fonts are not loaded from Google Fonts, so your IP address (Internet Protocol address) is not sent to Google. Your browser generates the sound signals itself, no audio files are loaded from third parties.',
      ],
    },
    {
      heading: 'Hosting and server log files',
      paragraphs: [
        'This website is served by GitHub Pages, a service of GitHub Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, USA. When pages are requested, GitHub processes connection data that is technically necessary, in particular:',
        'This processing is technically necessary to run the website and keep it secure. The legal basis is Art. 6 (1) (f) GDPR, my legitimate interest in providing the website in a stable and secure way. I have no influence on how long these logs are kept or what they contain. As GitHub also processes data in the USA, the transfer is based on the standard contractual clauses of the European Commission and on GitHub’s certification under the EU-US Data Privacy Framework.',
      ],
      list: [
        'IP address of the requesting device',
        'date and time of the request',
        'requested file and amount of data transferred',
        'referrer URL and details of browser and operating system',
      ],
      links: [
        {
          label: 'GitHub privacy statement',
          href: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
        },
      ],
    },
    {
      heading: 'Error reports on GitHub',
      paragraphs: [
        'There is no contact form for corrections. The error report link at the bottom of each page leads to GitHub Issues. No data is sent to GitHub until you click that link. What you write there is public and subject to GitHub’s privacy statement.',
      ],
    },
    {
      heading: 'Storage in your browser',
      paragraphs: [
        'The website keeps a few settings in your browser’s local storage, so they still apply on your next visit. Nothing is stored until you use the feature yourself. The entries stay on your device and are sent neither to me nor to third parties:',
        'This storage is strictly necessary to provide a feature you explicitly asked for, so it needs no consent, on the basis of § 25 (2) no. 2 TDDDG (German Telecommunications Digital Services Data Protection Act). You can remove the entries at any time by deleting the site data for skipper.luka-engels.de in your browser.',
      ],
      list: [
        '“skipper-theme”: the colour scheme you chose, light or dark. Nothing is stored for “Auto”.',
        '“skipper-learned”: the topics you marked as learned',
        '“skipper-quiz-size”: the number of quiz questions you chose',
        '“skipper-trainer-mode”: the mode you chose in the lights trainer',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'You have the right of access to the data stored about you (Art. 15 GDPR), to rectification (Art. 16 GDPR), to erasure (Art. 17 GDPR), to restriction of processing (Art. 18 GDPR), to data portability (Art. 20 GDPR) and the right to object to processing based on legitimate interests (Art. 21 GDPR).',
        'An informal message to the email address in the legal notice is enough to exercise these rights. You also have the right to lodge a complaint with a data protection supervisory authority, for Hamburg the Hamburg Commissioner for Data Protection and Freedom of Information.',
      ],
    },
    {
      heading: 'Encryption',
      paragraphs: [
        'This website is served over HTTPS (Hypertext Transfer Protocol Secure) only. The connection between your browser and the server is encrypted in transit.',
      ],
    },
  ],
};
