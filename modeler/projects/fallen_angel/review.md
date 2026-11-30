# Revisione: fallen_angel

**Verdetto:** DA CORREGGERE — manca del tutto l'aureola rotta (bone `Halo`), richiesta esplicitamente dal brief. Inoltre c'è un vuoto misurato al gomito dell'ala sinistra in `fly`, e `death` supera il limite di apertura delle ali.

## Bloccanti — il cliente li rifiuterebbe
- **Aureola rotta assente** — nello spec non esiste il bone `Halo` né alcun cubo di anello. Il brief la chiede come elemento di design ("AUREOLA ROTTA… bone separato `Halo`, animabile: oscilla piano") e nell'elenco dei bone. Nei render (fronte, lato, 3/4, alto) non c'è nulla sopra o dietro la testa. — Correzione: aggiungere il bone `Halo` (parent Body o Head, pivot al centro dell'anello) con un anello dorato spezzato, scuro e crepato. Fare un ottagono o un arco di 5–6 cubi sottili inclinati, con un varco, e dipingerlo con g1–g3 più una crepa ambra e1–e3. Poi aggiungere una piccola oscillazione in `idle`.
- **Vuoto al gomito dell'ala sinistra in `fly`** — `auto_checks`: `wing_out_l` (LeftWingTip) e `wing_in_l` (LeftWing) si sovrappongono a riposo, ma a 1.01s il contorno dell'uno dista 7.7 unità dall'altro, visto da davanti e da dietro. Nei fotogrammi di anteprima 0.13s e 1.00s, vista dietro, la zona del gomito dell'ala sinistra mostra una tacca scura tra le due metà. La risoluzione dell'anteprima non mi permette di dire quanto sia larga. La misura geometrica però è chiara ed è proprio il difetto che il cliente ha già bocciato. — Correzione: ridurre la rotazione Y/Z di `LeftWingTip` nel keyframe a ~1.0s di `fly` (punta max ~10–15°, quasi tutta su Y). In alternativa allargare la sovrapposizione `wing_out_l` / `wing_in_l`: ora `wing_in_l` arriva a x=-30 e `wing_out_l` parte da x=-20, quindi allungare `wing_in_l` oltre il gomito o far partire `wing_out_l` più verso la radice.

## Importanti
- **`death`: ali oltre il limite** — RightWing 37° su Z e LeftWing 32° a 1.5s (limite 30°). Nei fotogrammi da 1.17s in poi le ali si aprono a V e si vedono ancora ben aperte sia da davanti sia da dietro, invece di afflosciarsi. — Correzione: portare Z a ≤30° per l'ala, con le punte ≤12°, e usare poca Y (0–6), come nella lezione del 2026-11-29.
- **Ala "rotta" poco rotta** — il brief chiede una "più intera" e una "con piume mancanti, bruciata/scheletrica, ossatura a vista". Nei render l'ala sinistra ha solo la punta arancione bruciata e l'osso crema lungo il bordo superiore. Il resto del piano è un'ala piena, con file complete di remiganti e copritrici. Si leggono pochi buchi e poco scheletro. — Correzione: spezzare di più le file `feathers` dell'ala sinistra, con più gruppi a `count` piccolo e varchi netti tra i gruppi. Rendere più visibile il "dito" osseo (`wdigit_l` è quasi coperto dalle piume).
- **Impugnatura spada da verificare in gioco** — la struttura è giusta: pivot Sword [6,15.5,0] al centro di `fist_r`, rotazione di compensazione ≈ inversa di quella del braccio [8,0,12], lama con piatto lungo Z e spessore 1 in X, pomolo sotto il pugno, guardia sopra. Nel render laterale e nelle anteprime `attack` la spada resta dritta e parte dall'altezza del pugno. Con questa risoluzione però non riesco a confermare che il pugno cada esattamente sul manico. Le inquadrature zoomate (`zoomAboveY`/`zoomBelowY`) hanno prodotto solo un ingrandimento minimo e non isolano la mano. — Correzione: l'artista controlli la vista in mano e la vista laterale zoomata sul pugno. In `attack` e `death` verifichi che il bone Sword compensi ancora esattamente la rotazione del braccio (a 0.29s la spada sparisce quasi dietro il corpo).
- **Animazioni consegnate fuori brief** — il brief dice "Le animazioni NON ora", ma esistono idle, fly, attack, death. Non è un difetto di per sé, ma sono quelle che portano i difetti sopra e vanno rifinite oppure rimosse dalla consegna.

## Minori
- **Marrone spento** — nel brief "niente marroni spenti". Le ossa dell'ala destra (`wbone*_r`, colori g2/g3) e quelle dell'ala sinistra (`b1–b4`, osso crema/marrone) sono molto poco visibili sul nero-viola. Nella vista frontale l'osso dell'ala destra si legge appena come filo bruno. — Valutare un'ossatura un po' più chiara o con filo dorato saturo.
- **Piume scure a basso contrasto** — le piume nero-viola (rp0–rp2, np0–np2) da lontano danno un effetto a tratteggio, soprattutto nelle viste frontale e laterale. Alzare di poco il colore chiaro delle punte (rp2/np2) e la differenza tra copritrici e remiganti.
- **Catene poco leggibili** — `ChainL` e `ChainR` esistono, ma nei render complessivi si distinguono appena (cubi molto piccoli, colori s1–s3 simili all'armatura). Se si vogliono come dettaglio, dare più contrasto o una maglia ambra spezzata.
- `anchor_r.west` è completamente nascosta: aggiungerla a `hideFaces`.

## Cosa funziona (da non toccare)
- Palette generale coerente con il brief: antracite, nero caldo, crepe ambra su petto, spallacci e bracciali, occhi ambra luminosi, viola-blu scuro sulle piume. Contrasto netto rispetto al Serafino bianco nel confronto affiancato.
- Silhouette del corpo: elmo con corna, spallacci angolari con spuntoni, gonnellino e stoffa strappata. Alta circa 41 unità (≈2,6 blocchi), nei limiti del brief.
- Ali costruite con il metodo delle lezioni: un piano per ala, op `feathers` per faccia, due bone per ala con piegatura al gomito, nessuna "tenda". Ali non troppo aperte a riposo (Z 10/4) e apertura totale circa 2× l'altezza del corpo.
- Asimmetria tra le due ali voluta (destra intera, sinistra bruciata). Corno sinistro spezzato.
- Spada: lama piatta, pulita, filo ambra, profondità solo con la texture, orientamento corretto.
- `idle` e `attack` non mostrano buchi evidenti alle ali né compenetrazioni vistose nei fotogrammi guardati.

## Controlli automatici
- **auto_checks**:
  - `death` RightWing 37° / LeftWing 32° su Z a 1.5s (limite 30°): confermato dai fotogrammi di `death`, ali ancora a V.
  - Vuoto al gomito sinistro in `fly` a 1.01s, 7.7 unità: confermato dalla misura. Visivamente c'è una tacca nei fotogrammi 0.13s e 1.00s da dietro, ma a questa risoluzione non è quantificabile.
- **validate**: 93/100, 0 errori.
  - Warning su pixel trasparenti (`wing_out_r`, `wing_in_r`, `wing_out_l`, `wing_in_l`, north/south): scartato, sono i ritagli voluti dei piani di piume.
  - INFO: `anchor_r.west` nascosta (vedi sopra); nessun profilo di stile (STYLE.md non generato), quindi solo controlli tecnici.
  - Metriche: 76 cubi, 1 px/u, rumore 0.071, saturazione 0.39.
- **compare_with_references** con `project:hooded_seraph`: stessa tecnica per le ali e stesso mondo, contrasto voluto. Come mano autore è coerente nelle proporzioni e nel taglio delle ali. Non ho confrontato dettagli fini perché lo stile "mob" non ha riferimenti elencati.
