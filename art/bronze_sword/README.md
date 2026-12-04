# Spada di Bronzo — `agentcraft:bronze_sword`

Modello 3D originale (9 cuboidi, texture 64×64, 2 texel per unità) per **Minecraft Java 26.2**.
È una spada "a foglia" dell'Età del Bronzo: lama stretta vicino all'elsa che si allarga a due terzi della lunghezza,
nervatura centrale, spalle dell'elsa con due rivetti, impugnatura fasciata di cuoio e pomello in bronzo fuso.

| File | Contenuto |
|---|---|
| `bronze_sword.bbmodel` | progetto Blockbench modificabile (formato *Java Block/Item*, texture incorporata) |
| `generate.py` | genera texture, modello, definizione item e `.bbmodel` (`python3 art/bronze_sword/generate.py`) |
| `preview/` | anteprime renderizzate con three.js (non con Blockbench) |
| `../../resourcepack/` | resource pack pronto da zippare |

## Installazione

1. Zippa il **contenuto** di `resourcepack/` (deve contenere `pack.mcmeta` alla radice dello zip).
2. Client: copia lo zip in `.minecraft/resourcepacks/`. Server Purpur: imposta `resource-pack` e `resource-pack-sha1` in `server.properties`.
3. In gioco:

```
/give @p minecraft:iron_sword[minecraft:item_model="agentcraft:bronze_sword",minecraft:item_name="Spada di Bronzo"]
```

Il componente `item_model` cambia solo l'aspetto: danno e durabilità restano quelli dell'oggetto base
(`iron_sword` qui; usa `stone_sword` se vuoi un bronzo più debole del ferro).

## Note

- `pack.mcmeta` dichiara `min_format: 84` – `max_format: 88`. Il formato 88 per la 26.2 viene da una guida di terzi
  e non è stato verificato su una fonte ufficiale: se il gioco segnala il pack come incompatibile, aggiorna `max_format`
  al valore mostrato dal client (F3 o schermata dei resource pack).
- In inventario il modello 3D si vede di fronte (`gui_light: front`), quindi fa da icona: non serve uno sprite 2D separato.
- Le trasformazioni di visualizzazione (mano, terra, cornice, testa) sono quelle vanilla di `item/handheld` / `item/generated`.
