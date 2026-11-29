---
title: "Five Coffees, a Real Estate Portal, and a Price Map"
description: "From locked, pricey real estate datasets in the 2010s to French open data and a portal built over five coffees on liais.fr."
pubDate: 2026-11-28
heroImage: '../../../assets/liais-carte-des-prix.png'
heroImageLight: '../../../assets/liais-carte-des-prix-clair.png'
projectUrl: 'https://liais.fr/'
projectLabel: 'Visit liais.fr'
---

Fifteen years ago, I took my first steps as a web developer on [a real estate price-mapping project](https://x.com/FrancoisMassot/status/274453825404956672). Modeling prices, hunting down reliable transactions, piecing together parcels and addresses: it was a full-time labor. [Django](https://www.djangoproject.com/), [PostGIS](https://postgis.net/), map tiles forged in C++ with [Mapnik](https://mapnik.org/), and late nights debugging [performance issues](https://github.com/mapnik/mapnik/issues/1080#issuecomment-3946196), [asking for help on Stack Exchange](https://gis.stackexchange.com/questions/20248/enhancing-performance-of-join-query-for-mapnik-using-postgis) (back when Stack Overflow reigned undisputed), or restarting a tile server crashing on a concurrency bug[^1]. Not to mention IE5 quirks. I dove into the gears of every layer: C++, Python, JS, Google Maps, color palettes; I read and admired [Tufte](https://www.edwardtufte.com/posters-graph-paper/). It was magic.

Then this morning, between two coffees, in 15 minutes, the exact same map appeared before my eyes. The one that had cost me months. No elaborate prompt, not a single line of code: just a few spoken words with Gemini Neon (in Antigravity) about transaction datasets, and Paris took shape parcel by parcel. Three months compressed into a quarter of an hour: 2,000 times faster. We are past the fable of the ["10x developer"](https://en.wikipedia.org/wiki/The_Mythical_Man-Month). Compared to the Industrial Revolution, in cotton spinning it took half a century of inventions (from the *Spinning Jenny* to the power-assisted *Spinning Mule*!) to achieve a 100x gain[^2]. A 2,000x jump in fifteen years is dizzying. Carried away by the momentum, I didn't stop there: a few hours and three coffees later, I had a complete real estate portal.

That morning prototype is [liais.fr](https://liais.fr/). *Liais* is that dense, fine Parisian limestone used to build so many buildings across the capital. Here, it carries a parcel-level price map covering Paris and its inner suburbs, listings collected straight from agency websites, and an API built for (AI) agents.

Browsing through it took me 15 years back, to a time when every line was written by hand and getting hold of the simplest dataset was hard. Many walls have fallen since. Yet one citadel remains, strangely frozen.

## The 2010s: Open Data and Scraping SeLoger

In the early 2010s, I lived two contrasting lives around data.

By day, I worked on real estate mapping at Efficity. Every database back then was a vault. To sharpen our maps, we tried negotiating with IGN for cadastral parcels, the national address database, all the way to map tiles: for a private company covering all of France, the bill easily ran around **€100,000**[^3], long before [IGN moved to open data in January 2021](https://geoservices.ign.fr/). As for historical sales held by notaries, the famous **BIEN database** in the Paris region, you had to negotiate hard and the invoice reached tens of thousands of euros a month (if memory serves, over **€30,000 per month** just to get updates :)). Even today, on [basebien.com](https://www.basebien.com/), professional pay-as-you-go access costs **€10 excl. VAT per 30 records**, or more than €130,000 excl. VAT to buy 400,000 sales one by one. Without a heavy check from day one, you couldn't even step onto the field.

At the same time, to gather listings, we scraped SeLoger. It was indispensable: their data was fresher and far richer than the notaries'. We crawled the portal so aggressively that a developer on the team ended up temporarily taking the site down!

By night and on weekends, I crossed to the other side with [Regards Citoyens](https://www.regardscitoyens.org/), the non-profit behind [NosDéputés.fr](https://www.nosdeputes.fr/): convincing lawmakers to return public data to the public it already belonged to.

Open data in France sounded almost like science fiction back then. In December 2009 came France's first [*OpenDataCamp*](https://www.regardscitoyens.org/open-data-camp-paris/) at La Cantine in Paris. In 2010, the group launched [*"Libérons les bureaux de vote !"*](https://www.regardscitoyens.org/liberons-les-bureaux-de-vote/), because it was impossible to get a simple national map of polling stations without reaching out to city halls and prefectures one by one. Even in 2014, the OpenStreetMap community was still piecing together **BANO** by hand to rebuild the address database the state kept under lock and key. Many evenings, it felt like tilting at windmills against a slow, deaf parliamentary machine.

And yet, the breach opened. After France's 2016 [*Loi pour une République numérique*](https://www.vie-publique.fr/loi/20755-loi-pour-une-republique-numerique), almost everything that once cost a fortune opened up, layer by layer:

- [**DVF** (*Demandes de Valeurs Foncières*)](https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres/) in April 2019, finally releasing historical notarized property sales;
- [**Vector cadastral maps**](https://cadastre.data.gouv.fr/), [**IGN** reference datasets](https://geoservices.ign.fr/) (opened in January 2021), and the [**National Address Database (BAN)**](https://adresse.data.gouv.fr/);
- [**ADEME energy performance certificates (DPE)**](https://data.ademe.fr/) in June 2020;
- CSTB's [**National Building Database (BDNB)**](https://bdnb.io/) in late 2023, joining twenty-plus sources at the building level;
- INSEE's **SIRENE** registry for businesses and real estate agencies.

Open data deserves a huge share of the credit for that sub-15-minute price map. A few words were enough for Neon to gather all **686,438 parcels** and **400,310 notarized sales**, and train a parcel-level valuation model (~11% out-of-sample median error, details at [liais.fr/modele](https://liais.fr/modele)).

## The Last Stronghold: Property Listings

Yet one stone was still missing from the edifice, and not the smallest one: the listings themselves. Those remain jealously guarded by aggregators like SeLoger.

The contrast is all the starker today. While the state was opening up the core public datasets, listing portals reinforced their fortress. For buyers, it is still hard to know a property's exact address, a DataDome anti-bot wall blocks an agent on the very first request, and those who tried to build listing aggregators were taken to court[^4].

For agencies, the bill isn't any lighter. No public price list[^5], professional subscriptions on SeLoger and Leboncoin seem to hover between **€400 and €1,000+ excl. VAT per month** per agency, just to publish listings those same agencies already display on their own websites.

None of this is inevitable. Elsewhere in Europe, full-scale national portals prove every day that we can do better: [Boligsiden](https://www.boligsiden.dk/) in Denmark (cooperatively owned by agencies) natively combines listings, public land-registry records (*Tinglysning*), past sales, and local risks in a clean interface; [Hemnet](https://www.hemnet.se/) in Sweden displays final sale prices and full bidding histories; and [Funda](https://www.funda.nl/) in the Netherlands stands out for its clarity and transparency (price history, explicit "under offer" and "sold" statuses).

## Agents Are About to Change the Game

For years, that old order held because taking on a player like SeLoger was hard: building a portal *from scratch*, convincing agencies to publish their listings on it, and shifting buyers who have the stubborn habit of coming back to the same place.

But at the pace AI is moving, habits may tip faster than expected: you will simply tell your assistant: *"Find me a 2-bedroom in the 11th arrondissement under €850,000, check recent sales on the street, and book a viewing with the real estate agent."* Those agents will pull listings straight from the source, from agencies, or from newcomers exposing clean APIs.

What used to require a full engineering team and a startup's budget can now be built in a morning. With [liais.fr](https://liais.fr/), born over a weekend, I had fun sketching the portal I'd actually want to open today: fast, direct, and natively open to agents through an [API, an MCP server, and an `llms.txt` file](https://liais.fr/api).

Fifteen years ago, with Regards Citoyens, we were waging battle to free public data. That fight was largely won. Today, one last stronghold remains, property listings, and its walls may soon give way.

François

*Translated from [the French original](/blog/liais/) with Gemini Neon.*

[^1]: Thanks Damien for doing an exceptional job!
[^2]: More precisely (thanks Gemini...): going from roughly 50,000 hours of labor down to 135 hours to spin 100 pounds of cotton, a 100x to 370x gain ([Acemoglu & Johnson, NBER](https://www.nber.org/papers/w32232)), while at the macro level the British economy grew by only 0.3% to 0.5% a year.
[^3]: Ballpark figure from our direct licensing negotiations at Efficity at the time (full-France coverage, multi-use and web redistribution), as IGN removed its old commercial price lists after moving to open data on January 1, 2021. On the paid model of that era, the [2013 Trojette Report to the Prime Minister](https://www.vie-publique.fr/rapport/33606-ouverture-des-donnees-publiques-les-exceptions-au-principe-de-gratuite) documented **€35 million** in total French public-data royalties in 2012, including roughly **€10 million for IGN alone** (and another €10 million for INSEE), with about 15% paid by other public bodies. I still admire the enormous work done by its author, Mohammed Adnène Trojette, thank you to him.
[^4]: On December 16, 2025, the Versailles Court of Appeal ordered the aggregator **Jinka** to pay **€60,000 in damages** to SeLoger (Digital Classifieds France) and delete its listings for infringing the *sui generis* database right ([MySweetImmo](https://www.mysweetimmo.com/2025/12/17/immobilier-seloger-fait-condamner-jinka-pour-extraction-et-reutilisation-illicites-de-ses-annonces/)), followed by a second ruling in July 2026 for misleading commercial practices ([Ondes de l'Immo](https://ondesdelimmo.com/juridique/immobilier/jinka-de-nouveau-condamnee-face-a-seloger-cette-fois-pour-pratique-commerciale-trompeuse)). Back in the 2010s, SeLoger (then Pressimmo On Line) had already sued aggregators such as **Yakaz** on the same grounds all the way to the Cour de cassation (November 12, 2015, no. 14-14.501, following an initial appellate dismissal covered on [Legalis](https://www.legalis.net/actualite/protection-dune-base-de-donnees-le-contenu-rien-que-le-contenu/)).
[^5]: Neither [SeLoger Pro](https://pro.seloger.com/) (AVIV Group) nor Leboncoin Pro publishes a fixed public price list online: subscriptions are negotiated strictly by custom quote depending on geography, concurrent listing volume, and bundle tier. Agency reports and industry guides ([Diffuze](https://www.diffuze.fr/blog/seloger-diffusion-annonces-professionnels), [Les Outils Immo](https://www.lesoutilsimmo.fr/outils/seloger)) place a standard SeLoger subscription between **€400 and €900 excl. VAT per month**, rising past **€1,000 excl. VAT** in Paris or with paid visibility boosts.
