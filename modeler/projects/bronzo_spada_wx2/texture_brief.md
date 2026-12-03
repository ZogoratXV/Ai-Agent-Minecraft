# Texture brief — bronzo_spada_wx2 (spada di bronzo T1, una mano, stile "wangxi")

Texture 64x64, 2 px/unità, box UV fissi (uvOffset): NON cambiare la geometria o il layout. 8 cubi.
Modelli da imitare: `styles/rpg_armi/references/wangxi/spada_pietra_occhio_3d.png`, `spada_rossa_scudo_guardia_3d.png`, `spada_semplice_acciaio_3d.png`.
Ultima lezione [CLIENTE] (4 correzioni): lama massiccia con punta in diagonale, **PANNELLO sulla lama** (bordo chiaro 1-2 px + interno incassato più scuro, solo dipinto),
guardia grande e unica con **gemma 2x2 grande + 1 px bianco di riflesso**, **colori saturi + ombra viola scuro** sul lato in ombra (basso/destra).

## Zone (rettangoli faccia [x,y,w,h] in px)
| cubo | materiale | facce grandi | note |
|---|---|---|---|
| blade | bronzo (lama) | north [2,15,13x40], south [17,15,13x40] | east/west 2x40 (fili), up 13x2. Ultime ~2 righe in basso dentro la piastra (AO). |
| blade_tip | bronzo | north [2,57,12x5], south [16,57,12x5] | cubo 6x2.5 ruotato +22.5° col perno sull'angolo alto-sinistro della lama. Solo il triangolo sopra la spalla si vede (il resto è dentro la lama). east 2x5 = fianco ripido vicino all'apice; up 12x2 = taglio diagonale lungo (dargli il filo chiaro). Spostato 0.125 verso south: la sua faccia south COPRE la lama in un triangolo sotto la spalla → dipingila con le stesse fasce della lama. |
| guard_plate | oro/bronzo scuro delle finiture | north [4,4,24x9], south [32,4,24x9] | up/down 24x4, east/west 4x9. Gemma 3x3 al centro (copre colonne 9-14, righe 1-6 circa della north). |
| guard_point | stessa rampa della piastra | north [33,16,12x12], south [48,16,12x12] | rombo 45°: visibile SOLO la metà inferiore (la V sotto la piastra). Su north l'apice in basso è l'angolo locale opposto a (0,0): dipingi la cornice lungo righe/colonne locali (niente diagonali locali). west/down 3x12 = i due fianchi della V. |
| guard_gem | gemma/occhio (accento) | north [36,34,6x6], south [48,34,6x6] | sporge 0.5 per lato; facce laterali 6x6. Accento COMPLEMENTARE (turchese o viola, non arancio). Cornice scura 1 px + nucleo + 1 px bianco. |
| ghiera | oro | 5x2 laterali, 5x5 su/giù | collare dove entra la punta della V. |
| grip | cuoio scuro violaceo | 4x10 per lato | fasce orizzontali, niente diagonali. |
| pommel | oro | north [49,43,6x6], south [58,43,6x6] | rombo 45°, spessore 1.5. Gemmina DIPINTA al centro (2x2, stessa rampa della gemma). |

## Palette suggerita (dal progetto precedente, saturata)
- Lama bronzo b0..b5: #2a1024 #5a2234 #8c3c30 #b8652f #e0974a #f8d08a (ombra viola b0/b1 sul lato destro e in basso).
- Finiture oro g0..g5: #2e1426 #643a22 #9a6a2a #c49a3c #e6c45e #fbeaa8 (la guardia deve staccare dalla lama: tieni la lama più rossa/arancio, l'oro più giallo).
- Cuoio l0..l3: #120e16 #221a28 #3a2e44 #54465e.
- Gemma turchese e1..e3 + ew: #136a74 #21b0aa #6eecd8 #f0fff8.

## Cosa vuole il cliente
- Lama a fasce/pannello PULITO, niente rumore, niente puntinato; bordo chiaro su entrambi i fili si legge bene.
- Ombra viola scura sul lato opposto alla luce per il volume; luce in alto a sinistra (sulla south specchiata).
- Pochi colori (3-4 materiali), contrasto alto, nessun outline nero.
