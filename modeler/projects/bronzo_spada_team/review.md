# Revisione: bronzo_spada_team

**Verdetto:** DA CORREGGERE — la punta della lama sporge ai lati della lama (stesso difetto già rifiutato sullo spadone di bronzo); il resto è pulito e ben presentato.

Nota: feedback.md esiste ed è l'unica voce (2026-11-30): rifare la spada di bronzo a una mano e confrontarla con `project:bronzo_spada` (approvata). Non chiede animazioni, quindi non c'è nulla da animare. Non ho trovato decisioni successive che contraddicano quanto segnalo.

## Bloccanti — il cliente li rifiuterebbe
- **La punta è più larga della lama e sporge di "un pelo" ai lati** — cubo `blade_tip` (lato 3.5, ruotato 45° su z, centro y=28.775) — render con focus [5,27.5,7]–[11,30,9], viste fronte, retro e 3/4. Il rombo è largo 4.95 nel punto massimo (y=28.775, cioè 0.225 sotto la spalla a y=29), mentre la lama è larga 4.5. Sotto la spalla compaiono due "orecchie" di ~0.22 unità per lato (fronte: punta 250 px contro lama 226 px; rapporto 1.10 = 4.95/4.5). Nel 3/4 si vede lo spigolo destro che esce dalla sagoma. È la stessa lamentela del cliente ("più fina e un pelo sporgente"). `auto_checks` non ha segnalato nulla, ma a occhio il difetto è evidente da vicino.
  Correzione: la formula della lezione vale solo alla spalla; il vertice laterale del rombo sta sotto la spalla e sporge. Scegli un rombo il cui vertice laterale cada esattamente sulla spalla (centro del rombo = spalla, lato 3.5 → larghezza 4.95, quindi lama 5.0 con from x 5.5 / to 10.5, oppure rombo di lato 3.0 con centro a 29.0 → 4.24 su lama 4.25). In alternativa riduci il rombo e riallinea il centro in modo che larghezza massima ≤ larghezza lama (lato 3 centrato sulla spalla ± 0.25 non sporge su lama 4.5). Rieseguire `auto_checks` e un render con focus alla spalla.
- **La punta sporge anche in spessore** — `blade_tip` z 7.375–8.375 contro `blade` z 7.5–8.5 (spostamento di 0.125 per evitare lo z-fighting). Nella vista laterale (zoom lato) la punta risulta spostata e si nota un gradino sul bordo a sinistra della base; il cliente aveva chiesto lo stesso spessore. Lo spessore è uguale (1), ma lo sfalsamento resta visibile come "sporgenza". Correzione: se si tiene lo shift, farlo di 0.0625 (non è multiplo di 0.5 ma i pixel non cambiano perché la faccia è sottile) oppure nascondere le facce che confinano con la lama e usare spessore 1 centrato su z=8 (7.5–8.5) con le facce nord/sud a z diverso solo di 0.01 non è ammesso: preferibile ridurre il rombo a spessore 0.75 centrato, così sta dentro lo spessore della lama senza sporgere. Verificare poi lo z-fighting con `validate`.

## Importanti
- **Cucitura visibile tra lama e punta sul retro** — `blade.south` / `blade_tip.south` — render retro con focus: linea orizzontale netta a y≈29 e le fasce della punta (arancio largo a sinistra, scuro a destra) non proseguono quelle della lama (che ha fasce più strette e la scanalatura bz0 più in basso). Il filo chiaro del bordo sinistro della lama finisce a scalino sotto la punta. Correzione: ridisegnare la `south` della punta in modo che le colonne alla spalla coincidano con la riga in cima della lama ('543332214' ripetuta).
- **Cima della scanalatura sulla fronte disordinata** — `blade_tip.north` e ultime righe di `blade.north` — focus fronte: la fine della scanalatura sale a zig-zag con 3–4 gradini di pixel bz3/bz2/bz1 irregolari e un pixel arancio che sporge a sinistra della scanalatura. La lezione dice di chiudere la scanalatura a punta, pulita (bz1 al centro, poi bz0) e di non avere riflessi staccati. Correzione: riscrivere le righe in cima con la sequenza indicata nella lezione del 2026-11-30 ('543332214' ×3, '543322214', '543312214', poi bz1 centrale, poi bz0) e rifare il pattern del rombo north di conseguenza.

## Minori
- **Puntini sul filo e sulla fascia destra** — pixel isolati bz5/bz4 sul bordo sinistro (righe 16/33) e coppie bz3/bz2 sulla colonna destra (righe 11–12, 28–29) — a distanza di gioco diventano tacche e il filo chiaro sembra "morso". Lo stile vieta il puntinato: o fare riflessi diagonali di 2–3 px, o toglierli.
- **Proporzioni lama** — larghezza 4.5 su 26 (≈1/5.8) contro la regola 1/8–1/10 dello stile. È identica alla spada approvata (`bronzo_spada`), quindi non la considero un difetto per il cliente; lo annoto soltanto.
- **Guardia più semplice dell'approvata** — 2 ali a V + 2 punte + nucleo + gemma. Nel 3/4 le `guard_tip_*` (cubi 2×2 ruotati a 45°) si leggono come blocchetti staccati in fondo alle ali, un po' "a blocchi" (lezione sull'oricalco). La spada approvata ha guardia con più pezzi angolari. Se il cliente deve decidere "se esce meglio", questo punto va detto: guardia più pulita ma meno ornata.
- **Pomolo** più povero del riferimento: rombo + punta; ben leggibile, ma nel lato è una colonna piatta 2 unità senza dettagli.
- **Validate: facce trasparenti** su `blade_tip.north/south` (21/49 px): sono ritagli voluti (metà inferiore del rombo), non buchi — confermato guardando i render.

## Cosa funziona (da non toccare)
- Scala e presa: lama+impugnatura 44.75 unità, display thirdperson 0.57 come da lezione (spada a una mano). Nel render "in mano" la spada arriva circa al mento (≈1.6 blocchi); la fascia rossa centrale dell'impugnatura è a y≈-4.5 e il display translation y 9.5 è coerente con la formula della lezione.
- Impugnatura: alternanza cuoio scuro / cordino rosso / ghiere dorate, fasce orizzontali (non diagonali), ghiere chiare in alto e in basso. Ben definita da fronte, retro, lato e 3/4.
- Gemma rossa incastonata nella guardia come punto focale; contrasto forte tra metallo bronzo, guardia più scura e rosso.
- Lama a cubo unico senza listelli (come da decisione del cliente), filo chiaro a sinistra e lato destro in ombra, nessun rumore a macchie; sezione laterale piatta e pulita.
- 15 cubi, rotazioni solo a 22.5°/45°, densità 2 px/u, UV 16% senza sovrapposizioni.
- Coerenza con `project:bronzo_spada`: stesso autore, stessa rampa e stessa lama, l'aspetto generale è quello giusto.

## Controlli automatici
- `auto_checks`: nessuna segnalazione. **Attenzione**: non ha rilevato la punta che sporge (vedi Bloccanti), confermata invece a occhio nei render con focus. Nessuna animazione presente (nessun controllo su ali/gomiti applicabile).
- `validate`: 86/100, 0 errori.
  - Facce trasparenti su `blade_tip` → scartato (ritaglio voluto del rombo).
  - Palette lontana dallo stile (69%) → atteso: il cliente ha accettato il warning "palette" (colori vivaci e saturi).
  - "blade non tocca nessun altro cubo" → scartato: la lama (y 3–29) si sovrappone al nucleo della guardia (ruotato) e nel render non ci sono vuoti.
  - Metriche: densità 2 px/u, 18 colori, saturazione 0.61, contrasto 0.64, rumore 0.076, hue shift 18.6°.
- Non ho eseguito `preview_animation` perché il progetto non ha animazioni e il feedback non ne chiede.
