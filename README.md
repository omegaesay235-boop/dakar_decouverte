# Dakar Découverte

## Lancer l'application

1. Ouvrir un terminal à la racine du projet.
2. Installer les dépendances :

   ```bash
   npm install
   ```

3. Générer la feuille de style Tailwind :

   ```bash
   npm run build:css
   ```

4. Servir les fichiers avec l'extension **Live Server** de Visual Studio Code : ouvrir `index.html`, puis cliquer sur **Go Live**. Le site s'ouvre dans le navigateur.

   Autre possibilité, si Python est installé :

   ```bash
   python -m http.server 8000
   ```

   Puis ouvrir `http://localhost:8000` dans le navigateur.

Lancer le site avec un serveur local permet au navigateur de charger correctement la vidéo, les images et les scripts.

## Page d'accueil

![Capture d'écran de la page d'accueil](captures/accueil.png)

## Liste des lieux

![Capture d'écran de la liste des lieux](captures/liste-des-lieux.png)

## Fiche détaillée d'un lieu

La capture montre la fiche de l'île de Gorée. Les autres fiches s'ouvrent depuis leurs cartes dans la liste.

![Capture d'écran de la fiche détaillée de l'île de Gorée](captures/fiche-detaillee.png)

## Formulaire de proposition

![Capture d'écran du formulaire de proposition](captures/proposition.png)

## Page des favoris

La capture montre l'état initial, avant l'ajout d'un lieu aux favoris.

![Capture d'écran de la page des favoris](captures/favoris.png)
