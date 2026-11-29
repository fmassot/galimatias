---
title: "Five Coffees, a Real Estate Portal, and a Price Map"
description: "From locked, pricey real estate datasets in the 2010s to French open data and a portal built over five coffees on liais.fr."
pubDate: 2026-11-28
heroImage: '../../../assets/liais-carte-des-prix.png'
heroImageLight: '../../../assets/liais-carte-des-prix-clair.png'
projectUrl: 'https://liais.fr/'
projectLabel: 'Visit liais.fr'
---

About fifteen years ago, I started my life as a web developer on [a real estate price-mapping project](https://x.com/FrancoisMassot/status/274453825404956672). Price modeling, hunting down reliable transaction, parcel, and address datasets: it was a full-time job. [Django](https://www.djangoproject.com/), [PostGIS](https://postgis.net/), tile generation with the C++ [Mapnik](https://mapnik.org/) library, and late nights debugging [PostGIS query performance issues](https://github.com/mapnik/mapnik/issues/1080#issuecomment-3946196), [asking other developers for help on Stack Exchange](https://gis.stackexchange.com/questions/20248/enhancing-performance-of-join-query-for-mapnik-using-postgis) (back when Stack Overflow had not yet watched its traffic collapse...), or restarting a tile server crashing on a concurrency bug[^1]. Not to mention IE5 quirks. I dove deep into every layer of the stack: C++, Python, JS, Google Maps, color palettes; I read and loved [Tufte](https://www.edwardtufte.com/posters-graph-paper/). It was magic.

Then this morning, between two coffees, in 15 minutes, I was staring at the exact same price map that had taken me months to build back then. I didn't write a prompt or a line of code: I just talked for a few minutes with Gemini Neon (in Antigravity) about transaction datasets, and the Paris price map appeared. Three months of work compressed into 15 minutes: 2,000 times more productive. We're not even in the same league as the ["10x developer"](https://en.wikipedia.org/wiki/The_Mythical_Man-Month) anymore, and we're past the gains of the Industrial Revolution. In cotton spinning, it took half a century of inventions (from the *Spinning Jenny* to the power-assisted *Spinning Mule*!) to achieve a 100x gain[^2]. A 2,000x jump in fifteen years is dizzying. Carried away by the momentum, I obviously didn't stop there. A few hours and three coffees later, I had a full real estate portal.

That morning prototype is [liais.fr](https://liais.fr/) (*liais* is a very fine, hard Parisian limestone used to build many of the city's landmarks and buildings): a parcel-level price map covering Paris and its inner suburbs, listings collected straight from agency websites, and an API for (AI) agents.

Watching it run took me straight back fifteen years, to a time when every line was written by hand and getting hold of basic data was an uphill fight. Most of those walls have come down since, except for one corner that remains strangely frozen.

## The 2010s: Open Data and Scraping SeLoger

In the early 2010s, I lived two oddly contradictory lives around data.

By day, around 2012, I worked on real estate mapping at Efficity. Back then, every dataset sat inside a vault. To make our maps sharper, we tried negotiating with IGN for cadastral parcels, the national address database, and even map tiles: for a private company covering all of France, a license easily ran around **€100,000**[^3] before [IGN moved to open data in January 2021](https://geoservices.ign.fr/). As for historical sales held by French notaries, the **BIEN** database in the Paris region (and **Perval** elsewhere in France), there wasn't even public pricing for bulk access: B2B licenses were negotiated privately for tens of thousands of euros a month (if memory serves, it was over **€30,000 per month** just to get regular refreshes :)). Even today, pay-as-you-go access on [basebien.com](https://www.basebien.com/) costs **€10 excl. VAT per batch of 30 records**, which works out to more than €130,000 excl. VAT for 400,000 sales. Without a big checkbook from day one, you couldn't even step onto the field.

At the same time, to get active listings, we scraped SeLoger. It was essential to obtain fresher and far richer data than the notary database. We scraped the portal so aggressively that one developer on the team once fired so many requests that he temporarily took the site down!

By night and on weekends, I switched to a completely different world with the non-profit [Regards Citoyens](https://www.regardscitoyens.org/), best known for [NosDéputés.fr](https://www.nosdeputes.fr/): trying to convince French lawmakers to open up public data.

Back then, open data in France sounded almost like science fiction. In December 2009 came France's first [*OpenDataCamp*](https://www.regardscitoyens.org/open-data-camp-paris/) at La Cantine in Paris. In 2010, the group published [*"Libérons les bureaux de vote !"*](https://www.regardscitoyens.org/liberons-les-bureaux-de-vote/) because there was no central dataset of polling stations without calling city halls and prefectures one by one. And by 2014, the OpenStreetMap France community was still piecing together **BANO** by hand to build the national address database the state refused to release. Most days, it felt like tilting at windmills against a parliamentary machine that wouldn't budge.

And yet, after France's 2016 [*Loi pour une République numérique*](https://www.vie-publique.fr/loi/20755-loi-pour-une-republique-numerique), almost everything that used to cost a fortune opened up, layer by layer:

- [**DVF** (*Demandes de Valeurs Foncières*)](https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres/) in April 2019, finally releasing historical notarized property sales;
- [**Vector cadastral maps**](https://cadastre.data.gouv.fr/), [**IGN** reference datasets](https://geoservices.ign.fr/) (opened in January 2021), and the [**National Address Database (BAN)**](https://adresse.data.gouv.fr/);
- [**ADEME energy performance certificates (DPE)**](https://data.ademe.fr/) in June 2020;
- CSTB's [**National Building Database (BDNB)**](https://bdnb.io/) in late 2023, joining twenty-plus sources at the building level;
- INSEE's **SIRENE** registry for businesses and real estate agencies.

Open data deserves a huge share of the credit for that sub-15-minute price map. A few words were enough for Neon to download all **686,438 parcels** and **400,310 notarized sales**, and train a parcel-level valuation model (~11% out-of-sample median error, methodology published at [liais.fr/modele](https://liais.fr/modele)).

## The Last Stronghold: Property Listings

One piece of the puzzle was still missing, and not the easiest one: the listings themselves. Those remain tightly guarded inside the fortress of aggregators like SeLoger.

The contrast is even starker today. Every public dataset leaped forward a decade, while incumbent listing portals seem determined to stay stuck in 2012. On the buyer side, a page takes **39.18 seconds** to load, a DataDome anti-bot wall blocks an AI agent on the very first request, and it is still hard to find a property's exact address.

For agencies, the deal isn't much lighter. With no public price list[^4], professional subscriptions on SeLoger or Leboncoin seem to routinely run between **€400 and €1,000+ excl. VAT per month** per agency, just to distribute listings those exact agencies already publish openly on their own websites.

None of this is inevitable. Elsewhere in Europe, full-scale national portals prove a much better standard works in production: [**Boligsiden**](https://www.boligsiden.dk/) in Denmark (cooperatively owned by agencies) natively combines listings, public land-registry records (*Tinglysning*), past sales, and local risks in a clean UI; [**Hemnet**](https://www.hemnet.se/) in Sweden displays final sale prices and full bidding histories; and [**Funda**](https://www.funda.nl/) in the Netherlands stands out for its clarity and transparency (price history, explicit "under offer" and "sold" statuses).

## Agents Are About to Change the Game

For years, that status quo held because competing with a player like SeLoger was relatively hard: building a portal from scratch, convincing agencies to list on it, and changing the habits of buyers who have the stubborn tendency to always click back to the same place.

Given how fast AI is moving, habits could shift quickly: you will simply ask your assistant: *"Find me a 2-bedroom in the 11th arrondissement under €850,000, check recent sales on the street, and book a viewing with the real estate agent."* Those agents will go straight to agencies, or to new platforms exposing clean APIs.

What used to require a full engineering team and a startup's budget can now be built in a morning. With [liais.fr](https://liais.fr/), a weekend project, I had fun testing the kind of portal I'd actually want to use today: fast, direct, and natively open to agents through a [REST OpenAPI 3.1 API, an MCP server, Google A2A, and `llms.txt`](https://liais.fr/api).

Fifteen years ago, with Regards Citoyens, we were fighting to pry public data open. That battle was largely won. Today, one last stronghold remains, property listings, and it may soon fall.

François

[^1]: Thanks Damien for doing an exceptional job!
[^2]: More precisely (thanks Gemini...): going from roughly 50,000 hours of labor down to 135 hours to spin 100 pounds of cotton, a 100x to 370x gain ([Acemoglu & Johnson, NBER](https://www.nber.org/papers/w32232)), while at the macro level the British economy grew by only 0.3% to 0.5% a year.
[^3]: Ballpark figure from our direct licensing negotiations at Efficity at the time (full-France coverage, multi-use and web redistribution), as IGN removed its old commercial price lists after moving to open data on January 1, 2021. On the paid model of that era, the [2013 Trojette Report to the Prime Minister](https://www.vie-publique.fr/rapport/33606-ouverture-des-donnees-publiques-les-exceptions-au-principe-de-gratuite) documented **€35 million** in total French public-data royalties in 2012, including roughly **€10 million for IGN alone** (and another €10 million for INSEE), with about 15% paid by other public bodies. I still admire the enormous work done by its author, Mohammed Adnène Trojette, thank you to him.
[^4]: Neither [SeLoger Pro](https://pro.seloger.com/) (AVIV Group) nor Leboncoin Pro publishes a fixed public price list online: subscriptions are negotiated strictly by custom quote depending on geography, concurrent listing volume, and bundle tier. Agency reports and industry guides ([Diffuze](https://www.diffuze.fr/blog/seloger-diffusion-annonces-professionnels), [Les Outils Immo](https://www.lesoutilsimmo.fr/outils/seloger)) place a standard SeLoger subscription between **€400 and €900 excl. VAT per month**, rising past **€1,000 excl. VAT** in Paris or with paid visibility boosts.
