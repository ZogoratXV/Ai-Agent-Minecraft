# Revisione: bronzo_spada_wx2

**Verdetto:** DA CORREGGERE (lievemente). Sagoma, pannello, guardia e colori seguono bene le due immagini di riferimento del cliente. Resta un difetto visibile: la punta sul lato posteriore (south) è sporca e a zigzag.

**Nota sui documenti:** `projects/bronzo_spada_wx2/brief.md` e `feedback.md` non esistono. Ho giudicato in base alle richieste del cliente nel prompt e alle lezioni dello stile (sezione «wangxi» e voci [CLIENTE] del 2026-12-03). Il brief potrebbe essere superato.

**Riferimenti:** le immagini wangxi non sono registrate come riferimenti. `compare_with_references` rifiuta gli id `spada_rossa_scudo_guardia_3d` e `spada_pietra_occhio_3d`, e `list_references` non trova nulla. Le ho aperte direttamente da `styles/rpg_armi/references/wangxi/` e le ho confrontate a occhio. Il confronto automatico l'ho potuto fare solo con `project:bronzo_spada_wx`, la versione già bocciata.

## Importanti
- **Punta sporca sul lato posteriore (south)**
  - Dove: `blade_tip` e `blade` faccia south, sotto la spalla.
  - Evidenza: nei render con focus (vista «retro» e 3/4) il pannello scuro forma uno zigzag a gradini. Una striscia arancio obliqua parte vicino al perno, a sinistra. Una zona scura a cuneo si inserisce nel campo del pannello. Il fronte è pulito, il retro no. La lezione del 2026-12-03 descrive esattamente questo difetto.
  - Correzione: ridipingere la south della punta come specchio della north (righe invertite). Le colonne scure p0/p1 della lama si devono fermare sul bordo inferiore diagonale della punta. Nella zona del triangolo coperto dalla punta usare un tono medio (p2) e non le colonne scure ruotate. Verificare di nuovo con `focus` sulla vista retro.
- **Scalino sul fianco destro della punta, sul fronte**
  - Dove: `blade` e `blade_tip` north, in alto a destra.
  - Evidenza: il bordo chiaro si interrompe in un blocco arancio a scalino e la colonna scura del pannello finisce sotto di esso. Nell'immagine di riferimento rossa il bordo chiaro corre continuo lungo il taglio fino all'apice.
  - Correzione: far proseguire il filo A/B senza interruzioni lungo il taglio e fino al fianco destro. Chiudere la colonna scura una riga più in basso, come fa il riferimento.

## Minori
- **Sporgenza di 0.125 della punta**
  - Evidenza: nella vista 3/4 e di lato si vede un filetto chiaro e un piccolo scalino dove `blade_tip` (z 7.625–8.625) sporge dalla lama (z 7.5–8.5).
  - È la tecnica anti z-fighting prevista dalla lezione e `auto_checks` non segnala nulla. Si può lasciare così o tagliare la striscia, tenendo però la punta a 0.125 di spostamento per evitare lo z-fighting.
- **Guardia in due pezzi**
  - Evidenza: `guard_plate` 12×4.5×2 più `guard_point` a V. Nel 3/4 la piastra sembra una scatola dritta con un cuneo sotto, non un triangolo unico come nel riferimento rosso. Il riferimento ha anche più spessore e un ala laterale pronunciata.
  - Suggerimento: se il cliente chiede ancora «più guardia», allargare la piastra a 13–14. Oppure dare alla V la stessa luce del bordo della piastra, perché oggi il passaggio è poco leggibile (stesso g-ramp, poco contrasto).
- **Guardia poco satura**
  - Evidenza: g3 (#a0646e), g4 e g2 sono malva spento accanto alla lama arancio/rosso saturo. Il riferimento rosso ha la stessa scelta, quindi è coerente, ma il cliente ha chiesto «colori saturi».
  - Suggerimento: spostare di poco g3/g4 verso un rosso-viola più saturo, senza toccare la gemma.
- **Ombra viola**
  - Evidenza: sulla lama il lato in ombra (bE #561a3a, p0 #5f1838) è bordeaux. Il viola vero compare solo sulla guardia (g0–g2).
  - Suggerimento: spostare p0/bE e il lato west un po' verso il viola (es. #4a1a48).
- **Macchie chiare nel pannello**
  - Evidenza: i blocchetti p4 2×1 sulla metà sinistra e p1 sulla destra sono sparsi a quote diverse. Nel riferimento i gradini seguono la direzione del bordo.
  - Suggerimento: allinearli in 2–3 file di gradini, oppure ridurli.
- **Impugnatura e pomolo**
  - Evidenza: impugnatura 2×5 con una sola ghiera in alto e nessun anello in basso. Pomolo a rombo piccolo di 3 unità, con gemma dipinta.
  - Va bene per un T1 e la presa in mano è corretta (il display usa la formula della lezione, centro impugnatura a y=-5.5). Nel render «in mano» la mano cade sull'impugnatura ma il pomolo è molto piccolo. Se serve più presenza, ingrandire il pomolo a 3.5.
- **Texture fuori dalla palette dello stile**
  - Il validatore segnala solo il 34% dei pixel vicino alla palette dello stile. Il warning è accettato dalle lezioni (colori vivaci [CLIENTE]).

## Cosa funziona (da non toccare)
- **Lama massiccia**
  - È 6.5×20 con punta, rapporto circa 1:3.1, dentro il 1:3–1:3.5 richiesto.
  - È un cubo unico e tutta la profondità è dipinta.
  - La punta è una diagonale a 22.5° senza sporgere né restringere la sagoma sul fronte.
- **Pannello dipinto**
  - Bordo chiaro di 2 px a sinistra, riempimento incassato: metà sinistra arancio, metà destra bordeaux.
  - Legge in modo molto simile alla spada rossa di wangxi.
- **Guardia grande**
  - È più larga della lama (12 contro 6.5, circa 1.85×) e chiude in basso con la V.
  - La gemma ha 1 px bianco di riflesso e cornice scura.
  - L'arancio sul malva ha contrasto: non sparisce come sull'oro, vedi la lezione del 2026-12-03.
- **Colori**
  - Palette satura con rampe a hue-shift.
  - Il bordo chiaro e l'ombra sul lato destro e inferiore danno volume.
- **Pochi cubi**
  - 8 cubi, sotto il limite T1 di 18.
  - Texture 64×64 con 74% di copertura, nessun z-fighting e nessuna sovrapposizione UV visibili nelle UV map.
- **Confronto con la versione precedente**
  - Rispetto a `bronzo_spada_wx` (bocciata) risolve i quattro punti del cliente: lama massiccia, punta diagonale, pannello, guardia unica con gemma.
- **Animazioni**
  - Il progetto non ha bone né animazioni. I controlli su gomiti e ali non si applicano.

## Controlli automatici
- **auto_checks:** nessuna segnalazione. Il controllo sulla punta (larghezza e spessore uguali alla lama) è confermato dal render con focus: sul fronte la punta combacia con la lama.
- **validate:** punteggio 93/100, 0 errori.
  - Un solo warning, sulla palette: solo il 34% dei pixel è vicino alla palette dello stile. È accettato dalle lezioni [CLIENTE], quindi lo scarto.
  - Metriche: 8 cubi, 2 px/unità, 31 colori, saturazione 0.56, contrasto 0.74.
- **Difetti trovati solo guardando i render:** la punta south sporca e lo scalino a destra sulla north. I controlli automatici non li vedono.
