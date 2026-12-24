export type GuideStep = {
  title: string;
  description: string;
  code?: string;
};

export type GuideChapter = {
  slug: string;
  number: number;
  title: string;
  summary: string;
  sourceUrl: string;
  steps: GuideStep[];
};

const repository = "https://github.com/RaJharit77/AirLang";

export const guideChapters: GuideChapter[] = [
  {
    slug: "demarrer",
    number: 1,
    title: "Démarrer",
    summary: "Installer AirLang, écrire et lancer votre premier programme.",
    sourceUrl: `${repository}/blob/main/docs/guide/01-demarrer.md`,
    steps: [
      {
        title: "Installer le compilateur",
        description: "Les prérequis sont Rust et gcc ou clang. Compilez ensuite la CLI et ajoutez-la au PATH.",
        code: `git clone https://github.com/RaJharit77/AirLang.git && cd AirLang
cd tools/air && cargo build --release && cd ../..
export PATH="$PWD/tools/air/target/release:$PATH"
air version`,
      },
      {
        title: "Écrire votre premier programme",
        description: "Créez bonjour.air. Les blocs se terminent par end et les commentaires commencent par #.",
        code: `nom = "Monde"
print("Bonjour, {nom} !")

for i in 1..3
    print("Itération {i}")
end`,
      },
      {
        title: "Lancer le programme",
        description: "La commande air run compile et exécute directement le fichier.",
        code: `air run bonjour.air`,
      },
    ],
  },
  {
    slug: "variables-et-types",
    number: 2,
    title: "Variables et types",
    summary: "Créer des variables inférées ou typées et utiliser les types de base.",
    sourceUrl: `${repository}/blob/main/docs/guide/02-variables-et-types.md`,
    steps: [
      {
        title: "Déclarer une variable",
        description: "Le type est inféré. Utilisez : pour annoncer un type et const pour une valeur non modifiable.",
        code: `nom = "Ada"
age = 36
taille = 1.68
majeur = true

age: Int = 36
const LIMITE = 10`,
      },
      {
        title: "Connaître les types de base",
        description: "Int pour les entiers, Float pour les décimaux, Bool pour les booléens et String pour le texte UTF-8.",
      },
      {
        title: "Interpoler et convertir",
        description: "Utilisez l’interpolation pour combiner texte et valeurs. float() permet une division décimale.",
        code: `print("nom={nom} age={age}")
print(7 / 2)
print(float(7) / 2)`,
      },
    ],
  },
  {
    slug: "conditions-et-boucles",
    number: 3,
    title: "Conditions et boucles",
    summary: "Contrôler le flux avec if, unless, for, while et match.",
    sourceUrl: `${repository}/blob/main/docs/guide/03-conditions-et-boucles.md`,
    steps: [
      {
        title: "Écrire une condition",
        description: "Chaque bloc se termine par end. else if et else permettent de couvrir plusieurs cas.",
        code: `note = 14
if note >= 16
    print("très bien")
else if note >= 10
    print("admis")
else
    print("insuffisant")
end`,
      },
      {
        title: "Parcourir avec for",
        description: "for parcourt une liste, un intervalle ou les caractères d’une chaîne.",
        code: `for i in 1..4
    print("tour {i}")
end

fruits = ["pomme", "poire"]
for fruit in fruits
    print("- {fruit}")
end`,
      },
      {
        title: "Utiliser unless",
        description: "unless exécute son bloc lorsque la condition est fausse.",
        code: `solde = 0
unless solde > 0
    print("compte vide")
end`,
      },
    ],
  },
  {
    slug: "fonctions",
    number: 4,
    title: "Fonctions",
    summary: "Déclarer des fonctions, utiliser des valeurs par défaut et créer des fermetures.",
    sourceUrl: `${repository}/blob/main/docs/guide/04-fonctions.md`,
    steps: [
      {
        title: "Déclarer une fonction",
        description: "Les paramètres annoncent leur type et -> Type donne le type de retour.",
        code: `fun aire_carre(cote: Float) -> Float
    return cote * cote
end

print(aire_carre(2.5))`,
      },
      {
        title: "Utiliser des arguments nommés",
        description: "Un paramètre peut avoir une valeur par défaut et les arguments peuvent être nommés à l’appel.",
        code: `fun saluer(nom: String, ponctuation: String = "!") -> String
    return "Salut {nom}{ponctuation}"
end

print(saluer("Ada"))
print(saluer("Ada", ponctuation: " ?"))`,
      },
      {
        title: "Manipuler des fonctions",
        description: "Les fonctions sont des valeurs. Une fermeture capture son contexte avec fun et =>.",
        code: `fun make_adder(n: Int) -> Fun[Int, Int]
    return fun(x: Int) => x + n
end

add5 = make_adder(5)
print(add5(10))`,
      },
    ],
  },
  {
    slug: "collections",
    number: 5,
    title: "Listes, maps et chaînes",
    summary: "Manipuler des collections typées et les méthodes de chaînes.",
    sourceUrl: `${repository}/blob/main/docs/guide/05-collections.md`,
    steps: [
      {
        title: "Créer une liste typée",
        description: "List[T] impose un type unique à tous les éléments, vérifié à la compilation.",
        code: `courses: List[String] = ["pain", "lait"]
nombres: List[Int] = [3, 1, 2]

courses.append("œufs")
nombres.append(9)`,
      },
      {
        title: "Parcourir et transformer",
        description: "Parcourez une liste avec son indice, puis utilisez les méthodes de transformation.",
        code: `notes: List[Int] = [12, 15, 9]
for i, note in notes
    print("note {i + 1} : {note}")
end

print(nombres.sort())
print(["a", "b", "c"].join("-"))`,
      },
      {
        title: "Connaître les méthodes",
        description: "append, pop, length, first, last, contains, index_of, sort, reverse et join sont disponibles.",
      },
    ],
  },
  {
    slug: "optionnels",
    number: 6,
    title: "Optionnels",
    summary: "Représenter une absence de valeur avec T? sans plantage.",
    sourceUrl: `${repository}/blob/main/docs/guide/06-optionnels.md`,
    steps: [
      {
        title: "Déclarer un optionnel",
        description: "T? se lit « un T, ou rien ». La valeur null est visible dans le type.",
        code: `x: Int? = null
print(x)
print(x == null)
x = 5
print(x)`,
      },
      {
        title: "Tester avant d’utiliser",
        description: "Le compilateur suit les tests et refuse d’utiliser une valeur optionnelle non vérifiée.",
        code: `mot = "123"
nombre = mot.to_int()
if nombre == null
    print("pas un nombre")
else
    print("le double est {nombre * 2}")
end`,
      },
      {
        title: "Sortir anticipativement",
        description: "Après un test ou un return, le compilateur sait que la valeur existe et peut l’utiliser.",
      },
    ],
  },
  {
    slug: "erreurs",
    number: 7,
    title: "Erreurs",
    summary: "Gérer les échecs avec Result, match, try/catch et l’opérateur ?.",
    sourceUrl: `${repository}/blob/main/docs/guide/07-erreurs.md`,
    steps: [
      {
        title: "Renvoyer un Result",
        description: "Une fonction qui peut échouer renvoie Ok(valeur) ou Err(message).",
        code: `fun diviser(a: Int, b: Int) -> Result[Int]
    if b == 0
        return Err("division par zéro")
    end
    return Ok(a / b)
end`,
      },
      {
        title: "Traiter Ok et Err",
        description: "match décompose les deux cas et le compilateur exige les deux branches.",
        code: `match diviser(10, 0)
    Ok(v) => print("résultat : {v}")
    Err(m) => print("échec : {m}")
end`,
      },
      {
        title: "Propager avec ?",
        description: "Dans une fonction qui renvoie Result, expr? propage l’erreur ou donne la valeur.",
      },
    ],
  },
  {
    slug: "blueprints-et-traits",
    number: 8,
    title: "Blueprints et traits",
    summary: "Déclarer des objets, hériter et implémenter des contrats.",
    sourceUrl: `${repository}/blob/main/docs/guide/08-blueprints-et-traits.md`,
    steps: [
      {
        title: "Définir un blueprint",
        description: "Un blueprint décrit des champs et des méthodes. Créez une instance avec Nom.new.",
        code: `blueprint Compte
    titulaire: String
    solde: Float = 0.0

    fun deposer(montant: Float)
        solde += montant
    end
end

compte = Compte.new(titulaire: "Ada")
compte.deposer(100.0)`,
      },
      {
        title: "Hériter avec extends",
        description: "Un blueprint enfant hérite des champs et méthodes et peut redéfinir les méthodes.",
        code: `blueprint CompteEpargne extends Compte`,
      },
      {
        title: "Implémenter un trait",
        description: "Utilisez implements pour respecter un contrat. Le dispatch dynamique appelle la méthode de la classe réelle.",
      },
    ],
  },
  {
    slug: "modules",
    number: 9,
    title: "Modules",
    summary: "Importer la bibliothèque standard et exporter vos propres modules.",
    sourceUrl: `${repository}/blob/main/docs/guide/09-modules.md`,
    steps: [
      {
        title: "Importer la bibliothèque standard",
        description: "Les modules io, math, string et list sont livrés avec le langage.",
        code: `import io
import math
import string
import list

print(math.sqrt(16.0))
print(string.pad_left("7", 3, "0"))
print(list.sum([1, 2, 3]))`,
      },
      {
        title: "Manipuler des fichiers",
        description: "Le module io permet d’écrire, lire, vérifier et supprimer des fichiers.",
        code: `import io

io.write("notes.txt", "bonjour")
print(io.exists("notes.txt"))
contenu = io.read("notes.txt")
io.delete("notes.txt")`,
      },
      {
        title: "Exporter votre module",
        description: "Dans vos fichiers .air, seul ce qui est précédé de export est visible de l’extérieur.",
      },
    ],
  },
  {
    slug: "tests-et-outils",
    number: 10,
    title: "Tests et outils",
    summary: "Écrire des tests et utiliser air test, air fmt et air build.",
    sourceUrl: `${repository}/blob/main/docs/guide/10-tests-et-outils.md`,
    steps: [
      {
        title: "Écrire un test",
        description: "Un test est une fonction dont le nom commence par test_. assert et assert_eq suffisent.",
        code: `fun test_addition()
    assert_eq(2 + 2, 4)
end

fun test_chaine()
    assert("abc".upper() == "ABC", "upper doit donner ABC")
end`,
      },
      {
        title: "Lancer les tests",
        description: "air test exécute un fichier ou découvre les tests d’un dossier.",
        code: `air test test_mon_module.air`,
      },
      {
        title: "Formater et compiler",
        description: "air fmt uniformise le style et air build produit un binaire natif.",
        code: `air fmt examples/
air fmt --check examples/
air build bonjour.air -o programme`,
      },
    ],
  },
];

export function getGuideChapter(slug: string) {
  return guideChapters.find((chapter) => chapter.slug === slug);
}
