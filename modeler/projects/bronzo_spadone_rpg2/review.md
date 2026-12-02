# Revisione: bronzo_spadone_rpg2

**Verdetto:** DA CORREGGERE (lieve) — nessun difetto tra quelli già segnalati dal cliente è presente, ma l'asta in mano sembra tenuta dal pomolo e il modello è molto meno ricco dei riferimenti RPG Greatswords 2 che il cliente ha scelto come base.

Nota: `brief.md` e `feedback.md` NON esistono per questo progetto. Ho giudicato in base a lessons.md, notes.md e ai riferimenti. Il brief potrebbe essere superato, quindi chi legge verifichi con il cliente.

## Bloccanti — il cliente li rifiuterebbe
Nessun bloccante confermato.
- Punta della lama: guardata da vicino in fronte, retro, lato e 3/4 (focus su [5.5,27,6.5]–[10.5,32,9.5]). I bordi sinistro e destro del rombo coincidono con quelli della lama (111/269 px in entrambi), lo spessore è uguale e la punta non è più stretta né più fine. `blade_tip` ha lato 2.5 → diagonale 3.54 contro lama larga 3.5, quindi sporge di appena 0.02 per lato. È proprio ciò che il cliente chiedeva ("un pelo sporgente"). Non toccare.
- Lama a cubo unico, senza listelli né rilievi: confermato.

## Importanti
- **Presa in mano da verificare (rischio "pomolo nel polso").** Nel render "in mano", lato destro e 3/4, l'estremità del braccio cade sul pomolo (gemma `pommel_gem`, y≈-13). La fascia centrale `ring_mid` (y≈-6) resta circa 6 unità più avanti, verso la guardia. Il display è coerente con la formula in lessons: translation [0,10.16,1.79] = 13.75·0.75·cos10 per un centro impugnatura a y=-5.75. Il render però non mostra la mano sul centro. Lo stesso scarto si vede nella spada sorella `bronzo_spada_rpg2`, quindi può essere un limite del render. Correzione: confrontare in gioco o con una seconda verifica. Se la mano è davvero sul pomolo, alzare translation y di ~+4/+5 unità (~+3.5 con scala 0.75), poi ricontrollare che sotto il pugno sporga solo il bordino inferiore della fascia. Se è un limite del render, ignorare.
- **Troppo semplice rispetto al riferimento scelto dal cliente.** 35 cubi contro i 70–100 degli spadoni RPG Greatswords 2 (bismuth 99, enchanted 69, legion 84, midnight 71, plasma 80), e contro la regola "spadoni elaborati 70–100" di notes.md. Nel confronto affiancato i riferimenti hanno guardie scenografiche con molti cubi a ±22.5°/45° e rifiniture sporgenti ai lati. La guardia qui è larga ~12.5 unità ma piatta, con 4 penne per lato che si leggono come blocchi. Correzione: aggiungere dettagli di guardia e pomolo (corna o speroni secondari, rifiniture ai lati del nucleo, gola più articolata) restando a lama piatta come da lezione [CLIENTE].
- **Guardia confusa in 3/4.** Nella 3/4 front-left le penne `feather_c/d` (1.5 di larghezza, lunghe 3 e 3.5) formano blocchi arancio rettangolari. Il fascio di cubi attorno al nucleo si legge come un ammasso. Il lato di `wing_arm`/`wing_hand`/`claw` ha una buona sagoma in fronte, ma in 3/4 non c'è l'effetto "penne a strati" descritto in lessons. Correzione: accorciare le penne verso l'esterno, alternare meglio colori e spessori, oppure rastremare le facce east/west.

## Minori
- **Impugnatura quasi tutta ciano/nera.** Le fasce usano R0–R2 (ciano scuro) alternate a L0 (#140c12, quasi nero). Il ciano è l'unico colore d'accento ed è anche il colore dominante dell'impugnatura. Nel render dell'impugnatura una fascia (terza sezione, righe 'kjji'/'hhhh') sembra un buco nero. Lessons chiede cuoio bordeaux/marrone caldo e ~1/3 di cuoio visibile. Correzione: sostituire una parte dei toni R con cuoio caldo (rosso scuro/marrone) e sollevare L0 di un tono; tenere il ciano per intarsio e gemme.
- **Centro della lama grigio-lilla in cima.** Le colonne centrali a G3–G5 (steel) sotto la punta sono più chiare e fredde del bronzo attorno. Il ciano parte solo più in basso, con un salto di colonne scure (G3) tra i due. Si legge come un'anima d'acciaio, accettabile. Se non è voluta, usare toni bronzo scuri nell'anima.
- **Filo chiaro sul bordo del rombo in 3/4.** C'è una sottile riga pallida lungo il lato inferiore dell'east della punta (effetto dello spostamento di 0.125 in z). È appena visibile, non è la "V scura" delle lezioni. Un `erase` o un ritocco del bordo la toglie.
- **Palette a 26 colori** (il target è 12–19). Il warning "palette 83%" è accettato dal cliente.
- **Densità e UV.** Copertura UV 21% su 128×128. Il rapporto spazio/dettaglio è accettabile, non è un difetto.
- **Spigolo del pomolo.** `pommel_spike` va da -16 a -14.5, quindi from/to sono al limite Java (-16). Ruotato di 45° scende a circa -16.3. Il validatore non segnala nulla, ma se la rotazione dovesse contare nei limiti basta alzare il modello di 0.5 e compensare con display.translation y.

## Cosa funziona (da non toccare)
- Lama: larghezza 3.5 su 27, circa 1/8 della lunghezza, a fasce verticali pulite (filo chiaro 1 px, tono medio, ombra a destra) con zone di colore a gradini (punta chiara, corpo, base scura) e intarsio ciano che si accende verso la guardia. Nessun puntinato.
- Punta con cubo ruotato a 45° e metà inferiore cancellata con `erase`: nessun scalino, nessun buco visibile, rombo pari alla lama.
- Guardia a ali alzate (braccio 45°, "mano" 22.5°, rombo in cima, penne appese al bordo esterno): la sagoma in fronte e retro è angolare e simmetrica come da lessons, senza rastrello.
- Gemma a rombo centrale con cornice in bronzo che stacca la guardia in metallo scuro; pomolo con gemma, speroni e punta: leggibile e coerente con il nucleo.
- Impugnatura sottile con ghiere e anelli ottagonali (`ferrule_*_oct`) a fasce alternate.
- Scala: lunghezza totale ~47.8 unità (lama + punta ≈ 60%), thirdperson 0.75 → circa 2.2 blocchi, dentro l'intervallo 2.0–2.25 per l'arma finale a due mani.
- Nessun z-fighting visibile negli zoom, nessun buco trasparente fuori dalla punta (le facce trasparenti di `blade_tip` sono volute).
- Colori vivaci e saturi, contrasto alto, bronzo caldo con ombre fredde: coerente con la palette del cliente e con `bronzo_spada_rpg2` (stessa mano, stessa famiglia di materiali).

## Controlli automatici
- `auto_checks`: nessuna segnalazione (vuoti di animazione non applicabili, nessuna animazione nel progetto; ali non applicabili; punta lama confermata OK a vista; arma non ruotata dal braccio: non applicabile).
- `validate`: 93/100. Warning "pixel trasparenti" su `blade_tip.north/south` (10/25 px): CONFERMATO come atteso, sono i ritagli del rombo, nessun buco sulla lama. Info: `blade` non tocca altri cubi secondo il validatore, ma negli zoom è dentro `guard_core`/gola e nessun cubo fluttua; scartato. Palette 83% e densità: accettati dalle lezioni.
- Animazioni: il progetto non ne definisce (nessun bone), quindi non c'è nulla da verificare su gomiti delle ali o loop.
