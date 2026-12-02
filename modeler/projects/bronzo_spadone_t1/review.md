# Revisione: bronzo_spadone_t1

**Verdetto:** PRONTO. Non ho trovato difetti bloccanti: l'asset rispetta le decisioni [CLIENTE] di lessons.md e i controlli automatici sono puliti. Restano solo rifiniture minori e un controllo da fare in gioco.

**Nota sui documenti:** `projects/bronzo_spadone_t1/brief.md` e `feedback.md` non esistono. Ho giudicato in base a lessons.md, notes.md (sezione "Le spade di bronzo sono TIER 1", 2026-12-03) e spec/paint. Se il cliente ha dato istruzioni più recenti, questo rapporto potrebbe essere superato.

## Bloccanti — il cliente li rifiuterebbe
Nessuno.

## Importanti
- **Posizione della mano non verificabile al dettaglio** — display `thirdperson_righthand` (rot [0,-90,-10], transl [0,10.34,1.82], scala 0.75) — Nel render "in mano" a scala piccola il pugno cade nella metà bassa dell'impugnatura, vicino a ghiera e pomolo, e il pomolo sembra uscire presso il polso. Il calcolo però torna con la formula dello stile: 9.23 + (6−4.5)·0.75 = 10.35, cioè il valore usato. Quindi non è un errore certo, ma la lezione [CLIENTE] sulla presa chiede il centro della fascia nel pugno e non posso confermarlo a questa risoluzione. — Correzione suggerita: controllare in gioco o con un render ingrandito. Se sotto il pugno sporge più del bordino inferiore, alzare transl y di ~+0.5…+1 (lezione: "servono ~+2 unità in più" in certe configurazioni).

## Minori
- **Pomolo visto di lato** (`pommel`, vista east/west) — appare come un rettangolo piatto g4 sotto la ghiera, perché le facce east/down del cubo ruotato a 45° sono campiture uniformi. Lezione "Sui cubi ruotati di 45° visti di lato": east chiara e down scura, e un tono più vario. Oggi east è g4 e west g1: è già nella direzione giusta, ma di lato il pomolo perde la forma a rombo. Non è un difetto di silhouette frontale.
- **Punta della lama, vista 3/4** — nello zoom 3/4 si vedono pochi pixel scuri (m1/m2) sul lato destro del rombo, in corrispondenza della spalla. Non c'è la "V scura" della lezione: west/down sono nascosti e auto_checks è pulito. È una macchiolina, non uno scalino. Se si vuole pulire, schiarire di un tono le colonne m1 della south.
- **`bordi scuriti` 0.23** (p90 dello stile 0.18) — nei render non vedo outline neri: la misura deriva dalle bande scure dell'impugnatura e dall'AO della lama. Nessuna azione obbligatoria.
- **Sagoma più tozza dei riferimenti** (midnight/plasma): lama 3.5 × 28.5 con spessore 1 contro lame molto fini e guardie scenografiche. È voluto dal T1 (≤24 cubi, guardia semplice), ma la guardia a 2 pezzi per lato è la parte più semplice dell'arma.

## Cosa funziona (da non toccare)
- Lama a cubo unico, piatta, senza rilievi, come richiesto dal cliente. Proporzione 3.5/28.5 ≈ 1/8: slanciata, non "a pala".
- Punta a rombo ruotato 45° (lato 2.5, centro sulla spalla y=30, spessore 1 come la lama). Dai render frontale, laterale e 3/4 combacia con la lama: stessa larghezza alla spalla, stesso spessore, nessun gradino trasparente. auto_checks non segnala nulla.
- Texture della lama a fasce pulite: filo chiarissimo a sinistra, scanalatura scura chiusa a punta, AO sulle ultime righe. Niente puntinato, e la scanalatura si legge anche a distanza (render d'insieme).
- Guardia: nucleo con ali a ±22.5° e rombi in punta. Le giunture nucleo–ala–rombo sono continue, senza buchi al "gomito" in frontale, retro e 3/4. Gemmina rossa dipinta sul nucleo, piccola, come previsto per il T1.
- Impugnatura a fasce alternate (cuoio quasi nero-viola + oro + fasce rosse), 3 materiali ben distinti, un solo accento rosso. Coerente con la palette del T1.
- Display: spadone a 0.75 (≈2.16 blocchi in mano), coerente con la lezione sulla scala. Modello dentro i limiti -16..32 (pomolo ≈ -15.27, punta 31.25).
- 15 cubi (≤24), texture 64x64 a 2 px/unità con UV in uvOffset, copertura 59%.

## Controlli automatici
- **auto_checks**: nessuna segnalazione (ali, punta, rotazione dell'arma). Confermato a vista: punta e spalla combaciano; le ali sono chiuse e non troppo aperte (nessuna animazione presente).
- **validate**: 86/100.
  - Trasparenza su `blade_tip.north/south` (10/25 px): **scartato**. È il ritaglio voluto del rombo (erase), previsto dalle lezioni.
  - "Solo 58% dei pixel vicino alla palette dello stile": **accettato**. È la palette viva e satura voluta dal cliente ([CLIENTE] colori vivaci).
  - Nessun z-fighting o UV overlap segnalato; gli UV condivisi (`band_top`/`band_bot`, `wing_l`/`wing_r`) sono intenzionali.
- **Animazioni**: il progetto non ne ha (spec senza bones/animazioni), quindi non c'è nulla da controllare su gomiti, ali aperte o loop.
- **compare_with_references** (midnight, plasma): la scala, la lama lunga ≥60% (≈62%) e la guardia ad ali corte e angolari sono nella stessa famiglia. Ricchezza e finezza inferiori ai riferimenti sono volute dal T1.
