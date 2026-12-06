/* Central Bar + Restaurant: the current printed menu.
   Each item is [name, detail, price]. Price is a number, "glass / bottle", or null if the menu shows none.
   A cocktail's spec opens when its name matches a current drink in data.js (or the name in `spec`). */
window.MENU = [
  { id: "hh", name: "Happy Hour", note: "Daily 2–5pm & Fri–Sat 9pm–close",
    groups: [
      { h: "Cocktails", items: [
        ["Classic Old Fashioned", "Bourbon, Angostura bitters, king cube", 10],
        ["Classic Margarita", "Tequila, lime, triple sec, sugar, salted rim", 10],
        ["Classic Moscow Mule", "Vodka, lime, ginger beer", 10],
        ["Purple Haze", "Ube, pineapple, lime, N/A sparkling rosé (mocktail)", 7, "Purple Haze"]
      ]},
      { h: "Wine & Beer", items: [
        ["Copper Ridge", "Cabernet", 7],
        ["Silver Gate", "Chardonnay", 7],
        ["Canyon Road", "Pinot Grigio", 7],
        ["Zonin", "Prosecco", 7],
        ["Draft Beer", "Any draft", 7]
      ]},
      { h: "Food", items: [
        ["Blue Cheese Sliders", "Bacon crumbles, bleu cheese, served with fries", 10],
        ["Crispy Chicken Sliders", "Coleslaw, garlic aioli, served with fries", 10],
        ["Coconut Prawns", "Three jumbo prawns hand-breaded in coconut shavings, with tangy plum sauce & sweet Thai chili sauce", 10],
        ["Jumbo Pretzel", "Warm salted Bavarian pretzel with cheese dipping sauce", 10],
        ["Korean Cauliflower", "Fried cauliflower tossed in orange sauce, topped with sesame seeds & green onion", 10],
        ["Hummus Plate", "With tzatziki, fried pita, cucumbers, cherry tomatoes & olives", 10],
        ["Chicken Tender & Fries", "One piece of chicken served with fries", 10],
        ["Hot Wings", "Breaded wings tossed in spicy buffalo, with celery, carrots & ranch", 10],
        ["Fish & Chips", "Two pieces of haddock with fries and tartar", 10],
        ["Portobello Fries", "Hand-dipped in tempura batter, fried crispy, with garlic aioli", 10]
      ]}
    ]},

  { id: "ck", name: "Cocktails",
    groups: [
      { h: "Craft Creations", items: [
        ["Big Apple Energy", "Reposado tequila, apple butter syrup, lime & agave", 19],
        ["Bread Winner", "Reposado tequila, Giffard Banana, Licor 43 & fresh espresso", 18],
        ["Perfect Pear", "Hot toddy: Buffalo Trace, WhistlePig maple syrup, St. George Spiced Pear & lemon", 17],
        ["Apple-Rol Spritz", "Apple cider, Aperol, St. Elizabeth Allspice Dram, orange juice & prosecco", 18],
        ["Situationship", "Ube espresso martini: Tito's, Kahlúa, fresh espresso & vanilla", 18]
      ]},
      { h: "Signature Cocktails", items: [
        ["Drag Queen", "Lychee martini with dragon fruit, Wheatley Vodka & lemon", 18],
        ["Oopsie Daisy", "Gordon's Gin, Giffard Crème de Mûre, raspberry & lemon", 17],
        ["Hot Honey Margarita", "Pueblo Viejo Reposado, triple sec, lime, firewater bitters, hot honey, Tajín rim. Mango or peach purée", 19],
        ["She's a Dancer", "Vanilla-infused Tito's, Chambord, passionfruit, lime, prosecco", 17],
        ["Espresso Martini", "Tito's, fresh espresso, crème de cacao, Kahlúa, Baileys", 18],
        ["Old Fashioned", "Old Forester Bourbon, turbinado, bitters", 17],
        ["Pretty In Pink", "Pueblo Viejo Reposado, Giffard Pamplemousse, grapefruit, rosemary cordial, lemon", 17],
        ["Swipe Right", "Tito's, lemon ginger tea, lemon, ginger beer", 17]
      ]}
    ]},

  { id: "beer", name: "Beer & Seltzer",
    groups: [
      { h: "Draft Beer", items: [
        ["Living Daylights", "Hazy IPA", 10],
        ["Bodhizafa", "IPA", 10],
        ["Space Dust", "IPA", 10],
        ["Tavern Beer", "Lager", 9],
        ["Manny's", "Pale Ale", 10],
        ["Trumer", "Pilsner", 10],
        ["Crux", "Pilsner", 9],
        ["Stella Artois", "Pilsner", 10],
        ["Guinness", "Stout", 10],
        ["Elysian Dragonstooth", "Stout", 13],
        ["Ace Joker", "Cider", 12],
        ["Athletic Run Wild", "N/A IPA", 11]
      ]},
      { h: "Bottled Beer", items: [
        ["Coors Light", "", 6],
        ["Corona", "", 7],
        ["Michelob Ultra", "", 6],
        ["Schilling Cider", "", 8],
        ["Heineken", "", 8],
        ["Heineken 0.0", "N/A", 8],
        ["Athletic Free Wave", "N/A", 8]
      ]},
      { h: "Seltzer", items: [
        ["High Noon", "Mango, passionfruit, pineapple or watermelon", 8],
        ["Lucky Lemonade", "Original or raspberry", 9]
      ]}
    ]},

  { id: "wine", name: "Wine", note: "Glass / bottle",
    groups: [
      { h: "Sparkling", items: [
        ["Zonin", "Prosecco · Italy", "14 / 49"]
      ]},
      { h: "Rosé", items: [
        ["Lachini", "Willamette Valley, OR", "14 / 49"],
        ["Whispering Angel", "Côtes de Provence, France", "16 / 56"]
      ]},
      { h: "White Wine", items: [
        ["Silver Gate", "Chardonnay · Lodi, CA", "12 / 42"],
        ["Sonoma-Cutrer", "Chardonnay · Sonoma Coast, CA", "15 / 53"],
        ["The Prisoner", "Chardonnay · Carneros, CA", "20 / 70"],
        ["Canyon Road", "Pinot Grigio · Sonoma County, CA", "12 / 42"],
        ["Torresella", "Pinot Grigio · Venezia, Italy", "14 / 49"],
        ["Lachini", "Pinot Gris · Willamette Valley, OR", "14 / 49"],
        ["Kim Crawford", "Sauvignon Blanc · Marlborough, NZ", "14 / 49"],
        ["Rombauer", "Sauvignon Blanc · Sonoma, CA", "17 / 59"]
      ]},
      { h: "Red Wine", items: [
        ["Copper Ridge", "Cabernet · CA", "12 / 42"],
        ["Bonanza", "Cabernet · Napa Valley, CA", "17 / 58"],
        ["Cataclysm", "Cabernet · Columbia Valley, WA", "13 / 46"],
        ["Oberon", "Cabernet · Napa Valley, CA", "18 / 63"],
        ["Gascon", "Malbec · Mendoza, Argentina", "14 / 49"],
        ["North Star", "Merlot · Paterson, WA", "15 / 53"],
        ["Duckhorn", "Merlot · Napa Valley, CA", "20 / 70"],
        ["Willamette", "Pinot Noir · Willamette Valley, OR", "15 / 53"],
        ["Brown Heritage", "Pinot Noir · Willamette Valley, OR", "13 / 46"],
        ["Caymus The Walking Fool", "Red Blend · Suisun Valley, CA", "18 / 63"],
        ["Col Solare Shining Hill", "Red Blend · Red Mountain, WA", "16 / 56"],
        ["Gundlach Bundschu", "Red Blend · Sonoma County, CA", "15 / 53"],
        ["J. Lohr", "Syrah · Paso Robles, CA", "15 / 53"]
      ]},
      { h: "Dessert Wine & Port", note: "By the glass", items: [
        ["Taylor Fladgate 10yr Tawny", "Port · Portugal", 13],
        ["Taylor Fladgate 30yr Tawny", "Port · Portugal", 30]
      ]},
      { h: "Champagne Bottles", note: "Bottle only", items: [
        ["Dom Pérignon Brut", "France", 490],
        ["Moët & Chandon Impérial Brut", "France", 140],
        ["Taittinger Brut", "France", null],
        ["Veuve Clicquot Brut", "France", 150]
      ]},
      { h: "White Wine Bottles", note: "Bottle only", items: [
        ["Stag's Leap", "Viognier · Napa Valley, CA", 60],
        ["Rombauer", "Chardonnay · Carneros, CA", 110]
      ]},
      { h: "Red Wine Bottles", note: "Bottle only", items: [
        ["Artemis Stags Leap '22", "Cabernet · Napa", 200],
        ["Belle Glos Las Alturas '22", "Pinot Noir · Monterey", 70],
        ["Caymus '22", "Cabernet · Napa", 150],
        ["Caymus Special Selection '19", "Cabernet · Napa", 400],
        ["Figgins Estate '20", "Red Blend · Walla Walla", 250],
        ["Giovanni Rosso '20", "Barolo · Piedmont, Italy", 250],
        ["Long Shadows Pirouette '21", "Red Blend · Walla Walla", 135],
        ["Long Shadows Sequel '20", "Syrah · Columbia Valley, WA", 130],
        ["Mullan Road Cellars '22", "Cabernet · Royal Slope, WA", 63],
        ["The Prisoner '23", "Red Blend · Calistoga, CA", 80]
      ]}
    ]},

  { id: "zp", name: "Zero Proof",
    groups: [
      { h: "Cocktails", items: [
        ["Purple Haze", "Ube, pineapple, lime & N/A sparkling rosé", 16],
        ["Spicy Margarita", "Lyre's N/A tequila, cucumber, jalapeño, agave & lime", 16, "Spicy Margarita (NA)"],
        ["Lychee Spritz", "Dragonfruit lychee syrup, lemon, soda & N/A sparkling blanc", 16],
        ["Apple Butter Fizz", "Apple butter syrup, lemon, egg white & soda", 16]
      ]},
      { h: "Zero Proof Wine", note: "Glass / bottle", items: [
        ["Kylie Sparkling Blanc", "", "15 / 53"],
        ["Kylie Sparkling Rosé", "", "15 / 53"]
      ]},
      { h: "Zero Proof Beer", items: [
        ["Athletic Run Wild", "IPA", 7],
        ["Athletic Free Wave", "Hazy IPA", 7],
        ["Heineken 0.0", "Lager", 7]
      ]}
    ]},

  { id: "sp", name: "Spirits", note: "1.5 oz pour · Doubles 3 oz",
    groups: [
      { h: "Bourbon", items: [
        ["Angel's Envy", "", 18], ["Backbone Decade Down", "", 33], ["Basil Hayden", "", 16], ["Basil Hayden Toast", "", 14],
        ["Blanton's", "", 25], ["Buffalo Trace", "", 14], ["Bulleit Bourbon", "", 13], ["Cream of Kentucky", "", 23],
        ["E.H. Taylor Small Batch", "", 25], ["Eagle Rare", "", 18], ["Elijah Craig Barrel Proof", "", 22], ["Elijah Craig Small Batch", "", 14],
        ["Four Roses Single Barrel", "", 18], ["Four Roses Small Batch", "", 16], ["Hardin's Creek", "", 40], ["High West Bourbon", "", 16],
        ["Jefferson's Ocean", "", 35], ["Jim Beam", "", 12], ["Jim Beam Black 7yr", "", 12], ["Knob Creek Bourbon", "", 19],
        ["Little Book", "", 52], ["Maker's 46", "", 15], ["Maker's Mark", "Listed twice on the menu (15 and 22)", "15 / 22"],
        ["Michter's Small Batch Bourbon", "", 19], ["Murray Hill Club", "", 35], ["Old Fitzgerald", "", 50],
        ["Old Forester 1870", "", 19], ["Old Forester 1897", "", 20], ["Old Forester 1910", "", 22], ["Old Forester 1920", "", 23],
        ["Old Forester Statesman", "", 20], ["Old Forester Straight", "", 12], ["Pinhook", "", 18], ["Rowan's Creek", "", 23],
        ["Stagg", "", 20], ["W.L. Weller Special Reserve", "", 14], ["Wild Turkey", "", 12], ["Wild Turkey 101", "", 13],
        ["Woodford Double Oak", "", 19], ["Woodford Reserve", "", 17], ["Woodinville Bourbon", "", 13], ["Woodinville 8yr", "", 33],
        ["Yellowstone", "", 15]
      ]},
      { h: "Rye Whiskey", items: [
        ["Angel's Envy Rye", "", 26], ["Blackened Rye", "", 26], ["Blackened Willett Rye", "", 47], ["Bone Snapper", "", 15],
        ["Bulleit Rye", "", 15], ["George Dickel Rye", "", 12], ["High West Rendezvous", "", 25], ["Knob Creek Rye", "", 19],
        ["Michter's 10yr Rye", "", 59], ["Michter's Single Barrel Rye", "", 19], ["Monson Ranch", "", 17], ["Old Forester Single Barrel Rye", "", 25],
        ["Rittenhouse", "", 12], ["Sagamore", "", 16], ["Sazerac Rye", "", 12], ["WhistlePig 12yr", "", 38],
        ["WhistlePig PiggyBack Rye", "", 17], ["Woodford Reserve Rye", "", 16], ["Woodinville Rye", "", 18]
      ]},
      { h: "American Whiskey", items: [
        ["Blackened American", "", 18], ["Browne Forest Project", "", 23], ["Clermont Steep", "", 17], ["High West Bourye", "", 28],
        ["High West Campfire", "", 24], ["High West High Country", "", 32], ["Jack Daniel's", "", 14], ["Jack Daniel's Bonded Rye", "", 15],
        ["Jack Daniel's Bonded Tennessee", "", 15], ["Jack Daniel's Bonded Triple Mash", "", 16], ["Jack Daniel's Single Barrel", "", 15],
        ["Michter's Sour Mash", "", 18]
      ]},
      { h: "Canadian Whisky", items: [
        ["Crown Royal", "", 16], ["Pendleton", "", 14], ["Pendleton 1910 Rye", "", 18], ["Seagram's 7", "", 10]
      ]},
      { h: "Irish Whiskey", items: [
        ["Jameson", "", 14], ["Jameson Caskmates IPA", "", 14], ["Jameson Caskmates Stout", "", 14], ["Proper Twelve", "", 14], ["Tullamore D.E.W.", "", 14]
      ]},
      { h: "Japanese Whisky", items: [
        ["Hakushu 12yr", "", 47], ["Nikka Coffey Grain", "", 26], ["Nikka Coffey Malt", "", 24], ["Nikka Yoichi", "", 30],
        ["Suntory Hibiki 21yr", "", 160], ["Suntory Hibiki Harmony", "", 27], ["Suntory Toki", "", 15], ["Suntory Toki Black", "", 17],
        ["Yamazaki 12yr", "", 48], ["Yamazaki 18yr", "", 137]
      ]},
      { h: "Scotch", items: [
        ["Dewar's White Label", "Blended", 12], ["Johnnie Walker Black", "Blended", 22], ["Johnnie Walker Blue", "Blended", 73],
        ["Johnnie Walker Red", "Blended", 16], ["Monkey Shoulder", "Blended", 14], ["Naked Grouse", "Blended", 13],
        ["Glendronach 12yr", "Highland", 22], ["Glenmorangie 12yr Original", "Highland", 18], ["Orphan Barrel Castle's Curse", "Highland", 63],
        ["Highland Park 12yr", "Islands", 24], ["Highland Park 18yr", "Islands", 49],
        ["Ardbeg 10yr", "Islay", 24], ["Lagavulin 16yr", "Islay", 40], ["Laphroaig 10yr", "Islay", 26],
        ["Glenfiddich 12yr", "Speyside", 20], ["Glenfiddich 12yr Sherry Cask", "Speyside", 19], ["Glenfiddich 14yr Bourbon Barrel", "Speyside", 24],
        ["Glenfiddich 15yr Solera", "Speyside", 26], ["Glenglassaugh Portsoy", "Speyside", 25], ["Glenlivet 12yr Double Oak", "Speyside", 17],
        ["Glenlivet 12yr Jamaica Edition", "Speyside", 20], ["Glenlivet 14yr", "Speyside", 21], ["Macallan 12yr Double Cask", "Speyside", 27],
        ["Macallan 12yr Sherry Oak", "Speyside", 31]
      ]},
      { h: "Tequila", items: [
        ["Casamigos", "Blanco", 20], ["Cazadores", "Blanco", 12], ["Cazcanes No. 9", "Blanco", 30], ["Código", "Blanco", 15],
        ["Don Fulano", "Blanco", 19], ["Don Fulano 100 Proof", "Blanco", 22], ["Don Julio", "Blanco", 20], ["Flecha", "Blanco", 16],
        ["Fortaleza", "Blanco", 21], ["Gran Centenario", "Blanco", 13], ["Hornitos", "Blanco", 12], ["Lalo", "Blanco", 16],
        ["Patrón", "Blanco", 20], ["Patrón El Cielo", "Blanco", 22], ["Tequila Arette", "Blanco", 15], ["Tequila Ocho", "Blanco", 16],
        ["Teremana", "Blanco", 14],
        ["Casamigos", "Reposado", 22], ["Cazadores", "Reposado", 13], ["Cazcanes No. 7", "Reposado", 32], ["Código", "Reposado", 20],
        ["Corazón", "Reposado", 12], ["El Jimador", "Reposado", 12], ["Don Julio", "Reposado", 20], ["Fortaleza", "Reposado", 25],
        ["Gran Centenario", "Reposado", 15], ["Gran Coramino", "Reposado", 15], ["Patrón", "Reposado", 21], ["Tequila Arette", "Reposado", 17],
        ["Tequila Ocho", "Reposado", 21],
        ["Casa Noble Marqués", "Añejo", 45], ["Casamigos", "Añejo", 25], ["Casamigos Cristalino", "Añejo", 26], ["Cazadores", "Añejo", 14],
        ["Cazcanes No. 7", "Añejo", 40], ["Código", "Añejo", 38], ["Don Julio", "Añejo", 23], ["Don Julio 1942", "Añejo", 50],
        ["Don Julio Rosado", "Añejo", 31], ["El Tesoro Yamazaki Cask", "Añejo", 50], ["Gran Centenario", "Añejo", 17],
        ["Gran Centenario Cristalino", "Añejo", 25]
      ]},
      { h: "Mezcal", items: [
        ["Bozal Cempasúchil", "", 43], ["Casamigos Mezcal", "", 27], ["Código Mezcal", "", 26], ["Del Maguey Pechuga", "", 60],
        ["Del Maguey Vida", "", 13], ["Del Maguey Wild Papalome", "", 40], ["Granaja", "", 15], ["Los Vecinos", "", 15],
        ["Mezcal MG", "", 20], ["400 Conejos", "", 10]
      ]},
      { h: "Gin", items: [
        ["Aviation", "", 14], ["BB/99 Bear Brothers", "", 20], ["Beefeater", "", 11], ["Bombay Sapphire", "", 11],
        ["The Botanist", "", 12], ["Empress 1908", "", 13], ["Feather & Folly Orange Citrus", "", 12], ["Feather & Folly Small Batch", "", 12],
        ["Fords", "", 12], ["Gray Whale", "", 18], ["Hendrick's", "", 15], ["Monkey 47", "", 20], ["No. 3 Gin", "", 20],
        ["Nolet's", "", 16], ["Sipsmith", "", 17], ["Sipsmith Strawberry", "", 17], ["Suntory Roku", "", 16],
        ["Tanqueray", "", 12], ["Tanqueray No. Ten", "", 15]
      ]},
      { h: "Vodka", items: [
        ["Absolut", "", 11], ["Belvedere", "", 13], ["Chopin", "", 13], ["Grey Goose", "", 13], ["Haku", "", 14],
        ["Ketel One", "", 12], ["Ketel One Citroen", "", 12], ["Ketel One Cucumber Mint", "", 12], ["Ketel One Grapefruit Rose", "", 12],
        ["Ketel One Oranje", "", 12], ["Tito's", "", 12], ["Wheatley", "", 12]
      ]},
      { h: "Rum", items: [
        ["Bacardi", "", 12], ["Bacardi 8", "", 12], ["Brugal 1888", "", 18], ["Captain Morgan", "", 12],
        ["Cruzan", "Menu photo reads “137”. Confirm the bottle.", 12], ["Goslings Black Seal", "", 12], ["Jung & Wulff", "", 14],
        ["Kraken", "", 12], ["Planteray Belize", "", 15], ["Planteray Mauritius", "", 15]
      ]},
      { h: "Brandy & Cognac", items: [
        ["Alto del Carmen Pisco", "", 12], ["Courvoisier VS", "", 20], ["D'Ussé VSOP", "", 21], ["Hennessy VS", "", 22],
        ["Laird's Apple Brandy", "", 18], ["Laird's Applejack", "", 16], ["Rémy Martin 1738", "", 24], ["Rémy Martin VSOP", "", 21],
        ["Rémy Martin XO", "", 60], ["St. Rémy VSOP", "", 12], ["Calvados Pierre Huet VS", "", null],
        ["Louis XIII", "½ oz · 1 oz · 1½ oz", "200 / 400 / 600"]
      ]}
    ]}
];
