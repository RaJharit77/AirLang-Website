export type LtsExampleLevel = "Simple" | "Moyen" | "Complexe" | "Annexe";

export type LtsExample = {
  id: string;
  level: LtsExampleLevel;
  title: string;
  description: string;
  filename: string;
  code: string;
};

export const ltsPolicy = [
  {
    title: "Compatibilité 1.x",
    description: "La syntaxe et le comportement des programmes valides restent stables.",
  },
  {
    title: "Versions épinglables",
    description: "Installez une release LTS précise avec gust install vX.Y.Z.",
  },
  {
    title: "Exemples vérifiés",
    description: "Les programmes simple, moyen, complexe et annexe sont testés dans le dépôt AirLang.",
  },
];

export const ltsExamples: LtsExample[] = [];
