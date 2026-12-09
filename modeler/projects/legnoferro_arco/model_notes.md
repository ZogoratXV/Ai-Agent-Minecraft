## 2026-12-01 — correzione corda
- `string`: da 0.25x0.25 a 0.5x0.5 (1 px per faccia, niente mixel), x 14.25–14.75, z 7.75–8.25, y -10..26.
- Estremità dentro i puntali (tip_low y -11.5..-9, tip_up y 25..27.5); up/down nascoste.
- Il lato interno x=14.25 è tangente ai flettenti dritti limb_*_3 (x fino a 14.25); i segmenti a 45° arrivano al massimo a x≈14.04: nessun attraversamento.
- La metà esterna della corda (14.5–14.75) sporge di 0.25 oltre la faccia east dei puntali: le coordinate sono quelle del brief.
- UV della corda: east/north/west/south 1x72 px a [0..3, 0]. Va ridipinta con il colore della corda (`str`), la regola di pittura c'è già. Il resto è invariato.
