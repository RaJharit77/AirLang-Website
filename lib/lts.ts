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
  {
    id: "calculator",
    level: "Moyen",
    title: "Calculateur et erreurs",
    description: "Fonctions, Result, match et module math.",
    filename: "medium/calculator.air",
    code: `import io
import math

fun divide(a: Float, b: Float) -> Result[Float]
    if b == 0.0
        return Err("Division par zéro")
    end
    return Ok(a / b)
end

fun main()
    match divide(10.0, 2.0)
        Ok(value) => output "10 / 2 = {value}"
        Err(message) => output message
    end
    match divide(1.0, 0.0)
        Ok(value) => output value
        Err(message) => output message
    end
    output "racine de 9 = {math.sqrt(9.0)}"
end

main()`,
  },
  {
    id: "inventory",
    level: "Moyen",
    title: "Inventaire",
    description: "Blueprint, liste et calcul d’un total.",
    filename: "medium/inventory.air",
    code: `import io

blueprint Product
    name: String
    price: Float

    fun total(quantity: Int) -> Float
        return price * float(quantity)
    end
end

fun main()
    products: List[Product] = [
        Product.new(name: "Cahier", price: 2.5),
        Product.new(name: "Stylo", price: 1.25),
    ]
    total = 0.0
    for product in products
        line = product.total(2)
        total += line
        output "{product.name} × 2 : {line}"
    end
    output "Total : {total}"
end

main()`,
  },
  {
    id: "report",
    level: "Complexe",
    title: "Rapport typé",
    description: "Trait, blueprints, héritage, liste et Result.",
    filename: "complex/report.air",
    code: `import io

trait Named
    fun label() -> String
    fun total(quantity: Int) -> Float
end

blueprint Product implements Named
    name: String
    price: Float

    fun label() -> String
        return name
    end

    fun total(quantity: Int) -> Float
        return price * float(quantity)
    end
end

blueprint PremiumProduct extends Product
    fun label() -> String
        return "Premium {name}"
    end
end

fun divide(a: Float, b: Float) -> Result[Float]
    if b == 0.0
        return Err("Division par zéro")
    end
    return Ok(a / b)
end

fun main()
    items: List[Named] = [
        Product.new(name: "Livre", price: 10.0),
        PremiumProduct.new(name: "Clavier", price: 20.0),
    ]
    total = 0.0
    for item in items
        line = item.total(2)
        total += line
        output "{item.label()} × 2 : {line}"
    end
    output "Total : {total}"
    match divide(8.0, 2.0)
        Ok(value) => output "8 / 2 = {value}"
        Err(message) => output message
    end
end

main()`,
  },
  {
    id: "collections",
    level: "Annexe",
    title: "Collections",
    description: "Listes, jointure de chaînes et maps.",
    filename: "extra/collections.air",
    code: `import io

fun main()
    numbers = [3, 1, 2]
    numbers.append(4)
    output numbers.sort()

    words = ["air", "lang"]
    output words.join("-")

    ages = {"alice": 30}
    ages["bob"] = 25
    output ages.has("alice"), ages.has("zed"), len(ages)
end

main()`,
  },
  {
    id: "modules",
    level: "Annexe",
    title: "Modules",
    description: "Import de fichier et blueprint exporté.",
    filename: "extra/modules/main.air",
    code: `import io
import "./geometry"

fun main()
    output "Aire du cercle : {geometry.circle_area(2.0)}"
    box = geometry.Rectangle.new(width: 3, height: 4)
    output "Aire du rectangle : {box.area()}"
end

main()`,
  },
];
