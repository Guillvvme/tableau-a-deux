# Notre tableau

Un tableau blanc partagé entre deux iPhone. On dessine au doigt, l'autre voit le dessin en direct dans la page, et la dernière version s'affiche dans un widget de l'écran d'accueil.

- `index.html` : la page de dessin, hébergée sur GitHub Pages.
- `config.js` : la configuration Firebase (valeurs publiques).
- `database.rules.json` : les règles de sécurité à coller dans Firebase.
- `widget.js` : le script du widget pour l'app Scriptable.

## Installation (une seule fois)

1. **Firebase** (gratuit) : sur https://console.firebase.google.com, crée un projet. Ensuite :
   - **Créer** → **Realtime Database** → **Créer une base de données**, emplacement **Europe (europe-west1)**, mode verrouillé ;
   - onglet **Règles** : colle le contenu de `database.rules.json`, puis **Publier** ;
   - **Paramètres du projet** (roue dentée) → **Vos applications** → icône **</>** (Web) → donne un nom → copie l'objet `firebaseConfig` dans `config.js`.
2. **GitHub Pages** : dans le dépôt, **Settings** → **Pages** → Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`. Le site sera à `https://<ton-pseudo>.github.io/tableau-a-deux/`.

## Utilisation

1. Ouvre le site dans Safari et touche **Créer un nouveau tableau**. Le lien contient alors un code secret (après `#`).
2. Envoie ce lien à l'autre personne (bouton **Widget** → *Copier le lien du tableau*). **Toute personne qui a ce lien peut dessiner** : ne le partage qu'avec elle.
3. Sur chaque iPhone :
   - Safari → **Partager** → **Sur l'écran d'accueil** pour avoir l'icône du tableau ;
   - bouton **Widget** dans la page, puis suis les 5 étapes (Scriptable).

Le widget se met à jour quand iOS le décide, souvent toutes les 5 à 15 minutes. La page, elle, est en direct.
