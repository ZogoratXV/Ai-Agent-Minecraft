# Revisione: frassino_bastone

**Verdetto:** DA CORREGGERE. Modello e presa in mano sono puliti, ma il legno è beige-crema pallido, in contrasto con la lezione [CLIENTE] sul legno caldo e saturo. L'unico altro intervento serio è sulla palette, ridotta solo in parte.

**Nota sui documenti:** `projects/frassino_bastone/brief.md` e `feedback.md` NON esistono. Ho giudicato solo con lessons.md/notes.md dello stile e con spec/paint. Il brief potrebbe essere superato o mancante. Se il cliente ha chiesto esplicitamente un frassino chiaro, il punto 1 qui sotto decade.

## Bloccanti — il cliente li rifiuterebbe
1. **Legno pallido e quasi monocromatico** — cubi `shaft_up`, `shaft_low` (paint.json rampa `W0..W7`: #c0aa80, #dcc79a, #ecd9ab, #f7e9c2, #fff6da). Evidenza: in tutti i render l'asta, che è la parte più estesa, è beige-crema chiaro con contrasto interno bassissimo. Sembra un "bianco su bianco" con poca definizione. È una lezione [CLIENTE] vincolante: "Colori vivaci e saturi, mai spenti. Legno caldo arancio-dorato (#6a2c26 #9a5230 #cd8745 #e8b366 #f5d48a)". Nello stesso file di lezioni i colori pallidi/smorti sono già stati bocciati sull'oricalco. Il bastone è identico per tonalità al `frassino_arco` (stesso grigio-crema), quindi sembra una scelta di set. Ma la lezione non prevede eccezioni per il frassino. Correzione: ridefinire a mano la rampa del legno (5 toni della lezione, o un frassino dorato caldo che stia dentro quella rampa), mantenendo filo chiaro a sinistra, ombra a destra e le vene `flow` a bassissimo contrasto. Chiedere al cliente se il frassino chiaro è voluto, e allineare arco e bastone.

## Importanti
1. **Palette fuori misura** — validate: 36 colori unici (tipico 16), solo 44% dei pixel vicino alla palette dello stile. La rampa B ha 11 toni, quella W 10, e si aggiungono G, L e R. La saturazione dei rossi accettata dal cliente copre solo in parte il warning. Correzione: ridurre B a ~7 toni e fondere G (foglie oro) con B/oro della rampa; eliminare i toni inutilizzati (W0, W7 se non si usano).
2. **Chiome `leaf_l` / `leaf_r`** — due rombi oro (G) ai lati del collare, 1.5×1.5×0.5 a 45°. Nel render frontale e 3/4 sembrano gemme o borchie appese al collare, non fanno parte dell'artiglio. Il nome "leaf" e la lezione "bastoni PULITI, niente foglie" li rendono a rischio. Sono sulla testa e non sono rametti, quindi non sono vietati. Correzione: o diventano radici/artigli che partono dal collare (cubi ruotati allungati verso l'esterno, nello stesso bronzo dei bracci), oppure si tolgono. In ogni caso rinominarli.
3. **Testa sottile di profilo** — da est/ovest la testa è una lama di 0.5–1 unità con in mezzo il cristallo (`arm_tip` 0.5, `arm_mid` 1). Il vano tra gli artigli sparisce, e da lato il bastone ha un "ago" in cima. Non è un errore grave. Se il cliente vuole una testa leggibile a 360°, aggiungere due artigli in profondità (z) o ruotare di 90° una coppia.

## Minori
- **Spessore dell'asta** — `shaft_low` 1.5×1.5, grip e `shaft_up` 2×2: la parte sotto l'impugnatura è più sottile della parte alta. Si vede come scalino alle ghiere. Sembra una rastremazione voluta, ma il motivo va confermato.
- **Cubi staccati** — validate segnala `arm_mid_r/l` come non a contatto: falso allarme, nei render zoomati (fronte, retro e 3/4) si agganciano al braccio diagonale senza fessura.
- **paint.json** — contiene ripetizioni delle patterns della gemma (north/south riscritte 4–5 volte, alcune scambiate). Lo stato finale è corretto: highlight in alto a sinistra sulla north e specchiato sulla south, come da lezione. Va comunque ripulito per evitare regressioni quando si rimette mano.
- **Vene del legno** — nella vista 3/4 si vedono alcune macchie irregolari di toni Wv/Wu e il "nodo" dipinto di 2×4 px sul north di `shaft_up`. Non è puntinato, ma un frassino pulito (lezione sui bastoni) starebbe meglio con vene più lunghe e continue.
- **Display** — `head` ha translation y=10, scala 0.6 non verificata. La mano sinistra riusa gli stessi valori mirrorati e va bene.
- **Gemma** — rubino rosso. La lezione cliente cita "cristalli ciano/viola luminosi" mentre notes.md ammette ciano, verde acqua o rosso. Basta confermare col cliente.

## Cosa funziona (da non toccare)
- Sagoma e proporzioni: asta di ~43 unità, tre parti leggibili (puntale, impugnatura a fasce, testa con cristallo), testa più ornata e più larga del resto.
- Presa: la fascia rossa dell'impugnatura è centrata a y=8, quindi display translation [0,0,0] va bene. Nei render "in mano" la mano cade sulla fascia, con anelli oro sopra e sotto.
- Scala in mano: ~1.7 blocchi, la punta arriva sopra la testa, nel range cliente 1.6–1.9. thirdperson 0.65, firstperson 0.6, gui 0.48 con rot -45° su z, ground 0.4 sono coerenti con la lezione.
- Impugnatura: fasce rosse con intreccio, cuoio scuro sopra e sotto (~1/3), ghiere e anelli oro con smusso chiaro/scuro. Come richiesto dalle regole dello stile.
- Gemma a rombo 6×6 con luce in alto a sinistra, ben definita, unico colore saturo come da notes.
- Artigli bronzo a due segmenti + punta a 22.5° (multipli di 22.5° rispettati), gomito senza fessure.
- Pomolo/puntale a rombo ruotato con base a disco: non è un cubo semplice.
- Nessuna animazione nello spec, quindi non c'erano alette/ali da controllare.

## Controlli automatici
- **auto_checks:** nessuna segnalazione. Non ci sono lame né ali, quindi le verifiche su punte/lame e ali non erano applicabili.
- **validate:** 86/100, 0 errori. Warning "36 colori unici" e "solo 44% vicino alla palette" **confermati** e riportati come Importante 1; il warning palette sul rosso è accettato dalle lezioni, ma 36 colori sono troppi anche per quel margine. INFO "arm_mid_r/l non toccano": **scartato** dopo aver guardato i render zoomati della testa. Copertura UV 55%. Nessun z-fighting, nessun overlap UV né fori trasparenti visibili.
- **Compare con frassino_arco:** stessa mano (stessa rampa legno, grip rosso e oro, ghiere uguali): il set è coerente. È proprio per questo che il difetto del legno pallido va corretto su entrambi.
