# Texture brief — bronzo_spadone_rpg2 (spadone a due mani, stile RPG Greatswords 2, famiglia bronzo)

Texture 128x128, **2 px/unità**, java_block, 35 cubi. Fronte = north. Il lato destro (`*_r`) usa `uvFrom` + `mirrorUv` del sinistro: **dipingi solo i cubi `_l`** (e i centrali). `band_bot` = UV di `band_top`, `ferrule_bot(_oct)` = UV di `ferrule_top(_oct)` (stessa pittura).

## Zone e materiali
| Zona | Cubi | Facce grandi (px) | Materiale |
|---|---|---|---|
| Lama | `blade` (3.5×27×1) | north/south **7×54**, east/west 2×54, up 7×2 | bronzo lucido, rampa bz |
| Punta | `blade_tip` (rombo lato 2.5, ruotato 45°, +0.125 in z) | north/south 5×5, east 2×5, up 5×2 | bronzo bz (west/down già nascoste) |
| Nucleo guardia | `guard_core` (rombo lato 4) | north/south 8×8, lati 6×8 | bronzo scuro/patina, rampa gb |
| Gemma (punto focale) | `gem_core` (rombo lato 2, sporge 0.25 davanti/dietro) | north/south **4×4**; lati 7×4 quasi tutti dentro il nucleo | rossa, rampa rd (UNICO accento saturo) |
| Gola | `throat_l/r` | north 2×5, lati 5×5 | gb, un tono più chiaro del nucleo |
| Artigli sotto il nucleo | `talon_l/r` | north 2×4 | gb scuro, punta più scura |
| Ali (ossatura) | `wing_arm_l` (7×3 north, up 7×4), `wing_hand_l` (3×8 north), `wing_claw_l` (rombo 3×3) | piccole | gb: bordo d'attacco (alto/esterno) chiaro gb4, lato sotto gb1 |
| Penne | `feather_a_l` 2×4, `feather_b_l` 3×5, `feather_c_l` 3×6, `feather_d_l` 3×7 (north) | piccole | alterna due toni (es. gb4 / bz2) fra penne vicine: a/c un tono, b/d l'altro; punta (riga bassa) più scura, NIENTE op `feathers` (facce troppo piccole) |
| Ghiere | `ferrule_top/bot` lati 7×3, `*_oct` lati 6×2, `ring_mid` 6×2, `band_top/bot` 5×1 | piccole | bronzo chiaro bz (contrasto con cuoio) |
| Impugnatura | `grip` (2×8.5×2) | 4 lati **4×17** (up/down nascoste) | cuoio scuro lt + cordino rosso rd a fasce orizzontali (zona alta fra ferrule_top e ring_mid, zona bassa fra ring_mid e ferrule_bot) |
| Pomolo | `pommel_body` (rombo 6×6), `pommel_gem` 3×3, `pommel_spur_l` 4×2, `pommel_spike` 3×3 | piccole | gb come la guardia; gemma rd come il nucleo |

## Regole del cliente da rispettare (lessons)
- Lama **a fasce verticali pulite**, nessun rumore/puntinato/macchie; lama a cubo unico (la profondità solo in texture). Ricetta 7 px già usata sul pugnale T1: `'5433213'` in cima, scanalatura bz0 su una colonna (`'5430213'`) che finisce a punta 3–5 righe sotto la spalla, AO `'4322102'/'4321102'` nelle ultime 2–3 righe contro la guardia. Non usare `shade` sulla lama lunga (bande).
- Stile RPG2: zone di colore lungo la lama (punta più chiara, base più scura vicino alla guardia) ma sempre a fasce verticali.
- **Punta**: cancella con `erase` la metà inferiore del rombo su north/south (resta il triangolo sopra la spalla y=30). Pattern 5×5 del pugnale: north `'53333/5321./533../54.../5....'`, south `'55555/.4333/..323/...13/....3'`.
- Rombi ruotati 45° (nucleo, gemme, artigli delle ali, pomolo, punta): luce in alto a sinistra sulla north, specchiata sulla south; confini solo lungo righe/colonne locali (rombi concentrici), niente diagonali locali (diventano dentelli).
- **Guardia leggibile e a contrasto con l'impugnatura**: guardia/pomolo in rampa gb (bronzo scuro caldo), ghiere in bz chiaro, impugnatura cuoio quasi nero + cordino rosso. Ogni pezzo: lato in luce chiaro + lato in ombra scuro.
- Impugnatura a fasce **orizzontali** (le diagonali sembrano un bastoncino di zucchero), 1 riga di AO sotto ogni ghiera/anello.
- Colori vivaci e saturi, niente outline neri.

## Palette suggerita (dallo spadone approvato `bronzo_spadone`)
- bz (lama, ghiere): #4a1f30 #8c3a2c #c4612f #e8933c #f8c164 #fff2c0
- gb (guardia, ali, pomolo): #26142a #4a2534 #6e3a38 #9a5a40 #c8844e
- lt (cuoio): #170f1c #2b1a26 #43282e #5e3a36
- rd (gemme, cordino): #5a1230 #9a1e34 #d6343c #ff6a55 (+ 1 px quasi bianco come riflesso sulle gemme)

## Cose piccole / attenzione
- Le facce east/west di gemme e nucleo sono in gran parte nascoste: basta un riempimento.
- Le penne sono sottili (2–3 px): due toni alternati + punta scura bastano; niente rachide disegnata pixel per pixel.
- Le `*_oct` (ghiere ottagonali ruotate 45° su y) sporgono solo agli spigoli: tinta unita bz3/bz4 con riga bassa scura.
