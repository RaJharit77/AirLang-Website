export type InstallationMethod = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  commands: string[];
  href?: string;
  hrefLabel?: string;
};

export const installationMethods: InstallationMethod[] = [
  {
    "id": "wind",
    "title": "wind",
    "subtitle": "Tous OS · gestionnaire AirLang",
    "description": "Installez wind avec Cargo, puis installez ou épinglez le SDK AirLang. La gestion des paquets est native et les sources AirLang sont embarquées dans wind.",
    "commands": [
      "cargo install --git https://github.com/RaJharit77/AirLang wind",
      "wind install"
    ],
    "href": "https://github.com/RaJharit77/AirLang/releases/latest",
    "hrefLabel": "Voir les releases"
  },
  {
    "id": "cargo",
    "title": "Cargo",
    "subtitle": "Tous OS · façon Rust",
    "description": "Installe le binaire autonome avec Rust. Le runtime, la stdlib et les paquets sont extraits dans ~/.airlang au premier lancement.",
    "commands": [
      "cargo install --git https://github.com/RaJharit77/AirLang air"
    ]
  },
  {
    "id": "scripts",
    "title": "Scripts d’installation",
    "subtitle": "Linux, macOS et Windows",
    "description": "Les scripts installent air et wind depuis les binaires précompilés des releases et donnent la marche à suivre pour le PATH. Ils installent aussi l’extension VS Code si code est détecté.",
    "commands": [
      "curl -fsSL https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.sh | sh",
      "iwr https://raw.githubusercontent.com/RaJharit77/AirLang/main/install.ps1 | iex"
    ]
  },
  {
    "id": "archive",
    "title": "Archive précompilée",
    "subtitle": "Sans script",
    "description": "Téléchargez l’archive de votre plateforme depuis les releases, décompressez-la et gardez les dossiers runtime, stdlib et packages ensemble.",
    "commands": [
      "export PATH=\"$PWD/airlang-linux-x86_64/bin:$PATH\""
    ],
    "href": "https://github.com/RaJharit77/AirLang/releases/latest",
    "hrefLabel": "Voir les releases"
  },
  {
    "id": "sources",
    "title": "Depuis les sources",
    "subtitle": "Contributeurs",
    "description": "Clonez le repository et compilez le compilateur Rust. Git et Rust sont nécessaires.",
    "commands": [
      "git clone https://github.com/RaJharit77/AirLang.git && cd AirLang",
      "cd compiler && cargo build --release --workspace && cd ..",
      "export PATH=\"$PWD/compiler/target/release:$PATH\""
    ]
  }
];
