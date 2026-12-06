# Central Cocktail Bible

A phone app for Central Bar + Restaurant staff with every cocktail spec, the house syrups and the full bar menu. It works offline.

**Install on iPhone:** open the site in Safari, tap Share, then **Add to Home Screen**.

- `data.js`: all specs and prep recipes. Edit this file to change the menu.
- `menu.js`: the printed bar menu shown in the Menu tab (beer, wine, spirits, Happy Hour, food).
- `sw.js`: offline cache. Raise `VERSION` after editing so phones download the update.
- `CONFLICTS.md`: specs that disagreed between binder sheets.

## Editing on the phone
Tap **✎ Edit** on any drink to change its name, section, glass, build, steps or garnish, or tap **+ New drink** above the list. Edits are saved on that phone only. To change a spec for everyone, edit `data.js` here. Favorites and edits are stored twice on the phone (localStorage and IndexedDB), so an app update won't erase them. Use **Favorites → Backup** to save a file you can restore later or on another phone.
