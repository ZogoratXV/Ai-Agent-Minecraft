# Texture brief — bronzo_pugnale (pugnale di bronzo, tier base)

Set: deve sembrare dipinto come **project:bronzo_spada** (stessa palette, stesse fasce). Apri paint.json della spada e adatta le op.
Texture 64x64, 2 px/unità, java_block. 17 cubi. Ora c'è solo un riempimento piatto per materiale.

## Regole del cliente (vincolanti)
- Lama piatta a cubo unico: TUTTA la profondità solo in texture, **fasce verticali pulite** (filo quasi bianco 1px, tono medio, scanalatura scura), niente rumore/puntinato/macchie.
- Punta = rombo ruotato 45°, stesso spessore della lama, larghezza alla spalla = lama: le fasce della lama devono continuare sul rombo senza scalini.
- Colori vivaci e saturi; contrasto forte fra bronzo della lama, bronzo scuro di guardia/pomolo, cuoio scuro + fascia rossa dell'impugnatura.

## Materiali e zone (cubo → faccia, dimensione in px)
| Zona | Cubi | Facce grandi | Rampa |
|---|---|---|---|
| Lama | `blade` | north/south **7×22** (le più viste), east/west 2×22, up 7×2 (coperta dal rombo) | bz0–bz5 |
| Punta | `blade_tip` | north/south **5×5**, east 2×5, up 5×2 (down/west nascoste) | bz |
| Guardia | `guard_core` (rombo 4×4, punto focale: gemma 2×2 come sulla spada), `guard_wing_l/r` (6×2 lati, 6×3 up/down), `guard_throat_l/r` (2×4 / 3×4), `guard_tip_l/r` (2×2, minuscoli: tinta unita + 1 px luce) | gb0–gb4, gemma bz4/bz3/bz1 come la spada |
| Ghiere | `ferrule_top`, `ferrule_bot` | lati 5×2, up/down 5×5 | bz (pattern '44443/22221' come la spada, ridotto) |
| Impugnatura | `grip` | lati 3×12 (up/down nascoste) | lt0–lt3, fasciatura rd come la spada (fasce ORIZZONTALI) |
| Anelli | `wrap_a`, `wrap_b` | lati 4×1 (1 riga!), up/down 4×4 | rd0–rd3 |
| Pomolo | `pommel_a` (4×4), `pommel_b` (3×3), `pommel_spike` (2×2, minuscolo) | gb, luce in alto a sinistra |

Nessuna tela condivisa (niente uvGroup). Lati destri/sinistri NON specchiati di proposito: luce a sinistra, ombra a destra.

## Suggerimenti
- Lama 7 px (la spada ne ha 10): es. per colonna `5 4 3 1 2 2 4` (filo bz5, smusso bz4, piatto bz3, scanalatura bz1 di 1 px, ombra bz2, filo destro bz4);
  scanalatura che finisce a punta 3–4 righe sotto la spalla; AO solo nelle ultime 2–3 righe in basso (contro la guardia); 1–2 riflessi diagonali corti. Niente op `shade` sulla lama.
- Rombo della punta (5×5 px): north apice in (0,0), dipingi il triangolo u+v≤4 e cancella il resto (`erase` prima); south apice in (4,0), triangolo u≥v; east bz4.
- east della lama bz4 (in luce), west bz2.
- Palette (dalla spada): bz `#4a1f30 #8c3a2c #c4612f #e8933c #f8c164 #fff2c0`, gb `#26142a #4a2534 #6e3a38 #9a5a40 #c8844e`,
  lt `#170f1c #2b1a26 #43282e #5e3a36`, rd `#5a1230 #9a1e34 #d6343c #ff6a55`.
- Warning del validatore su rumore/contrasto ora sono dovuti al blockout piatto: spariscono con le fasce.
