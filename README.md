# Central Cocktail Bible

A phone app for Central Bar + Restaurant staff with every cocktail spec, the house syrups and the full bar menu. It works offline.

**Install on iPhone:** open the site in Safari, tap Share, then **Add to Home Screen**.

- `data.js`: all specs and prep recipes. Edit this file to change the menu.
- `menu.js`: the printed bar menu shown in the Menu tab (beer, wine, spirits, Happy Hour, food).
- `sw.js`: offline cache. Raise `VERSION` after editing so phones download the update.
- `CONFLICTS.md`: specs that disagreed between binder sheets.

## Editing on the phone
Tap **✎ Edit** on any drink to change its name, section, glass, build, steps or garnish, or tap **+ New drink** above the list. Edits are saved on that phone only. To change a spec for everyone, edit `data.js` here. Favorites and edits are stored twice on the phone (localStorage and IndexedDB), so an app update won't erase them. Use **Favorites → Backup** to save a file you can restore later or on another phone.

## Batch & Quiz

- **Batch:** every spec sheet ends with a Batch box. Pick a number of servings and each ingredient is multiplied by it, with no water added. Toppers (prosecco, sparkling wine, soda, tonic, ginger beer) plus floats, rinses and muddled fruit are listed as "add per drink".
- **Quiz:** Study → Quiz asks multiple-choice questions: name the drink, find the missing ingredient, pick the amount, pick the glass. Choose the pool (Menu Only, Archived Drinks, a section, Favorites) and the length (10, 20 or all).
- **Allergens:** specs are tagged automatically when they contain Egg (egg white, foam), Dairy (Bailey's, half & half, milk, whipped cream, Godiva, butterscotch) or Nuts (orgeat, falernum). The tag appears on the spec and in the list, and Filters → "Hide drinks containing" removes them. The words to match are in `ALLERGENS` in index.html.
- **Print:** the printer button on a spec prints that one drink. "Print" in the Specs count bar prints everything currently shown, so pick a section or set filters first. In a browser this opens the normal print dialog. In the home-screen app, which can't print directly, it builds a PDF (`pdf.js`) and opens the share sheet, with Print, Save to Files, AirDrop and Mail.
- **Batch "pour per drink":** the amount of batch that equals one drink. Add the per-drink items (toppers, floats) on top.
- **Launch screens:** `icons/splash/` holds one image per iPhone screen size, linked in the page head. To regenerate them, screenshot the header at each size.
