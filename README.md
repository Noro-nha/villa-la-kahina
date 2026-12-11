# Villa La Kahina : site vitrine

Site de location de vacances de la Villa La Kahina (Audrey Grenadin), meublé de tourisme classé 3 étoiles à Vieux-Habitants, Guadeloupe.
Devis n° 2026-002-B : site multi-page de 4 pages + formation prise en main (1 450 €).

Site statique (HTML + CSS + JS vanilla), sans build ni dépendances. Domaine prévu : **villalakahina.fr** (pas encore acheté, voir plus bas).
Polices hébergées dans `public/fonts/` (EB Garamond, Inter) : aucun appel à Google Fonts.

## Structure (arborescence du devis)
Tout le site publié est dans `public/`.
1. `index.html` : **Accueil** : vidéo d'ouverture, présentation, atouts, 3 logements, offre −15 %, avis, Vieux-Habitants, contact.
2. `logements.html` : **Logements et tarifs** : page à onglets (Rez-de-jardin `#logement-1`, Étage `#logement-2`, Villa complète `#maison`, Tarifs et disponibilités `#tarifs`). Chaque onglet : galerie défilante (clic = photo en grand), description, équipements, bouton vers le formulaire.
3. `activites.html` : **Autour de Vieux-Habitants** : 3 plages (photos à fournir), idées de sorties, carnet d'adresses pratiques (courses, boulangeries, santé, sécurité, transports : adresses publiques, horaires, téléphones, temps de trajet, repris du livret avec l'accord de la cliente) et numéros d'urgence. Seule l'adresse de la villa reste privée.
4. `contact.html` : **Contact** : formulaire de demande de réservation (logement pré-sélectionné via `?logement=rdc|etage|villa`, dates, voyageurs, calcul des nuits), bouton « Envoyer par WhatsApp » qui pré-remplit le message, coordonnées et réseaux.
- Pages légales : `mentions-legales.html`, `confidentialite.html`, `cgv.html` (conditions de location). Rédigées, avec les informations à obtenir de la cliente surlignées en jaune (`.todo`). Elles sont générées depuis le gabarit de `contact.html` : en cas de changement d'en-tête ou de pied de page, les reporter aussi dans ces pages.
- `404.html` (page introuvable, chemins absolus car servie depuis n'importe quelle adresse), `robots.txt`, `sitemap.xml`.

Réservation sur le modèle de havredefaup.fr : calendrier de disponibilités par logement + formulaire de demande (dates, voyageurs, coordonnées), confirmation par Audrey sous 24 à 48 h. Pas de paiement en ligne ni de synchronisation Airbnb (hors devis).

## Mettre à jour les disponibilités
Fichier `public/js/disponibilites.js`, à modifier à la main (aucune synchronisation Airbnb, hors devis) : une ligne `{ du: "2027-03-01", au: "2027-03-08" }` par réservation (jour d'arrivée → jour de départ).
La villa complète s'affiche indisponible dès qu'un des deux appartements est réservé. ⚠️ Les dates actuelles sont des **exemples** : à vider avant la mise en ligne.
Penser à lancer la mise à jour du numéro de version (`?v=`) des fichiers JS après modification.

## Aperçu local
```
python3 -m http.server 8080 --directory public
```

## Vidéo d'ouverture
Bloc `.hero` de `index.html` :
- en attendant la vidéo drone de la villa : `data-youtube="X_nxwcX1bg4"` (vidéo de Vieux-Habitants, chargée depuis youtube-nocookie.com, sans le son, en boucle) ;
- une fois la vidéo de la cliente reçue : déposer le MP4 compressé (10 à 20 s, 1080p, ~3 à 6 Mo) dans `public/assets/video/`, retirer `data-youtube` et mettre `data-video="assets/video/villa-la-kahina.mp4"`.
La photo de la véranda vue mer (`etage-veranda-vue-mer`) s'affiche tant que la vidéo n'est pas prête (chargement, aperçu hors site, vidéo bloquée), et reste seule si le visiteur a demandé à réduire les animations ou économise ses données. Un bouton permet de mettre la vidéo en pause.
⚠️ La vidéo YouTube appartient à son auteur : à remplacer dès que possible, et à mentionner dans la politique de confidentialité tant qu'elle est intégrée.

## Localisation : discrétion
On n'indique **que la commune** : Vieux-Habitants (97119), Guadeloupe. Jamais l'adresse exacte, ni de carte avec un repère précis (demande de la cliente, pour éviter les visites non souhaitées). Pas de coordonnées GPS dans les données structurées.

## Charte
Couleurs tirées du logo : or `#b08850` (or foncé `#86663a` pour les boutons et liens), bleu mer `#1d4f5c`, fond ivoire `#fbf7f1`.
Logo : `assets/logo-or.webp` (sur fond clair) et `assets/logo-ivoire.webp` (sur fond sombre / vidéo), détourés depuis le JPEG WhatsApp (593 px) en attendant le fichier source.

## Sources reçues
- WeTransfer logo + communication (02/12/2026) : logo (JPEG basse définition), carte avec QR code, livret d'accueil.
- WeTransfer photos rez-de-jardin et étage (02/12/2026), rangés sur le Mac dans `Documents/villa-la-kahina/AUDREY GRENADIN - VILLA KAHINA/`.
- Infos reprises du livret : 2 appartements indépendants (rez-de-jardin + étage) avec entrée, parking et jacuzzi privatif ; propriété clôturée avec portail ; clim dans chaque chambre, smart TV 4K, wi-fi ; équipements bébé et matériel de plage prêtés ; arrivée dès 16 h 30, départ avant 10 h ; forfait ménage 80 € ; plages de l'Étang (2 min), Simaho (4 min), Rocroy (6 min).
- ⚠️ Le livret contient l'adresse exacte et le mot de passe wi-fi : **ne jamais le mettre en ligne** ni reprendre ces informations sur le site.

## Photos
41 photos sélectionnées dans `public/assets/photos/`, en WebP, chacune en deux tailles (`nom.webp` jusqu'à 1600 px, `nom-800.webp` pour mobile, via `srcset`).
Préfixes : `villa-` (extérieurs), `rdc-` (rez-de-jardin), `etage-` (étage).
- Les photos du **rez-de-jardin** viennent des PDF « Gîtes de France », qui ne contiennent que du 750 px : exportées en 1000 px max, un peu douces en grand. **Demander les originaux HD** (photographe Gîtes de France).
- Photos **Gîtes de France Guadeloupe** (dossier « PHOTO VK2 GITE DE FRANCE 2026 » et PDF du rez-de-jardin) : utilisation validée par la cliente (photos prises pour la location), **avec crédit**. Mettre `data-credit="gdf"` sur la `<figure>` : la mention « © Gîtes de France Guadeloupe » s'ajoute automatiquement. Crédit général aussi en pied de page et à reprendre dans les mentions légales.
- La vidéo reçue (story Instagram d'une voyageuse, verticale, de nuit) n'est pas utilisable en ouverture : on garde la vidéo de Vieux-Habitants en attendant la vidéo drone.

## Contenus à compléter
Tout texte à fournir est surligné en jaune (classe `.todo`) : retirer la classe une fois rempli.
Les photos attendues sont des blocs `.ph` qui affichent le nom de fichier attendu : déposer l'image dans `public/assets/photos/` puis remplacer le bloc par une balise `<img>` (avec `alt`, `width`, `height`, `loading="lazy"`).
- Logo en haute définition (SVG, PDF ou PNG transparent, fichier source du graphiste).
- Photos HD du rez-de-jardin (originaux du shooting Gîtes de France) et une ou deux photos de Vieux-Habitants (plage de l'Étang, bourg).
- Nom, capacité et nombre de chambres de chaque appartement (noms provisoires : « rez-de-jardin » et « étage »).
- Tarifs reçus (WhatsApp, 09/12/2026) : VK1 = rez-de-jardin avec spa, 130 € basse saison / 160 € haute saison ; VK2 = étage (spa gonflable), 120 € / 140 €. Reste : tarif de la villa complète et dates des saisons.
- Nouveau spa au rez-de-jardin (photo `rdc-spa`, téléphone) : demander les autres photos en pleine qualité.
- Liste des activités autour de Vieux-Habitants et temps de trajet.
- Vidéo drone.

## À demander plus tard (CGV et infos légales)
- [ ] **Numéro d'enregistrement du meublé de tourisme** (déclaration en mairie) : à afficher sur le site si la commune l'exige.
- [ ] Nom / raison sociale, statut, adresse du loueur (mentions légales). SIRET connu : 981 159 627 00018, APE 5520Z (vu sur le livret).
- Conditions de location : `cgv.html` est volontairement une version courte (réservation, arrivée et départ, ménage, règles de la maison, reprises du livret). Acompte, caution et annulation relèvent du contrat de location géré par la cliente : hors du site.

## Mise en ligne
- Avant la mise en ligne : plus aucun surlignage jaune sur le site (`grep -l 'class="todo"' public/*.html`).
- ⚠️ La vidéo YouTube se charge sans demander l'accord du visiteur : tolérable le temps de la maquette, mais la CNIL demande un consentement pour les contenus tiers qui déposent des traceurs. La solution propre est la vidéo de la villa hébergée sur le site (`data-video`) : à obtenir avant la mise en ligne si possible.
- Code sur GitHub (`Noro-nha/villa-la-kahina`), hébergement Cloudflare Pages (dossier de sortie = `public`, pas de commande de build).
- **Nom de domaine `villalakahina.fr` : acheté en dernier, au moment de la mise en ligne, avec la cliente.**
- Formulaire : créer un formulaire **Formspree** avec villalakahina@gmail.com, puis remplacer `XXXXXXXX` dans l'attribut `action` de `contact.html`. Tant que ce n'est pas fait, le bouton d'envoi affiche un message et renvoie vers WhatsApp.

## Planning
Objectif : mise en ligne avant le 31 janvier 2027, sous réserve des retours de la cliente (le délai du devis est suspendu tant qu'un contenu ou une validation manque).
Paiement : 435 € reçus (acompte 30 %) · 580 € à la validation de la maquette · 435 € à la livraison.

## Coordonnées utilisées (reprises du Taplink)
- Téléphone / WhatsApp : +590 690 50 40 93
- E-mail : villalakahina@gmail.com
- Facebook : https://www.facebook.com/100080759651188
- Instagram : https://www.instagram.com/villalakahina_guadeloupe/
- TikTok : https://www.tiktok.com/@villakahina.guadeloupe
- Avis Google : https://g.page/r/CaHr19hg15byEBM/review
