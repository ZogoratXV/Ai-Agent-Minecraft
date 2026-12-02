# Revisione: bronzo_pugnale

**Verdetto:** DA CORREGGERE (lieve) — geometria e texture sono pulite e rispettano le lezioni del cliente; resta solo da verificare/ritoccare la presa in mano, che dal render sembra cadere troppo in basso (pomolo al polso, fascia rossa fuori dal pugno).

Note sui documenti: brief.md NON esiste; ho usato feedback.md (4 voci, l'ultima del 2026-12-02 = "rifare da capo, T1 basilare, 6 cubi, lama piatta a cubo unico, presa classica, texture pulita, poche tonalità ma viva") che prevale su tutto. Non ho segnalato come difetti la mancanza di rombi/ali/gemme/ghiere né il pomolo a blocco: sono scelte volute del cliente. Non ci sono animazioni da controllare (bones vuoti, nessuna animazione).

## Bloccanti — il cliente li rifiuterebbe
- Nessun bloccante confermato con certezza. Il punto più a rischio è quello qui sotto, nella sezione Importanti.

## Importanti
- **Presa in mano da verificare/ritoccare** — display.thirdperson_righthand (rot [0,-90,-10], transl [0,-0.86,-0.15], scala 0.7) — nei render "in mano: lato destro" e "3/4" la manica/pugno copre il pomolo e la parte bassa del manico, mentre la fascia rossa e la guardia restano fuori dal pugno. La regola del cliente vuole la mano al CENTRO del manico, con sotto il pugno solo il bordino inferiore. La traslazione attuale è la formula teorica (8 − 9.25)·0.7 = −0.875 → (0, −0.86, −0.15), ma la lezione dice che questa formula lascia la fascia fuori dal pugno e serve una compensazione. Il render in mano è troppo piccolo per misurare con precisione (il tool non permette zoom sulla vista in mano): l'artista deve ingrandire e controllare. Correzione suggerita: spostare la traslazione lungo l'asse della lama di circa −0.5/−1 unità (cioè l'oggetto un po' più verso il polso/basso nello schema attuale) oppure ricontrollare sul render che il bordo inferiore della fascia rossa sia appena sopra il pugno e il pomolo sporga sotto, e non coperto dal polso. Cambia di poco la traslazione e ricontrolla.

## Minori
- **Impugnatura a "mattoncini" irregolari** — cubo `grip`, pattern ['1110','4321','3221','2210','1100','4332','2211'…] — nello zoom frontale/3/4 il cuoio sembra a macchie diagonali brunastre, non a fasce pulite orizzontali; la lezione dice "niente puntinato" e "fasce orizzontali". Suggerimento: righe a toni uniformi (es. '4443'/'3332'/'2221') con luce a sinistra e ombra a destra, senza variazioni a diagonale.
- **Manico troppo scuro** — `grip` usa l0/l1 (#170f1c, #2b1a26) quasi nero nella riga alta e in quella sopra la fascia: a distanza si legge come "buco nero" o outline. Alzare di un tono (l1/l2) le righe di AO.
- **Macchia scura in basso a destra della lama** — `blade` righe '4322102'/'4321102': il m0 in colonna 5 alla base crea un rettangolo scuro staccato dalla scanalatura (che si chiude 2 righe sopra). È la ricetta registrata nelle lezioni, quindi non la considero un errore, ma da vicino (render zoom fronte e 3/4) sembra una macchia; se si vuole proprio pulito: m1 al posto di m0 su quella colonna.
- **Pixel m4 a sinistra della spalla** — `blade` righe alte / `blade_tip` north: sotto il rombo, a sinistra, c'è un piccolo scalino chiaro (zoom fronte). Visibile solo da vicino; accettabile.
- **Proporzioni lama** — lama 3.5 larga su ~12.8 totale (rapporto ≈ 1:3.6), più tozza delle lame delle spade (5:30). Per un pugnale T1 è plausibile; la sagoma a confronto con la spada di bronzo è coerente, solo più "corta e larga". Nessuna modifica obbligatoria.
- **Pomolo = cubo semplice** (2.5×2×2.5) — lo stile chiede pomoli sfaccettati, ma il feedback del 2026-12-02 chiede esplicitamente il blocco per il T1: non è un difetto, lo segnalo solo perché la lezione del 2026-12-01 parlava di disco con cappuccio.
- **Display firstperson/gui/fixed/ground/head non verificabili** nel tool (render mostra solo terza persona). Ho controllato i numeri: gui/fixed con rot z −45 e translation −3.3/−3.5 compensano correttamente il centro modello (≈ y 15) a scala 0.6/0.65; firstperson sinistra è lo specchio di quella destra come il vanilla. Va guardato in gioco.

## Cosa funziona (da non toccare)
- Punta della lama: rombo 45° lato 2.5 (diagonale 3.54) centrato sulla spalla (y 23), spessore 1 come la lama, west/down cancellati. Dal zoom fronte/retro/3/4 combacia con la lama (né più larga né più stretta, nessuno scalino trasparente, nessuna V scura sulla spalla). Conferma `auto_checks`: nessuna segnalazione.
- Lama piatta a cubo unico: nessun listello/anima in rilievo, profondità solo in texture; fasce '5430213' pulite con filo quasi bianco, scanalatura corta e chiusa; nessun puntinato. Lato est chiaro / ovest scuro coerenti.
- Contrasto materiali: bronzo arancio (lama) / oro giallo (guardia, pomolo) / cuoio bordeaux scuro + cordino rosso vivo. Guardia leggibile contro il manico, colori vivaci e saturi come richiesto dal cliente.
- Manico corto e diverso da quello delle spade; geometria con soli 6 cubi, centrata (x/z = 8), nessun z-fighting.
- Confronto con project:bronzo_spada: stessa rampa bronzo, stessa tecnica di fasce e di punta; sembra dipinto dallo stesso autore. La scala (circa metà della spada) è credibile per un pugnale.

## Controlli automatici
- **auto_checks:** nessuna segnalazione (punta/lama verificate visivamente: confermato OK).
- **validate:** 86/100, 0 errori.
  - Warning trasparenza su blade_tip north/south/west/down: ATTESO (ritagli voluti del rombo; west/down cancellati), confermato guardando il render: nessun buco visibile.
  - Warning palette (60% vicino alla palette stile): accettato dal cliente (lezione "colori vivaci e saturi").
  - Info: 6 cubi (voluto, T1), copertura UV 24%.
  - Metriche: 21 colori, sat 0.64, contrasto 0.83, rumore 0.077, hue shift 13.3°, bordi scuriti 0.
