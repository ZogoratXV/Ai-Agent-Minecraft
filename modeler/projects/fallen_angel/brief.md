# THE FALLEN ANGEL (brief del cliente: "angelo caduto", mob normale, tema angeli)

Mob per server Purpur (ModelEngine + MythicMobs), formato bedrock/free con bone animabili. NON è un boss: dimensioni da mob grande ma normale (circa 2,6 blocchi di altezza, ali escluse dal conto).
Deve essere il CONTRASTO del Hooded Seraph (projects/hooded_seraph: bianco, cappuccio, lancia, ali piumate bianche): stesso mondo, lato oscuro. Confrontalo con compare_with_references project:hooded_seraph e riusa le sue tecniche vincenti (leggi le lezioni dello stile "mob").

## Design
- Angelo guerriero decaduto: silhouette forte e slanciata, proporzioni allungate come il Serafino ma più spigolose e minacciose.
- Armatura annerita (grigio antracite/nero caldo) con CREPE DI LUCE dorata-ambra che attraversano petto, spallacci e bracciali (texture, non geometria). Spallacci angolari, gonnellino di piastre o stoffa strappata. Piccoli dettagli dorati anneriti.
- Elmo/testa: viso in ombra, due occhi luminosi (ambra o rosso brace), corna corte o corona di spunzoni rotta. Niente cappuccio (quello è del Serafino).
- AUREOLA ROTTA: un anello dorato spezzato, scuro e crepato, che fluttua inclinato dietro/sopra la testa (bone separato `Halo`, animabile: oscilla piano).
- ALI: due ali grandi di piume NERE con riflessi viola-blu scuri, ma SPEZZATE/strappate: una più intera, una con piume mancanti e un'ala bruciata/scheletrica (ossatura a vista). Usa le stesse regole delle ali del Serafino (op `feathers`, mai piume dipinte a mano, mai a "tenda", due bone per ala con piegatura al gomito e sovrapposizione al gomito per non lasciare vuoti). Aperture contenute: leggi le lezioni del mob style (angoli piccoli, nessun vuoto).
- Catene: 2 pezzi di catena spezzata che pendono da un polso e dalla vita (bone separati `ChainL`, `ChainR`), dorso più semplice possibile (cubi piccoli a maglie alternate).
- Arma: una spada lunga a una mano nera con filo ambra incandescente, tenuta nella mano destra (bone `Sword` dentro il pugno, vedi le lezioni sull'impugnatura), lama piatta e pulita, la profondità solo con la texture.
- Palette: nero/antracite, grigio ardesia, viola-blu scuro per le piume, ambra/oro per crepe, occhi e filo della spada. Colori saturi dove brilla, niente marroni spenti.
- Texture 3D efficiente, 128x128 o 256x128, 1 px/unità come il Serafino.

## Bone (compatibili ModelEngine: nome `Head` si chiama `h_head` solo nell'export del pacchetto server, non qui)
Body, Head, Halo, RightArm › Sword, LeftArm, ChainL (sul polso sinistro), ChainR (alla vita), RightWing › RightWingTip, LeftWing › LeftWingTip, RightLeg, LeftLeg.

## Consegna di questo passo
Modello + texture + render (viste, ravvicinati su testa, ali, spada) + validate a 0 errori + export. Le animazioni NON ora. Segnala cosa vedi di sbagliato tu stesso prima di consegnare.
