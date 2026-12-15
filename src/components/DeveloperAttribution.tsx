import styles from './DeveloperAttribution.module.css';

const copy = {
  "en": [
    "Developed by PTS Cooperation",
    "Toolmera is a web utility platform created by PTS Cooperation. Our team builds focused tools for everyday work with files, calculations, conversions and digital workflows, prioritizing practical results and browser-based processing where possible.",
    "About the development team"
  ],
  "de": [
    "Entwickelt von PTS Cooperation",
    "Toolmera ist eine Plattform für Online-Werkzeuge, die vom Team PTS Cooperation entwickelt wurde. Im Mittelpunkt stehen praktische Lösungen für Dateien, Berechnungen, Umrechnungen und digitale Arbeitsabläufe. Wo technisch möglich, erfolgt die Verarbeitung direkt im Browser.",
    "Mehr über das Entwicklerteam"
  ],
  "hi": [
    "PTS Cooperation द्वारा विकसित",
    "Toolmera, PTS Cooperation की टीम द्वारा बनाया गया ऑनलाइन टूल प्लेटफ़ॉर्म है। हमारी टीम फ़ाइलों, गणनाओं, इकाई रूपांतरण और रोज़मर्रा के डिजिटल कामों के लिए उपयोगी टूल बनाती है। जहाँ संभव हो, प्रोसेसिंग सीधे ब्राउज़र में होती है।",
    "डेवलपर टीम के बारे में जानें"
  ],
  "ru": [
    "Разработано командой PTS Cooperation",
    "Toolmera — платформа онлайн-инструментов, созданная командой PTS Cooperation. Мы разрабатываем практичные решения для работы с файлами, расчётов, конвертации и повседневных цифровых задач. Там, где это технически возможно, обработка происходит непосредственно в браузере.",
    "О команде разработчиков"
  ],
  "in": [
    "Developed by PTS Cooperation",
    "Toolmera is developed by PTS Cooperation. Alongside global file and conversion tools, the platform includes India-focused finance and tax calculators that explain their assumptions and provide informational estimates.",
    "About the development team"
  ]
} as const;
type Locale = keyof typeof copy;
const organization = {
  "@type": "Organization",
  "@id": "https://pts-cooperation.com/#organization",
  "name": "PTS Cooperation",
  "url": "https://pts-cooperation.com/",
  "logo": "https://pts-cooperation.com/art/pts-official-logo.png"
};
const product = {
  '@type': 'WebApplication',
  '@id': 'https://toolmera.com/#application',
  name: 'Toolmera',
  url: 'https://toolmera.com/',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  creator: {'@id': organization['@id']},
};
const website = {
  '@type': 'WebSite',
  '@id': 'https://toolmera.com/#website',
  name: 'Toolmera',
  url: 'https://toolmera.com/',
  inLanguage: ['en','de','hi','ru'],
  about: {'@id': product['@id']},
};
export function DeveloperAttribution({locale='en',about=false}:{locale?:Locale;about?:boolean}) {
  const [heading,description,cta]=copy[locale];
  const graph: Record<string,unknown>[]=[organization,product,website];
  if(about) graph.push({'@type':'AboutPage','@id':'https://toolmera.com/about/#page',url:'https://toolmera.com/about/',name:'About Toolmera',inLanguage:'en',isPartOf:{'@id':website['@id']},mainEntity:{'@id':product['@id']}});
  return <section className={styles.panel} lang={locale==='in'?'en':locale} aria-label={heading}>
    <div className={styles.mark} aria-hidden="true"><svg viewBox="0 0 338 221" width="54" height="36" fill="currentColor"><path d="M0 221 173 0H309L239 92H211Q195 92 184 105L94 221Z"/><path d="M125 221 207 116Q214 108 225 108H338L248 221Z"/></svg></div>
    <div className={styles.copy}><h2>{heading}</h2><p>{description}</p><a data-ecosystem-link="pts" data-ecosystem-language={locale==='in'?'en-IN':locale} data-ecosystem-placement={about?'about_page':'developer_block'} href={`https://pts-cooperation.com/?utm_source=toolmera&utm_medium=referral&utm_campaign=pts_ecosystem&utm_content=${about?'about_page':'developer_block'}`} className={styles.link} aria-label={cta+': PTS Cooperation'}>PTS Cooperation <span aria-hidden="true">↗</span></a></div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>
  </section>;
}
