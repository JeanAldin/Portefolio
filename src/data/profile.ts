import type {
  Education,
  Interest,
  PersonalTrait,
  Profile,
  Project,
 
  Training,
} from "@/types/profile";
import { SkillCategorys } from "@/types/skills";

export const profile: Profile = {
  firstName: "Jean Aldin",
  lastName: "ROJONDRIANARIVOLA",
  fullName: "ROJONDRIANARIVOLA Jean Aldin",
  title: "Développeur Full Stack",
  tagline:
    "Plus de 4 ans de pratique en développement web et mobile,animé par la passion de créer des solutions innovantes et performantes.",
 
  photoSrc: "/images/Rojo.JPG",
  contact: {
    email: "jeanaldinrojondrianarivola@gmail.com",
    phone: "(+261) 34 98 566 95",
    phoneHref: "tel:+261349856695",
    github: {
      url: "",
      display: "JeanAldin",
    },
    linkedin: {
      url: "",
      display: "jean aldin rojondrianarivola",
    },
  },
  yearsOfExperience: 4,
};
 


export const skillCategories: SkillCategorys[] = [
  {
    id: "frontend",
    label: "Frontend",
    indicator: "bar",
    items: [
      { name: "React.js", level: "maitrise-avancee" },
      { name: "Next.js", level: "maitrise-avancee" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    indicator: "bar",
    items: [
      { name: "Node.js", level: "maitrise-avancee" },
      { name: "NestJS", level: "maitrise-avancee" },
      { name: "Spring Boot", level: "maitrise" },
      { name: "ASP.NET Core", level: "maitrise" },
      { name: "Laravel", level: "maitrise" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    indicator: "bar",
    items: [
      { name: "Flutter", level: "pratique" },
      { name: "React Native", level: "pratique" },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    indicator: "bar",
    items: [
      { name: "Docker", level: "notions" },
      { name: "CI/CD", level: "notions" },
      { name: "GitHub", level: "maitrise" },
    ],
  },
  {
    id: "languages",
    label: "Langages",
    indicator: "bar",
    items: [
      { name: "JavaScript", level: "maitrise-avancee" },
      { name: "TypeScript", level: "maitrise-avancee" },
      { name: "Java", level: "pratique" },
      { name: "C#", level: "pratique" },
      { name: "Python", level: "pratique" },
      { name: "PHP", level: "pratique" },
      { name: "R", level: "notions" }, // à ajuster : absent du texte du CV
    ],
  },
  {
    id: "soft",
    label: "Langues",
    indicator: "dots",
    items: [
      { name: "Français", level: "maitrise" },
      { name: "Anglais technique", level: "pratique" },
    ],
  },
];

export const projects: Project[] = [

 {
    id: "biblo",
    title: "Plateforme de bibliothèque en ligne",
    period: "Septembre 2026",
    description: " Bibliothèque en ligne.",
    technologies: ["ASP.NET" , "PostgreSQL"],
    kind: "project",
    highlight: true,
  },

  {
    id: "geo-tasks",
    title: "Gestion de tâches géolocalisées",
    period: "Août 2026",
    description: "Application mobile de gestion de tâches avec géolocalisation.",
    technologies: ["Flutter", "NestJS", "PostgreSQL"],
    kind: "project",
    highlight: true,
  },
  {
    id: "delivery",
    title: "Plateforme de livraison temps réel",
    period: "Juillet 2026",
    description: "Suivi des commandes et livraisons en temps réel.",
    technologies: ["Spring Boot", "React", "PostgreSQL"],
    kind: "project",
    highlight: true,
  },
  {
    id: "fraud-energy",
    title: "Détection de fraudes énergétiques",
    period: "Juin 2026",
    description: "Système basé sur Random Forest pour la détection de fraudes.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    kind: "project",
  },
  {
    id: "satellite",
    title: "Classification d'images satellitaires",
    period: "Juin 2026",
    description:
      "Traitement Sentinel-2 et Landsat 8 (Random Forest et réseaux de neurones).",
    technologies: ["R", "QGIS"],
    kind: "project",
  },
  {
    id: "ecommerce-Livraison",
    title: "E-commerce  et Livraison",
    period: "Mars 2026",
    description: "application web d’e-commerce et application mobile .",
    technologies: ["ASP.NET ", "React", "PostgreSQL",".NET MAUI"],
    kind: "project",
  },
  {
    id: "ecommerce-mobile",
    title: "E-commerce mobile",
    period: "Décembre 2025",
    description: "Application mobile de vente en ligne.",
    technologies: ["Flutter", "Firebase"],
    kind: "project",
  },
  {
    id: "webmapping",
    title: "WebMapping immobilier géolocalisé",
    period: "Octobre 2025",
    description: "Visualisation cartographique de biens immobiliers.",
    technologies: ["NestJS", "Next.js", "PostgreSQL", "PostGIS"],
    kind: "project",
    highlight: true,
  },
  {
    id: "food",
    title: "vente de nourriture en ligne",
    period: "Juin 2025",
    description: "Application web de vente de nourriture en ligne.",
    technologies: ["ASP.NET", "Next.js" , "SQL Server"],
    kind: "project",
  },
  {
    id: "sneakers",
    title: "Vente de baskets en ligne",
    period: "Mai 2025",
    description: "Boutique en ligne de vente de baskets.",
    technologies: ["NestJS", "Next.js", "PostgreSQL"],
    kind: "project",
  },
  {
    id: "appliances",
    title: "Gestion vente d'électroménager",
    period: "Octobre 2024",
    description: "Application web de gestion commerciale.",
    technologies: ["ASP.NET", "React.js", "PostgreSQL"],
    kind: "project",
  },
  {
    id: "chu",
    title: "Plateforme CHU Tambohobe — Chirurgie",
    period: "Juillet – Septembre 2024",
    description:
      "Stage : digitalisation et gestion du service Chirurgie du CHU Fianarantsoa.",
    technologies: ["Next.js", "NestJS", "PostgreSQL"],
    kind: "internship",
    highlight: true,
  },
  {
    id: "clothes-delivery",
    title: "Vêtements en ligne & livraison mobile",
    period: "Juin 2024",
    description: "Site e-commerce et application mobile de livraison.",
    technologies: [
      "Spring Boot",
      "React (Vite)",
      "PostgreSQL",
      "React Native",
    ],
    kind: "project",
  },
  {
    id: "delivery-rn",
    title: "Application mobile de livraison",
    period: "Mai 2024",
    description: "Application de livraison cross-platform.",
    technologies: ["React Native"],
    kind: "project",
  },
  {
    id: "room-rental",
    title: "Gestion de location de salles",
    period: "Avril 2024",
    description: "Application web avec API GraphQL.",
    technologies: ["Node.js", "AngularJS", "CSS","GraphQL", "PostgreSQL"],
    kind: "project",
  },
  {
    id: "spat",
    title: "Facturation location salles — S.P.A.T",
    period: "Juillet – Août 2023",
    description:
      "Stage au Port Autonome de Toamasina : gestion et facturation P.A.C.T.",
    technologies: ["React.js", "CSS","Node.js", "MySQL"],
    kind: "internship",
  },
  {
    id: "emihack",
    title: "EMIHACK 2.0 — Suivi des ventes de vin",
    period: "Mars 2023",
    description: "Hackathon EMIT : application web de suivi commercial.",
    technologies: ["HTML", "CSS", "Bootstrap", "Leaflet", "MySQL", "JavaScript"],
    kind: "hackathon",
  },
];

export const trainings: Training[] = [
  {
    id: "Coursera-backend-ASP.Net",
    year: 2026,
    title: "Développement Backend avec ASP.Net ",
    provider: "Coursera",
    link:"https://coursera.org/verify/07PABWP4Z7YN"
  },
  {
    id: "oc-next",
    year: 2026,
    title: "Introduction au développement agile et à Scrum",
    provider: "Coursera",
    link:"https://coursera.org/verify/C9U4RO3AVX0X"
  },
  {
    id: "oc-next",
    year: 2026,
    title: "Développement Front-End avec React",
    provider: "Coursera",
    link:"https://coursera.org/verify/55SMGEV1XJE0"
  },
  {
    id: "oc-powerbi-dash",
    year: 2025,
    title: "Réalisation de Dashboards avec Power BI",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "oc-dax",
    year: 2025,
    title: "Utilisation de DAX dans Power BI",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "oc-ml",
    year: 2025,
    title: "Initiation au Machine Learning Engineering",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "udemy-react-ts",
    year: 2024,
    title: "React et TypeScript",
    provider: "Udemy",
    link:""
  },
  {
    id: "oc-nest",
    year: 2024,
    title: "Backend avec Node.js et NestJS",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "oc-spring",
    year: 2024,
    title: "Application Java avec Spring Boot",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "oc-symfony",
    year: 2023,
    title: "API REST avec Symfony",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "oc-js",
    year: 2023,
    title: "Programmation JavaScript",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "oc-js-dynamic",
    year: 2023,
    title: "Pages web dynamiques avec JavaScript",
    provider: "OpenClassrooms",
    link:""
  },
  {
    id: "cnela-en",
    year: 2023,
    title: "Formation en anglais",
    provider: "CNELA Toamasina",
    link:""
  },
];

export const education: Education[] = [
  {
    id: "master2",
    period: "2024 – 2026",
    institution:
      "EMIT — École de Management et d'Innovation Technologique, Université de Fianarantsoa",
    degree: "Master II professionnel en Informatique",
    status: "in_progress",
  },
  {
    id: "licence",
    period: "2021 – 2024",
    institution:
      "EMIT — Université de Fianarantsoa",
    degree: "Licence professionnelle",
    track: "DA2I (Développement d'Application Internet et Intranet)",
    status: "completed",
  },
  {
    id: "bac",
    period: "2021",
    institution: "Lycée privé Stella Maris, Toamasina",
    degree: "Baccalauréat, série D",
    status: "completed",
  },
];

export const personalTraits: PersonalTrait[] = [
  { id: "1", text: "Bon sens du relationnel, d'anticipation et d'initiative" },
  { id: "2", text: "Collaboratif, rigoureux, travail en équipe" },
  { id: "3", text: "Sérieux et organisé" },
  { id: "4", text: "Curieux et en apprentissage continu" },
];

export const interests: Interest[] = [
  { id: "sport", text: "Football et jogging" },
  { id: "games", text: "Échecs et poker en ligne" },
];

 
export function getAllTechnologies(items: Project[]): string[] {
  const set = new Set<string>();
  for (const p of items) {
    for (const t of p.technologies) {
      set.add(t);
    }
  }
  return [...set].sort((a, b) => a.localeCompare(b, "fr"));
}
