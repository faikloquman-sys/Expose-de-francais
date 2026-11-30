export type StudentId = 1 | 2 | 3 | 4;

export interface StudentAssignment {
  id: StudentId;
  label: string;
  partTitle: string;
  slideRange: string;
  firstSlideIndex: number;
}

export interface SlideSummary {
  id: number;
  student: StudentId;
  section: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  exportBullets: string[];
}

export const PRESENTATION_META = {
  title: 'Le Mondial 2030 au Maroc',
  subtitle: 'Histoire, grands projets, avantages et risques',
  institution: 'EST C (École Supérieure de Technologie)',
  department: 'Génie mécanique · 1re année',
  supervisor: 'Encadré par Mme Fettal',
  academicYear: 'Année 2026–2027',
};

export const STUDENTS_PLAN: StudentAssignment[] = [
  {
    id: 1,
    label: 'Loquman Faik',
    partTitle: 'Introduction et histoire de la Coupe du monde',
    slideRange: 'Diapos 01 – 03',
    firstSlideIndex: 0,
  },
  {
    id: 2,
    label: 'Samir El Kaddioui',
    partTitle: 'Le projet 2030 et le rôle du Génie mécanique',
    slideRange: 'Diapos 04 – 06',
    firstSlideIndex: 3,
  },
  {
    id: 3,
    label: 'Erragragui Kamal',
    partTitle: 'Les avantages attendus : Tourisme, Emploi, Image et Sport',
    slideRange: 'Diapos 07 – 09',
    firstSlideIndex: 6,
  },
  {
    id: 4,
    label: 'Mohammed Yassin',
    partTitle: 'Les risques (Brésil 2014), Question ouverte et Conclusion',
    slideRange: 'Diapos 10 – 13',
    firstSlideIndex: 9,
  },
];

export const getStudentLabel = (id: StudentId): string =>
  STUDENTS_PLAN.find((s) => s.id === id)?.label ?? `Étudiant ${id}`;

export const SLIDES_DATA: SlideSummary[] = [
  {
    id: 1,
    student: 1,
    section: 'Introduction',
    titlePrefix: 'Le ',
    titleHighlight: 'Mondial 2030',
    titleSuffix: ' au Maroc',
    subtitle:
      'Histoire de la Coupe du monde, projets au Maroc, avantages espérés et risques à éviter.',
    exportBullets: [
      'EST C · Génie mécanique, 1re année · Année 2026–2027',
      'Encadré par Mme Fettal · Présenté par 4 étudiants',
      'Comprendre les grands projets et les effets du Mondial 2030 au Maroc',
    ],
  },
  {
    id: 2,
    student: 1,
    section: 'Plan',
    titlePrefix: 'Plan de la ',
    titleHighlight: 'présentation',
    subtitle:
      '4 parties simples, présentées par 4 étudiants.',
    exportBullets: [
      'Loquman Faik (Diapos 1–3) : Introduction et histoire de la Coupe du monde',
      'Samir El Kaddioui (Diapos 4–6) : Le projet 2030 et les travaux en Génie mécanique',
      'Erragragui Kamal (Diapos 7–9) : Les avantages attendus (Tourisme, Emploi, Image et Sport)',
      'Mohammed Yassin (Diapos 10–13) : Les problèmes possibles (Brésil 2014), Question ouverte et Conclusion',
    ],
  },
  {
    id: 3,
    student: 1,
    section: '01 · Histoire',
    titlePrefix: 'Des débuts à l’essor ',
    titleHighlight: 'mondial',
    subtitle:
      'Comment la Coupe du monde est passée de 13 équipes en 1930 à 48 équipes en 2026.',
    exportBullets: [
      'Avant 1930 : football aux Jeux olympiques (amateurs) · 1904 : création de la FIFA · 1930 : 1er Mondial en Uruguay (13 équipes)',
      'Télévision : 1re diffusion en 1954 (Suisse), puis couleur et satellite en 1970 (Mexique)',
      '1re fois en Afrique (2010), 1re fois dans le monde arabe (2022) et 48 équipes en 2026',
    ],
  },
  {
    id: 4,
    student: 2,
    section: '02 · Projet 2030',
    titlePrefix: '3 pays organisent le ',
    titleHighlight: 'Mondial',
    titleSuffix: ' 2030',
    subtitle:
      'Le Maroc, l’Espagne et le Portugal accueillent ensemble 48 équipes.',
    exportBullets: [
      '3 pays hôtes : le Maroc (Afrique), l’Espagne et le Portugal (Europe)',
      'Un grand tournoi à 48 équipes entre deux continents',
      'À noter : la ville de la finale n’est pas encore choisie officiellement',
    ],
  },
  {
    id: 5,
    student: 2,
    section: '02 · Grands travaux',
    titlePrefix: 'Les projets de ',
    titleHighlight: 'transport',
    titleSuffix: ' (2024–2030)',
    subtitle:
      'De grands travaux prévus pour relier les stades et les villes (chiffres à vérifier).',
    exportBullets: [
      '190 milliards de DH prévus entre 2024 et 2030',
      '430 km de lignes à grande vitesse (LGV) et 18 nouveaux trains TGV',
      '12 nouvelles gares prévues · Note : ce sont des prévisions à vérifier',
    ],
  },
  {
    id: 6,
    student: 2,
    section: '02 · Génie Mécanique',
    titlePrefix: 'Le rôle du ',
    titleHighlight: 'génie mécanique',
    subtitle:
      'Ce que nos études à l’EST apportent pour construire et entretenir ces projets.',
    exportBullets: [
      'Trains TGV : entretien des moteurs, des freins et des roues',
      'Stades : construction des grandes charpentes et toits en métal',
      'Énergie et confort : climatisation, ventilation et pompes d’eau',
    ],
  },
  {
    id: 7,
    student: 3,
    section: '03 · Avantages',
    titlePrefix: 'Plus de ',
    titleHighlight: 'touristes',
    titleSuffix: ' au Maroc',
    subtitle:
      'Le Mondial aide à attirer beaucoup plus de visiteurs étrangers.',
    exportBullets: [
      'Exemple · Allemagne 2006 : environ 2 millions de visiteurs étrangers',
      'Maroc en 2024 : 17,4 millions de touristes',
      'Objectif du Maroc en 2030 : atteindre 26 millions de touristes',
    ],
  },
  {
    id: 8,
    student: 3,
    section: '03 · Avantages',
    titlePrefix: 'Création d’',
    titleHighlight: 'emplois',
    subtitle:
      'De nouveaux postes de travail dans le bâtiment, le transport et l’accueil.',
    exportBullets: [
      'Exemple · Afrique du Sud 2010 : environ 130 000 emplois créés',
      'Bâtiment : construire les stades, les routes et les hôtels',
      'Transport et accueil : conduire les trains, gérer les gares et accueillir les touristes',
    ],
  },
  {
    id: 9,
    student: 3,
    section: '03 · Avantages',
    titlePrefix: 'Image du Maroc et ',
    titleHighlight: 'sport',
    subtitle:
      'Faire connaître le pays dans le monde et développer le football local.',
    exportBullets: [
      'Image du pays (ex. Qatar 2022 : connu partout) → Montrer « le vrai visage du Maroc »',
      'Sport (ex. Corée du Sud et Japon 2002 : stades encore utilisés par des clubs)',
      'Pour le Maroc : plus de terrains de foot et plus d’aide aux clubs',
    ],
  },
  {
    id: 10,
    student: 4,
    section: '04 · Risques (Brésil 2014)',
    titlePrefix: 'Coût élevé et ',
    titleHighlight: 'stades',
    titleSuffix: ' vides',
    subtitle:
      'Premier problème vu au Brésil en 2014 : les dépenses et les stades abandonnés.',
    exportBullets: [
      'Coût très élevé : risque d’augmenter la dette du pays',
      'Stades inutilisés après le tournoi : exemple de l’Arena da Amazônia au Brésil',
      'Entretien très cher chaque année pour des stades qui ne servent presque plus',
    ],
  },
  {
    id: 11,
    student: 4,
    section: '04 · Risques (Brésil 2014)',
    titlePrefix: 'Problèmes sociaux et ',
    titleHighlight: 'inégalités',
    subtitle:
      'Deuxième problème vu au Brésil en 2014 : la vie quotidienne des habitants.',
    exportBullets: [
      'Familles déplacées, loyers beaucoup plus chers et expulsions',
      'Moins d’argent pour l’école, la santé et le logement',
      'Résultat au Brésil : grandes manifestations de la population en 2013',
    ],
  },
  {
    id: 12,
    student: 4,
    section: '05 · Question ouverte',
    titlePrefix: 'Est-ce que le Maroc a fait un ',
    titleHighlight: 'bon choix',
    titleSuffix: ' ?',
    subtitle:
      'Une question ouverte pour réfléchir ensemble avant de conclure.',
    exportBullets: [
      'Question ouverte : Est-ce que le Maroc a fait un bon choix en coorganisant le Mondial 2030 avec l’Espagne et le Portugal ?',
      'Pour : de nouveaux trains LGV, des emplois (génie mécanique, BTP), 26 M de touristes visés et une meilleure image',
      'À surveiller : le budget, les dettes et les besoins de base (école, santé, logement)',
    ],
  },
  {
    id: 13,
    student: 4,
    section: 'Fin',
    titlePrefix: 'Merci pour votre ',
    titleHighlight: 'attention',
    subtitle: 'Fin de la présentation.',
    exportBullets: [
      'Merci pour votre attention',
      'EST C · Génie mécanique 1re année · Année 2026–2027',
      'Encadré par Mme Fettal · Loquman Faik, Samir El Kaddioui, Erragragui Kamal et Mohammed Yassin',
    ],
  },
];
