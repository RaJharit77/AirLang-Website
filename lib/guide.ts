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

export const guideChapters: GuideChapter[] = [
  {
    "slug": "demarrer",
    "number": 1,
    "title": "Démarrer",
    "summary": "installer AirLang, lancer son premier programme",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/01-demarrer.md",
    "steps": [
      {
        "title": "Installer",
        "description": "Installez wind avec Rust, puis installez le SDK AirLang. gcc ou clang sera nécessaire uniquement pour compiler vos programmes.",
        "code": "cargo install --git https://github.com/RaJharit77/AirLang wind\nwind install\nwind doctor\n\nair version\n# air 2.12.0"
      },
      {
        "title": "Votre premier programme",
        "description": "Créez un fichier bonjour.air :",
        "code": "nom = \"Monde\"\noutput \"Bonjour, {nom} !\"\n\nfor i in 1..3\n    output \"Itération {i}\"\nend\n\nair run bonjour.air"
      },
      {
        "title": "Les commandes",
        "description": ": Commande : Rôle : : air run fichier.air : compile et exécute directement : : air build fichier.air -o programme : produit un binaire natif autonome : : air check fichier.air : vérifie le programme sans le compiler (idéal dans un éditeur) : : air emit-c fichier.air : affiche le code C généré (par curiosité ou débogage) : : air test dossier/ : lance les tests intégrés (chapitre 10) : : air fmt fi…"
      },
      {
        "title": "À retenir",
        "description": "air run pour essayer, air build pour distribuer, air check pour vérifier. Un programme AirLang est une suite d'instructions : pas de cérémonie, le premier programme tient en deux lignes. Prochain chapitre : variables et types."
      }
    ]
  },
  {
    "slug": "variables-et-types",
    "number": 2,
    "title": "Variables et types",
    "summary": "=, const, Int / Float / Bool / String, interpolation",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/02-variables-et-types.md",
    "steps": [
      {
        "title": "Créer une variable",
        "description": "x = valeur crée une variable : le type est inféré, vous n'avez rien à annoncer.",
        "code": "nom = \"Ada\"          # String\nage = 36             # Int\ntaille = 1.68        # Float\nmajeur = true        # Bool\noutput \"nom={nom} age={age} taille={taille} majeur={majeur}\"\n\nage: Int = 36\nprix: Float = 9.99\noutput age, prix\n\nconst LIMITE = 10\noutput LIMITE"
      },
      {
        "title": "Les types de base",
        "description": ": Type : Contient : Exemple : : Int : entiers 64 bits : 42, -7 : : Float : nombres décimaux : 3.14, -0.5 : : Bool : vrai ou faux : true, false : : String : texte UTF-8 : \"salut\" : Un littéral avec un point est un Float, sans point un Int. Int / Int est une division entière (comme en C) : utilisez float(x) pour une division décimale.",
        "code": "output 7 / 2\noutput 7 % 2\noutput 7 / 2.0\noutput float(7) / 2"
      },
      {
        "title": "L'interpolation : écrire du texte et des valeurs",
        "description": "Dans une chaîne, {expression} est remplacé par la valeur de l'expression. C'est la façon de construire du texte — AirLang refuse \"texte\" + nombre pour vous éviter les surprises.",
        "code": "article = \"café\"\nprix = 2.5\nquantite = 3\ntotal = prix * quantite\noutput \"3 café(s) à 2.5 = {total}\"\noutput \"demain : {article} x{quantite + 1}\"\noutput \"accolade littérale : \\{comme ceci\\}\""
      },
      {
        "title": "Opérateurs",
        "description": "Arithmétiques : + - * / %, et les formes composées += -= *= /=. Comparaisons : == != = — elles fonctionnent aussi entre String (ordre alphabétique). Logiques : and, or, not.",
        "code": "score = 0\nscore += 10\nscore *= 2\noutput score, score > 15, score >= 20 and score < 100, not (score == 20)\noutput \"abc\" < \"abd\""
      },
      {
        "title": "Conversions explicites",
        "description": ": Besoin : Fonction : : String -> Int : \"42\".to_int() — renvoie un Int? (chapitre 6) : : String -> Float : \"3.5\".to_float() — renvoie un Float? : : Int -> Float : float(x) : : valeur -> String : str(valeur) :"
      },
      {
        "title": "À retenir",
        "description": "x = valeur suffit ; x: Type = valeur documente ; const fige. Int / Int divise en entier ; mélanger Int et Float dans un calcul est permis. Tout texte se construit par interpolation \"{...}\", jamais par \"...\" + nombre. Prochain chapitre : conditions et boucles."
      }
    ]
  },
  {
    "slug": "conditions-et-boucles",
    "number": 3,
    "title": "Conditions et boucles",
    "summary": "if / unless / while / for, match, break / continue",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/03-conditions-et-boucles.md",
    "steps": [
      {
        "title": "if / else if / else",
        "description": "Chaque bloc se termine par end — pas d'accolades, l'indentation est là pour vous lire.",
        "code": "note = 14\nif note >= 16\n    output \"très bien\"\nelse if note >= 10\n    output \"admis\"\nelse\n    output \"insuffisant\"\nend\n\nsolde = 0\nunless solde > 0\n    output \"compte vide\"\nend\n\nmoyenne = 11.5\nmention = if moyenne >= 10 then \"admis\" else \"refusé\" end\noutput mention"
      },
      {
        "title": "for : parcourir",
        "description": "for parcourt une liste, un intervalle a..b (b exclu) ou les caractères d'une chaîne.",
        "code": "for i in 1..4\n    output \"tour {i}\"\nend\n\nfruits = [\"pomme\", \"poire\"]\nfor fruit in fruits\n    output \"- {fruit}\"\nend\n\nfor i, fruit in fruits\n    output \"{i}. {fruit}\"\nend\n\nfor lettre in \"abc\"\n    output lettre\nend"
      },
      {
        "title": "while",
        "description": "break sort de la boucle, continue passe à l'itération suivante — dans for comme dans while.",
        "code": "compteur = 3\nwhile compteur > 0\n    output \"décompte {compteur}\"\n    compteur -= 1\nend\n\ntotal = 0\nfor i in 1..100\n    if i % 2 == 0\n        continue\n    end\n    if total > 20\n        break\n    end\n    total += i\nend\noutput total"
      },
      {
        "title": "match : choisir selon une valeur",
        "description": "match compare une valeur à des motifs ; _ est le cas par défaut. C'est aussi une expression : chaque bras peut donner une valeur.",
        "code": "commande = \"stop\"\nmatch commande\n    \"go\" => echo(\"on avance\")\n    \"stop\" => echo(\"on s'arrête\")\n    _ => echo(\"commande inconnue\")\nend\n\nnombre = 42\ncategorie = match nombre\n    0 => \"nul\"\n    42 => \"réponse à tout\"\n    _ => \"quelconque\"\nend\noutput categorie"
      },
      {
        "title": "À retenir",
        "description": "Les blocs se terminent par end ; unless = « si pas » ; if … then … else … end pour une valeur. a..b exclut b ; for i, v in liste donne aussi l'indice. match remplace les longues chaînes de else if sur une même valeur. Prochain chapitre : fonctions."
      }
    ]
  },
  {
    "slug": "fonctions",
    "number": 4,
    "title": "Fonctions",
    "summary": "paramètres, valeurs de retour, fermetures, map / filter / reduce",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/04-fonctions.md",
    "steps": [
      {
        "title": "Déclarer et appeler",
        "description": "Les paramètres annoncent leur type ; -> Type donne le type de retour (absent = la fonction ne renvoie rien). Les blocs se terminent par end, comme partout.",
        "code": "fun aire_carre(cote: Float) -> Float\n    return cote * cote\nend\n\nfun afficher_titre(texte: String)\n    output \"=== {texte} ===\"\nend\n\noutput aire_carre(2.5)\nafficher_titre(\"AirLang\")"
      },
      {
        "title": "Valeurs par défaut et arguments nommés",
        "description": "Un paramètre peut avoir une valeur par défaut ; à l'appel, on peut nommer les arguments dans n'importe quel ordre — c'est plus lisible qu'une liste de valeurs mystères.",
        "code": "fun saluer(nom: String, ponctuation: String = \"!\") -> String\n    return \"Salut {nom}{ponctuation}\"\nend\n\noutput saluer(\"Ada\")\noutput saluer(\"Ada\", ponctuation: \" ?\")"
      },
      {
        "title": "Les fonctions sont des valeurs",
        "description": "Une fonction se stocke dans une variable, se passe en argument, se renvoie. Son type s'écrit Fun[TypeParametres..., TypeRetour].",
        "code": "fun make_adder(n: Int) -> Fun[Int, Int]\n    return fun(x: Int) => x + n\nend\n\nadd5 = make_adder(5)\noutput add5(10)"
      },
      {
        "title": "Fonctions anonymes et fermetures",
        "description": "fun(x) => expression crée une fonction d'une expression. C'est une fermeture : elle capture les variables autour d'elle par valeur, au moment de sa création.",
        "code": "facteur = 3\nmultiplier = fun(x: Int) => x * facteur\noutput multiplier(7)"
      },
      {
        "title": "Fonctions imbriquées",
        "description": "Une fun déclarée dans une fonction est locale et peut être récursive :",
        "code": "fun total_avec_fact(n: Int) -> Int\n    fun fact(k: Int) -> Int\n        if k <= 1\n            return 1\n        end\n        return k * fact(k - 1)\n    end\n    return fact(n)\nend\n\noutput total_avec_fact(5)"
      },
      {
        "title": "map, filter, reduce — et leurs amis",
        "description": "Les listes proposent les opérateurs fonctionnels classiques :",
        "code": "nombres = [1, 2, 3, 4, 5]\noutput nombres.map(fun(x) => x * x)\noutput nombres.filter(fun(x) => x % 2 == 0)\noutput nombres.reduce(0, fun(acc, x) => acc + x)\nnombres.each(fun(x) => echo(\"x={x}\"))\noutput nombres.any(fun(x) => x > 4), nombres.all(fun(x) => x > 0)"
      },
      {
        "title": "À retenir",
        "description": "fun nom(param: Type, ...) -> Type ; -> Type facultatif si la fonction ne renvoie rien. Valeurs par défaut + arguments nommés rendent les appels lisibles. fun(x) => expression : une fonction courte, qui capture par valeur. Prochain chapitre : listes, maps et chaînes."
      }
    ]
  },
  {
    "slug": "collections",
    "number": 5,
    "title": "Listes, maps et chaînes",
    "summary": "List[T], Map[String, T], méthodes de chaînes",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/05-collections.md",
    "steps": [
      {
        "title": "List[T] : la liste typée",
        "description": "Une liste contient des valeurs d'un seul type, vérifié à la compilation : mélanger [1, \"a\"] est refusé avant même l'exécution.",
        "code": "courses: List[String] = [\"pain\", \"lait\"]\nnombres: List[Int] = [3, 1, 2]\n\ncourses.append(\"œufs\")\nnombres.append(9)\n\noutput courses\noutput nombres.length(), nombres[0], nombres.first(), nombres.last()\noutput nombres.contains(9), nombres.index_of(1)\n\nnotes: List[Int] = [12, 15, 9]\nfor i, note in notes\n    output \"note {i + 1} : {note}\"\nend\n\nnombres: List[Int] = [3, 1, 2]\noutput nombres.sort()\noutput nombres.reverse()\noutput [\"a\", \"b\", \"c\"].join(\"-\")"
      },
      {
        "title": "Map[String, T] : le dictionnaire",
        "description": "Les clés sont des String, les valeurs d'un seul type T.",
        "code": "ages: Map[String, Int] = {\"ada\": 36, \"alan\": 41}\nages[\"grace\"] = 45\n\noutput ages[\"ada\"], ages.length()\noutput ages.has(\"alan\"), ages.has(\"zoe\")\noutput ages.get_or(\"zoe\", 0)\noutput ages.keys(), ages.values()\n\nages: Map[String, Int] = {\"ada\": 36, \"alan\": 41}\nfor nom in ages.keys()\n    output \"{nom} a {ages[nom]} ans\"\nend"
      },
      {
        "title": "Les chaînes : tout un arsenal",
        "description": "Les chaînes sont des objets à part entière, avec leurs méthodes — enchaînables :",
        "code": "titre = \"  AirLang  \"\noutput titre.trim().upper()\noutput titre.trim().length()\noutput \"a,b,c\".split(\",\").length()\noutput \"AirLang\".slice(0, 3)\noutput \"AirLang\".contains(\"Lang\"), \"AirLang\".starts_with(\"Air\")\noutput \"bonjour\".replace(\"bon\", \"salut\")\noutput \"2024-06-15\".split(\"-\")\n\nnombre = \"42\".to_int()\nif nombre != null\n    output nombre + 1\nend\noutput \"abc\".to_int()"
      },
      {
        "title": "À retenir",
        "description": "List[T] et Map[String, T] sont typés : les erreurs de contenu sont attrapées à la compilation. sort et reverse ne modifient pas la liste : ils en renvoient une nouvelle. get_or et to_int() renvoient des valeurs sûres plutôt que de planter. Prochain chapitre : optionnels."
      }
    ]
  },
  {
    "slug": "optionnels",
    "number": 6,
    "title": "Optionnels",
    "summary": "T? et null, sans jamais craindre le « null pointer »",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/06-optionnels.md",
    "steps": [
      {
        "title": "Le problème que ça règle",
        "description": "Dans beaucoup de langages, « pas de valeur » est représenté par une valeur spéciale qui se faufile partout et plante le programme à un endroit sans rapport. AirLang rend le « pas de valeur » visible dans le type : T? se lit « un T, ou rien ».",
        "code": "x: Int? = null\noutput x\noutput x == null\nx = 5\noutput x"
      },
      {
        "title": "La règle d'or : tester avant d'utiliser",
        "description": "Utiliser un optionnel sans test est une erreur de compilation, avec l'aide qu'il faut :",
        "code": "mot = \"123\"\nnombre = mot.to_int()\nif nombre == null\n    output \"pas un nombre\"\nelse\n    output \"le double est {nombre * 2}\"\nend\n\nfun double_si_nombre(mot: String) -> Int\n    nombre = mot.to_int()\n    if nombre == null\n        return 0\n    end\n    return nombre * 2\nend\n\noutput double_si_nombre(\"21\"), double_si_nombre(\"zz\")"
      },
      {
        "title": "Écrire une fonction qui peut ne rien trouver",
        "description": "Le type de retour T? annonce honnêtement l'échec possible :",
        "code": "fun trouver(liste: List[Int], cible: Int) -> Int?\n    for i, v in liste\n        if v == cible\n            return i\n        end\n    end\n    return null\nend\n\nposition = trouver([4, 8, 15], 8)\nif position != null\n    output \"trouvé à l'indice {position}\"\nelse\n    output \"absent\"\nend\n\noutput trouver([4, 8, 15], 99)"
      },
      {
        "title": "En pratique, ça sert à quoi ?",
        "description": "Vous avez déjà vu le type partout sans le savoir : \"42\".to_int() renvoie Int? : la chaîne n'est pas toujours un nombre. m.get_or(clé, défaut) existe pour ceux qui préfèrent une valeur de secours immédiate. Un champ nom: String? dans un blueprint dit que ce champ peut ne pas être rempli. Le compilateur transforme un bug classique (utiliser un null par accident) en erreur de compilation immédiate,…"
      },
      {
        "title": "À retenir",
        "description": "T? = « un T ou null » ; null n'existe pas hors des types optionnels. Pas de test, pas d'utilisation : le compilateur refuse et propose la correction. Après le test, la valeur s'utilise comme un T normal — sans déballage manuel. Prochain chapitre : erreurs."
      }
    ]
  },
  {
    "slug": "erreurs",
    "number": 7,
    "title": "Erreurs",
    "summary": "Result[T], ?, try / catch, fail",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/07-erreurs.md",
    "steps": [
      {
        "title": "Result[T] : un retour honnête",
        "description": "Une fonction qui peut échouer renvoie Ok(valeur) ou Err(message) :",
        "code": "fun diviser(a: Int, b: Int) -> Result[Int]\n    if b == 0\n        return Err(\"division par zéro\")\n    end\n    return Ok(a / b)\nend\n\noutput diviser(10, 2)\noutput diviser(1, 0)"
      },
      {
        "title": "match : traiter les deux cas",
        "description": "match décompose Ok(v) et Err(m) — et le compilateur exige les deux :",
        "code": "fun diviser(a: Int, b: Int) -> Result[Int]\n    if b == 0\n        return Err(\"division par zéro\")\n    end\n    return Ok(a / b)\nend\n\nmatch diviser(10, 0)\n    Ok(v) => echo(\"résultat : {v}\")\n    Err(m) => echo(\"échec : {m}\")\nend"
      },
      {
        "title": "L'opérateur `?` : propager sans cérémonie",
        "description": "Dans une fonction qui renvoie elle-même un Result, expr? dit « si c'est une erreur, renvoie-la à l'appelant ; sinon donne-moi la valeur ». C'est le chaînage des appels qui peuvent échouer, sans if imbriqués :",
        "code": "fun diviser(a: Int, b: Int) -> Result[Int]\n    if b == 0\n        return Err(\"division par zéro\")\n    end\n    return Ok(a / b)\nend\n\nfun doubler(a: Int, b: Int) -> Result[Int]\n    quotient = diviser(a, b)?\n    return Ok(quotient * 2)\nend\n\nmatch doubler(10, 2)\n    Ok(v) => echo(\"10/2 doublé : {v}\")\n    Err(m) => echo(\"échec : {m}\")\nend\n\nmatch doubler(5, 0)\n    Ok(v) => echo(\"{v}\")\n    Err(m) => echo(\"échec : {m}\")\nend"
      },
      {
        "title": "Les méthodes de Result",
        "description": ": Méthode : Effet : : is_ok(), is_err() : tester sans décomposer : : unwrap() : donne la valeur, ou lève une erreur rattrapable : : unwrap_or(défaut) : donne la valeur, ou le défaut : : message() : donne le message d'erreur :",
        "code": "fun diviser(a: Int, b: Int) -> Result[Int]\n    if b == 0\n        return Err(\"division par zéro\")\n    end\n    return Ok(a / b)\nend\n\noutput diviser(9, 3).unwrap_or(-1)\noutput diviser(1, 0).unwrap_or(-1)"
      },
      {
        "title": "try / catch : rattraper tout",
        "description": "fail(\"message\") lève une erreur ; try / catch la rattrape. Les erreurs d'exécution du langage sont rattrapables de la même façon :",
        "code": "try\n    fail(\"boum\")\ncatch e\n    output \"capturé : {e.message}\"\nend\n\ntry\n    x = 10 / 0\n    output x\ncatch e\n    output \"capturé : {e.message}\"\nend"
      },
      {
        "title": "assert et assert_eq",
        "description": "Pour la programmation défensive et les tests :",
        "code": "assert(2 + 2 == 4, \"les maths se portent bien\")\nassert_eq(\"abc\".upper(), \"ABC\")\noutput \"tout va bien\""
      },
      {
        "title": "À retenir",
        "description": "L'échec prévu se type Result[T] : Ok / Err, ? pour propager, match pour traiter. try / catch rattrape fail et les erreurs d'exécution ; e.message porte le détail. unwrap_or et get_or donnent une valeur de secours en une ligne. Prochain chapitre : blueprints et traits."
      }
    ]
  },
  {
    "slug": "blueprints-et-traits",
    "number": 8,
    "title": "Blueprints et traits",
    "summary": "objets, héritage, implements, dispatch dynamique",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/08-blueprints-et-traits.md",
    "steps": [
      {
        "title": "Un blueprint : champs + méthodes",
        "description": "Un blueprint décrit une catégorie d'objets. Chaque champ peut avoir une valeur par défaut ; on crée une instance avec Nom.new(champ: valeur) — les arguments sont nommés, donc lisibles.",
        "code": "blueprint Compte\n    titulaire: String\n    solde: Float = 0.0\n\n    fun deposer(montant: Float)\n        solde += montant\n    end\n\n    fun decrire() -> String\n        return \"Compte de {titulaire} : {solde}\"\n    end\nend\n\ncompte = Compte.new(titulaire: \"Ada\")\ncompte.deposer(100.0)\noutput compte.decrire()\ncompte.solde = 250.0\noutput compte.solde"
      },
      {
        "title": "extends : l'héritage",
        "description": "Un blueprint enfant hérite des champs et méthodes de son parent, peut ajouter les siens et redéfinir des méthodes. La méthode appelée est toujours celle de la classe réelle de l'objet (dispatch dynamique) :",
        "code": "blueprint Compte\n    titulaire: String\n    solde: Float = 0.0\n\n    fun decrire() -> String\n        return \"Compte de {titulaire} : {solde}\"\n    end\nend\n\nblueprint CompteEpargne extends Compte\n    taux: Float = 0.02\n\n    fun decrire() -> String\n        return \"Épargne de {titulaire} : {solde} ({taux})\"\n    end\nend\n\nportefeuille: List[Compte] = [\n    Compte.new(titulaire: \"Ada\", solde: 100.0),\n    CompteEpargne.new(titulaire: \"Alan\", solde: 500.0)\n]\nfor c in portefeuille\n    output c.decrire()\nend"
      },
      {
        "title": "trait : le contrat",
        "description": "Un trait liste des signatures qu'un blueprint s'engage à fournir. Il sert de type : on peut écrire un paramètre, un champ ou une liste de type trait, et n'importe quel blueprint qui l'implémente passera.",
        "code": "trait Descriptible\n    fun decrire() -> String\nend\n\nblueprint Compte implements Descriptible\n    titulaire: String = \"?\"\n\n    fun decrire() -> String\n        return \"Compte de {titulaire}\"\n    end\nend\n\nblueprint Produit implements Descriptible\n    nom: String = \"?\"\n\n    fun decrire() -> String\n        return \"Produit : {nom}\"\n    end\nend\n\nfun afficher_tout(elements: List[Descriptible])\n    for e in elements\n        output e.decrire()\n    end\nend\n\nafficher_tout([Compte.new(titulaire: \"Ada\"), Produit.new(nom: \"Café\")])"
      },
      {
        "title": "Un exemple complet",
        "description": "Un exemple complet",
        "code": "blueprint Animal\n    nom: String = \"animal\"\n    pattes: Int = 4\n\n    fun presenter() -> String\n        return \"{nom} ({pattes} pattes)\"\n    end\nend\n\nblueprint Oiseau extends Animal\n    pattes: Int = 2\n\n    fun presenter() -> String\n        return \"{nom} vole\"\n    end\nend\n\nzoo: List[Animal] = [Animal.new(nom: \"Rex\"), Oiseau.new(nom: \"Coco\")]\nfor animal in zoo\n    output animal.presenter()\nend"
      },
      {
        "title": "À retenir",
        "description": "blueprint = champs + méthodes ; Nom.new(champ: valeur) pour instancier ; champs écrits directement dans les méthodes. extends pour l'héritage simple, redéfinition appelée selon la classe réelle. trait = contrat vérifié à la compilation, utilisable comme type partout. Prochain chapitre : modules."
      }
    ]
  },
  {
    "slug": "modules",
    "number": 9,
    "title": "Modules",
    "summary": "import, export, la bibliothèque standard",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/09-modules.md",
    "steps": [
      {
        "title": "La bibliothèque standard",
        "description": "Quatre modules livrés avec le langage : io (fichiers), math, string, list. On importe puis on préfixe par le nom du module — impossible de confondre d'où vient une fonction.",
        "code": "import io\nimport math\nimport string\nimport list\n\noutput math.sqrt(16.0), math.floor(2.7), math.max(3, 9)\noutput string.pad_left(\"7\", 3, \"0\")\noutput list.sum([1, 2, 3])"
      },
      {
        "title": "Fichiers avec io",
        "description": "io.read(path) -> String, io.write(path, contenu) -> Bool, io.lines(path) -> List[String], io.append, io.exists, io.delete — et io.input(\"prompt\") lit une ligne au clavier.",
        "code": "import io\n\nio.write(\"notes.txt\", \"12\\n15\\n9\\n\")\noutput io.exists(\"notes.txt\")\ncontenu = io.read(\"notes.txt\")\noutput contenu.length() > 0\nio.delete(\"notes.txt\")\noutput io.exists(\"notes.txt\")"
      },
      {
        "title": "Vos propres modules",
        "description": "Un fichier .air peut servir de module. Seul ce qui est précédé de export est visible de l'extérieur — le reste reste privé, sans effort. geometrie.air :",
        "code": "export const PI_APPROX = 3.14159\n\nexport fun aire_cercle(r: Float) -> Float\n    return PI_APPROX * r * r\nend\n\nfun internal_log(message: String)\n    output \"[debug] {message}\"\nend\n\nimport \"./geometrie\" as geo\n\noutput geo.aire_cercle(2.0)"
      },
      {
        "title": "À retenir",
        "description": "import math pour la stdlib, import \"./fichier\" as nom pour vos modules. export décide ce qui est public ; tout le reste est privé. Prochain chapitre : tests et outils."
      }
    ]
  },
  {
    "slug": "tests-et-outils",
    "number": 10,
    "title": "Tests et outils",
    "summary": "assert, air test, air fmt, air build, le REPL",
    "sourceUrl": "https://github.com/RaJharit77/AirLang/blob/v2.12.0/docs/guide/10-tests-et-outils.md",
    "steps": [
      {
        "title": "Écrire des tests dans le langage",
        "description": "Un test est simplement une fonction dont le nom commence par test_. Pas de cadre à apprendre : assert et assert_eq suffisent. test_mon_module.air :",
        "code": "fun test_addition()\n    assert_eq(2 + 2, 4)\nend\n\nfun test_chaine()\n    assert(\"abc\".upper() == \"ABC\", \"upper doit donner ABC\")\nend\n\nair test test_mon_module.air"
      },
      {
        "title": "Les fonctions intégrées utiles",
        "description": ": Instruction / fonction : Effet : : output v1, v2, ... : affiche des valeurs (instruction sans parenthèses ; echo(...), print(...), println(...) équivalents) : : debug(...), info(...), warn(...) : affiche avec préfixe : [debug], [info], [warn] (débogage) : : len(x) : taille d'une liste, d'une map ou d'une chaîne : : str(v) : convertit en String : : int(s), float(s) : conversions de base : : exit…"
      },
      {
        "title": "fmt : un seul style pour tout le monde",
        "description": "Le formateur aligne les champs de blueprint, normalise l'indentation et les espaces :",
        "code": "air fmt examples/           # formate\nair fmt --check examples/   # vérifie seulement (utile en CI)"
      },
      {
        "title": "build et emit-c",
        "description": "air build produit un binaire natif autonome :",
        "code": "air build bonjour.air -o bonjour\n./bonjour"
      },
      {
        "title": "À retenir",
        "description": "test_* + assert / assert_eq = tests intégrés, lancés par air test. air fmt --check dans la CI garantit un style uniforme. air build distribue un binaire autonome ; air emit-c montre le dessous du capot."
      },
      {
        "title": "Et après ?",
        "description": "Vous avez fait le tour. Pour aller plus loin : La référence complète : docs/spec.md La bibliothèque standard : docs/stdlib/ Les exemples du dépôt : examples/ (hello.air, students.air, todo.air)"
      },
      {
        "title": "Linter : `air lint`",
        "description": ": Élément : Convention : Exemple : : Variables, paramètres, champs, fonctions : snake_case : user_name : : Blueprints et traits : PascalCase : UserAccount : : Constantes : UPPER_SNAKE_CASE : MAX_SIZE : L'affichage officiel est output : le linter signale echo, print et println, qui restent acceptés par le compilateur. write (sans saut de ligne) n'est pas signalé.",
        "code": "air lint examples        # un dossier ou des fichiers ; code 1 s'il y a des avertissements"
      }
    ]
  }
];

export function getGuideChapter(slug: string) {
  return guideChapters.find((chapter) => chapter.slug === slug);
}
