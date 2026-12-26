// Pagini dedicate pentru căutările frecvente din zonă („gaura hota suceava”, „gaura centrala termica”, „taiere beton” etc.).
// Formulările vin din sugestiile Google pentru România și din rezultatele google.ro cu locația Suceava (noiembrie 2026).
// Fiecare pagină e generată la build în dist/<slug>/index.html (prerender.mjs).
// Textele folosesc doar informații confirmate pe pagina principală (diametre, timpi, zonă, mod de lucru)
// sau direct de proprietar (hotă, 26.12.2026: prin faianță, lărgirea găurilor, din interior și la etaj, montajul tubului sau al grilei).

export type LandingIcon = 'circle' | 'wind' | 'target' | 'droplets' | 'clock' | 'layers' | 'square' | 'hammer' | 'building'

export type Landing = {
  slug: string
  short: string
  title: string
  description: string
  // titlul mare, în formatul paginii principale („CAROTARE și TĂIERI BETON”): ['GAURĂ', 'pentru', 'HOTĂ']
  h1: [string, string, string]
  // titlu lung: literă puțin mai mică ('all' = pe orice ecran, 'narrow' = doar sub 375 px), ca să rămână pe 2 rânduri
  h1Small?: 'all' | 'narrow'
  lead: string
  pointsTitle: string
  points: { icon: LandingIcon; title: string; text: string }[]
  // pașii din „Cum lucrăm”, scriși pentru lucrarea asta; fără ei rămân cei de pe pagina principală
  steps?: { title: string; text: string }[]
  faqs: { question: string; answer: string }[]
}

const AREA = 'Lucrăm în Suceava, Botoșani, Rădăuți, Fălticeni, Vatra Dornei, Dorohoi și în localitățile din jur.'

const WHEN = {
  question: 'În cât timp puteți veni?',
  answer: `De obicei venim în 1–2 zile lucrătoare, iar la urgențe chiar în aceeași zi. La telefon (0758 663 415) răspundem 24/7. ${AREA}`,
}

const price = (what: string) => ({
  question: `Cât costă ${what}?`,
  answer: 'Prețul depinde de diametru, de grosimea peretelui și de material. Îți spunem prețul înainte să începem, iar evaluarea la fața locului e gratuită.',
})

const CLEAN = {
  icon: 'droplets' as const,
  title: 'Lucrăm curat',
  text: 'Acoperim mobila și podeaua, carotăm cu apă și o aspirăm pe loc. La final facem curat și luăm molozul cu noi.',
}

const PRECISE = {
  icon: 'target' as const,
  title: 'Exact unde trebuie',
  text: 'Măsurăm și marcăm poziția înainte să pornim mașina. Nu lucrăm „din ochi”.',
}

export const LANDINGS: Landing[] = [
  {
    slug: 'gaura-hota-suceava',
    short: 'Gaură pentru hotă',
    title: 'Gaură Hotă Suceava și Botoșani | Cu Carota, Fără Praf',
    description: 'Facem gaura pentru hotă cu carota, în beton, cărămidă sau BCA, fără praf în bucătărie. De obicei e gata în mai puțin de o oră. Suceava, Botoșani. ☎ 0758 663 415',
    h1: ['GAURĂ', 'pentru', 'HOTĂ'],
    lead: 'Facem gaura pentru tubul hotei cu carota, în beton, cărămidă sau BCA. Nu spargem peretele: gaura iese rotundă și curată, iar apa și praful le strângem pe loc. De obicei e gata în 30–60 de minute.',
    pointsTitle: 'Cum facem gaura pentru hotă',
    points: [
      { icon: 'circle', title: 'Pe măsura tubului', text: 'De obicei Ø 120 sau Ø 150 mm. Ai deja o gaură, dar e prea mică? O lărgim.' },
      { icon: 'layers', title: 'Și prin faianță', text: 'Bucătăria e deja gata? Găurim prin faianță și perete, cu margini curate.' },
      { icon: 'building', title: 'Din interior, și la etaj', text: 'Lucrăm din bucătărie, fără schelă afară, chiar și la etajele de sus.' },
      { icon: 'wind', title: 'Montăm tubul sau grila', text: 'După ce facem gaura, îți punem și tubul sau grila de afară, dacă ai nevoie.' },
    ],
    steps: [
      { title: 'Ne suni sau ne scrii pe WhatsApp', text: 'Spune-ne ce hotă ai și din ce e peretele. O poză din bucătărie ne ajută mult.' },
      { title: 'Afli prețul înainte să începem', text: 'Dacă e nevoie, venim să vedem peretele. Evaluarea e gratuită.' },
      { title: 'Venim în 1–2 zile lucrătoare', text: 'E urgent? Putem veni chiar în aceeași zi, în Suceava, Botoșani și împrejurimi.' },
      { title: 'Bucătăria rămâne curată', text: 'Acoperim mobila și podeaua, facem gaura, aspirăm și luăm molozul cu noi.' },
    ],
    faqs: [
      price('o gaură pentru hotă'),
      {
        question: 'Ce diametru are gaura pentru hotă?',
        answer: 'Diametrul îl alegem după tubul hotei, de obicei Ø 120 sau Ø 150 mm. Spune-ne ce hotă ai și venim cu carota potrivită.',
      },
      {
        question: 'Cât durează să faceți o gaură pentru hotă?',
        answer: 'O gaură obișnuită pentru hotă, într-un perete de 30–40 cm, durează între 30 și 60 de minute. Timpul depinde de grosimea peretelui și de material (beton, cărămidă sau BCA). Dacă sunt mai multe găuri sau lucrarea e mai complicată, durează mai mult.',
      },
      WHEN,
    ],
  },
  {
    slug: 'gaura-centrala-suceava',
    short: 'Gaură pentru centrala termică',
    title: 'Gaură Centrală Termică Suceava și Botoșani | Evacuare, Aerisire',
    description: 'Facem gaura pentru tubul de evacuare și aerisirea centralei termice, în beton, cărămidă sau BCA, exact unde trebuie. Suceava, Botoșani. ☎ 0758 663 415',
    h1: ['GAURĂ', 'pentru', 'CENTRALĂ'],
    h1Small: 'narrow',
    lead: 'Facem gaura pentru tubul de evacuare al centralei termice și gaura de aerisire, în beton, cărămidă sau BCA. Gaura iese rotundă, pe diametrul tubului, exact unde se montează centrala.',
    pointsTitle: 'Cum facem gaura pentru centrala termică',
    points: [
      { icon: 'circle', title: 'Pe diametrul tubului', text: 'Alegem carota după tubul de evacuare, ca să intre fix.' },
      { icon: 'wind', title: 'Și gaura de aerisire', text: 'Dacă e nevoie, o facem tot atunci.' },
      PRECISE,
      CLEAN,
    ],
    faqs: [
      {
        question: 'Ce diametru are gaura pentru centrala termică?',
        answer: 'Depinde de tubul centralei. Spune-ne modelul sau trimite-ne o poză cu tubul și alegem carota potrivită. Avem carote de la Ø 30 la Ø 600 mm.',
      },
      price('o gaură pentru centrală'),
      WHEN,
    ],
  },
  {
    slug: 'gaura-aer-conditionat-suceava',
    short: 'Gaură pentru aer condiționat',
    title: 'Gaură Aer Condiționat Suceava și Botoșani | Carotare Beton',
    description: 'Facem gaura pentru țevile și cablul aerului condiționat, prin perete de beton, cărămidă sau BCA, cu margini curate. Suceava, Botoșani. ☎ 0758 663 415',
    h1: ['GAURĂ', 'pentru', 'AER CONDIȚIONAT'],
    h1Small: 'all',
    lead: 'Facem gaura prin perete pentru țevile, cablul și scurgerea aerului condiționat, în beton, cărămidă sau BCA. Gaura iese rotundă, cu margini curate. Montezi aparate de aer condiționat? Sună-ne și facem gaura înainte de montaj.',
    pointsTitle: 'Cum facem gaura pentru aer condiționat',
    points: [
      { icon: 'circle', title: 'Loc pentru țevi și cablu', text: 'Alegem diametrul ca să treacă ușor țevile, cablul și furtunul de condens.' },
      { icon: 'target', title: 'Înclinată spre exterior', text: 'Dacă e nevoie, facem gaura ușor înclinată, ca apa de condens să curgă afară.' },
      { icon: 'layers', title: 'Orice perete', text: 'Beton, beton armat, cărămidă sau BCA. Putem carota și pereți mai groși de 1 metru.' },
      CLEAN,
    ],
    faqs: [
      {
        question: 'Ce diametru trebuie pentru aer condiționat?',
        answer: 'Depinde de aparat. Spune-ne modelul sau diametrul de care ai nevoie și venim cu carota potrivită.',
      },
      price('o gaură pentru aer condiționat'),
      WHEN,
    ],
  },
  {
    slug: 'gauri-beton-suceava',
    short: 'Găuri în beton cu carota',
    title: 'Găuri în Beton cu Carota Suceava și Botoșani | Ø 30–600 mm',
    description: 'Facem găuri rotunde în beton și beton armat cu carota, de la Ø 30 la Ø 600 mm. Curat, fără ciocan. Suceava și Botoșani. ☎ 0758 663 415',
    h1: ['GĂURI', 'în', 'BETON'],
    lead: 'Facem găuri rotunde în beton și beton armat, de la Ø 30 la Ø 600 mm, cu mașini profesionale de carotat. Fără ciocan și fără spărturi, în pereți și planșee.',
    pointsTitle: 'Ce găuri facem în beton',
    points: [
      { icon: 'circle', title: 'De la Ø 30 la Ø 600 mm', text: 'Găuri mici pentru țevi și cabluri, dar și găuri mari pentru ventilații și tubulaturi.' },
      { icon: 'layers', title: 'Beton armat, pereți groși', text: 'Trecem prin beton armat și prin pereți mai groși de 1 metru. Lucrăm și în cărămidă, BCA, piatră și asfalt.' },
      PRECISE,
      CLEAN,
    ],
    faqs: [
      {
        question: 'Până la ce dimensiune puteți face găuri?',
        answer: 'Facem găuri de la Ø 30 mm până la Ø 600 mm. Avem carote profesionale pentru toate aceste diametre.',
      },
      {
        question: 'Pe ce materiale lucrați și cât de gros poate fi peretele?',
        answer: 'Lucrăm în beton (inclusiv beton armat), cărămidă, BCA, piatră și asfalt. Putem carota și pereți mai groși de 1 metru.',
      },
      price('o gaură în beton'),
    ],
  },
  {
    slug: 'taiere-beton-suceava',
    short: 'Tăiere beton',
    title: 'Tăiere Beton Armat Suceava și Botoșani | Pereți, Planșee',
    description: 'Tăiem beton și beton armat cu disc diamantat: deschideri pentru uși și ferestre, planșee, demolări controlate. Suceava și Botoșani. ☎ 0758 663 415',
    h1: ['TĂIERI', 'în', 'BETON'],
    lead: 'Tăiem pereți și planșee din beton și beton armat, cu disc diamantat: uși, ferestre, goluri pentru scări sau lift. Lucrăm precis și fără vibrații, ca să nu slăbim structura.',
    pointsTitle: 'Ce tăiem în beton',
    points: [
      { icon: 'square', title: 'Pereți și deschideri', text: 'Uși și ferestre în pereți din beton, cărămidă sau BCA, inclusiv în pereți portanți.' },
      { icon: 'layers', title: 'Planșee', text: 'Goluri pentru scări, lifturi sau alte modificări de structură, în orice grosime.' },
      { icon: 'hammer', title: 'Demolări controlate', text: 'Balcoane, console și alte elemente din beton, fără să afectăm restul clădirii.' },
      { icon: 'droplets', title: 'Curat la final', text: 'Acoperim zona și mobilierul, iar la final facem curat și luăm tot molozul cu noi.' },
    ],
    faqs: [
      {
        question: 'Cât costă tăierea betonului?',
        answer: 'Prețul depinde de grosimea și materialul peretelui sau al planșeului și de lungimea tăieturii. Îți spunem prețul înainte să începem, iar evaluarea la fața locului e gratuită.',
      },
      {
        question: 'Puteți tăia și beton armat?',
        answer: 'Da. Tăiem beton simplu și beton armat cu disc diamantat, inclusiv pereți portanți. Lucrăm atent, ca să nu slăbim structura.',
      },
      WHEN,
    ],
  },
  {
    slug: 'carotare-botosani',
    short: 'Carotare în Botoșani',
    title: 'Carotare Beton Botoșani | Găuri Hotă, Centrală, Tăieri Beton',
    description: 'Carotare și tăieri beton în Botoșani și Dorohoi: găuri pentru hotă, centrală și instalații, de la Ø 30 la Ø 600 mm. Evaluare gratuită. ☎ 0758 663 415',
    h1: ['CAROTARE', 'în', 'BOTOȘANI'],
    lead: 'Venim în Botoșani, Dorohoi și în tot județul pentru găuri și tăieri în beton: găuri pentru hotă, centrală sau aer condiționat (Ø 30–600 mm), deschideri pentru uși și demolări controlate.',
    pointsTitle: 'Ce facem în Botoșani',
    points: [
      { icon: 'circle', title: 'Găuri pentru hotă și centrală', text: 'Pentru hotă, tubul centralei, aerisire sau aer condiționat, cu margini curate.' },
      { icon: 'layers', title: 'Găuri în beton armat', text: 'De la Ø 30 la Ø 600 mm, inclusiv prin pereți mai groși de 1 metru.' },
      { icon: 'square', title: 'Tăieri și deschideri', text: 'Uși, ferestre, goluri în planșeu și demolări controlate, cu disc diamantat.' },
      { icon: 'clock', title: 'Venim în 1–2 zile', text: 'De obicei în 1–2 zile lucrătoare, iar la urgențe chiar în aceeași zi.' },
    ],
    faqs: [
      {
        question: 'Veniți și în Botoșani?',
        answer: 'Da. Lucrăm în Botoșani, Dorohoi și în localitățile din județ, la fel ca în Suceava. De obicei venim în 1–2 zile lucrătoare, iar la urgențe chiar în aceeași zi.',
      },
      price('o carotare în Botoșani'),
      {
        question: 'Evaluarea la fața locului se plătește?',
        answer: 'Nu, evaluarea la fața locului e gratuită. Venim, ne uităm la lucrare și îți spunem prețul înainte să începem.',
      },
    ],
  },
]

export const findLanding = (slug: string) => LANDINGS.find(p => p.slug === slug)
