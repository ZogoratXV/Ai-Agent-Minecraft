# The Fallen Angel — pacchetto per il server (ModelEngine + MythicMobs)

## Installazione
1. Copia il contenuto di `plugins/` nella cartella `plugins/` del server:
   - `ModelEngine/blueprints/fallen_angel.bbmodel`
   - `MythicMobs/mobs/fallen_angel.yml`
   - `MythicMobs/skills/fallen_angel_skills.yml`
2. `meg reload` (genera il resource pack: mandalo ai giocatori come per il Serafino), poi `mm reload`.
3. Se ne esistono di vecchi nel mondo: `/mm mobs kill FallenAngel`.
4. Evocalo con `/mm mobs spawn FallenAngel`.

## Il mob
- Mob normale (niente bossbar, despawn standard). Base VINDICATOR + PreventSunburn: non brucia al sole.
- Danni ambientali annullati (caduta, fuoco, lava, soffocamento, annegamento, cactus, gelo): lo feriscono solo giocatori e mob.
- Bone `h_head` per lo sguardo, bone `hitbox` invisibile (1,1 × 2,9 blocchi).
- Animazioni: `idle`, `walk`, `death` automatiche; `spawn`, `attack`, `attack2`, `fly` lanciate dalle skill.
- Comportamento: fendente (9 di danno, a tempo con l'animazione), colpo dall'alto ogni ~10 s entro 7 blocchi (12 di danno, raggio 4,5, spinta), volo verso il bersaglio ogni ~18 s se oltre 8 blocchi.
- Vita 120, armatura 8, velocità 0.26: modificabili in `mobs/fallen_angel.yml`.
- Se la tua versione di ModelEngine non accetta `state{...}`, sostituiscilo con il comando animazione della sua wiki (es. `animation{...}`).
