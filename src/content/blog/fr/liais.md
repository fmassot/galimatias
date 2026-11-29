---
title: "Cinq cafés, un portail immobilier et une carte des prix"
description: "Des données verrouillées et payantes des années 2010 à l'Open Data et un portail monté en cinq cafés sur liais.fr."
pubDate: 2026-11-28
heroImage: '../../../assets/liais-carte-des-prix.png'
heroImageLight: '../../../assets/liais-carte-des-prix-clair.png'
projectUrl: 'https://liais.fr/'
projectLabel: 'Voir liais.fr'
---

Il y a 15 ans, je faisais mes premiers pas de développeur web sur [un projet de cartographie des prix immobiliers](https://x.com/FrancoisMassot/status/274453825404956672). Modéliser les prix, traquer les transactions fiables, assembler les parcelles et adresses : c'était un labeur à plein temps. Du [Django](https://www.djangoproject.com/), du [PostGIS](https://postgis.net/), des tuiles forgées en C++ avec [Mapnik](https://mapnik.org/), et des nuits à débugger des [problèmes de performance](https://github.com/mapnik/mapnik/issues/1080#issuecomment-3946196), à [demander de l'aide sur Stack Exchange](https://gis.stackexchange.com/questions/20248/enhancing-performance-of-join-query-for-mapnik-using-postgis) (au temps où Stack Overflow régnait sans partage), ou à relancer un serveur de tuiles qui plantait à cause d'un bug de concurrence[^1]. Sans oublier les caprices d'IE5. J'ai plongé dans les rouages de chaque couche : C++, Python, JS, Google Maps, palettes de couleurs ; j'ai lu et admiré [Tufte](https://www.edwardtufte.com/posters-graph-paper/). C'était magique.

Et puis ce matin, entre deux cafés, en 15 minutes, la même carte est apparue sous mes yeux. Celle qui m'avait coûté des mois. Pas un prompt savant, pas une ligne de code : quelques mots échangés à l'oral avec Gemini Neon (dans Antigravity) autour des données de transactions, et Paris s'est dessiné parcelle par parcelle. Trois mois ramenés à un quart d'heure : 2 000 fois plus vite. Nous ne sommes plus dans la fable du [« 10x developer »](https://en.wikipedia.org/wiki/The_Mythical_Man-Month). Si l'on compare à la révolution industrielle, dans la filature du coton, il avait fallu un demi-siècle d'inventions (de la *Spinning Jenny* à la *Spinning Mule* motorisée !) pour gagner un facteur 100[^2]. Un facteur 2 000 en quinze ans, cela donne le vertige. Emporté par l'élan, je ne m'y suis pas arrêté : quelques heures et trois cafés plus tard, j'avais un portail immobilier complet.

Ce prototype d'un matin, c'est [liais.fr](https://liais.fr/). Le *liais* est ce calcaire parisien, dense et fin, qui a servi à bâtir de nombreux bâtiments de la capitale. Ici, il porte une carte des prix à la parcelle sur Paris et la Petite Couronne, des annonces récupérées directement des sites des agences, et une API pensée pour les agents (IA).

En le parcourant, je suis remonté 15 ans en arrière, une période où chaque ligne se codait à la main et où la moindre donnée était difficilement accessible. Bien des murs sont tombés depuis. Il reste pourtant une citadelle, étrangement figée.

## Années 2010 : Open Data et scraping de SeLoger

Au début des années 2010, je menais deux vies contraires autour de la donnée.

Le jour, je travaillais sur la cartographie immobilière chez Efficity. Chaque base de données était alors un coffre-fort. Pour affiner nos cartes, nous avions tenté de négocier avec l'IGN les parcelles du cadastre, la base d'adresses nationale jusqu'aux tuiles cartographiques : pour un acteur privé couvrant toute la France, la note montait aisément autour de **100 000 €**[^3], bien avant le [passage de l'IGN en open data en janvier 2021](https://geoservices.ign.fr/). Quant à l'historique des ventes détenu par les notaires, la fameuse **base BIEN** en Île-de-France, il fallait négocier dur et la facture s'élevait à plusieurs dizaines de milliers d'euros par mois (si ma mémoire ne me trompe pas, plus de **30 000 € par mois** rien que pour avoir une mise à jour :)). Aujourd'hui encore, sur [basebien.com](https://www.basebien.com/), l'accès professionnel se paie **10 € HT les 30 références**, soit plus de 130 000 € HT pour acheter 400 000 ventes à l'unité. Sans un lourd chèque dès le départ, impossible d'entrer sur le terrain.

En parallèle, pour réunir les annonces, nous scrapions SeLoger. C'était indispensable : ses données étaient plus fraîches et bien plus riches que celles des notaires. Nous crawlions tellement le portail qu'un développeur de l'équipe finit par faire tomber temporairement le site !

Le soir et le week-end, je passais de l'autre côté avec [Regards Citoyens](https://www.regardscitoyens.org/), l'association derrière [NosDéputés.fr](https://www.nosdeputes.fr/) : convaincre les parlementaires de rendre au public les données publiques qui lui appartenaient déjà.

L'Open Data, en France, tenait presque de la science-fiction. En décembre 2009 se tenait le premier [*OpenDataCamp*](https://www.regardscitoyens.org/open-data-camp-paris/) à La Cantine, à Paris. En 2010, l'association lançait [*« Libérons les bureaux de vote ! »*](https://www.regardscitoyens.org/liberons-les-bureaux-de-vote/) tant il était impossible d'obtenir une simple carte nationale des bureaux de vote sans démarcher mairies et préfectures une par une. En 2014 encore, la communauté OpenStreetMap assemblait à la main la **BANO** pour rebâtir la base d'adresses que l'État gardait sous clé. Bien des soirs, nous avions l'impression de nous battre contre des moulins à vent face à une machine parlementaire sourde et lente.

Et pourtant, la brèche s'est ouverte. Après la [*Loi pour une République numérique*](https://www.vie-publique.fr/loi/20755-loi-pour-une-republique-numerique) de 2016, presque tout ce qui coûtait autrefois une fortune s'est libéré, couche après couche :

- [**DVF** (Demandes de Valeurs Foncières)](https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres/) en avril 2019, libérant enfin l'historique des ventes notariées ;
- Le [**cadastre vectoriel**](https://cadastre.data.gouv.fr/), les référentiels [**IGN**](https://geoservices.ign.fr/) (passés en open data en janvier 2021) et la [**Base Adresse Nationale (BAN)**](https://adresse.data.gouv.fr/) ;
- Les [**DPE de l'ADEME**](https://data.ademe.fr/) en juin 2020 ;
- La [**BDNB** (Base de Données Nationale des Bâtiments)](https://bdnb.io/) du CSTB fin 2023, qui croise une vingtaine de sources à l'échelle de chaque immeuble ;
- La base **SIRENE** de l'INSEE pour recenser les entreprises et les agences.

Si cette carte des prix s'est créée en moins de 15 minutes, l'Open Data y est pour beaucoup. Quelques mots ont suffi pour que Neon rassemble les **686 438 parcelles**, les **400 310 ventes notariées** et entraîne un modèle d'estimation à la parcelle (autour de 11 % d'erreur médiane hors échantillon, détails sur [liais.fr/modele](https://liais.fr/modele)).

## Le dernier bastion : les annonces immobilières

Il manquait pourtant une pierre à l'édifice, et non la moindre : les annonces immobilières elles-mêmes. Celles-là restent jalousement gardées par les agrégateurs comme SeLoger.

Le contraste est d'autant plus saisissant aujourd'hui. Pendant que l'État libérait les bases de données principales, les portails ont renforcé leur forteresse. Pour les acheteurs, on a encore du mal à savoir l'adresse exacte du bien, un mur anti-bot DataDome bloque dès la première requête un agent, et ceux qui ont essayé de faire des agrégateurs d'annonces se sont fait poursuivre en justice[^4].

Côté agences, ce n'est pas plus léger. Pas de grille tarifaire publique[^5], les abonnements professionnels sur SeLoger comme sur Leboncoin semblent osciller entre **400 € et plus de 1 000 € HT par mois** par agence, pour publier des annonces que ces mêmes agences affichent déjà sur leurs propres sites.

Rien de tout cela n'est pourtant une fatalité. Ailleurs en Europe, de vrais portails nationaux prouvent chaque jour qu'on peut faire mieux : [Boligsiden](https://www.boligsiden.dk/) au Danemark (coopérative d'agences) croise nativement annonces, données foncières publiques (*Tinglysning*), historique des ventes et risques locaux dans une interface sobre ; [Hemnet](https://www.hemnet.se/) en Suède affiche les prix finaux de vente et le fil des enchères ; et [Funda](https://www.funda.nl/) aux Pays-Bas brille par sa clarté et sa transparence (historique de prix, statut « sous offre » ou « vendu » explicite).

## Les agents vont changer la donne

Pendant des années, cet ordre ancien a tenu, parce que c'était compliqué d'affronter un SeLoger : créer un portail *from scratch*, convaincre les agences d'y déposer leurs biens, et détourner les acheteurs qui ont la fâcheuse habitude de revenir au même endroit.

Mais au rythme où avance l'IA, les usages risquent de basculer plus vite qu'on ne le pense : on dira simplement à son assistant : *« Trouve-moi un 3 pièces dans le 11e sous 850 000 €, vérifie les dernières ventes dans la rue et prends rendez-vous avec l'agent immobilier. »* Ces agents iront chercher les annonces à la source, chez les agences, ou auprès de nouveaux venus qui exposent des API claires.

Ce qui exigeait hier une équipe complète et un budget de startup se monte désormais en une matinée. Avec [liais.fr](https://liais.fr/), né le temps d'un week-end, je me suis amusé à esquisser le portail que j'aimerais ouvrir aujourd'hui : rapide, direct, et nativement ouvert aux agents par une [API, un serveur MCP, et un fichier `llms.txt`](https://liais.fr/api).

Il y a quinze ans, avec Regards Citoyens, nous livrions bataille pour libérer les données publiques. Ce combat-là a largement été gagné. Aujourd'hui, il reste un dernier bastion, les annonces immobilières, et ses murs pourraient céder prochainement.

François

[^1]: Merci Damien d'avoir fait un boulot exceptionnel !
[^2]: Plus précisément (merci Gemini...) : passer d'environ 50 000 heures de travail à 135 heures pour filer 100 livres de coton, soit un gain de 100 à 370 fois ([Acemoglu & Johnson, NBER](https://www.nber.org/papers/w32232)), alors qu'à l'échelle macro l'économie britannique ne progressait que de 0,3 % à 0,5 % par an.
[^3]: Ordre de grandeur issu de nos négociations directes de l'époque chez Efficity (couverture France entière, multi-usages et rediffusion web), les anciens barèmes commerciaux de l'IGN n'étant plus publiés en ligne depuis le passage en open data au 1er janvier 2021. Sur le modèle payant de l'époque, le [rapport Trojette remis au Premier ministre en 2013](https://www.vie-publique.fr/rapport/33606-ouverture-des-donnees-publiques-les-exceptions-au-principe-de-gratuite) chiffrait l'ensemble des redevances de données publiques en France à **35 millions d'euros en 2012**, dont environ **10 millions d'euros pour le seul IGN** (et autant pour l'INSEE), avec près de 15 % payés par d'autres acteurs publics. Je suis encore admiratif du boulot énorme effectué par son rédacteur Mohammed Adnène Trojette, merci à lui.
[^4]: Le 16 décembre 2025, la Cour d'appel de Versailles a condamné l'agrégateur **Jinka** à verser **60 000 € de dommages et intérêts** à SeLoger (Digital Classifieds France) et à supprimer ses annonces pour atteinte au droit *sui generis* du producteur de base de données ([MySweetImmo](https://www.mysweetimmo.com/2025/12/17/immobilier-seloger-fait-condamner-jinka-pour-extraction-et-reutilisation-illicites-de-ses-annonces/)), avant une seconde condamnation en juillet 2026 pour pratique commerciale trompeuse ([Ondes de l'Immo](https://ondesdelimmo.com/juridique/immobilier/jinka-de-nouveau-condamnee-face-a-seloger-cette-fois-pour-pratique-commerciale-trompeuse)). Dès les années 2010, SeLoger (alors Pressimmo On Line) avait déjà poursuivi des moteurs comme **Yakaz** sur le même terrain jusqu'en Cour de cassation (12 novembre 2015, n° 14-14.501, après un premier rejet en appel documenté sur [Legalis](https://www.legalis.net/actualite/protection-dune-base-de-donnees-le-contenu-rien-que-le-contenu/)).
[^5]: Ni [SeLoger Pro](https://pro.seloger.com/) (groupe AVIV) ni Leboncoin Pro ne publient de grille tarifaire fixe en ligne : les abonnements se négocient exclusivement sur devis selon la zone géographique, le volume d'annonces simultanées et le pack choisi. Les retours d'agences et comparateurs métier ([Diffuze](https://www.diffuze.fr/blog/seloger-diffusion-annonces-professionnels), [Les Outils Immo](https://www.lesoutilsimmo.fr/outils/seloger)) situent un abonnement SeLoger classique entre **400 € et 900 € HT par mois**, et au-delà de **1 000 € HT** sur Paris ou avec les options de visibilité.
