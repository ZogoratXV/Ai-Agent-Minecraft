# Revisione: bronzo_scudo

**Verdetto:** DA CORREGGERE. La forma è a posto e non va toccata, ma la texture v3 rimette i rivetti a puntini già bocciati nella v1. Il campo cremisi domina l'insieme più di quanto faccia nella spada approvata.

Nota: `brief.md` non esiste. Ho usato `feedback.md` (2026-12-01: rifare la texture mantenendo la forma, stessa famiglia della spada approvata bronzo/oro/rosso, niente puntini, macchie o riflessi diagonali staccati) e le lezioni dello stile. Non ci sono animazioni nel progetto, quindi non ce n'era nessuna da verificare.

## Bloccanti — il cliente li rifiuterebbe
- **Rivetti a puntini sul bordo e sulla punta.**
  - Dove: cubi `rivet_l1/l2/r1/r2/t1/t2/dl/dr` (8 cubi 1×1×0.5 sporgenti), vista fronte e 3/4.
  - Evidenza: nello zoom fronte e 3/4 si leggono come 8 puntini bruno-scuri (gb2/gb1) staccati dal bordo bronzo. Nella 3/4 sembrano bitorzoli sporgenti. I due sulla diagonale in basso (`rivet_dl/dr`) sono rombetti scuri isolati sul bordo chiaro.
  - Il feedback dice «evitare puntini» e la lezione [CLIENTE] sullo scudo boccia esplicitamente i «rivetti a puntini». Qui il problema si ripresenta con altra forma.
  - Correzione: eliminare i cubi `rivet*`. In alternativa, dipingere i rivetti come tacche nel bordo, nello stesso tono del bordo (bz5 luce | bz3 | bz1 ombra), senza il corpo scuro gb. Le lezioni prevedono rivetti 2×2 con luce e ombra, ma restano sulla piastra e non sul bordo. Il rivetto scuro 1×1 non va bene. La soluzione più sicura è toglierli e lasciare il bordo a fasce pulite, come la lama.

## Importanti
- **Il campo cremisi occupa ~65% della faccia frontale: lo scudo di «bronzo» legge come uno stendardo rosso.**
  - Dove: `plate.north` e `plate_point.north`, rect rd1 / rd0 su 24×30, mezza piastra rd0 quasi nera.
  - Evidenza: nel confronto con `project:bronzo_spada` il bronzo domina la lama e il rosso resta solo sull'impugnatura e sulla gemma. Qui la parte destra è bordeaux scuro (#5a1230), molto più cupa del resto della famiglia.
  - Il feedback chiede «stessa famiglia, palette bronzo/oro/rosso». Il rischio è che il cliente dica che non sembra bronzo.
  - Correzione: rendere il campo bronzo a fasce pulite, come da lezione «piastre e scudi» (sx bz4→bz3→bz2, dx bz3→bz2→bz1, nervatura centrale). Tenere il rosso solo per l'umbone/gemma e come intarsio di 1 px nelle scanalature. In alternativa, rialzare la metà destra da rd0 a rd1/rd2 per ridurre il contrasto scuro. Decide il cliente: segnalarglielo.
- **Filetto diagonale della punta asimmetrico.**
  - Dove: `plate_point.north`, riga 13 del pattern ('ggggggggggggg0000').
  - Evidenza: nello zoom frontale a [3,-1,8]-[13,6,9.5] il filetto dorato continua sul bordo sinistro della punta ma sulla metà destra non c'è. La destra resta rd0 piatto, e la cornice appare aperta da un lato.
  - Correzione: ripetere il filetto anche sulla metà destra della punta, in bz3 come la colonna destra della piastra, parallelo al bordo del rombo (riga o colonna locale).
- **Il retro ha tacche scure irregolari.**
  - Dove: `plate.south`, 4 `line` gb1 da 3-4 px (4,10-13; 10,16-19; 15,10-13; 20,17-20).
  - Evidenza: nel render retro sono segni scuri sparsi, a quote diverse, senza logica. Si leggono come macchie, che il cliente rifiuta. Le assi gb2/gb3/gb1 e i giunti orizzontali sono invece puliti.
  - Correzione: toglierle, oppure sostituirle con giunti regolari (un filo gb3 dopo ogni giunto, come da lezione §3.7).

## Minori
- Il pezzo di nervatura (`rib`) sporge sotto l'apice della punta con un piccolo moncone bruno-arancio (zoom fronte, base della punta). Accorciarlo al bordo interno del rombo (from y ≈ 0.5).
- All'incontro tra `rim_side_r` e `rim_diag_r` c'è una piccola tacca a scalino. Si vede a destra nello zoom 3/4, a quota y≈4.
- La fascia sinistra bz5 (#fff2c0) è quasi bianco-crema su `rim_side_l`. Resta leggibile, ma rischia di tornare «bianco su bianco» in gioco. Può usare bz4 come filo.
- Il validatore segnala che solo il 63% dei pixel è vicino alla palette di stile. Il warning è accettato dalle lezioni (colori saturi voluti dal cliente).
- Il retro mostra la punta in gb2 uniforme: è coerente con la regola «tinta unita sulle facce ruotate», quindi va lasciato così.
- Il volume dei cubi (29) è corretto per un oggetto semplice, ma i 3 pomelli in cima (`stud_l/r`, `crest`) con i rivetti T aggiungono rumore sul bordo alto. Dopo aver tolto i rivetti, controllare che la sommità resti leggibile.

## Cosa funziona (da non toccare)
- **Forma a goccia.** Rettangolo + punta a rombo da 45° con bordi diagonali che si toccano senza vuoti. Nessun buco trasparente visibile da fronte, retro o 3/4.
- **Gemma e umbone.** L'umbone a rombi concentrici con la gemma rossa è il punto focale e si legge bene, con luce in alto a sinistra e ombra in basso a destra.
- **Bordo e nervatura.** Il bordo rialzato a fasce chiare/scure e la nervatura centrale sono puliti e coerenti con la lama della spada.
- **Presa in mano.** La maniglia con anelli rossi e le fasce di cuoio sul retro sono coerenti con l'impugnatura della spada approvata. Nel render «in mano» il piatto sta verticale, con la faccia in avanti e la maniglia a ridosso del braccio. La mano stessa non si distingue bene nella vista laterale, quindi la presa è plausibile ma non verificabile al pixel.
- **Scala.** Lo scudo, alto ~22 unità, arriva a spalla/testa nel render in mano ed è proporzionato.

## Controlli automatici
- **auto_checks:** nessuna segnalazione. Non sono verificabili qui né ali né arma/punta della lama (non pertinenti a uno scudo), e non c'è un listello a rilievo sulla lama.
- **validate:** 93/100, 0 errori, 1 warning.
  - Il warning «palette 63%» è accettato dalle lezioni [CLIENTE].
  - Metriche: 29 cubi, 2 px/u, 19 colori, saturazione 0.65, rumore 0.04, bordi scuriti 0.08.
  - Copertura UV 35%: nessuna sovrapposizione né z-fighting rilevato dal validatore. Non ho visto z-fighting nei render.
- **Confermato dopo il render:** i rivetti a puntini e il filetto asimmetrico. **Scartato:** nessun problema di bordo trasparente o di punta, né di geometria.
