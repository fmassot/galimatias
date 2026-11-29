---
title: "Cinq cafés, un portail immobilier et une carte des prix"
description: "Des données verrouillées et payantes des années 2010 à l'Open Data et un portail monté en cinq cafés sur liais.fr."
pubDate: 2026-11-28
heroImage: '../../../assets/liais-carte-des-prix.png'
heroImageLight: '../../../assets/liais-carte-des-prix-clair.png'
projectUrl: 'https://liais.fr/'
projectLabel: 'Voir liais.fr'
---

Il y a une quinzaine d'années, je démarrais ma vie de développeur web sur [un projet de cartographie des prix immobiliers](https://x.com/FrancoisMassot/status/274453825404956672). Modélisation des prix, chasse aux données fiables de transactions, de parcelles, d'adresses : c'était un vrai boulot à plein temps. Du [Django](https://www.djangoproject.com/), du [PostGIS](https://postgis.net/), de la génération de tuiles avec la lib [Mapnik](https://mapnik.org/) en C++, et des nuits à débugger des [problèmes de performance sur des requêtes PostGIS](https://github.com/mapnik/mapnik/issues/1080#issuecomment-3946196), à [demander de l'aide à d'autres développeurs sur Stack Exchange](https://gis.stackexchange.com/questions/20248/enhancing-performance-of-join-query-for-mapnik-using-postgis) (à une époque où Stack Overflow n'avait pas encore vu son trafic s'effondrer...) ou à relancer un serveur de tuiles qui plantait sur un problème de concurrence[^1]. Sans oublier les spécificités d'IE5. Je me suis plongé dans les rouages de toutes les stacks : C++, Python, JS, Google Maps et des palettes de couleurs ; j'ai lu et adoré [Tufte](https://www.edwardtufte.com/posters-graph-paper/). C'était magique.

Et ce matin, entre deux cafés, en 15 minutes, j'avais sous les yeux la même carte des prix que celle qui m'avait pris des mois à construire. Je n'ai écrit ni prompt ni code : j'ai juste discuté quelques instants avec Gemini Neon (dans Antigravity) autour des données de transactions, et la carte parisienne est apparue. Trois mois de travail devenus 15 minutes : 2 000 fois plus productif. On n'est plus dans la même cour que le [« 10x developer »](https://en.wikipedia.org/wiki/The_Mythical_Man-Month), et on dépasse même les gains de la révolution industrielle. Dans la filature du coton, il a fallu un demi-siècle d'inventions (de la *Spinning Jenny* à la *Spinning Mule* motorisée !) pour gagner un facteur 100[^2]. Un facteur 2 000 en quinze ans, ça donne le vertige. Emporté par l'élan, je ne me suis bien sûr pas arrêté là. Quelques heures et trois cafés plus tard, j'avais un portail immobilier complet.

Ce prototype du matin, c'est [liais.fr](https://liais.fr/) (le *liais* est un calcaire parisien très fin et très dur qui a servi à bâtir nombre de monuments et d'immeubles de la capitale) : une carte des prix à la parcelle sur Paris et la Petite Couronne, des annonces récupérées directement sur les sites des agences, et une API pour les agents (IA).

En le regardant tourner, j'ai fait un bond quinze ans en arrière, à l'époque où chaque ligne se codait à la main et où accéder à la moindre donnée relevait du parcours du combattant. Beaucoup de bastions sont tombés depuis, même s'il en reste un étrangement figé.

## Années 2010 : Open Data et scraping de SeLoger

Au début des années 2010, je menais deux vies assez paradoxales autour de la donnée.

Le jour, vers 2012, je travaillais sur la cartographie immobilière chez Efficity. À l'époque, chaque jeu de données ressemblait à un coffre-fort. Pour avoir des cartes plus précises, on avait essayé de négocier avec l'IGN les parcelles du cadastre, la base d'adresses nationale et même des tuiles cartographiques : pour un acteur privé sur la France entière, l'ordre de grandeur d'une licence montait facilement autour de **100 000 €**[^3] avant le [passage de l'IGN en open data en janvier 2021](https://geoservices.ign.fr/). Quant à l'historique des ventes détenu par les notaires, la fameuse **base BIEN** en Île-de-France (et **Perval** en régions), il n'existait même pas de grille publique pour une extraction en masse : les licences B2B se négociaient sur devis, à plusieurs dizaines de milliers d'euros par mois (si ma mémoire est bonne, c'était plus de **30 000 € par mois** rien que pour avoir un refresh :)). Encore aujourd'hui, sur [basebien.com](https://www.basebien.com/), l'accès professionnel à la carte coûte **10 € HT les 30 références**, soit plus de 130 000 € HT pour acheter 400 000 ventes à l'unité. Sans un gros chèque dès le départ, impossible d'entrer sur le terrain.

En parallèle, pour récupérer les annonces, on scrapait SeLoger. C'était indispensable pour récupérer des données plus récentes et beaucoup plus riches que la base des notaires. On scrapait tellement le portail qu'un développeur de l'équipe avait un jour lancé tellement de requêtes qu'il avait temporairement fait tomber le site !

Le soir et le week-end, je basculais dans une tout autre ambiance avec l'association [Regards Citoyens](https://www.regardscitoyens.org/), connue pour [NosDéputés.fr](https://www.nosdeputes.fr/) : convaincre les parlementaires de libérer les données publiques.

À l'époque, l'Open Data en France tenait presque de la science-fiction. En décembre 2009, c'était le premier [*OpenDataCamp*](https://www.regardscitoyens.org/open-data-camp-paris/) à La Cantine, à Paris. En 2010, l'association publiait [*« Libérons les bureaux de vote ! »*](https://www.regardscitoyens.org/liberons-les-bureaux-de-vote/) parce qu'il était impossible de récupérer une simple carte centralisée des bureaux de vote sans démarcher mairies et préfectures une par une. Et en 2014, la communauté OpenStreetMap France bricolait encore la **BANO** pour reconstruire à la main la base d'adresses que l'État refusait d'ouvrir. On avait souvent l'impression de se battre contre des moulins à vent face à une machine parlementaire qui n'avançait pas.

Et pourtant, après la [*Loi pour une République numérique*](https://www.vie-publique.fr/loi/20755-loi-pour-une-republique-numerique) de 2016, presque tout ce qui coûtait autrefois une fortune s'est ouvert, couche après couche :

- [**DVF** (Demandes de Valeurs Foncières)](https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres/) en avril 2019, libérant enfin l'historique des ventes notariées ;
- Le [**cadastre vectoriel**](https://cadastre.data.gouv.fr/), les référentiels [**IGN**](https://geoservices.ign.fr/) (passés en open data en janvier 2021) et la [**Base Adresse Nationale (BAN)**](https://adresse.data.gouv.fr/) ;
- Les [**DPE de l'ADEME**](https://data.ademe.fr/) en juin 2020 ;
- La [**BDNB** (Base de Données Nationale des Bâtiments)](https://bdnb.io/) du CSTB fin 2023, qui croise une vingtaine de sources à l'échelle de chaque immeuble ;
- La base **SIRENE** de l'INSEE pour recenser les entreprises et les agences.

Cette carte des prix en moins de 15 minutes, l'Open Data y est pour beaucoup. Quelques mots ont suffi pour que Neon télécharge les **686 438 parcelles**, les **400 310 ventes notariées** et entraîne un modèle d'estimation à la parcelle (autour de 11 % d'erreur médiane hors échantillon, méthodologie détaillée sur [liais.fr/modele](https://liais.fr/modele)).

## Le dernier bastion : les annonces immobilières

Il manquait quand même une pièce au puzzle, et pas la plus simple : les annonces immobilières elles-mêmes. Celles-là restent jalousement gardées par les agrégateurs comme SeLoger dans leur forteresse.

Le contraste est d'autant plus grand aujourd'hui. Toute la donnée publique a fait un bond de dix ans, tandis que les grands portails d'annonces semblent décidés à rester bloqués en 2012. Côté acheteur, une page met **39,18 secondes** à charger, un mur anti-bot DataDome bloque dès la première requête d'un agent et on a encore du mal à savoir l'adresse exacte du bien.

Côté agences, ce n'est pas plus léger. Sans grille tarifaire publique[^4], les abonnements professionnels sur SeLoger comme sur Leboncoin semblent tourner couramment entre **400 € et plus de 1 000 € HT par mois** par agence, pour diffuser des annonces que ces mêmes agences publient déjà en clair sur leurs propres sites.

Rien de tout cela n'est pourtant une fatalité. Ailleurs en Europe, de vrais portails nationaux en production montrent qu'on peut faire bien mieux : [**Boligsiden**](https://www.boligsiden.dk/) au Danemark (coopérative d'agences) croise nativement annonces, données foncières publiques (*Tinglysning*), historique des ventes et risques locaux dans une interface sobre ; [**Hemnet**](https://www.hemnet.se/) en Suède affiche les prix finaux de vente et l'historique des enchères ; et [**Funda**](https://www.funda.nl/) aux Pays-Bas brille par sa lisibilité et sa transparence (historique de prix, statut « sous offre » ou « vendu » explicite).

## Les agents vont changer la donne

Pendant des années, ce statu quo a tenu parce que c'était relativement compliqué de rentrer en compétition contre un SeLoger : créer un portail from scratch, convaincre les agences de diffuser dessus, et changer les habitudes des acheteurs qui ont la fâcheuse tendance à toujours revenir cliquer au même endroit.

Vu la vitesse des progrès de l'IA, les comportements risquent de changer rapidement : on demandera simplement à son assistant : *« Trouve-moi un 3 pièces dans le 11e sous 850 000 €, vérifie les dernières ventes dans la rue et prends rendez-vous avec l'agent immobilier. »* Ces agents iront chercher les annonces directement auprès des agences ou via de nouveaux acteurs qui exposent des API propres.

Ce qui exigeait hier une équipe complète et un budget de startup se monte désormais en une matinée. Avec [liais.fr](https://liais.fr/), un projet de week-end, je me suis amusé à tester un portail que j'aimerais consulter aujourd'hui : rapide, direct, et nativement ouvert aux agents via une [API REST OpenAPI 3.1, un serveur MCP, Google A2A et un fichier `llms.txt`](https://liais.fr/api).

Il y a quinze ans, avec Regards Citoyens, on se battait pour libérer les données publiques. Ce combat-là a largement été gagné. Aujourd'hui, il reste un dernier bastion, les annonces immobilières, et il tombera peut-être prochainement.

François

[^1]: Merci Damien d'avoir fait un boulot exceptionnel !
[^2]: Plus précisément (merci Gemini...) : passer d'environ 50 000 heures de travail à 135 heures pour filer 100 livres de coton, soit un gain de 100 à 370 fois ([Acemoglu & Johnson, NBER](https://www.nber.org/papers/w32232)), alors qu'à l'échelle macro l'économie britannique ne progressait que de 0,3 % à 0,5 % par an.
[^3]: Ordre de grandeur issu de nos négociations directes de l'époque chez Efficity (couverture France entière, multi-usages et rediffusion web), les anciens barèmes commerciaux de l'IGN n'étant plus publiés en ligne depuis le passage en open data au 1er janvier 2021. Sur le modèle payant de l'époque, le [rapport Trojette remis au Premier ministre en 2013](https://www.vie-publique.fr/rapport/33606-ouverture-des-donnees-publiques-les-exceptions-au-principe-de-gratuite) chiffrait l'ensemble des redevances de données publiques en France à **35 millions d'euros en 2012**, dont environ **10 millions d'euros pour le seul IGN** (et autant pour l'INSEE), avec près de 15 % payés par d'autres acteurs publics. Je suis encore admiratif du boulot énorme effectué par son rédacteur Mohammed Adnène Trojette, merci à lui.
[^4]: Ni [SeLoger Pro](https://pro.seloger.com/) (groupe AVIV) ni Leboncoin Pro ne publient de grille tarifaire fixe en ligne : les abonnements se négocient exclusivement sur devis selon la zone géographique, le volume d'annonces simultanées et le pack choisi. Les retours d'agences et comparateurs métier ([Diffuze](https://www.diffuze.fr/blog/seloger-diffusion-annonces-professionnels), [Les Outils Immo](https://www.lesoutilsimmo.fr/outils/seloger)) situent un abonnement SeLoger classique entre **400 € et 900 € HT par mois**, et au-delà de **1 000 € HT** sur Paris ou avec les options de visibilité.
