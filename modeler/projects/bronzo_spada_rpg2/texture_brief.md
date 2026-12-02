# Texture brief: bronzo_spada_rpg2 (spada a una mano, tier base, stile RPG Greatswords Pack 2)

Densità 2 px/unità. La texture è **128x128**: a 64x64 le isole UV non entrano (vedi le note in fondo). Ci sono 47 cubi e i pezzi destri riusano le UV dei sinistri con `uvFrom` + `mirrorUv`, quindi si dipinge solo il lato sinistro (`*_l`).
La faccia north è il davanti. Nella vista frontale +x sta a SINISTRA, quindi i pezzi `_l` (x<8) compaiono a destra dello schermo.

## Materiali e zone (colori piatti del blockout → rampa suggerita)
Le rampe sono quelle della spada approvata (`project:bronzo_spada`): bz0..bz5 #4a1f30 #8c3a2c #c4612f #e8933c #f8c164 #fff2c0, gb0..gb4 #26142a #4a2534 #6e3a38 #9a5a40 #c8844e, lt0..lt3 #170f1c #2b1a26 #43282e #5e3a36, rd0..rd3 #5a1230 #9a1e34 #d6343c #ff6a55.

| Zona | Cubi | Materiale / rampa |
|---|---|---|
| Lama | `blade` (north/south 7x52 px, east/west 2x52) | bronzo bz. Lama a **cubo unico, 7 px**: usa la ricetta del pugnale T1 ('5433213', scanalatura corta bz0 di 1 colonna, AO '4322102' sulle ultime righe contro la guardia). Niente rilievo, niente `shade` |
| Punta | `blade_tip` (rombo 5x5, lato 2.5, centrato sulla spalla y=29, spostato di 0.125 in z, west/down nascoste) | rombi north/south come nella lezione del pugnale ('53333/5321./533../54.../5....' e specchiato sulla south) |
| Guardia: anello del nucleo | `guard_frame` (rombo 9x9) | metallo scuro gb0/gb1 (fa da cornice alla gemma) |
| Guardia: nucleo | `guard_core` (rombo 7x7) | bronzo bz2/bz3, luce in alto a sinistra |
| Gemma (punto focale) | `gem` (rombo 4x4, sporge di 0.25 davanti e dietro) | **accento unico saturo**: rosso rd (come la fasciatura della spada approvata). In alternativa si può proporre il ciano, ma allora va usato anche nel pomolo e nel cordino |
| Ali: bordo d'attacco | `arm_in_l` (8x3), `arm_out_l` (6x3), `arm_tip_l` (2x2), `horn_l` (2x5), `horn_tip_l` (2x2), `stud_l` | bronzo chiaro bz3/bz4/bz5: fili chiari sul lato in alto, ombra sotto |
| Ali: penne | `featherA_l` (3x9), `featherB_l` (3x8, più sottile e arretrata), `featherC_l` (3x7), `featherD_l` (3x5, in gran parte coperta dal nucleo), `spur_l` (2x5) | bronzo brunito gb2/gb3 con il bordo in luce gb4. Separa le penne con una colonna d'ombra gb1 sul lato destro della faccia. NON usare l'op `feathers`: queste sono facce minuscole e lì diventa poltiglia |
| Gola sulla lama | `throat_l` (2x8) | bronzo bz3, lato sinistro bz4, lato destro bz1 |
| Ghiere | `ferrule_top` / `ferrule_bot` (6x3, condivise), `ferrule_top_lip`, `ferrule_bot_lip` (5x1), borchie `ferrule_*_stud` (rombi 2x2 sporgenti) | bronzo bz, borchia bz5/bz4 come rivetto. Le labbra (lip) un tono sotto, per staccarle dalle ghiere |
| Impugnatura | `grip` (4x14 per lato) | cuoio scuro lt con cordino rosso rd a fasce ORIZZONTALI (le diagonali fanno il bastoncino di zucchero). Lascia circa 1/3 di cuoio scuro visibile |
| Anelli | `ring_a` / `ring_b` (5x1 + 5x5, condivisi) | rosso rd2/rd3 oppure bronzo bz4 (a scelta, purché contrastino col cordino) |
| Pomolo | `pommel_frame` (6x6, metallo scuro gb1), `pommel_core` (5x5, bz2), `pommel_gem` (3x3, rosso come la gemma), `pommel_neck` (3x1), `pommel_prong_l` (2x5, bz3) + `pommel_prong_tip_l` (2x2), `pommel_spike` (3x3, gb2 → punta più chiara) | stesso linguaggio della guardia: cornice scura, nucleo bronzo, gemma |

## Facce piccole (dipingerle semplici: 1–2 toni)
Tutti i `*_tip`, gli stud, i lip (5x1), il neck (3x1), le facce east/west delle penne B/D (1 px) e le facce up/down dei rombi.

## Richieste del cliente da rispettare
- Colori vivaci e saturi, contrasto forte fra la guardia (bronzo chiaro e brunito) e l'impugnatura (cuoio scuro + rosso).
- La lama si dipinge solo a fasce verticali pulite, senza puntinato, macchie o rumore.
- Sui rombi i confini di colore seguono righe e colonne locali, mai diagonali locali (fanno i dentelli).
- Il warning del validatore sul rumore (0 nel blockout) si risolve con le fasce e i bordi, non con il noise.

## Note del modellatore
- A 64x64 non si riesce: la lama da sola occupa 18x54 px e la somma delle isole (~4400 px) supera 4096 px. Ho tenuto 2 px/unità e 128x128 come la spada approvata. Se il cliente vuole per forza 64x64 bisogna scendere a 1 px/unità (perdendo i dettagli) oppure togliere molti cubi.
- La lama è larga 3.5 con la punta di lato 2.5: diagonale 3.54, quindi combacia, e la proporzione è slanciata (circa 1/8).
