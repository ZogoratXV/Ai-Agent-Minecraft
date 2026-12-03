# Revisione: bronzo_spada_wx

**Verdetto:** DA CORREGGERE. La costruzione è pulita e la punta combacia con la lama. La scanalatura "a scaletta" ripete un difetto già annotato nelle lezioni e la lama è larga rispetto alla regola di stile. Ho verificato la presa in mano solo in modo approssimato.

_Nota:_ `brief.md` e `feedback.md` NON esistono per questo progetto, quindi il brief potrebbe essere superato. Ho usato come criteri le lezioni dello stile `rpg_armi`, in particolare quelle su "Spada T1 nello stile wangxi" e sui T1 (≤18 cubi, 64x64, accento complementare).

## Bloccanti — il cliente li rifiuterebbe
- Nessun difetto bloccante certo. Il punto più a rischio è la scanalatura a scaletta, elencata sotto fra gli importanti. Se il cliente è severo come sulle lame precedenti, potrebbe rifiutare per quello.

## Importanti
- **Scanalatura a "scaletta/cerniera"**
  - Dove: `blade`, north/south, pattern righe 8–35 (es. '5433102115', '5434554115').
  - Evidenza: nel render zoom fronte e 3/4 il canale scuro b1/b0 è attraversato da barrette chiare b4/b5 ogni ~5 righe. Si legge come una cerniera o una scala a pioli, non come un'incisione.
  - Regola violata: la lezione bronzo_spada_wx (2026-12-03) dice di non usare un motivo b5/b0 alternato su 2 colonne. Chiede toni vicini (b4 su b1, trattini 1x2 a gradini) oppure rombetti 2-4-2 (b4/b5) separati da 2 righe di canale scuro.
  - Correzione: abbassa i pioli a b3/b4 su canale b1 (non b5 su b0), oppure passa a rombetti 2-4-2 separati da 2 righe di canale scuro. Il tono b0 deve restare su una sola colonna.
- **Proporzione della lama**
  - Dove: `blade`, 5 x ~22 (+ punta), cioè circa 1:4.8.
  - Evidenza: nel confronto con `project:bronzo_spada_t1` la lama è molto più larga e tozza. La regola dello stile indica 1/8–1/10 ("mai lame a pala").
  - Attenuante: le note wangxi dicono che le lame sono 2-3 volte più larghe dei T1 e "fumettose", quindi può essere voluto.
  - Correzione: confermare col cliente che la lama larga è voluta. Se non lo è, restringere a 3.5–4 mantenendo la punta centrata sulla spalla. Il lato del rombo andrebbe ricalcolato e rilanciato `auto_checks`.
- **Presa in mano da verificare con zoom**
  - Dove: render "in mano" (lato destro e 3/4).
  - Evidenza: la traslazione 6.03/1.06 a scala 0.57 segue la formula della lezione per il centro dell'impugnatura (y≈-2.75), quindi sulla carta è corretta. Nel render, però, la punta del braccio sembra cadere vicino al pomolo e non al centro della fascia scura.
  - Limite: il render in mano è piccolo e approssimato e non posso zoomarci. Non posso confermare né escludere il difetto.
  - Correzione: ingrandire il render in mano e, se la mano sta sotto il centro, aggiungere circa +1.5/2 unità a `translation y` (la lezione sulla presa parla di ~+2 unità).

## Minori
- **Punta ottusa:** `blade_tip` è un rombo di lato 3.5 con apice a 90° e alto solo 2.5 su una lama larga 5. La punta combacia (auto_checks ok, spessore 1 come la lama), ma di fronte sembra una "matita" corta. Non va toccata se si vuole la sagoma tozza del riferimento.
- **Terminali della guardia:** `guard_end_l/r` sono blocchetti 1.5x2x2 dritti. Nella vista 3/4 (front-right low) sembrano cubi appoggiati sulle estremità, non spuntoni angolari. Un rombo ruotato di 22.5/45° in cima, o un taglio inclinato, li renderebbe più coerenti con l'estetica a spuntoni wangxi. Costa 1-2 cubi (siamo a 10 su un limite di 18).
- **Due gemme:** l'accento turchese compare sul nucleo e sul pomolo. La regola T1 dice "nessuna gemma o una sola molto piccola". Sono dipinte e non sono cubi, quindi il rischio è basso. Se il cliente le trova troppe, togliere quella del pomolo.
- **Bordo sinistro della lama:** nel zoom fronte, nelle zone b4/b3 del lato in luce ci sono gradini irregolari lungo il bordo sinistro (righe ~8-35). Sono blocchetti squadrati, ammessi dallo stile wangxi, ma sono un po' disordinati. Regolarizzarli darebbe fasce più pulite.
- **Hue shift basso:** 3.4° contro ~10° dello stile. Le ombre sono vinaccia ma non vanno verso il freddo/viola. Un b0/b1 leggermente più viola aiuterebbe.

## Cosa funziona (da non toccare)
- 10 cubi, texture 64x64 con copertura UV del 63%, nessuno z-fighting visibile (nucleo 2.5 contro barra 2 contro lama 1), UV senza sovrapposizioni dannose.
- La punta della lama è a cubo ruotato 45° e combacia con la lama (auto_checks pulito). In vista laterale e 3/4 non sporge dai fianchi e non ha strisce a V.
- Fasce della lama: filo chiaro su entrambi i lati, centro arancio e lato destro in ombra vinaccia. Leggibili a distanza, con alto contrasto.
- Gemma 2x2 turchese complementare all'oro (rispetta la lezione di non usare l'arancio su oro), con cornice scura.
- Impugnatura viola-nera con due ghiere dorate e pomolo a rombo: contrasto netto con la lama arancio.
- In-hand: la lama punta in avanti/in alto e l'ingombro (~38 unità × 0.57) è coerente con una spada a una mano.

## Controlli automatici
- **auto_checks:** nessuna segnalazione (gap alle ali, ali troppo aperte, punta più stretta o sottile, rotazione dell'arma). Non ci sono ali né animazioni, quindi quei controlli non si applicano. La punta l'ho guardata nei render zoom (fronte, lato, 3/4) e combacia.
- **validate:** 86/100.
  - Trasparenza su `blade_tip` north/south (21/49 px): confermata guardando la texture, è il ritaglio voluto del rombo, nessun buco sulla lama. Atteso.
  - Palette lontana dalla media dello stile (61% vicino): accettata dal cliente per i colori saturi (lezioni §1).
  - Hue shift 3.4°: vedi Minori.
- **Animazioni:** nessuna presente nello spec, quindi non c'è nulla da controllare.
