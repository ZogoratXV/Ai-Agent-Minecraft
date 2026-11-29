# THE CHERUB SENTINEL (brief: terzo mob angelico del server, mob normale)

Dopo il Hooded Seraph (bianco/avorio, alto, lancia) e il Fallen Angel (nero/ambra, armatura, spada), un angelo con una SILHOUETTE completamente diversa: PICCOLO, tondo, sempre in volo. Mob normale, non boss (circa 1,3–1,5 blocchi di altezza, ali escluse). Formato bedrock/free con bone animabili per ModelEngine. Leggi le lezioni dello stile "mob" e confrontalo con compare_with_references project:hooded_seraph e project:fallen_angel per tenere lo stesso livello di qualità delle ali e della texture.

## Design
- Cherubino sentinella: corpo piccolo e paffuto (proporzioni da bambino stilizzato: testa grande ~ metà dell'altezza, torso corto e tondo, braccia e gambe corte), tunica corta bianco-avorio con bordo dorato e fascia azzurra in vita. Gambette penzolanti, piedi nudi piccoli.
- Testa: grande e tonda, capelli a boccoli dorati modellati con pochi cubi (ciuffo frontale + ricci laterali), faccia con due grandi occhi celesti luminosi, naso e bocca minimi, espressione seria da sentinella (sopracciglia ferme, niente sorriso). NIENTE aureola (il cliente non le vuole): al suo posto un piccolo diadema/cerchietto d'oro attaccato alla testa.
- ALI: QUATTRO ali (due paia): paio superiore grande, paio inferiore più piccolo e leggermente più basso e rivolto in fuori. Piume bianche con ombre azzurro-chiaro e bordi dorati; usa SEMPRE l'op `feathers` (file di penne ordinate: remiganti, secondarie, copritrici, come nelle ali del Fallen Angel e del Serafino), mai piume dipinte a mano e mai ali a "tenda". Ala superiore divisa al gomito con due bone (Wing › WingTip) che si sovrappongono al gomito per non lasciare vuoti (tecnica uvRegionOf/uvOnly già usata); ala inferiore un solo bone (più piccola). Sulle ali superiori, 3–4 piccoli OCCHI dorati/celesti dipinti sulle copritrici (richiamo biblico dei cherubini), sobri e simmetrici, non rumorosi.
- Oggetto: un turibolo d'oro (incensiere) che penzola da una catena corta tenuta dalla mano destra: pomo sferico forato a cubetti, catena a maglie alternate (bone `Censer` dentro il pugno con la tecnica d'impugnatura del mob style: pivot al centro del pugno, rotazione inversa del braccio, la catena e il turibolo oscillano come pendolo nelle animazioni; sotto il turibolo un puntino di luce azzurra/dorata come brace). Mano sinistra libera, leggermente aperta.
- Palette: bianco avorio, azzurro cielo e azzurro ghiaccio, oro caldo vivace, tocchi di rosa pallido sulle guance. Colori vivaci e saturi, niente grigi spenti. Contrasto netto con i due mob precedenti.
- Texture 3D efficiente (128x128 o 256x128, 1 px/unità come gli altri mob).

## Bone (compatibili ModelEngine)
Body, Head, RightArm › Censer, LeftArm, RightWing › RightWingTip, LeftWing › LeftWingTip, RightWingLow, LeftWingLow, RightLeg, LeftLeg. Pivot sulle articolazioni (spalle, anche, collo, pugno, attacco e gomito delle ali).

## Consegna di questo passo
Modello + texture + render (viste, ravvicinati su testa, ali e turibolo) + validate a 0 errori + export. Le animazioni NON ora. Segnala tu stesso difetti e dubbi prima di consegnare.
