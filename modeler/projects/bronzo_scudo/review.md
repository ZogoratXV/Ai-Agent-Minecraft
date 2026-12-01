# Revisione: bronzo_scudo

**Verdetto:** DA CORREGGERE — la forma è a posto, ma la texture frontale resta il punto debole: le "ali" dorate si leggono come strisce/tende e il campo è ancora poco ricco rispetto a quanto chiesto (Hooded Seraph). C'è anche una cucitura visibile fra piastra e punta.

_Nota: `projects/bronzo_scudo/brief.md` non esiste, quindi la revisione si basa su `feedback.md` (2 voci del 2026-12-01), sulle lezioni dello stile e su spec/paint. Il brief potrebbe essere assente o superato. Forma e geometria non vanno toccate (feedback #1)._

## Bloccanti — il cliente li rifiuterebbe
- **Ali dorate a barbe verticali = "tenda / canne d'organo / pettine"** — `plate.north`, pattern ali a x=2 e x=13 (sopra l'umbone) e a x=7/13, y=19 (sotto l'umbone) — evidenza: render frontale zoomato. Sopra l'umbone le barbe pendono in strisce giallo/ocra parallele a tutta altezza. Sotto sono due fasci a V di strisce con le punte irregolari che sembrano gocciolamenti. La lezione 2026-12-01 dice esplicitamente che penne verticali con punte staccate = pettine/canne d'organo e che le barbe vanno accorciate verso la punta. Il cliente ha già bocciato "strisce che sembrano una tenda". Correzione: ridisegnare le ali a mano con `pattern` come da lezione: bordo d'attacco curvo chiaro (g5/g4), una fila di copritrici, 3 remiganti separate da linee g1, barbe che si accorciano verso la punta. Togliere le penne sotto l'umbone (o ridurle a 1 piccolo ricamo di filetti) e lasciare 1 px di bronzo in ombra + 1 px AO fra ala e umbone.
- **Campo ancora piatto rispetto alla richiesta del cliente** — `plate.north`, rect [8,2]–[20,32] e ops pattern a bande — evidenza: nel render zoomato il campo bronzo è fatto di 4 bande orizzontali nette arancio→marrone, con grana `flow` quasi invisibile (rumore 0.037 contro 0.05–0.1 dello stile). Fra l'umbone e il bordo non c'è nessun ricamo d'oro né giochi di luce: solo i fasci d'oro. Il feedback #2 chiede "ricchezza di toni, tratti direzionali a basso contrasto, ricami d'oro, profondità". Correzione: aggiungere mezzi toni opachi fra le bande (la lezione dice che con colori #rrggbbaa il flow non si fonde), un filetto d'oro di 1 px a 2–3 px dal bordo (colonne 4 e 19) continuo nella punta, e 1–2 ricami d'oro a basso contrasto nel campo. Così la grana si vede senza diventare puntinato.

## Importanti
- **Cucitura orizzontale fra `plate` e `plate_point`** — y=4 (bordo inferiore di `plate`) — evidenza: nel fronte zoomato compare una linea orizzontale scura/chiara che taglia il campo in basso, con le bande della punta che non proseguono quelle della piastra. Correzione: allineare la rampa delle ultime righe di `plate` alle prime della punta (stesso tono sulla riga di giunzione) e continuare il filetto senza scalino. Non mettere confini di colore su diagonali locali (lezione 2026-12-01).
- **Spessore incoerente del bordo** — `rim_diag_l/r` e `stud*` / `crest` hanno z 7.25–9.75 (2.5), `rim_side_*` e `rim_top` z 7.5–9.5 (2). Nella vista laterale il basso dello scudo è più spesso dei lati e a metà altezza c'è un gradino. Correzione: portare `rim_diag_*` a 7.5–9.5 oppure documentare che è voluto per evitare z-fighting; se serve per z-fighting, tenere 0.125 di scarto e non 0.25.
- **Pioggia di ocra sul fronte della punta e dei lati**: il bordo sinistro e quello destro dei rim hanno toni diversi (sinistra molto chiara, destra scura) ma l'ultimo tratto del bordo basso passa da chiaro a scuro in modo brusco, visibile in 3/4 front-right low. Rifinire con una rampa più graduale.

## Minori
- 8 cubi `rivet_*` sono ancora nel modello ma cancellati con `erase`: non si vedono, però generano i 40 warning di trasparenza. Se non servono, rimuoverli dallo spec (meno cubi, validazione più pulita). Il cliente non li vuole (feedback #2), e infatti non compaiono nel render.
- `paint.json` contiene ops duplicate/ridondanti (fill+flow ripetuti sui rect [8,2], [8,10], [20,2], [20,10] e pattern sovrascritti più avanti). Non incide sul risultato visibile, ma conviene pulirlo prima di future modifiche.
- Retro: le righe in alto/in basso (w1 con w0 a trattini) formano un leggero effetto "pettine" in testa e in coda alle assi. Accettabile in gioco, ma si può uniformare.
- 41 colori unici (stile: 12–19): accettato dalla lezione "piastre ricche" (9–11 toni di rampa), non lo conto come difetto. La palette non è del tutto vicina allo stile (71%): atteso.

## Cosa funziona (da non toccare)
- Forma a goccia (rettangolo + rombo a 45°), cornice, tre fregi d'oro in cima e cresta: silhouette leggibile e coerente con la spada approvata.
- Umbone a rombi concentrici con gemma rossa: è il punto focale, pulito e senza puntini; coerente con la spada (gemme/cordino rossi).
- Retro in assi con giunti e maniglia con anelli rossi e staffe: ben leggibile, rampa scura vicina al cuoio della spada.
- Palette bronzo/oro/rosso nella stessa famiglia di `bronzo_spada` (confronto affiancato): sembra dello stesso autore.
- Display in mano: scudo verticale, faccia in avanti, maniglia nella mano (viste in mano frontale/laterale/3/4 controllate), scala da vanilla.
- Niente rivetti a puntini e niente riflessi diagonali staccati: le due richieste del cliente sono rispettate.

## Controlli automatici
- `auto_checks`: nessuna segnalazione (non sono presenti lame/ali; il progetto non ha animazioni, quindi non ho eseguito `preview_animation`).
- `validate`: 79/100. Warning: 40 facce con pixel trasparenti → confermati e giustificati dai rivetti cancellati con `erase` (nessun buco visibile nei render, ma meglio rimuovere i cubi); 41 colori unici → accettato dalla lezione sulle piastre ricche; palette 71% → atteso. Densità 2 px/u, 29 cubi, contrasto 0.69, bordi scuriti 0: ok. Rumore 0.037 sotto la fascia dello stile: coerente con il campo troppo piatto segnalato sopra.
- Confronto con `project:hooded_seraph`: l'asset è molto più piccolo e non confrontabile come scala; sulla ricchezza di toni il Seraph resta nettamente più ricco. Confronto con `project:bronzo_spada`: stessa famiglia cromatica, ok.
