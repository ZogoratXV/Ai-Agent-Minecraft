# Revisione: bronzo_pugnale

**Verdetto:** PRONTO — nessun difetto bloccante: i controlli sulle lezioni del cliente (punta, lama piatta, presa, guardia contro impugnatura) sono passati. Restano solo due note minori.

Base di lavoro: `brief.md` non esiste. Ho usato `feedback.md` (2026-11-30 e 2026-12-01), che chiede il pugnale ufficiale del set di bronzo, lama piatta a cubo unico, niente puntini, guardia leggibile contro l'impugnatura, presa classica e la ricchezza di texture dello scudo D. Dice anche che la geometria è stata semplificata dopo la revisione (tolti pommel_b e guard_throat_l/r, fasce wrap non più ruotate): non ho segnalato la loro assenza. Non ci sono animazioni, quindi non c'è nulla da controllare su ali, gomiti o loop.

## Bloccanti
Nessuno.

## Importanti
Nessuno.

## Minori
- **Presa in mano non verificata da vicino.** Il render "in mano" non ha uno zoom. Con la presa classica (rot [0,-90,-10], translation [0,0,0], scala 0.57) il centro dell'impugnatura (y=8, fascia 5–11) cade sull'origine, quindi la translation a zero è corretta per il progetto.
  - Nella vista laterale la mano sembra stringere la metà bassa dell'impugnatura, con il pomolo che sporge appena sotto il pugno. Non vedo il pomolo dentro il polso.
  - Evidenza: render "in mano: lato destro" e "3/4".
  - Suggerimento: se il cliente vede la mano troppo bassa, aggiungi circa +0.5 in `thirdperson_*hand.translation` y (compensazione di ~+2 unità × scala, come da lezione sulla presa).
  - Le pose firstperson, gui, ground e fixed non sono state renderizzate dal mio strumento; non le ho verificate.
- **Fianco destro della punta piatto.** `blade_tip` faccia `up` è riempita con `d6` unito. Nella vista 3/4 il fianco in ombra della punta è arancio uniforme, mentre la lama ha filo e fasce. Si nota solo da vicino.
  - Suggerimento (facoltativo): una colonna/riga di `d5` per il bordo in ombra.

## Cosa funziona (da non toccare)
- **Punta della lama.** Il rombo (lato 2.5, 45°, centro sulla spalla y=24.75) ha diagonale 3.54 contro lama larga 3.5: combacia entro 0.02 per lato. Spessore 1 come la lama, spostato di 0.125 in z, nessuno scalino trasparente. Confermato nei render zoom (fronte, retro, lato, 3/4): la punta non è più stretta né sporgente.
- **Lama piatta a cubo unico.** Nessun listello o strato. Fasce pulite: filo chiarissimo a sinistra, tono medio, scanalatura scura di 1 px chiusa a punta, ombra a destra, AO sulle ultime righe. Niente puntinato.
- **Guardia.** Castone a rombo con gemma rossa e V con terminali a 45°. È oro contro lama bronzo e impugnatura rosso scuro, quindi si legge bene. Nessun vuoto tra nucleo, ali e punte nel render zoom.
- **Impugnatura.** Cuoio rosso con zone scure, ghiere in bronzo, pomolo a rombo con punta (non un cubo semplice).
- **Coerenza col set.** Nel confronto con `project:bronzo_spada` e `project:bronzo_scudo` la rampa è la stessa e i materiali si distinguono allo stesso modo. Sembra dello stesso autore. La guardia oro è voluta dal feedback.

## Controlli automatici
- **auto_checks:** nessuna segnalazione (punta/lama, ali, rotazione). Confermato a occhio nei render zoom.
- **validate:** 86/100, 0 errori.
  - ⚠ Pixel trasparenti in `blade_tip.north/south` (10/25 px): **scartato**, sono il ritaglio voluto del rombo (metà inferiore cancellata con `erase`), non buchi.
  - ⚠ Palette: solo il 57% dei pixel è vicino a quella dello stile: **accettato**. La lezione §1 lo ammette, e la rampa a 11 toni è voluta dal cliente (scudo D). Lo stesso vale per i 30 colori unici e il hue shift basso (1.5°).
  - INFO: "blade non tocca nessun cubo": **scartato**. Il fondo della lama (y=13.75) è dentro `guard_core` ruotato (apice ~14.66) e nei render non c'è alcun vuoto.
  - Altre metriche: 14 cubi, densità 2 px/u, bordi scuriti 0, nessuno z-fighting segnalato.
