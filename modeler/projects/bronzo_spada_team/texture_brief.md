# Texture brief — bronzo_spada_team (spada di bronzo a una mano, tier base)

Formato java_block, 2 px/unità, texture 128×128. 15 cubi. Famiglia: project:bronzo_spada (approvata), bronzo_spadone, bronzo_scudo.
**Usa la stessa palette della spada approvata** (bz0–5, gb0–4, lt0–3, rd0–3: già definita in paint.json, ora a colori piatti).

## Cosa vuole il cliente (vincolante)
- Lama piatta a cubo unico: tutta la profondità solo in texture, a **fasce verticali pulite** (filo quasi bianco 1px, smusso, piatto, scanalatura scura corta, lato in ombra). Niente puntinato, niente macchie, niente `shade` sulla lama (fa bande orizzontali).
- Colori vivaci e saturi; contrasto forte fra i 3 materiali.
- Revisore: guardia leggibile, **contrasto chiaro fra guardia e impugnatura** (per questo la guardia è un tono più chiara della spada approvata: base gb3 invece di gb2, con luce gb4 e ombra gb1; l'impugnatura resta cuoio scurissimo lt).

## Zone e facce (uv_map per i rettangoli esatti)
| Materiale | Cubi | Note |
|---|---|---|
| Bronzo lama (bz0–bz5) | `blade` (north/south **9×52 px** = facce grandi, east/west 2×52, up 9×2), `blade_tip` (north/south 7×7, east 2×7, up 7×2) | Lama larga 4.5 → **9 px**: usa la ricetta delle lezioni '543213214' (in cima '543342214'), scanalatura che finisce a punta 3–5 righe sotto la spalla, 2 riflessi diagonali corti. AO solo nelle ultime 2–4 righe in basso (contro la guardia). Fianco east chiaro (bz4), west più scuro (bz2). |
| Punta | `blade_tip` | Rombo 45° lato 3.5, spesso 1, centrato 0.225 SOTTO la spalla: **cancella la metà inferiore** del rombo su north/south (`erase` poi pattern triangolare: north apice in alto a sinistra, triangolo u+v≤6; south specchiato u≥v), altrimenti spuntano 2 dentini ai lati della spalla. Le fasce devono proseguire quelle della lama. |
| Bronzo guardia/pomolo, rampa scura (gb0–gb4) | `guard_core` (rombo 6×6), `guard_wing_l/r` (north/south 8×4, up 8×4), `guard_tip_l/r` (rombi 4×4), `pommel` (rombo 5×5), `pommel_spike` (2×2) | Ogni pezzo: lato in luce (alto/sinistra gb4) e in ombra (basso/destra gb1). Ali: riga alta gb4, centro gb3, bassa gb1, eventuale filetto bz2 inciso. Rombi: luce in alto a sinistra su north, specchiato su south. |
| Gemma (punto focale) | `guard_gem` (rombo 3×3 north/south, sporge 0.25 davanti e dietro il nucleo) | Rossa rd1/rd2/rd3 con 1 px di riflesso (rd3 o bz5) in alto a sinistra. Unico colore molto saturo della guardia. Il nucleo le fa da castone (anello di 1.5 unità intorno). |
| Ghiere bronzo chiaro | `ferrule_top`, `ferrule_bot` (stessa UV: lati 6×3, up 6×6) | Come la spada approvata: '544443/322221/111110' (bz), up bz3 con bordo bz4. Separano nettamente guardia e pomolo dal cuoio. |
| Cuoio | `grip` (lati 4×14 px) | Cuoio scuro lt0–lt3 con fasce rosse dipinte; tieni ~1/3 di cuoio scuro visibile (righe in alto e in basso), sennò il rosso domina. Fasce ORIZZONTALI (le diagonali fanno "bastoncino di zucchero"). |
| Fasce rosse | `wrap_a`, `wrap_b` (stessa UV: lati 5×2, up/down 5×5) | Anelli orizzontali (non ruotati, a differenza della spada approvata): riga alta rd3/rd2, bassa rd1/rd0. |

## Facce minuscole (basta una tinta + 1px di luce)
pommel_spike (2×2), guard_gem fianchi (6×3 / 3×6, in gran parte dentro il nucleo), guard_tip up/down (4×3), blade up (9×2).

## Facce nascoste
blade down, blade_tip down/west, grip up/down: già senza UV.
