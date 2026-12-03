# Texture brief – bronzo_spada_wx (spada di bronzo a una mano, TIER 1, stile "wangxi")

Texture 64x64, 2 px/unità, **box UV fisse (uvOffset)**: non cambiare la geometria senza riposizionare le isole (il packer automatico porterebbe la texture a 128x64).
10 cubi in tutto (limite del brief: 14).

## Zone e facce (coordinate in pixel della texture)
| Cubo | Materiale | Facce visibili (px) | Note |
|---|---|---|---|
| blade | bronzo lama | north [2,2,10x44], south [14,2,10x44], east [0,2,2x44], west [12,2,2x44] | Faccia GRANDE: 10 px di larghezza. up/down nascoste. Le ultime ~3 righe in basso entrano nella traversa/rombo (y 4.25: AO solo sulle 2-4 righe in fondo). |
| blade_tip | bronzo lama | north [2,55,7x7], south [11,55,7x7], east [0,55,2x7], up [2,53,7x2] | Rombo 45°, lato 3.5, centrato sulla spalla (y 26.25), spostato 0.125 in z. **Cancella con `erase` la metà inferiore del rombo su north e south** (sta davanti alla lama). Fasce ricavate dalle righe alte della lama. |
| guard_bar | oro (finiture) | north [4,50,22x3], south [30,50,22x3], up [4,46,22x4], down [26,46,22x4], east/west 4x3 | Traversa 11 unità: faccia lunga e bassa (3 px). |
| guard_end_l / guard_end_r | oro | north 3x4, south 3x4, east/west 4x4, up 3x4 | Estremità a L rivolte verso l'alto. Il destro è `uvFrom` del sinistro specchiato (una sola isola a [50,0]). |
| guard_core | oro + gemma | north [29,5,8x8], south [42,5,8x8], east/west 5x8, up/down 8x5 | Rombo 45° lato 4, spesso 2.5 (sporge davanti alla traversa). **Gemma quadrata 2x2 al centro (x3,y3 locali)**, cornice d'oro di 3 px. Sulla north l'apice in alto è l'angolo (0,0) locale (vedi lezione sui rombi). |
| ferrule | oro scuro / bronzo | sides 6x4, up/down 6x6 | Ghiera alta sotto la guardia. |
| grip | cuoio scuro violaceo | north/south/east/west 4x14 ([48..63,17..30]) | Corta (7 unità). up/down nascoste. |
| ghiera | oro scuro | sides 6x2, up/down 6x6 | Seconda ghiera sopra il pomolo. |
| pommel | oro + gemma piccola | north [29,36,6x6], south [40,36,6x6], east/west 5x6, up/down 6x5 | Rombo 45° lato 3. Gemma 2x2 al centro (x2,y2). |

Le facce minuscole (ghiera sides 6x2, east/west della lama 2 px) vanno a tinta unita o 2 toni: niente dettagli.

## Cosa chiede il cliente (brief + lessons)
- Riferimento visivo "wangxi": UNA rampa dominante satura (bronzo giallo chiaro → arancio → bruno-rosso) + UN neutro scuro violaceo per l'impugnatura (#4a3f4d…#2d2630) + UN accento (gemme). 3-4 colori per arma, sagome leggibili.
- Lama a fasce VERTICALI pulite, piatta (cubo unico): filo chiaro di 1 px, centro chiaro/medio, fianco in ombra; scanalatura semplice; NIENTE puntinato, rumore, macchie. Non usare `shade` sulla lama lunga.
- Bordo chiaro di 1 px (rim light) sul contorno delle forme e ombra verso il viola: tipico del riferimento, ma da tenere sobrio (T1).
- Guardia leggibile e a CONTRASTO con l'impugnatura: oro/bronzo chiaro contro cuoio quasi nero-viola.
- Tier 1: texture sobria, un solo accento (gemme del nucleo e del pomolo, stessa rampa). Rosso scuro (r0..r3 della spada T1) o il ciano: scegline UNO.
- Rombi 45°: luce in alto a sinistra sulla north, specchiata sulla south; confini lungo righe/colonne locali.

## Palette suggerita (dalla spada T1 approvata)
- bronzo lama b0..b5: #4a1f30 #8c3a2c #c4612f #e8933c #f8c164 #fff2c0
- oro guardia g0..g5: #5a3214 #8a5a1c #b8862a #dcae3c #f2d266 #fff2b0
- cuoio l0..l4: #170f1c #2b1a26 #43282e #5e3a36 #7a4c3e (o il violaceo #2d2630 #4a3f4d del riferimento)
- gemma r0..r3: #4a0e26 #7a1830 #a8243a #cc3a40 + riflesso 1 px quasi bianco

## Blockout attuale (colori piatti)
bz #e8933c lama, bzl #f8c164 lama east, g #dcae3c guardia/pomolo, gd #b8862a ghiere, l #3a2c3e impugnatura, gem #cc3a40.
