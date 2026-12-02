# Texture brief — bronzo_spadone_t1 (spadone di bronzo TIER 1)

**Cliente**: T1 = SEMPLICE e sobrio. Bocciato bronzo_spadone_rpg2 perché "troppo arricchito". Bronzo + cuoio + UN solo accento (la gemmina). Niente intarsi luminosi lunghi, niente puntinato, niente rumore. Lama a fasce verticali pulite (lezioni §1 e §3).

Texture 64x64, 2 px/unità, **UV in box-UV fatte a mano (uvOffset)**: non cambiare la geometria senza rifare il layout, la 64x64 è piena al ~60%.

## Pezzi, zone e misure delle facce (px)
| Materiale | Cubi | Facce principali |
|---|---|---|
| Lama bronzo (rampa bz) | `blade` 3.5×28.5×1 | north/south **7×57** (grandi, le più viste), east/west 2×57, up 7×2 (coperta dalla punta) — down nascosta |
| Punta | `blade_tip` rombo lato 2.5 ruotato 45°, spessore 1, spostato +0.125 in z | north/south 5×5, east 2×5, up 5×2 — down/west nascoste. **Cancella con `erase` la metà inferiore del rombo su north E south** (la south sporge di 0.125 dietro la lama, lezione 2026-12-02). Ricetta rombo 5×5 dalle righe alte della lama (lezioni "lama 7 px"). |
| Guardia bronzo scuro (rampa separata, più scura della lama) | `guard_core` 5×2×2.5 | north/south 10×4, east/west 5×4, up/down 10×5 |
| | `wing_l` (+`wing_r` specchiata via uvFrom/mirrorUv) barra 3×1.5×2 ruotata ±22.5 | north/south 6×3, west 4×3, up/down 6×4 (east nascosta nel nucleo) |
| | `wingtip_l` (+`wingtip_r` specchiato) rombo lato 2 ruotato 45°, spessore 1.5 | north/south 4×4, east/west 3×4, up/down 4×3 |
| | `pommel` rombo lato 2.5 ruotato 45°, spessore 2 | north/south 5×5, east/west 4×5 |
| Ghiere/fasce bronzo chiaro | `ferrule_top` 3×2×2 (up nascosta), `ferrule_bot` 3×1.5×3 | north/south 6×4 e 6×3 |
| | `band_top` (+`band_bot` stessa UV) 2.5×0.5×2.5, `ring_mid` 3×1×3 | facce laterali 5×1 e 6×2 (MINUSCOLE: 1 tono luce in alto / ombra, niente dettagli) |
| Cuoio impugnatura | `grip` 2×9×2 | 4 lati 4×18 (up/down nascoste). Fasce orizzontali (no diagonali "bastoncino di zucchero"); AO di 1 riga sotto ogni fascia/ghiera |
| Accento | `guard_gem` rombino lato 1 ruotato 45° | north/south **2×2** (minuscolo): 1 px chiaro in alto a sx + 3 px medio/scuro |

## Indicazioni
- **Lama 7 px** su north/south: ricetta lezione "Lama 7 px T1 con scanalatura corta" ('5433213' in cima, '5430213' corpo, AO '4322102' nelle ultime 2–3 righe contro la guardia). Stessa ricetta su north e south. Niente `shade` sulla lama.
- **Contrasto guardia ↔ impugnatura (richiesto dal brief)**: guardia/pomolo in bronzo scuro (es. #622330 #823232 #a14530 #bd5c31) con bordo in luce chiaro; impugnatura cuoio molto scuro (#24161e #38222a #4e3236) così la guardia si stacca; ghiere/fasce in bronzo chiaro (#d57636 #f2b052) che fanno da separatori.
- Rampa bronzo di riferimento (già usata nel set): #2b1120 #45182a #622330 #823232 #a14530 #bd5c31 #d57636 #e69340 #f2b052 #fad07a #fff0bc.
- Accento: un solo colore (ciano come nel set: #18a89e / #4fe3cc / #a5fff0) SOLO sulla gemmina, nient'altro.
- Rombi ruotati: luce in alto a sinistra sulla north, south specchiata; confini di colore lungo righe/colonne locali, mai lungo le diagonali.
- Ali/terminali specchiati: dipingi solo `wing_l`/`wingtip_l` (le destre riusano le UV specchiate).
- I warning del validatore su rumore/saturazione/palette con i colori piatti attuali sono attesi.
