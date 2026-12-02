# Revisione: frassino_bastone

**Verdetto:** DA CORREGGERE. La struttura è pulita e senza errori tecnici, ma il fusto è un tubo uniforme a segmenti e non legge come "legno naturale e nodoso". Il nodo sembra un bullone e la metà bassa è molto più scura e sporca di quella alta.

Contesto: ho letto feedback.md (4 voci del 2026-12-02, l'ultima prevale). Il brief.md non esiste, quindi la fonte è solo il feedback. La richiesta attuale è legno proprio naturale e nodoso, bronzo solo su ferrule_top, ring e butt_spike, niente cristalli né rosso vivo, impugnatura dritta e centrale. Non segnalo come difetti shaft_bend, corona, gemma e collare, che il cliente ha fatto togliere. Non ci sono animazioni da controllare.

## Bloccanti — il cliente li rifiuterebbe
- **Il fusto non legge come legno organico e nodoso.**
  - Dove: low_b, low_c, up_a, up_b, rami della cima. Render front, back, side e 3/4, più il confronto con rif_bastoni_organici_cliente.png.
  - Evidenza: tutti i segmenti sono tubi 2×6/7×2 della stessa sezione, senza rastremazione. Il risultato è un braccio o un flettente a zig-zag, simile al frassino_arco. Nel riferimento il tronco si ingrossa, ha radici e rami irregolari, e la cima è asimmetrica e ricca (riccioli, rami corti). Qui la cima è una "Y" quasi simmetrica a due rametti sottili (1 unità di larghezza) che si legge debole.
  - Correzione: variare lo spessore. Per esempio il fusto basso a 2.5–3 e quello alto a 1.5–2, con un rigonfiamento in cima sotto i rami e una base più larga o con 1–2 radici corte ruotate a 22.5°/45° attorno al puntale. Aggiungere un ramo laterale più lungo e un ricciolo o uncino sulla cima, in modo che non sia una Y.
- **Il nodo (knot_low) sembra un bullone.**
  - Dove: knot_low, y ≈ -1..1.5. Zoom [5,-6,5]-[14,5,11], viste front, back e 3/4.
  - Evidenza: è un cubo 2.5³ quasi quadrato, con un pixel scuro centrale (a1) circondato da un anello chiaro (a5). La lezione 2026-12-02 dice espressamente che un anello quadrato chiaro sembra un bullone. In 3/4 è un cubo incollato al fusto. Il validatore lo segnala come non a contatto con altri cubi, e sembra incollato a un lato.
  - Correzione: ridipingerlo come anello a rombo con angoli di mezzo tono e cuore scuro, oppure sostituirlo con un cubo ruotato a 45° su z, più piccolo (2×2), che sporge dal tratto. Poi sovrapporlo di 0.25–0.5 al segmento.

## Importanti
- **La metà bassa (low_c) è molto più scura e sporca di quella alta.**
  - Dove: low_c, texture a0..a2. Render front e 3/4.
  - Evidenza: le fessure sono quasi nere (a0 #2b1f2d), lunghe 4–5 righe, su un corpo viola-grigio con la colonna d'ombra larga. Sembra legno bruciato o un altro materiale accanto al frassino chiaro di low_b. Nella vista laterale le fessure si allineano in colonna (curtain-look).
  - Correzione: schiarire un tono (fessure a1/a2, non a0, e ombra a2). Accorciare le fessure a 3 righe e spostarle in altezza tra north ed east.
- **Il legno è grigio-rosato e spento.**
  - Dove: rampa a0..a6. Validatore: hue shift -6.7° (lo stile usa +10°) e palette al 47%.
  - Evidenza: la lezione [CLIENTE] chiede colori vivaci e saturi e legno caldo. Qui le ombre sono prugna-grigie e le luci beige polvere. È accettabile come "frassino chiaro" (feedback n.3), ma le luci non sono calde e le ombre sono sporche.
  - Correzione: ridefinire a mano i toni. Luci calde (#f0d8a8), mezzi toni miele (#c9a572), ombre più fredde ma più sature (viola-bruno #5a3a4a). Non applicare rampe automatiche.
- **Presa non perfettamente sulla fascia.**
  - Dove: display.thirdperson con translation [0,0,0]. La mano cade a y=8 (centro del grip), mentre wrap_a è a y=5.5–6.5, 2 unità più in basso.
  - Evidenza: la lezione [CLIENTE] dice che la mano stringe il centro della fascia. Nel render "in mano" la mano è sopra la fascia e l'impugnatura sporge in modo regolare, ma la fascia è sotto il pugno. Il render in mano è piccolo e non ho potuto zoomarlo.
  - Correzione: o spostare wrap_a al centro del grip (y≈8), o aggiungere una translation y di circa +1.3 (2 × 0.65) nella presa.

## Minori
- **butt_spike incoerente tra viste.** In front/back è un rombo arancio con luce (bronzo vivo), mentre in side è un blocco rosso scuro piatto (east d7, west d4, ma la faccia visibile è d2/d3). Uniformare le facce laterali con lo stesso rombo, o ridurre la saturazione del puntale ("bronzo sobrio").
- **Ferrule_top e ring molto luminosi e saturi** (d9/dA quasi bianchi, d2 rosso). Il feedback chiede niente rosso vivo e richiami sobri. Scurire dA e togliere il bordo rosso sul fondo.
- **twig_mid** (1×2.5, tonalità più chiara di up_a) sembra un moncone appiccicato. Dargli lo stesso tono del fusto, o allungarlo e incurvarlo.
- **Scalino chiaro tra low_b e low_c** (faccia up a5 che emerge sul lato, vista laterale a y≈-3). Dipingere la faccia up come il corpo (a3/a4) o abbassare il cubo di 0.125.
- **Cunei vuoti piccoli** alle giunture grip/low_b e grip/up_a, dove il segmento ruotato incontra il grip dritto. Visibili solo in zoom e riempiti dal render. Non toccare se il cliente non li nota, ma tenerli presenti.
- **br_left_tip e br_right_tip** sono cubi da 1 unità, più sottili dei rami (1.5), e il validatore li segnala come non a contatto. Nel render sembrano attaccati. Sovrapporli di 0.25.

## Cosa funziona (da non toccare)
- Impugnatura (grip): fasciatura a fasce di cuoio brune alternate a righe scure. Con la ghiera e la fascia chiara è leggibile e pulita.
- Proporzioni e scala: ~40.5 unità × 0.65, cioè circa 1.7 blocchi in mano, a spalla/testa come richiesto. Il modello sta dentro -16..32.
- Nessun z-fighting e nessun mixel. Le facce ruotate sono state spostate di 0.125 in z.
- Geometria rispetta il feedback: niente cristalli, bronzo solo su ferrule_top, ring e butt_spike.
- Le fessure sul fusto alto (up_a/up_b) sono ben dosate e leggibili.

## Controlli automatici
- **auto_checks:** nessuna segnalazione. È coerente con quanto ho visto: non ci sono lame, ali né armi in rotazione.
- **validate:** 93/100, 16 cubi.
  - WARNING palette al 47%: confermato come legno spento (vedi Importanti), non un errore tecnico.
  - INFO cubi flottanti (knot_low, br_left_tip, br_right_tip): confermato visivamente solo per il nodo, che sembra incollato (vedi Bloccanti); le punte dei rami sembrano attaccate (vedi Minori).
  - INFO hue shift negativo: confermato.
  - INFO copertura UV al 54%: non rilevante.
- **compare_with_references:** il confronto con project:frassino_arco mostra stessa rampa e stessi bronzi. Il bastone è più grigio e scuro dell'arco, che ha luci miele calde: la stessa mano, ma la rampa è peggiorata. Con il riferimento organico del cliente c'è una forte distanza di forma (vedi primo Bloccante). list_references per lo stile non ha restituito riferimenti.
