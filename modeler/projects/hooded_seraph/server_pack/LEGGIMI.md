# Hooded Seraph — pacchetto per il server (ModelEngine R4 + MythicMobs)

## Installazione
1. Copia il contenuto di `plugins/` nella cartella `plugins/` del server (rispetta le sottocartelle):
   - `ModelEngine/blueprints/hooded_seraph.bbmodel`
   - `MythicMobs/mobs/hooded_seraph.yml`
   - `MythicMobs/skills/hooded_seraph_skills.yml`
2. In console: `meg reload` → ModelEngine genera il resource pack in `plugins/ModelEngine/resource pack/`
   (o lo zip, secondo la config). Unisci/servi quel resource pack ai giocatori come fai già.
3. In console: `mm reload`.
4. In gioco: `/mm mobs spawn HoodedSeraph`.

## Cosa c'è nel modello
- Bone della testa `h_head` (segue lo sguardo del mob, il cappuccio la segue).
- Bone `hitbox` (1,1 × 2,9 blocchi): non si vede, definisce la hitbox. Per cambiarla modifica il cubo in Blockbench.
- Animazioni: `idle`, `walk`, `death` (automatiche in ModelEngine), `spawn`, `attack`, `attack2`, `fly` (lanciate dalle skill).

## Comportamento del mob
- Mob normale: nessuna bossbar, despawn come gli altri mob. Base VINDICATOR (nessuna bruciatura al sole) + PreventSunburn. Bersagli solo giocatori: non attacca i villager.
- Immune ai danni ambientali (caduta, fuoco, lava, soffocamento, annegamento, cactus): lo feriscono solo giocatori e mob.
- Comparsa: animazione `spawn`, fermo per 2,6 s.
- Attacco base: affondo di lancia, danno 8 a tempo con l'animazione (il danno vanilla è annullato).
- Schianto (ogni ~12 s se un bersaglio è entro 7 blocchi): salta, ricade e colpisce 10 nel raggio di 5 blocchi con spinta.
- Volo (ogni ~20 s se il bersaglio è oltre 8 blocchi): vola verso di lui.
- Valori (vita 100, danni, cooldown) modificabili nei due .yml.

## Se qualcosa non va
- `meg reload` segnala errori sul modello → mandami il log.
- Se la tua versione di ModelEngine non accetta `state{...}`, usa il nome che riporta la sua wiki
  (nelle versioni recenti esiste anche `animation{...}`): basta sostituirlo nel file skills.

- Per capire cosa ferisce il mob: in `mobs/hooded_seraph.yml` togli il `#` dalla riga DEBUG, `mm reload`, evoca un mob nuovo: in chat compare la causa di ogni danno.
