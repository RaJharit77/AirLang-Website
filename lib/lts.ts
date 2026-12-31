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

export const ltsExamples: LtsExample[] = [
  {
    id: "hello",
    level: "Simple",
    title: "Bonjour, Monde",
    description: "Affichage, interpolation et première boucle.",
    filename: "simple/hello.air",
    code: `import io

fun main()
    name = "Monde"
    output "Bonjour, {name} !"
    for i in 1..3
        output "Itération {i}"
    end
end

main()`,
  },
  {
    id: "variables",
    level: "Simple",
    title: "Variables et condition",
    description: "Types, affectation et lecture d’un if/else.",
    filename: "simple/variables.air",
    code: `import io

fun main()
    name: String = "AirLang"
    count: Int = 2
    count += 1
    active = true

    output "{name} : {count}"
    if active
        output "Syntaxe simple"
    else
        output "Syntaxe complexe"
    end
end

main()`,
  },
];
