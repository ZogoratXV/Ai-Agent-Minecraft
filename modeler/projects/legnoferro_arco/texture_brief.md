# Texture brief — frassino_arco (set "frassino", compatibile col set bronzo)

java_block, 2 px/unità, texture 128x128, 16 cubi. L'arco sta nel piano XY: la faccia **north** è il fronte (corda a sinistra nella vista frontale, +x a sinistra), la **south** è specchiata. Copertura UV 13%: c'è spazio.

## Materiali e zone
| Materiale | Cubi | Facce importanti |
|---|---|---|
| **Legno di frassino chiaro** | riser_up, riser_low (2x2), limb_up_1/2/3, limb_low_1/2/3 (1.5x1.5) | north/south/east/west dei flettenti: strisce 3 px di larghezza, lunghe 14 (limb_*_1), 9 (limb_*_2), 7 (limb_*_3); riser 4x4 |
| **Bronzo** | ring_up, ring_low (3x1x3 → lati 6x2, up/down 6x6), tip_up, tip_low (2x2.5x2 → lati 4x5, up/down 4x4), tip_up_spike, tip_low_spike (rombo 45°, lato 1.5 → north/south 3x3) | puntali e anelli |
| **Cuoio** | grip (2.5x7x2.5 → lati 5x14, up/down nascoste) | fasce orizzontali dipinte |
| **Corda** | string (0.25x36x0.25 → 1x72 px, mezzo texel stirato: usa UN SOLO colore pieno) | — |

## Facce piccole / attenzioni
- Flettenti larghi solo 3 px: fasce verticali pulite (luce | tono medio | ombra), venature del frassino come 1–2 brevi linee lunghe, niente puntinato.
- limb_*_2 è spostato di 0.125 in z (anti z-fighting): nessun effetto sulla pittura.
- Le facce up/down interne sono già nascoste. I segmenti si sovrappongono alle giunture: un tono di AO di 1 riga all'inizio di ogni segmento aiuta a leggere il "ginocchio".
- Spike 3x3 ruotati a 45°: luce in alto a sinistra sulla north, specchiata sulla south (vedi lezioni sui rombi).
- Riser (2 unità sopra/sotto gli anelli): 1 riga di AO contro l'anello.

## Cosa vuole il cliente
- Legno CHIARO di frassino (crema-dorato, caldo, vivace) e bronzo che contrasta NETTAMENTE: bronzo più scuro e saturo (rampa bz del set bronzo: #4a1f30 #8c3a2c #c4612f #e8933c #f8c164 #fff2c0; guardie/anelli nella rampa gb più scura se serve contrasto).
- Proposta legno frassino (a mano, non rampa automatica): #8a5a3a #c39462 #e3c08a #f2dcae #fbf0d2.
- Cuoio: lt (#2b1a26 #43282e #5e3a36) con fasce di cordino; coerente con la spada di bronzo (rd #9a1e34 #d6343c) oppure un cuoio bruno caldo se il set frassino lo preferisce — allineati con frassino_bastone.
- Corda: lino chiaro unico (#efe3c4) o scuro; un solo colore.
- Fasce orizzontali sull'impugnatura (mai diagonali), niente puntinato, niente rumore casuale; bordi in luce/ombra su ogni pezzo.
- Colori piatti attuali (blockout): wood #e8c48a, bronze #c4612f, leather #6e3a38, string #efe3c4.
