# Revisione: bronzo_pugnale

**Verdetto:** PRONTO — nessun difetto bloccante: `auto_checks` è pulito, la punta combacia con la lama, la guardia è leggibile contro l'impugnatura e la presa è coerente con la richiesta del cliente. Restano solo ritocchi minori, a discrezione dell'artista.

Nota sulle fonti: ho letto `feedback.md` (3 voci, del 2026-11-30 e del 2026-12-01). Prevale sul brief. `brief.md` non esiste, quindi mi sono basato solo su feedback e lezioni. Nel feedback il cliente chiede:
- lama piatta a cubo unico, senza puntini;
- guardia a contrasto con l'impugnatura;
- presa classica `[0,-90,-10]`;
- manico accorciato a 3,5 unità, con due sole fasce e un pomolo a disco piatto con cappuccio, diverso da quello delle spade.

Ho controllato tutto questo e il modello lo rispetta.

## Bloccanti — il cliente li rifiuterebbe
Nessuno.

## Importanti
Nessuno.

## Minori
- **Punta decentrata in profondità** — cubo `blade_tip` (z 7.375–8.375 contro 7.5–8.5 della lama) — nel render di lato e nel focus 3/4 sulla punta si vede uno scalino di 0.125 sul dorso. Nel 3/4 la punta sembra un "tettuccio" leggermente inclinato rispetto alla lama. Lo spessore è identico alla lama e la larghezza combacia (rombo 2.5 → diagonale 3.54, lama 3.5), quindi non è il difetto della punta "più stretta o più fine". Lo scarto è quello prescritto dalla lezione sullo z-fighting e il cliente non l'ha contestato. Se si vuole eliminarlo, serve un'alternativa che non crei z-fighting: non ho modo di dire se esista senza cambiare lo spessore.
- **Luce della punta incoerente con la lama** — `blade_tip` north/south — nella lama la luce è a sinistra (filo `dA` sul bordo sinistro). Nel render frontale della punta, il versante destro del tetto è più chiaro (east `d9`) del sinistro (up `d6`). Nella vista di lato la punta appare piatta e più chiara del fianco della lama (east `d9` contro la rampa `d8→d5`). È un dettaglio, ma a distanza di gioco può leggersi come un cappuccio più pallido.
- **Lama un po' larga per un pugnale** — `blade` 3.5 × 11 (+1.75 di punta), rapporto circa 1:3.7 — nel confronto con `project:bronzo_spada` il pugnale appare più tozzo. Il pugnale da 7 px è però una scelta già approvata nelle lezioni, quindi lo segnalo solo come osservazione.
- **Guardia più sottile e chiara delle altre armi di bronzo** — `guard_wing_*` e `guard_tip_*` — nel confronto la guardia della spada è bronzo scuro e massiccia, quella del pugnale è oro chiaro e filiforme (ali alte 1). Il feedback chiede oro per guardia e pomolo e una guardia leggibile, e lo è (gemma rossa, V angolare a ±22.5°). Se il cliente cerca "famiglia di bronzo", un tono di oro più caldo/scuro sulle ali le farebbe somigliare di più alla spada.
- **Cuoio quasi nero** — `grip`, colore `l0` `#160b12` — sotto `ferrule_top` e sopra `ferrule_bot` restano 1–2 righe quasi nere che da lontano sembrano un buco. La lezione sull'impugnatura corta chiede però di tenere circa 1/3 di cuoio scuro visibile, ed è rispettata. Basta schiarire `l0` di un tono, solo se disturba.
- **Operazioni ridondanti in `paint.json`** — le patterns di `grip`, `pommel_a` e `pommel_spike` compaiono 2–3 volte e le prime vengono sovrascritte. Non c'è effetto visivo, ma fa pulizia e riduce il rischio di regressioni.
- **Facce nascoste** — `ferrule_bot.down`, `pommel_a.up`, `pommel_spike.up` — si possono mettere in `hideFaces` per risparmiare UV (segnalato dal validatore).

## Cosa funziona (da non toccare)
- **Lama a cubo unico, senza rilievi.** Fasce pulite: filo chiaro a sinistra, scanalatura scura di 1 px chiusa a punta, AO in basso, nessun puntinato. Rispetta "profondità solo in texture".
- **Punta a rombo ruotato 45°.** Nei focus frontale e posteriore la silhouette è continua, senza scalini trasparenti né punta più stretta della lama. I buchi trasparenti di `blade_tip` (10/25 px per faccia) sono i ritagli voluti dell'`erase`: li ho guardati e sono confermati come intenzionali.
- **Guardia.** Nucleo a rombo con gemma rossa come punto focale. Ali a V a ±22.5° con terminali a rombo, ben leggibile e a contrasto con il cuoio rosso. Da dietro è simmetrica e pulita.
- **Impugnatura corta.** Due anelli e cordino rosso, pomolo a disco piatto con cappuccio e un disco sopra la ghiera bronzo. Diverso da quello delle spade, come chiesto. Gli smussi chiaro/scuro sul disco sono definiti.
- **Display.** Presa classica `[0,-90,-10]`: nel render "in mano" la punta va in avanti verso l'alto e il pugnale sta nella mano, a circa 0.8 blocchi, plausibile per un pugnale.
- **Densità e UV.** 2 px/unità uniformi, nessun overlap UV, nessuno z-fighting visibile.
- **Colori.** Rampa bronzo ricca (11 toni più mezzi toni) ma pulita, in linea con il livello dello scudo (variante D) che il cliente ha apprezzato.

## Controlli automatici
- **`auto_checks`:** nessuna segnalazione. Non ci sono ali animate né animazioni nello spec, quindi i controlli su gomito, ali e rotazione del braccio non si applicano. Ho confermato a vista la punta (larghezza e spessore) e la coerenza della lama.
- **`validate`:** 86/100.
  - *Facce trasparenti* (`blade_tip.north/south`): scartato, sono ritagli voluti (vedi sopra).
  - *Palette lontana dallo stile (54%)*: scartato. Il cliente vuole colori vivaci e saturi, e la lezione dice che il warning è accettato.
  - *Hue shift 1.7°*: l'ho guardato nei render. Le ombre sono prugna e le luci crema, ben visibili sulla lama, quindi non lo considero un difetto.
  - *"`blade` non tocca nessun cubo"*: falso positivo. Nei render la lama entra nel nucleo e nelle ali della guardia: la sovrapposizione in y va da 13.75 a 14.25.
  - *Facce nascoste*: confermate, vedi i minori.
- **Animazioni:** non presenti nello spec. Non ho nulla da verificare.
- **Limiti di questa revisione:**
  - Il render "in mano" è piccolo e il pugno copre l'impugnatura: non riesco a confermare a vista che sotto il pugno sporga solo il bordino inferiore della fascia. Dai valori, `translation [0,-0.7,-0.12]` è coerente con il centro dell'impugnatura a y≈9.25 e scala 0.57.
  - `firstperson`, `gui`, `fixed` e `head` non sono visualizzabili con gli strumenti e non li ho verificati.
- **Confronto con `bronzo_spada` e `bronzo_scudo`:** stessa rampa arancio-bronzo, stessa lama a fasce, stesso accento rosso. Lo giudico della stessa mano. L'unica differenza di rilievo è la guardia, più chiara e sottile.
