/* Mezanety price & recipe data.
   Prices in Egyptian pounds (EGP), checked 27 December 2026 against published reports.
   src: "p" = average from the Cabinet IDSC price portal (via Arab Finance, Sada Elbalad, Banker)
        "r" = average retail price reported by news sites
        "w" = Obour wholesale market mid-price + typical 3–7 EGP shop markup
        "o" = official maximum price (Ministry of Supply)
        "e" = our estimate — please update with prices from your local shop.
   d: date of the report the price comes from.
   hist: approximate yearly average price, 2022 → 2026 (same unit as "histUnit" or the item unit). */
// the 10 recipes in the free plan (they cover breakfast, lunch, dinner and a snack); Plus and Family get all of them
const FREE_RECIPES = new Set(["ful-medames","shakshuka","taameya","koshary","molokhia","chicken-rice","mahshi","lentil-soup","fruit","rice-pudding"]);
let PRICES_UPDATED = "27/12/2026";
const PRICES_DAY = "2026-12-27";   // the same day, to compare with the online prices: change both together
const SRC = {p:"Price portal", r:"Shop average", s:"Shop website", w:"Market + markup", o:"Official price", e:"Estimate"};
const SRC_LONG = {p:"Average from the Cabinet's IDSC price portal", r:"Average shop price reported in the news", s:"Price on a supermarket's own website (Carrefour Egypt or Osman Market) on the date shown", w:"Obour wholesale market mid-price plus a typical 3–7 EGP shop markup", o:"Official maximum price set by the Ministry of Supply", e:"Our estimate, not checked against a report"};
/* Daily averages from the Cabinet's IDSC price portal, November 2026 (reported by Arab Finance). */
/* December 2026: white chicken, average shop price for consumers (EGP/kg), from Sada Elbalad's daily poultry
   reports (1, 3, 6, 7, 13 Dec), Cairo24 (16 Dec) and Al-Ahram (27 Dec, middle of 73–80). The government portal's December figures weren't available. */
const DAILY_DEC = {
  days: [1, 3, 6, 7, 13, 16, 27],
  series: [
    {id:"chicken", name:"Chicken (kg)", v:[72, 73, 76, 76.5, 76, 76, 76.5]}
  ]
};
const DAILY = {
  days: [4, 5, 8, 9, 10, 12, 17, 19],
  series: [
    {id:"chicken", name:"Chicken (kg)",        v:[89.7, 91.8, 84.8, 89.2, 87.1, 87.8, 87.2, 83.4]},
    {id:"beef",    name:"Beef (kg)",           v:[451.8, 448.5, 445.2, 441.2, 437.2, 449.7, 447, 432.2]},
    {id:"tilapia", name:"Tilapia (kg)",        v:[88.5, 89.7, null, 88, 87.7, 87, 86.7, 86.1]},
    {id:"milk",    name:"Milk (litre)",        v:[46.7, 46.9, null, 45.5, 46.4, 46.8, 47.2, 47.1]},
    {id:"eggs",    name:"Eggs (tray of 30)",   v:[121.3, 120.7, null, 119, null, 117, null, 114.8]}
  ]
};
/* Obour wholesale price ranges (EGP/kg), December 2026: [low, high] per day (Banker, 3, 8 and 9 Dec; Masrawy, 27 Dec). */
const WHOLESALE = {
  days: [3, 8, 9, 27],
  series: [
    {id:"tomatoes", name:"Tomatoes", v:[[7,15],[6,14],[12,18],[12,20]]},
    {id:"potatoes", name:"Potatoes", v:[[20,27],[23,29],[14,20],[8,18]]}
  ]
};
const YEARS = [2022, 2023, 2024, 2025, 2026];

const ITEMS = [
  {id:"eggs",     name:"Eggs",              ar:"بيض",          cat:"Protein",          unit:"pc", price:4.21,  src:"p", d:"27 Dec", note:"Carton of 30 ≈ 126 EGP", hist:[60,140,160,150,115], histUnit:"tray of 30"},
  {id:"chicken",  name:"Chicken",           ar:"فراخ",         cat:"Protein",          unit:"kg", price:76.5,  src:"r", d:"27 Dec", hist:[35,75,90,85,78]},
  {id:"beef",     name:"Beef",              ar:"لحمة",         cat:"Protein",          unit:"kg", price:449, src:"r", d:"27 Dec", hist:[150,280,380,420,443]},
  {id:"chickbreast", name:"Chicken breast (pané)", ar:"صدور فراخ (بانيه)", cat:"Protein", unit:"kg", price:200, src:"r", d:"27 Dec", note:"Boneless fillet; 180–220 EGP depending on the shop"},
  {id:"tilapia",  name:"Tilapia fish",      ar:"سمك بلطي",     cat:"Protein",          unit:"kg", price:71,  src:"r", d:"27 Dec", note:"Good-size tilapia; 65–74 EGP depending on the size"},
  {id:"liver",    name:"Beef liver",        ar:"كبدة",         cat:"Protein",          unit:"kg", price:465,   src:"r", d:"16 Dec", note:"450–480 EGP at the butcher"},
  {id:"sardines", name:"Sardines",          ar:"سردين",        cat:"Protein",          unit:"kg", price:95,    src:"r", d:"27 Dec", note:"Fresh; 90–100 EGP depending on the size"},
  {id:"tuna",     name:"Tuna, shredded (140 g can)", ar:"تونة مفتتة (علبة 140 جم)", cat:"Protein", unit:"pc", g:140, best:"tunasolid", price:36.99, src:"s", d:"27 Dec", note:"Dolphin or Mario shredded; 36.99–39.99 EGP at Carrefour. Used when you choose “Save”"},
  {id:"tunasolid",name:"Tuna, solid piece (185 g can)", ar:"تونة قطعة واحدة (علبة 185 جم)", cat:"Protein", unit:"pc", g:185, price:77.99, src:"s", d:"27 Dec", note:"Sunshine solid tuna 77.99 EGP at Carrefour (Tolido and California Garden solid 79.99–81.99). Used when you choose “Best food”"},
  {id:"ful",      name:"Fava beans (ful)",  ar:"فول",          cat:"Grains & legumes", unit:"kg", price:62.83,    src:"p", d:"27 Dec", hist:[20,40,55,55,62]},
  {id:"lentils",  name:"Lentils",           ar:"عدس",          cat:"Grains & legumes", unit:"kg", price:71.15,    src:"p", d:"27 Dec", hist:[30,50,60,62,69]},
  {id:"chickpeas",name:"Chickpeas",         ar:"حمص",          cat:"Grains & legumes", unit:"kg", price:60,    src:"r", d:"6 Nov", note:"50–70 EGP a kilo (Kafr El Sheikh supply directorate)"},
  {id:"rice",     name:"Rice",              ar:"أرز",          cat:"Grains & legumes", unit:"kg", price:35.04, src:"p", d:"27 Dec", hist:[12,22,32,33,35]},
  {id:"pasta",    name:"Pasta",             ar:"مكرونة",       cat:"Grains & legumes", unit:"kg", price:29.89, src:"p", d:"27 Dec"},
  {id:"flour",    name:"Flour",             ar:"دقيق",         cat:"Grains & legumes", unit:"kg", price:27.62, src:"p", d:"27 Dec"},
  {id:"semolina", name:"Semolina",          ar:"سميد",         cat:"Grains & legumes", unit:"kg", price:37,    src:"s", d:"4 Dec", note:"Lamatna, 1 kg bag at Carrefour"},
  {id:"bread",    name:"Baladi bread",      ar:"عيش بلدي",     cat:"Grains & legumes", unit:"pc", price:2,   src:"o", d:"Aug 2026", note:"Official max for an 80 g loaf"},
  {id:"milk",     name:"Milk",              ar:"لبن",          cat:"Dairy",            unit:"L",  price:47.5,  src:"p", d:"11 Dec", hist:[18,30,40,42,47]},
  {id:"cheese",   name:"White cheese",      ar:"جبنة بيضاء",   cat:"Dairy",            unit:"kg", price:160.74,   src:"p", d:"27 Dec"},
  {id:"yogurt",   name:"Yogurt cup",        ar:"زبادي",        cat:"Dairy",            unit:"pc", price:8.5,   src:"s", d:"4 Dec", note:"Juhayna 105 g; 12 cups for 102 EGP at Carrefour"},
  {id:"tomatoes", name:"Tomatoes",          ar:"طماطم",        cat:"Vegetables",       unit:"kg", price:21,    src:"w", d:"27 Dec"},
  {id:"potatoes", name:"Potatoes",          ar:"بطاطس",        cat:"Vegetables",       unit:"kg", price:18,    src:"w", d:"27 Dec"},
  {id:"onions",   name:"Onions",            ar:"بصل",          cat:"Vegetables",       unit:"kg", price:25,    src:"w", d:"27 Dec"},
  {id:"garlic",   name:"Garlic",            ar:"ثوم",          cat:"Vegetables",       unit:"kg", price:32.5,    src:"w", d:"27 Dec"},
  {id:"zucchini", name:"Zucchini",          ar:"كوسة",         cat:"Vegetables",       unit:"kg", price:30,    src:"w", d:"27 Dec"},
  {id:"cucumber", name:"Cucumber",          ar:"خيار",         cat:"Vegetables",       unit:"kg", price:18,    src:"w", d:"27 Dec"},
  {id:"peppers",  name:"Bell peppers",      ar:"فلفل رومي",    cat:"Vegetables",       unit:"kg", price:18,    src:"w", d:"27 Dec"},
  {id:"eggplant", name:"Eggplant",          ar:"باذنجان",      cat:"Vegetables",       unit:"kg", price:15,    src:"w", d:"27 Dec"},
  {id:"molokhia", name:"Molokhia",          ar:"ملوخية",       cat:"Vegetables",       unit:"kg", price:24,    src:"w", d:"27 Dec"},
  {id:"carrots",  name:"Carrots",           ar:"جزر",          cat:"Vegetables",       unit:"kg", price:11.5,    src:"w", d:"27 Dec"},
  {id:"peas",     name:"Peas",              ar:"بسلة",         cat:"Vegetables",       unit:"kg", price:37.5,    src:"w", d:"27 Dec"},
  {id:"okra",     name:"Okra",              ar:"بامية",        cat:"Vegetables",       unit:"kg", price:77.5,    src:"w", d:"27 Dec"},
  {id:"greenbeans",name:"Green beans",      ar:"فاصوليا خضراء",cat:"Vegetables",       unit:"kg", price:30,    src:"w", d:"27 Dec"},
  {id:"spinach",  name:"Spinach",           ar:"سبانخ",        cat:"Vegetables",       unit:"kg", price:18.5,    src:"w", d:"27 Dec"},
  {id:"cabbage",  name:"Cabbage",           ar:"كرنب",         cat:"Vegetables",       unit:"kg", price:7,     src:"w", d:"27 Dec", note:"Obour: 4–6 EGP for a head, plus the shop's markup"},
  {id:"cauliflower",name:"Cauliflower",     ar:"قرنبيط",       cat:"Vegetables",       unit:"kg", price:10,    src:"w", d:"27 Dec"},
  {id:"taro",     name:"Taro (qolqas)",     ar:"قلقاس",        cat:"Vegetables",       unit:"kg", price:16,    src:"w", d:"27 Dec"},
  {id:"sweetpot", name:"Sweet potatoes",    ar:"بطاطا",        cat:"Vegetables",       unit:"kg", price:13,    src:"w", d:"27 Dec"},
  {id:"lemons",   name:"Lemons",            ar:"ليمون",        cat:"Vegetables",       unit:"kg", price:26,    src:"w", d:"27 Dec"},
  {id:"bananas",  name:"Bananas",           ar:"موز",          cat:"Fruit",            unit:"kg", price:27.5,    src:"w", d:"27 Dec", note:"Local bananas"},
  {id:"oranges",  name:"Oranges",           ar:"برتقال",       cat:"Fruit",            unit:"kg", price:16.5,    src:"w", d:"27 Dec"},
  {id:"guava",    name:"Guava",             ar:"جوافة",        cat:"Fruit",            unit:"kg", price:18,    src:"w", d:"27 Dec"},
  {id:"dates",    name:"Dates",             ar:"بلح",          cat:"Fruit",            unit:"kg", price:23,    src:"w", d:"10 Dec", note:"Samani dates; Zaghloul ≈ 30 EGP"},
  {id:"oil",      name:"Cooking oil",       ar:"زيت",          cat:"Pantry",           unit:"L",  price:109.54,    src:"p", d:"27 Dec", note:"Sunflower oil"},
  {id:"sugar",    name:"Sugar",             ar:"سكر",          cat:"Pantry",           unit:"kg", price:34.44, src:"p", d:"27 Dec", hist:[12,25,38,33,36]},
  {id:"tea",      name:"Tea",               ar:"شاي",          cat:"Pantry",           unit:"kg", price:252,src:"p", d:"27 Dec"},
  {id:"tahini",   name:"Tahini",            ar:"طحينة",        cat:"Pantry",           unit:"kg", price:250,   src:"s", d:"4 Dec", note:"El Bawadi 480 g ≈ 120 EGP at Carrefour"},
  {id:"halawa",   name:"Halawa",            ar:"حلاوة طحينية", cat:"Pantry",           unit:"kg", price:185,   src:"s", d:"4 Dec", note:"El Bawadi 760 g family pack = 140 EGP (Osman Market)"},
  {id:"molasses", name:"Black molasses",    ar:"عسل أسود",     cat:"Pantry",           unit:"kg", price:73.5,  src:"s", d:"4 Dec", note:"El Bawadi 680 g = 50 EGP at Carrefour"},
  {id:"nuts",     name:"Mixed nuts",        ar:"مكسرات",       cat:"Pantry",           unit:"kg", price:400,   src:"e", d:"Nov 2026"}
];
const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));
// the dishes from around the world (world.js, a big file) are only needed when they are turned on, for a link to one of them,
// or when the shopping list has an ingredient that only they use
const worldNeeded = () => store("world") === true || /^#w-/.test(location.hash) || Object.keys((store("extras") || {}).items || {}).some(id => !ITEM[id]);
// a recipe by id, Egyptian or (when world.js is loaded) from around the world
function recipeById(id){ return RECIPES.find(r => r.id === id) || (typeof WORLD !== "undefined" ? WORLD.find(r => r.id === id) : undefined); }

/* Recipes: "ing" is the amount PER ADULT SERVING — grams for kg items, ml for L items, pieces for pc items.
   type: veg | egg | dairy | chicken | beef | fish */
/* Amounts are for ONE ADULT (raw weight, grams; eggs, bread loaves, tuna cans and yogurt cups are counted).
   Main dishes follow normal Egyptian home portions: about 250 g chicken (with bone), 300 g meat,
   or 1–2 tilapia (about 500 g whole fish) per adult. Children under 12 get about 60% of this. */
const RECIPES = [
  {id:"ful-medames", name:"Ful medames with bread", ar:"فول مدمس", meals:["breakfast","dinner"], type:"veg", time:15, opt:["bread"],
   ing:{ful:80,oil:8,bread:2,tomatoes:50,lemons:5},
   steps:["Soak dried ful overnight, then simmer for 2–3 hours until soft (or cook a big batch for the week).","Mash lightly with a little cooking water.","Add oil, lemon juice, salt and cumin.","Serve with chopped tomatoes and warm baladi bread."]},
  {id:"shakshuka", name:"Eggs with tomatoes", ar:"بيض بالطماطم", meals:["breakfast","dinner"], type:"egg", time:15, opt:["bread"],
   ing:{eggs:2,tomatoes:100,onions:30,oil:8,bread:2},
   steps:["Fry chopped onion in oil until soft.","Add grated tomatoes, salt and pepper; cook 5 minutes.","Crack in the eggs, cover and cook until set.","Serve hot with bread."]},
  {id:"taameya", name:"Homemade ta'meya (falafel)", ar:"طعمية", meals:["breakfast","dinner"], type:"veg", time:30,
   ing:{ful:60,onions:20,garlic:5,oil:20,bread:2,tomatoes:40},
   steps:["Soak split fava beans overnight and drain well.","Blend with onion, garlic, herbs, salt and cumin.","Shape small discs and fry in hot oil until golden.","Stuff into bread with tomatoes."]},
  {id:"cheese-sandwich", name:"White cheese, tomato & cucumber", ar:"جبنة وطماطم وخيار", meals:["breakfast","dinner"], type:"dairy", time:5, opt:["bread"],
   ing:{cheese:70,cucumber:60,tomatoes:50,bread:2},
   steps:["Slice tomatoes and cucumber.","Mash the cheese with a little oil and dried mint if you like.","Serve with bread."]},
  {id:"boiled-eggs", name:"Boiled eggs plate", ar:"بيض مسلوق", meals:["breakfast"], type:"egg", time:12, opt:["bread"],
   ing:{eggs:2,bread:1.5,cucumber:50,tomatoes:50},
   steps:["Boil the eggs for 9 minutes, then cool in cold water.","Peel and season with salt and cumin.","Serve with bread and sliced vegetables."]},
  {id:"koshary", name:"Koshary", ar:"كشري", meals:["lunch"], type:"veg", time:60,
   ing:{rice:70,lentils:45,pasta:60,chickpeas:25,onions:60,tomatoes:100,garlic:5,oil:20},
   steps:["Cook brown lentils, then cook the rice with the lentils.","Boil the pasta; warm the chickpeas.","Fry thinly sliced onions until crispy.","Make a garlic-vinegar tomato sauce and layer everything, onions on top."]},
  {id:"chicken-rice", name:"Roast chicken, rice & salad", ar:"فراخ وأرز وسلطة", meals:["lunch"], type:"chicken", time:70,
   ing:{chicken:250,rice:100,oil:10,tomatoes:60,cucumber:60,onions:20},
   steps:["Season the chicken with onion, salt, pepper and spices.","Roast at 200°C for about 50 minutes.","Cook rice with a little oil (fry the vermicelli first if you have it).","Serve with a chopped tomato and cucumber salad."]},
  {id:"molokhia", name:"Molokhia with chicken & rice", ar:"ملوخية بالفراخ", meals:["lunch"], type:"chicken", time:60,
   ing:{molokhia:120,chicken:250,rice:100,garlic:8,oil:10},
   steps:["Boil the chicken with onion to make stock; then brown the chicken in the oven.","Bring the stock to a boil and stir in chopped molokhia.","Fry garlic and coriander until golden and add it to the pot (the 'tasha').","Serve with rice and the chicken."]},
  {id:"fattah", name:"Fattah with beef", ar:"فتة باللحمة", meals:["lunch"], type:"beef", time:90,
   ing:{beef:300,rice:90,bread:1,garlic:8,oil:10,tomatoes:60},
   steps:["Simmer the beef with onion and spices until tender; keep the broth.","Toast the bread and soak it with a little broth.","Layer rice over the bread.","Top with garlic-vinegar tomato sauce and the beef."]},
  {id:"tilapia", name:"Grilled tilapia & rice", ar:"سمك بلطي مشوي", meals:["lunch"], type:"fish", time:45,
   ing:{tilapia:500,rice:100,lemons:10,onions:30,oil:10,tomatoes:50},
   steps:["Season fish with garlic, lemon, cumin and salt.","Grill or bake on sliced onions and tomatoes for 25 minutes.","Cook the rice (sayadeya style: with browned onions).","Serve with lemon."]},
  {id:"mahshi", name:"Mahshi (stuffed zucchini & peppers)", ar:"محشي", meals:["lunch"], type:"veg", time:90,
   ing:{zucchini:200,peppers:60,rice:80,tomatoes:100,onions:30,oil:15},
   steps:["Core the zucchini and peppers.","Mix rice with grated tomato, onion, herbs, oil and spices.","Stuff the vegetables loosely.","Pack in a pot, cover with tomato broth and simmer 45 minutes."]},
  {id:"potato-stew", name:"Potato stew with rice", ar:"بطاطس بالصلصة", meals:["lunch"], type:"veg", time:50,
   ing:{potatoes:250,tomatoes:100,onions:30,rice:90,oil:15},
   steps:["Fry onion, add cubed potatoes.","Add grated tomatoes, water, salt and pepper.","Simmer until the potatoes are soft (or bake in a tray).","Serve with rice."]},
  {id:"lentil-soup", name:"Lentil soup & bread", ar:"شوربة عدس", meals:["lunch","dinner"], type:"veg", time:40, opt:["bread"],
   ing:{lentils:80,onions:30,potatoes:50,oil:8,bread:2,lemons:5},
   steps:["Boil yellow lentils with onion, potato and a carrot if you have one.","Blend until smooth and season with cumin and salt.","Fry a little onion in oil to pour on top.","Serve with lemon and toasted bread."]},
  {id:"bechamel", name:"Macarona béchamel", ar:"مكرونة بشاميل", meals:["lunch"], type:"beef", time:75,
   ing:{pasta:110,beef:120,milk:150,flour:15,oil:10,onions:20},
   steps:["Boil the pasta.","Cook minced beef with onion and spices.","Make béchamel: cook flour in oil, whisk in milk until thick.","Layer pasta, meat, pasta, béchamel; bake until golden."]},
  {id:"baba-ghanoush", name:"Baba ghanoush & bread", ar:"بابا غنوج", meals:["dinner"], type:"veg", time:30, opt:["bread"],
   ing:{eggplant:180,tahini:25,garlic:3,lemons:5,bread:2},
   steps:["Roast the eggplant until soft and smoky.","Peel and mash.","Mix with tahini, garlic, lemon and salt.","Serve with bread."]},
  {id:"yogurt-banana", name:"Yogurt with banana", ar:"زبادي بالموز", meals:["breakfast","dinner"], type:"dairy", time:3,
   ing:{yogurt:1,bananas:100},
   steps:["Slice the banana into the yogurt.","Add a little sugar or honey if you like."]},
  {id:"potato-omelette", name:"Potato omelette (eggah)", ar:"عجة بالبطاطس", meals:["breakfast","dinner"], type:"egg", time:20,
   ing:{eggs:2,potatoes:100,onions:20,oil:10,tomatoes:40},
   steps:["Cut the potatoes into small cubes and fry until soft.","Beat the eggs with salt, pepper and chopped onion.","Pour over the potatoes and cook on low heat, covered, until set.","Serve with sliced tomatoes (and bread if you eat it)."]},
  {id:"halawa", name:"Halawa & bread", ar:"حلاوة وعيش", meals:["breakfast","dinner"], type:"veg", time:2,
   ing:{halawa:50,bread:2,cucumber:40},
   steps:["Break the halawa into pieces.","Serve with warm bread and cucumber on the side."]},
  {id:"molasses-tahini", name:"Black molasses & tahini", ar:"عسل أسود وطحينة", meals:["breakfast","dinner"], type:"veg", time:2,
   ing:{molasses:35,tahini:25,bread:2},
   steps:["Pour the molasses into a plate.","Swirl the tahini through it.","Dip with warm baladi bread."]},
  {id:"tuna-sandwich", name:"Tuna, tomato & pepper sandwiches", ar:"سندوتشات تونة", meals:["breakfast","dinner"], type:"fish", time:10,
   ing:{tuna:0.5,tomatoes:40,peppers:20,onions:15,lemons:5,bread:2},
   steps:["Drain the tuna and flake it.","Mix with chopped tomato, pepper, onion, lemon and a little cumin.","Stuff into the bread."]},
  {id:"hummus", name:"Hummus & bread", ar:"حمص بالطحينة", meals:["dinner"], type:"veg", time:20, opt:["bread"],
   ing:{chickpeas:70,tahini:25,lemons:5,garlic:3,oil:5,bread:2},
   steps:["Soak chickpeas overnight and boil until very soft.","Blend with tahini, garlic, lemon, salt and a little cooking water.","Pour a little oil on top.","Serve with bread."]},
  {id:"hawawshi", name:"Hawawshi", ar:"حواوشي", meals:["lunch","dinner"], type:"beef", time:40,
   ing:{beef:150,onions:30,peppers:20,oil:5,bread:1.5,tomatoes:40},
   steps:["Mix minced beef with grated onion, chopped pepper, salt and spices.","Open each loaf and spread the meat thinly inside.","Brush with a little oil and bake at 200°C for about 20 minutes.","Serve hot with tomato slices."]},
  {id:"liver", name:"Alexandrian liver sandwiches", ar:"كبدة إسكندراني", meals:["lunch","dinner"], type:"beef", time:20,
   ing:{liver:200,peppers:30,garlic:5,lemons:5,oil:10,bread:1.5},
   steps:["Cut the liver into thin strips.","Fry quickly in hot oil with garlic and hot green pepper.","Add cumin, salt and a squeeze of lemon.","Stuff into bread."]},
  {id:"chicken-shawarma", auto:false, name:"Chicken shawarma wraps", ar:"شاورما فراخ", meals:["lunch","dinner"], type:"chicken", time:35,
   ing:{chickbreast:200,tahini:15,garlic:5,cucumber:40,tomatoes:40,lemons:5,oil:5,bread:1.5},
   steps:["Cut the chicken into strips and marinate with garlic, lemon and shawarma spices.","Fry in a hot pan until browned.","Mix tahini with lemon and water to make a sauce.","Wrap the chicken in bread with cucumber, tomato and tahini."]},
  {id:"bamya", name:"Okra stew with beef & rice", ar:"بامية باللحمة", meals:["lunch"], type:"beef", time:75,
   ing:{okra:150,beef:300,tomatoes:90,onions:25,garlic:5,oil:10,rice:90},
   steps:["Simmer the beef with onion until tender; keep the broth.","Fry onion, add grated tomato and broth.","Add the okra and beef and simmer 25 minutes (or bake in a clay pot).","Finish with fried garlic and coriander. Serve with rice."]},
  {id:"peas-carrots", name:"Peas & carrots with chicken & rice", ar:"بسلة بالجزر والفراخ", meals:["lunch"], type:"chicken", time:60,
   ing:{peas:100,carrots:70,chicken:250,tomatoes:80,onions:25,oil:10,rice:90},
   steps:["Brown the chicken pieces and set aside.","Fry onion, add peas, diced carrots and grated tomato.","Return the chicken, add water and simmer 30 minutes.","Serve with rice."]},
  {id:"fasolia", name:"Green bean stew with rice", ar:"فاصوليا خضراء", meals:["lunch"], type:"veg", time:50,
   ing:{greenbeans:180,carrots:30,tomatoes:90,onions:25,oil:10,rice:90},
   steps:["Cut the beans into short pieces.","Fry onion, add beans, carrot and grated tomato.","Add water and simmer until soft.","Serve with rice."]},
  {id:"spinach", name:"Spinach stew with rice", ar:"سبانخ", meals:["lunch"], type:"veg", time:40,
   ing:{spinach:200,onions:30,garlic:5,tomatoes:40,chickpeas:30,oil:10,rice:90},
   steps:["Wash and chop the spinach.","Fry onion and garlic, add the spinach and let it wilt.","Add a little tomato, cooked chickpeas and water; simmer 15 minutes.","Serve with rice and lemon."]},
  {id:"qolqas", name:"Taro soup with greens", ar:"قلقاس", meals:["lunch"], type:"beef", time:70,
   ing:{taro:200,spinach:60,beef:200,garlic:5,oil:10,rice:90},
   steps:["Simmer the beef in water to make broth.","Peel and cube the taro (wear gloves).","Blend the greens with garlic and add to the broth with the taro.","Simmer until the taro is soft. Serve with rice."]},
  {id:"sardines", name:"Fried sardines & rice", ar:"سردين مقلي", meals:["lunch"], type:"fish", time:35,
   ing:{sardines:300,flour:20,oil:25,rice:90,lemons:10,tomatoes:50},
   steps:["Clean the sardines and season with garlic, cumin and salt.","Dust lightly with flour.","Fry in hot oil until crispy.","Serve with rice, lemon and a tomato salad."]},
  {id:"chicken-pane", name:"Chicken pané with pasta", ar:"فراخ بانيه ومكرونة", meals:["lunch"], type:"chicken", time:45,
   ing:{chickbreast:200,eggs:0.5,flour:20,oil:25,pasta:100,tomatoes:80,garlic:3},
   steps:["Slice the chicken breast thinly and season.","Dip in flour, then egg, then flour again.","Fry until golden on both sides.","Serve with pasta in a quick tomato-garlic sauce."]},
  {id:"kofta-tray", name:"Kofta & potato tray", ar:"صينية كفتة بالبطاطس", meals:["lunch"], type:"beef", time:60, opt:["bread"],
   ing:{beef:300,potatoes:180,tomatoes:100,onions:30,oil:10,bread:1},
   steps:["Mix minced beef with grated onion, parsley and spices; shape into fingers.","Layer sliced potatoes and kofta in a tray.","Pour tomato sauce over the top.","Bake at 200°C for 40 minutes."]},
  {id:"moussaka", name:"Egyptian moussaka (eggplant)", ar:"مسقعة", meals:["lunch","dinner"], type:"veg", time:50,
   ing:{eggplant:250,peppers:40,tomatoes:100,onions:25,garlic:5,oil:25,rice:80},
   steps:["Slice and fry (or bake) the eggplant and peppers.","Make a tomato sauce with onion and garlic.","Layer the vegetables in a tray and pour the sauce over.","Bake 20 minutes. Serve with rice or bread."]},
  {id:"mahshi-koromb", name:"Stuffed cabbage rolls", ar:"محشي كرنب", meals:["lunch"], type:"veg", time:100,
   ing:{cabbage:250,rice:80,tomatoes:80,onions:25,garlic:5,oil:15},
   steps:["Boil the cabbage leaves until soft.","Mix rice with tomato, onion, herbs, oil and spices.","Roll small amounts of filling in each leaf.","Pack in a pot with garlic and broth; simmer 45 minutes."]},
  {id:"pasta-tomato", name:"Pasta in tomato sauce with cheese", ar:"مكرونة بالصلصة", meals:["lunch","dinner"], type:"veg", time:25, opt:["cheese"],
   ing:{pasta:120,tomatoes:120,onions:25,garlic:5,oil:10,cheese:25},
   steps:["Boil the pasta.","Fry onion and garlic, add grated tomato and cook 10 minutes.","Mix the sauce into the pasta.","Crumble a little white cheese on top."]},
  {id:"cauliflower", name:"Fried cauliflower & potatoes with rice", ar:"قرنبيط مقلي", meals:["lunch"], type:"egg", time:40,
   ing:{cauliflower:200,eggs:1,flour:15,oil:25,potatoes:80,rice:90},
   steps:["Boil the cauliflower florets for 5 minutes and drain.","Dip in beaten egg with garlic and cumin, then in flour.","Fry with sliced potatoes until golden.","Serve with rice and a little lemon."]},
  {id:"rice-pudding", name:"Rice pudding (roz bel laban)", ar:"أرز باللبن", meals:["breakfast","snack"], type:"dairy", time:35,
   ing:{rice:30,milk:150,sugar:20},
   steps:["Boil the rice in a little water until it soaks it up.","Add the milk and cook on low heat, stirring, until creamy.","Stir in the sugar.","Serve warm or cold."]},
  {id:"basbousa", name:"Basbousa", ar:"بسبوسة", meals:["snack"], type:"dairy", time:45,
   ing:{semolina:40,sugar:30,yogurt:0.3,oil:10},
   steps:["Mix semolina, sugar, yogurt and oil.","Spread in a tray and score into squares.","Bake at 180°C for 30 minutes.","Pour cool sugar syrup over while hot."]},
  {id:"om-ali", name:"Om Ali", ar:"أم علي", meals:["snack"], type:"dairy", time:30,
   ing:{bread:0.5,milk:150,sugar:15,nuts:10},
   steps:["Tear toasted bread into a baking dish.","Scatter the nuts over the bread.","Pour over hot sweetened milk.","Bake until the top is golden."]},
  {id:"sweet-potato", name:"Baked sweet potato", ar:"بطاطا مشوية", meals:["snack"], type:"veg", time:50,
   ing:{sweetpot:200},
   steps:["Wash the sweet potatoes.","Bake at 200°C for 45 minutes until soft and sticky.","Eat hot."]},
  {id:"guava-dates", name:"Guava & dates", ar:"جوافة وبلح", meals:["snack"], type:"veg", time:2,
   ing:{guava:120,dates:30},
   steps:["Wash the guava and cut into pieces.","Serve with a few dates."]},
  {id:"fruit", name:"Fruit for everyone", ar:"فاكهة", meals:["snack"], type:"veg", time:2,
   ing:{oranges:120,bananas:80},
   steps:["Wash and share."]},
  {id:"milk-tea", name:"Tea with milk", ar:"شاي بلبن", meals:["snack"], type:"dairy", time:5,
   ing:{tea:3,sugar:10,milk:100},
   steps:["Boil water and milk, add tea and sugar, steep 3 minutes."]},
  /* more Egyptian home dishes (December 2026) */
  {id:"ful-eggs", name:"Ful with eggs", ar:"فول بالبيض", meals:["breakfast"], type:"egg", time:15, opt:["bread"],
   ing:{ful:60,eggs:1,oil:8,tomatoes:40,bread:2},
   steps:["Warm cooked ful with a little oil, salt and cumin.", "Fry the eggs, or scramble them right into the ful.", "Squeeze over some lemon and add black pepper.", "Serve with bread and sliced tomatoes."]},
  {id:"feteer", name:"Feteer with black molasses", ar:"فطير بالعسل الأسود", meals:["breakfast"], type:"veg", time:40,
   ing:{flour:90,oil:20,molasses:30,tahini:10},
   steps:["Knead flour with water and a pinch of salt into a soft dough; rest 15 minutes.", "Stretch it very thin, brush with oil and fold into layers.", "Bake at 220°C for about 15 minutes until golden and flaky.", "Serve warm with black molasses and tahini."]},
  {id:"bessara", name:"Bessara (fava & green herb dip)", ar:"بصارة", meals:["lunch","dinner"], type:"veg", time:45, opt:["bread"],
   ing:{ful:80,molokhia:60,onions:40,garlic:5,oil:15,bread:1.5},
   steps:["Simmer split fava beans with garlic until very soft.", "Blend with the molokhia (or dill and parsley) until smooth and green.", "Fry sliced onions until dark and crispy.", "Top with the onions and serve with bread."]},
  {id:"hummus-sham", name:"Hummus el sham (hot chickpea soup)", ar:"حمص الشام", meals:["dinner"], type:"veg", time:30,
   ing:{chickpeas:80,tomatoes:60,lemons:10,garlic:3,oil:5},
   steps:["Cook soaked chickpeas until soft and keep the cooking water.", "Add chopped tomato, garlic, salt and cumin.", "Simmer for 10 minutes.", "Serve hot in cups with lemon and a little chili."]},
  {id:"ads-rice", name:"Rice with brown lentils & crispy onions", ar:"أرز بالعدس", meals:["lunch"], type:"veg", time:45,
   ing:{rice:90,lentils:50,onions:60,oil:15,tomatoes:60,cucumber:50},
   steps:["Boil brown lentils for 15 minutes.", "Add the rice, salt, cumin and water; cook until fluffy.", "Fry sliced onions until dark and crispy.", "Top with the onions and serve with a tomato and cucumber salad."]},
  {id:"roz-meammar", name:"Roz meammar (baked milk rice) with chicken", ar:"أرز معمر بالفراخ", meals:["lunch"], type:"chicken", time:90,
   ing:{rice:100,milk:120,chicken:250,oil:15,onions:20},
   steps:["Boil the chicken with onion and spices, and keep the stock.", "Mix the rice with milk, a cup of stock, salt and a little oil in a clay pot.", "Bake at 180°C for about an hour until a golden crust forms on top.", "Brown the chicken in the oven and serve it with the rice."]},
  {id:"chicken-potato-tray", name:"Chicken & potato tray", ar:"صينية فراخ بالبطاطس", meals:["lunch"], type:"chicken", time:75,
   ing:{chicken:250,potatoes:200,tomatoes:100,onions:40,garlic:5,oil:15,rice:80},
   steps:["Slice potatoes, onions and tomatoes into a baking tray.", "Put the seasoned chicken pieces on top with garlic and spices.", "Add a little water, cover and bake for 45 minutes, then uncover to brown.", "Serve with rice."]},
  {id:"torly", name:"Torly (mixed vegetable stew) with rice", ar:"تورلي", meals:["lunch"], type:"veg", time:60,
   ing:{zucchini:80,potatoes:80,carrots:50,peas:50,onions:30,tomatoes:100,oil:15,rice:90},
   steps:["Cut the potatoes, carrots and zucchini into cubes.", "Fry the onion, then add the vegetables, peas and grated tomatoes.", "Add water and spices, then bake or simmer for 40 minutes.", "Serve with rice."]},
  {id:"kebab-halla", name:"Kebab halla (beef with onions) & rice", ar:"كباب حلة", meals:["lunch"], type:"beef", time:120,
   ing:{beef:300,onions:120,garlic:5,oil:10,rice:90},
   steps:["Brown the beef cubes in a heavy pot.", "Add plenty of sliced onions, salt, pepper and a splash of vinegar.", "Cover and cook on low heat for 1½–2 hours until very tender.", "Serve with rice."]},
  {id:"lesan-asfour", name:"Orzo soup with chicken", ar:"شوربة لسان عصفور بالفراخ", meals:["dinner"], type:"chicken", time:40,
   ing:{pasta:50,chicken:120,onions:20,oil:5,lemons:5},
   steps:["Boil the chicken with onion to make a stock.", "Toast the orzo in a little oil until golden.", "Add the stock and cook for 10 minutes.", "Shred the chicken into the soup and serve with lemon."]},
  {id:"betengan-batates", name:"Fried eggplant & potato sandwiches", ar:"سندوتشات بتنجان وبطاطس", meals:["dinner"], type:"veg", time:25,
   ing:{eggplant:120,potatoes:120,oil:25,garlic:3,bread:2,tomatoes:30},
   steps:["Slice and salt the eggplant; cut the potatoes into fries.", "Fry both until golden.", "Drizzle the eggplant with garlic and vinegar.", "Stuff into bread with sliced tomato."]},
  {id:"veg-soup", name:"Vegetable soup & bread", ar:"شوربة خضار", meals:["dinner"], type:"veg", time:40, opt:["bread"],
   ing:{potatoes:80,carrots:50,zucchini:50,onions:30,tomatoes:60,oil:5,bread:1.5},
   steps:["Chop the vegetables small.", "Fry the onion, then add the vegetables and grated tomato.", "Cover with water and simmer for 25 minutes.", "Season, blend part of it if you like, and serve with bread."]},
  {id:"sayadeya", name:"Sayadeya (fish with brown onion rice)", ar:"صيادية", meals:["lunch"], type:"fish", time:60,
   ing:{tilapia:500,rice:100,onions:80,tomatoes:60,oil:20,lemons:10},
   steps:["Fry onions until dark brown, then cook the rice in that onion water so it turns brown.", "Season the fish with cumin, garlic and lemon, then fry or bake it.", "Make a quick tomato and onion sauce.", "Serve the fish on the brown rice with the sauce."]},
  {id:"kofta-sandwich", name:"Kofta sandwiches with tahini", ar:"سندوتشات كفتة بالطحينة", meals:["dinner"], type:"beef", time:30,
   ing:{beef:150,onions:30,bread:2,tomatoes:40,tahini:15},
   steps:["Mix minced beef with grated onion, parsley, salt and spices.", "Shape into fingers or onto skewers.", "Grill or pan-fry until browned.", "Stuff into bread with tomato and tahini."]},
  {id:"mahalabia", name:"Mahalabia (milk pudding)", ar:"مهلبية", meals:["snack"], type:"dairy", time:20,
   ing:{milk:150,rice:15,sugar:20,nuts:5},
   steps:["Grind the rice to a powder (or use rice flour) and mix it with a little cold milk.", "Heat the rest of the milk with the sugar.", "Stir in the rice mix and cook, stirring, until thick.", "Pour into cups, chill and top with nuts."]},
  {id:"ghorayeba", name:"Ghorayeba (melt-in-the-mouth cookies)", ar:"غريبة", meals:["snack"], type:"veg", time:40,
   ing:{flour:30,sugar:12,oil:15,nuts:3},
   steps:["Beat the oil (or ghee) with powdered sugar until pale.", "Add the flour slowly to make a soft dough.", "Shape small rings and press a nut onto each.", "Bake at 160°C for 15 minutes without letting them brown."]}
];


/* Shop prices seen on the shops' own websites (search listings), 30 November 2026.
   Prices change often and differ by branch, area and offer, so each is [lowest seen, highest seen]. */
const STORES = [
  {id:"talabat",   name:"Talabat Mart", logo:"shop-talabat.webp", url:"https://www.talabat.com/egypt/talabat-mart"},
  {id:"carrefour", name:"Carrefour", logo:"shop-carrefour.webp",    url:"https://www.carrefouregypt.com/mafegy/en/"},
  {id:"portal",    name:"Market average", url:""}
];
const STORE_PRICES = [
  {id:"rice", short:"rice", name:"Egyptian rice, 1 kg", ar:"أرز",
   p:{talabat:[35.90,37.95], carrefour:[24.99,27.99], portal:[35.04]},
   what:{talabat:"talabat Premium Egyptian Rice", carrefour:"Darahem, Almazag, Ahl Alqema"}},
  {id:"sugar", short:"sugar", name:"White sugar, 1 kg", ar:"سكر",
   p:{talabat:[32.68,36.25], carrefour:[27.99,32.99], portal:[34.44]},
   what:{talabat:"talabat White Sugar", carrefour:"Akwam, Ahla Mazaq, El Mazag"}},
  {id:"flour", short:"flour", name:"White flour, 1 kg", ar:"دقيق",
   p:{talabat:[37.95,37.95], carrefour:[19.99,19.99], portal:[27.62]},
   what:{talabat:"Shahy Premium Flour", carrefour:"Ahla Mazaq White Flour"}},
  {id:"pasta", short:"pasta", name:"Pasta, 1 kg", ar:"مكرونة",
   p:{talabat:[36.95,37.00], portal:[29.89]},
   what:{talabat:"Lametna, El Maleka"}},
  {id:"oil", short:"cooking oil", name:"Mixed cooking oil, per litre", ar:"زيت خليط",
   p:{talabat:[81.54,95.71], carrefour:[81.44,89.99]},
   what:{talabat:"Helwa 4.5 L, Hanady 700 ml", carrefour:"Qaleya 4.5 L, Zaza 700 ml"}},
  {id:"eggs", short:"eggs", name:"Eggs, tray of 30", ar:"بيض ٣٠",
   p:{talabat:[125.71,174.95], carrefour:[135.99,153.99], portal:[126.26]},
   what:{talabat:"Happy Egg, talabat Fresh, Egyptian Growers", carrefour:"Healthy Choice, Premium, Royal"}}
];

/* What a dish costs to buy ready-made, per sandwich or plate (EGP), to compare with cooking at home.
   g = Gad restaurant menu on elmenus (2026); t = Travel with Hello, "Egypt food guide" street-food prices (2026). */
const OUT_SRC = {g:"Gad restaurant menu on elmenus, 2026", t:"Egypt street-food price guide (Travel with Hello), 2026"};
const OUT = {
  // n = how many sandwiches / plates one home serving makes (for a fair comparison)
  "chicken-shawarma": {lo:40, hi:75, src:"g", per:"sandwich", n:1.5},
  "koshary":          {lo:50, hi:70, src:"t", per:"plate", n:1},
  "taameya":          {lo:15, hi:30, src:"t", per:"sandwich", n:2},
  "hawawshi":         {lo:80, hi:130, src:"t", per:"sandwich", n:1.5}
};

/* ---------- which brand to buy ----------
   Packaged food: a cheaper brand ("save") and a better one ("best"), with the pack and the price range on
   Carrefour Egypt's website on 4 Dec 2026 (a few from the kanbkam price tracker of the same shop).
   [English brand, Arabic brand, pack, price range in EGP]. Fresh food has no brand: it says where to buy it. */
const BUY = {
  rice:      {save:["Darahem","دراهم","1 kg","25–28"],                 best:["El Doha","الضحى","1 kg","34–44"]},
  pasta:     {save:["El Maleka","الملكة","1 kg","30–35"],              best:["Regina","ريجينا","1 kg","66"]},
  oil:       {save:["Zaza sunflower oil","زيت عباد الشمس ظاظا","700 ml","74"], best:["Crystal sunflower oil","زيت عباد الشمس كريستال","1 L","108–124"]},
  lentils:   {save:["Rehana yellow lentils","عدس أصفر ريحانة","500 g","52"], best:["El Doha yellow lentils","عدس أصفر الضحى","500 g","63"]},
  ful:       {save:["Darahem fava beans","فول تدميس دراهم","500 g","24"], best:["El Doha fava beans","فول تدميس الضحى","500 g","54"]},
  chickpeas: {save:["Loose, from the grocer (attar)","سايب من العطار","1 kg","50–70"], best:["El Doha chickpeas","حمص الشام الضحى","500 g","101–108"]},
  flour:     {save:["El Mazag all-purpose flour","دقيق المزاج","1 kg","25"], best:["El Doha fine flour","دقيق فاخر الضحى","1 kg","25–36"]},
  semolina:  {save:["Lamatna semolina","سميد لمتنا","1 kg","37"]},
  sugar:     {save:["El Mazag or Akwam","المزاج أو أكوام","1 kg","30"],   best:["El Doha","الضحى","1 kg","35–43"]},
  milk:      {save:["Bashayer full-cream milk","لبن بشاير كامل الدسم","1 L","42"], best:["Juhayna full-cream milk","لبن جهينة كامل الدسم","1 L","47–54"]},
  cheese:    {save:["Domty Feta","جبنة فيتا دومتي","500 g","49"],      best:["Domty white cheese with cream","جبنة بيضاء دومتي بالقشطة","450 g","122"]},
  yogurt:    {save:["Juhayna yogurt","زبادي جهينة","105 g","8.5"]},
  tea:       {save:["Lipton fine tea","شاي ليبتون ناعم","250 g","63"], best:["El Arosa beads tea","شاي العروسة خرز","250 g","81"]},
  tahini:    {save:["El Bawadi tahini","طحينة البوادي","480 g","120"], best:["El Rashidi El Mizan tahini","طحينة الرشيدي الميزان","450 g","110–128"]},
  halawa:    {save:["El Bawadi halawa","حلاوة البوادي","745 g","146"], best:["El Rashidi El Mizan halawa","حلاوة الرشيدي الميزان","510 g","100–116"]},
  molasses:  {save:["El Bawadi black molasses","عسل أسود البوادي","680 g","50"]},
  tuna:      {save:["Dolphin or Mario shredded tuna","تونة مفتتة دولفين أو ماريو","140 g","32–37"]},
  tunasolid: {best:["Sunshine solid tuna","تونة قطعة واحدة صن شاين","185 g","72–78"]},
  eggs:      {save:["Loose tray from the grocer","كرتونة سايبة من البقال","30 eggs","115"], best:["Healthy Choice or Royal tray","كرتونة هيلثي تشويس أو رويال","30 eggs","136–154"]}
};
// where fresh food is bought (no brand)
const WHERE = {market:"Loose, from the market or greengrocer", poultry:"From the poultry shop", butcher:"From the butcher",
  fish:"From the fish market", bakery:"Baladi bread from the bakery, 2 EGP a loaf", nuts:"Loose, from the nut shop (mahmasa)"};
const WHERE_OF = {chicken:"poultry", chickbreast:"poultry", beef:"butcher", liver:"butcher", tilapia:"fish", sardines:"fish", bread:"bakery", nuts:"nuts"};
/* How packaged food is sold: {size in kg or L, price of one pack, label}. The price is the middle of the brand's
   range above, so update the ranges in BUY when prices change. null = loose food, or sold by the piece. */
const PACKS = {};
function packOf(id, grade){
  const key = id + "|" + (grade || ""); if (key in PACKS) return PACKS[key];
  const b = BUY[id], o = b && ((grade && b[grade]) || b.save || b.best), it = ITEM[id];
  const m = o && it && it.unit !== "pc" && !/^Loose/.test(o[0]) && /^([\d.]+) (kg|g|L|ml)$/.exec(o[2]);
  if (!m) return PACKS[key] = null;
  const pr = o[3].split("–").map(Number);
  return PACKS[key] = {size: +m[1] / (/^(g|ml)$/.test(m[2]) ? 1000 : 1), price: (pr[0] + pr[pr.length - 1]) / 2, label: packSize(o[2])};
}
function packSize(x){ const L = typeof LANG !== "undefined" ? LANG : "en";
  return L === "ar" ? x.replace(/ kg$/, " كجم").replace(/ g$/, " جم").replace(/ ml$/, " مل").replace(/ L$/, " لتر").replace(/^30 eggs$/, "30 بيضة") : L === "fr" ? x.replace(/^30 eggs$/, "30 œufs") : x; }
// one line: what to buy for this item. grade "save" or "best"; with no grade, both choices.
function buyLine(id, grade){
  const L = typeof LANG !== "undefined" ? LANG : "en", tt = typeof t === "function" ? t : (x => x);
  const b = BUY[id];
  if (!b) { return tt(WHERE[WHERE_OF[id] || "market"]); }
  const size = packSize;
  const one = o => `${L === "ar" ? o[1] : tt(o[0])}${L === "ar" ? "، " : ", "}${size(o[2])} · ${o[3]} ${L === "ar" ? "جنيه" : "EGP"}`;
  if (grade) { const o = b[grade] || b.save || b.best; return one(o); }
  if (b.save && b.best) return `${tt("Cheaper:")} ${one(b.save)} — ${tt("Best:")} ${one(b.best)}`;
  return one(b.save || b.best);
}

/* ---------- helpers shared by every page ---------- */
// a shop's logo, next to its name (empty for the market average, which isn't a shop)
const shopLogo = (s, px) => s.logo ? `<img class="shoplogo" src="${s.logo}" width="${px}" height="${px}" alt="">` : "";
// number formatters are slow to create, so make each one once and reuse it
const NF = {};
const nf = (loc, d, min = 0) => NF[loc + d + min] || (NF[loc + d + min] = new Intl.NumberFormat(loc, {maximumFractionDigits: d, minimumFractionDigits: min}));
function egp(n){ const L = typeof LANG !== "undefined" ? LANG : "en"; const x = Math.round(n * 100) / 100, small = x < 100; const v = nf(L === "fr" ? "fr-FR" : "en-US", small ? 2 : 0, small && x % 1 ? 2 : 0).format(x); return L === "ar" ? v + " جنيه" : v + " EGP"; }
/* ingredients for this family: optional sides (like bread) are dropped if someone is allergic to them */
function ingFor(r, p){
  let ing = r.ing;
  if (p && r.opt) {
    const no = new Set(ALLERGENS.filter(a => (p.allergies || []).includes(a.id)).flatMap(a => a.items));
    ing = Object.fromEntries(Object.entries(ing).filter(([id]) => !(r.opt.includes(id) && no.has(id))));
  }
  // "Best food" buys the better kind of an item (solid tuna instead of shredded); the amount stays the same in grams
  if (p && p.grade === "best") ing = Object.fromEntries(Object.entries(ing).map(([id, q]) => {
    const it = ITEM[id], up = it && it.best && ITEM[it.best];
    return up ? [it.best, it.unit === "pc" && it.g && up.g ? q * it.g / up.g : q] : [id, q];
  }));
  return ing;
}
function costPerServing(r, p){
  return Object.entries(ingFor(r, p)).reduce((s,[id,q]) => {
    const it = ITEM[id]; return s + (it.unit==="pc" ? q*it.price : q/1000*it.price);
  }, 0);
}
function unitLabel(it){ return t(it.unit==="pc" ? "piece" : it.unit==="L" ? "litre" : "kg"); }
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function store(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem("mezanety-"+k)); localStorage.setItem("mezanety-"+k, JSON.stringify(v)); }catch(e){ return null; } }
/* ---------- searching: one way to compare what people type ----------
   Capitals, accents, Arabic letter forms (أ/ا, ة/ه, ى/ي), Arabic digits and the "ال" in front of a word don't matter, and Egyptian names
   match however they are spelled in English letters (koshary, koshari, kochari). Used by the recipes, the prices and the quick search. */
const fold = s => String(s ?? "").toLowerCase()
  .replace(/[أإآٱ]/g, "ا").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه").replace(/ى/g, "ي")   // before the accents are split off
  .normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0655\u0670\u0640]/g, "")
  .replace(/['’‘`´]/g, "").replace(/œ/g, "oe").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const loosen = s => s.replace(/([a-z])7|7([a-z])/g, "$1h$2").replace(/([a-z])3|3([a-z])/g, "$1$2").replace(/([a-z])5|5([a-z])/g, "$1kh$2")   // ma7shi, ta3meya, fara5
  .replace(/ch/g, "sh").replace(/ou|oo|o/g, "u").replace(/y/g, "i").replace(/e*i[ei]*|ee/g, "i").replace(/([a-z])\1/g, "$1");
const searchKey = (...parts) => { const p = fold(parts.filter(Boolean).join(" ")); return p + " " + loosen(p); };
const searchHit = (key, q) => fold(q).split(/[^\p{L}\p{N}]+/u).filter(Boolean).every(w => key.includes(w) || key.includes(loosen(w)) || (/^[وبل]?ال../.test(w) && key.includes(w.replace(/^[وبل]?ال/, ""))));
// other everyday names, so these words find the dish or the item too
const ALSO = {koshary: "koshari kochari", taameya: "falafel فلافل ta3meya", fattah: "fatta fatteh", bamya: "bamia okra", moussaka: "mesaqaa messa2a مسقعة", "ful-medames": "foul fool", "ful-eggs": "foul fool",
  mahshi: "ma7shi محشي كوسة", "mahshi-koromb": "ma7shi koronb", bechamel: "macarona pasta", "chicken-pane": "banee banih", "rice-pudding": "roz blaban رز بلبن", qolqas: "taro kolkas", bessara: "besara", torly: "tourly",
  "kebab-halla": "kabab", "lesan-asfour": "لسان عصفور soup", "baba-ghanoush": "ganoug ganouj", shakshuka: "bayd beid", "potato-omelette": "ogga eggah عجة", "milk-tea": "شاي بلبن", hawawshi: "7awawshi",
  chicken: "ferakh fara5", beef: "la7ma lahma meat", eggs: "beid bayd", rice: "roz", bread: "3eish aish", oil: "zeit", sugar: "sokkar", ful: "foul fool", lentils: "3ads", milk: "laban", cheese: "gebna"};

/* ---------- allergies & tastes (used by the planner survey and the recipes filter) ---------- */
const ALLERGENS = [
  {id:"egg", short:"Eggs",    name:"Eggs",               ar:"بيض",      items:["eggs"]},
  {id:"dairy", short:"Dairy",  name:"Milk & dairy",       ar:"ألبان",    items:["milk","cheese","yogurt"]},
  {id:"gluten", short:"Gluten", name:"Wheat / gluten",     ar:"قمح",      items:["bread","flour","pasta","semolina"]},
  {id:"fish", short:"Fish",   name:"Fish",               ar:"سمك",      items:["tilapia","sardines","tuna","tunasolid"]},
  {id:"sesame", short:"Sesame", name:"Sesame (tahini, halawa)", ar:"سمسم", items:["tahini","halawa"]},
  {id:"nuts", short:"Nuts",   name:"Nuts",               ar:"مكسرات",   items:["nuts"]},
  {id:"fava", short:"Fava",   name:"Fava beans (favism / G6PD)", ar:"فول", items:["ful"]}
];
const TASTES = [
  {id:"chicken",  name:"Chicken",          ar:"فراخ",     items:["chicken","chickbreast"]},
  {id:"beef",     name:"Beef & mince",     ar:"لحمة",     items:["beef"]},
  {id:"liver",    name:"Liver",            ar:"كبدة",     items:["liver"]},
  {id:"fish",     name:"Fish & tuna",      ar:"سمك",      items:["tilapia","sardines","tuna","tunasolid"]},
  {id:"eggs",     name:"Eggs",             ar:"بيض",      items:["eggs"]},
  {id:"ful",      name:"Ful & ta'meya",    ar:"فول وطعمية", items:["ful"]},
  {id:"lentils",  name:"Lentils",          ar:"عدس",      items:["lentils"]},
  {id:"chickpeas",name:"Chickpeas & hummus", ar:"حمص",    items:["chickpeas"]},
  {id:"cheese",   name:"Cheese & yogurt",  ar:"جبنة وزبادي", items:["cheese","yogurt"]},
  {id:"pasta",    name:"Pasta",            ar:"مكرونة",   items:["pasta"]},
  {id:"potatoes", name:"Potatoes",         ar:"بطاطس",    items:["potatoes"]},
  {id:"eggplant", name:"Eggplant",         ar:"باذنجان",  items:["eggplant"]},
  {id:"molokhia", name:"Molokhia",         ar:"ملوخية",   items:["molokhia"]},
  {id:"okra",     name:"Okra",             ar:"بامية",    items:["okra"]},
  {id:"stuffed",  name:"Zucchini & cabbage (mahshi)", ar:"كوسة وكرنب", items:["zucchini","cabbage"]},
  {id:"greens",   name:"Spinach & taro",   ar:"سبانخ وقلقاس", items:["spinach","taro"]},
  {id:"sweets",   name:"Sweets & desserts", ar:"حلويات",  items:["sugar","halawa","molasses"]}
];
function allergensOf(r, p){ const ing = ingFor(r, p); return ALLERGENS.filter(a => a.items.some(i => i in ing)).map(a => a.id); }
function optionalAllergens(r){ return (r.opt||[]).flatMap(i => ALLERGENS.filter(a => a.items.includes(i)).map(a => a.id)); }
const TASTE_MEMO = new Map();   // a recipe's tastes never change, so work them out once
function tastesOf(r){ if (TASTE_MEMO.has(r.id)) return TASTE_MEMO.get(r.id); const v = tastesOf0(r); TASTE_MEMO.set(r.id, v); return v; }
function tastesOf0(r){ return TASTES.filter(t => t.items.some(i => i in r.ing && !(i==="sugar" && r.id==="milk-tea"))).map(t => t.id); }
/* prefs = {allergies:[ids], love:[ids], hate:[ids]} saved in the browser */
function getPrefs(){ const p = store("prefs") || {}; return {allergies:p.allergies||[], love:p.love||[], hate:p.hate||[], done:!!p.done}; }
function prefsAllow(r, p){
  if (allergensOf(r, p).some(a => p.allergies.includes(a))) return false;
  if (tastesOf(r).some(t => p.hate.includes(t))) return false;
  return true;
}

/* switch names, steps and labels to Arabic when the site is in Arabic (i18n.js) */
/* Arabic steps and French names/steps for the dishes added in December 2026 */
if (typeof STEPS_AR !== 'undefined') Object.assign(STEPS_AR, {"ful-eggs": ["سخّن الفول المدمس بشوية زيت وملح وكمون.", "اقلي البيض، أو اخفقه جوه الفول على طول.", "اعصر عليه ليمون وحط فلفل أسود.", "قدّمه مع العيش والطماطم المقطعة."], "feteer": ["اعجن الدقيق بالمية وشوية ملح لحد ما يبقى عجين طري، وسيبه ربع ساعة.", "افرده رفيع جداً، وادهنه زيت واطبقه طبقات.", "اخبزه في فرن ٢٢٠ درجة حوالي ربع ساعة لحد ما يحمّر ويقرمش.", "قدّمه سخن مع العسل الأسود والطحينة."], "bessara": ["اسلق الفول المدشوش مع التوم لحد ما يستوي خالص.", "اضربه في الخلاط مع الملوخية (أو الشبت والبقدونس) لحد ما يبقى ناعم وأخضر.", "اقلي البصل الشرايح لحد ما يغمق ويقرمش.", "حط البصل على الوش وقدّمها مع العيش."], "hummus-sham": ["اسلق الحمص المنقوع لحد ما يطرى، وسيب مية السلق.", "ضيف طماطم مقطعة وتوم وملح وكمون.", "سيبه يغلي على نار هادية ١٠ دقايق.", "قدّمه سخن في كوبايات بالليمون وشوية شطة."], "ads-rice": ["اسلق العدس بجبة ربع ساعة.", "ضيف الرز والملح والكمون والمية، وسيبه لحد ما يستوي ويفلفل.", "اقلي البصل الشرايح لحد ما يغمق ويقرمش.", "حط البصل على الوش وقدّمه مع سلطة طماطم وخيار."], "roz-meammar": ["اسلق الفراخ بالبصل والتوابل، وسيب الشوربة.", "اخلط الرز باللبن وكوباية شوربة وملح وشوية زيت في طاجن فخار.", "اخبزه في فرن ١٨٠ درجة حوالي ساعة لحد ما يعمل وش دهبي.", "حمّر الفراخ في الفرن وقدّمها مع الرز."], "chicken-potato-tray": ["قطّع البطاطس والبصل والطماطم شرايح في صينية.", "حط قطع الفراخ المتبلة على الوش مع التوم والتوابل.", "ضيف شوية مية، غطيها واخبزها ٤٥ دقيقة، وبعدين اكشفها عشان تحمّر.", "قدّمها مع الرز."], "torly": ["قطّع البطاطس والجزر والكوسة مكعبات.", "شوّح البصل، وضيف الخضار والبسلة والطماطم المبشورة.", "ضيف مية وتوابل، واخبزه أو سيبه على النار ٤٠ دقيقة.", "قدّمه مع الرز."], "kebab-halla": ["حمّر مكعبات اللحمة في حلة تقيلة.", "ضيف بصل شرايح كتير وملح وفلفل وشوية خل.", "غطيها وسيبها على نار هادية ساعة ونص لساعتين لحد ما تدوب.", "قدّمها مع الرز."], "lesan-asfour": ["اسلق الفراخ بالبصل عشان تعمل شوربة.", "حمّر لسان العصفور في شوية زيت لحد ما يدهب.", "ضيف الشوربة وسيبها تغلي ١٠ دقايق.", "فتّت الفراخ جوه الشوربة وقدّمها بالليمون."], "betengan-batates": ["قطّع البتنجان شرايح ورش عليه ملح، وقطّع البطاطس صوابع.", "اقليهم لحد ما يدهبوا.", "رش على البتنجان توم وخل.", "احشيهم في العيش مع الطماطم."], "veg-soup": ["قطّع الخضار حتت صغيرة.", "شوّح البصل وضيف الخضار والطماطم المبشورة.", "غطيها مية وسيبها تغلي على نار هادية ٢٥ دقيقة.", "تبّلها، واضرب جزء منها في الخلاط لو تحب، وقدّمها مع العيش."], "sayadeya": ["اقلي البصل لحد ما يغمق، واطبخ الرز في مية البصل عشان ياخد لونه البني.", "تبّل السمك بالكمون والتوم والليمون، واقليه أو اشويه في الفرن.", "اعمل صلصة طماطم وبصل سريعة.", "قدّم السمك على الرز البني مع الصلصة."], "kofta-sandwich": ["اخلط اللحمة المفرومة بالبصل المبشور والبقدونس والملح والتوابل.", "شكّلها صوابع أو على أسياخ.", "اشويها أو حمّرها في الطاسة.", "احشيها في العيش مع الطماطم والطحينة."], "mahalabia": ["اطحن الرز ناعم (أو استخدم دقيق رز) واخلطه بشوية لبن بارد.", "سخّن باقي اللبن بالسكر.", "ضيف خليط الرز وقلّب لحد ما يتقل.", "صبّها في كوبايات، وسيبها تبرد، وحط عليها مكسرات."], "ghorayeba": ["اخفق الزيت (أو السمنة) مع السكر البودرة لحد ما يفتح لونه.", "ضيف الدقيق بالراحة لحد ما يبقى عجين طري.", "شكّلها حلقات صغيرة وحط على كل واحدة حباية مكسرات.", "اخبزها في فرن ١٦٠ درجة ربع ساعة من غير ما تحمّر."]});
if (typeof STEPS_FR !== 'undefined') Object.assign(STEPS_FR, {"ful-eggs": ["Réchauffez les fèves cuites avec un peu d'huile, du sel et du cumin.", "Faites frire les œufs, ou brouillez-les directement dans les fèves.", "Ajoutez un filet de citron et du poivre noir.", "Servez avec du pain et des tomates en tranches."], "feteer": ["Pétrissez la farine avec de l'eau et une pincée de sel pour obtenir une pâte souple ; laissez reposer 15 minutes.", "Étirez-la très finement, badigeonnez d'huile et pliez en couches.", "Faites cuire à 220 °C environ 15 minutes jusqu'à ce qu'il soit doré et feuilleté.", "Servez chaud avec de la mélasse noire et du tahini."], "bessara": ["Faites mijoter les fèves cassées avec l'ail jusqu'à ce qu'elles soient très tendres.", "Mixez avec la mloukhia (ou de l'aneth et du persil) jusqu'à obtenir une purée lisse et verte.", "Faites frire des oignons émincés jusqu'à ce qu'ils soient foncés et croustillants.", "Garnissez d'oignons et servez avec du pain."], "hummus-sham": ["Faites cuire les pois chiches trempés jusqu'à ce qu'ils soient tendres et gardez l'eau de cuisson.", "Ajoutez la tomate hachée, l'ail, le sel et le cumin.", "Laissez mijoter 10 minutes.", "Servez chaud dans des tasses avec du citron et un peu de piment."], "ads-rice": ["Faites bouillir les lentilles brunes 15 minutes.", "Ajoutez le riz, le sel, le cumin et l'eau ; laissez cuire jusqu'à ce qu'il soit moelleux.", "Faites frire des oignons émincés jusqu'à ce qu'ils soient foncés et croustillants.", "Garnissez d'oignons et servez avec une salade de tomates et concombres."], "roz-meammar": ["Faites bouillir le poulet avec l'oignon et les épices, et gardez le bouillon.", "Mélangez le riz avec le lait, une tasse de bouillon, du sel et un peu d'huile dans un plat en terre.", "Faites cuire à 180 °C environ une heure jusqu'à ce qu'une croûte dorée se forme.", "Faites dorer le poulet au four et servez-le avec le riz."], "chicken-potato-tray": ["Coupez les pommes de terre, les oignons et les tomates en tranches dans un plat.", "Posez dessus les morceaux de poulet assaisonnés avec l'ail et les épices.", "Ajoutez un peu d'eau, couvrez et enfournez 45 minutes, puis découvrez pour dorer.", "Servez avec du riz."], "torly": ["Coupez les pommes de terre, les carottes et les courgettes en cubes.", "Faites revenir l'oignon, puis ajoutez les légumes, les petits pois et les tomates râpées.", "Ajoutez de l'eau et les épices, puis faites cuire au four ou mijoter 40 minutes.", "Servez avec du riz."], "kebab-halla": ["Faites dorer les cubes de bœuf dans une cocotte.", "Ajoutez beaucoup d'oignons émincés, du sel, du poivre et un trait de vinaigre.", "Couvrez et laissez cuire à feu doux 1 h 30 à 2 h jusqu'à ce que la viande soit très tendre.", "Servez avec du riz."], "lesan-asfour": ["Faites bouillir le poulet avec l'oignon pour obtenir un bouillon.", "Faites dorer l'orzo dans un peu d'huile.", "Ajoutez le bouillon et laissez cuire 10 minutes.", "Effilochez le poulet dans la soupe et servez avec du citron."], "betengan-batates": ["Tranchez et salez l'aubergine ; coupez les pommes de terre en frites.", "Faites frire les deux jusqu'à ce qu'ils soient dorés.", "Arrosez l'aubergine d'ail et de vinaigre.", "Garnissez le pain avec des tranches de tomate."], "veg-soup": ["Coupez les légumes en petits morceaux.", "Faites revenir l'oignon, puis ajoutez les légumes et la tomate râpée.", "Couvrez d'eau et laissez mijoter 25 minutes.", "Assaisonnez, mixez-en une partie si vous voulez et servez avec du pain."], "sayadeya": ["Faites frire les oignons jusqu'à ce qu'ils soient bien bruns, puis cuisez le riz dans l'eau des oignons pour qu'il brunisse.", "Assaisonnez le poisson de cumin, d'ail et de citron, puis faites-le frire ou cuire au four.", "Préparez une sauce rapide à la tomate et à l'oignon.", "Servez le poisson sur le riz brun avec la sauce."], "kofta-sandwich": ["Mélangez le bœuf haché avec l'oignon râpé, le persil, le sel et les épices.", "Façonnez en bâtonnets ou sur des brochettes.", "Faites griller ou dorer à la poêle.", "Garnissez le pain de tomate et de tahini."], "mahalabia": ["Moulez le riz en poudre (ou utilisez de la farine de riz) et délayez-le dans un peu de lait froid.", "Faites chauffer le reste du lait avec le sucre.", "Incorporez le mélange au riz et faites cuire en remuant jusqu'à épaississement.", "Versez dans des tasses, laissez refroidir et parsemez de noix."], "ghorayeba": ["Battez l'huile (ou le beurre clarifié) avec le sucre glace jusqu'à ce que le mélange blanchisse.", "Ajoutez la farine petit à petit pour obtenir une pâte souple.", "Formez de petits anneaux et posez une noix sur chacun.", "Faites cuire à 160 °C pendant 15 minutes sans les laisser dorer."]});
if (typeof AR !== 'undefined') Object.assign(AR, {"Boneless fillet; 158–220 EGP depending on the shop": "فيليه من غير عضم؛ من 158 لـ 220 جنيه حسب المحل"});
if (typeof FR !== 'undefined') Object.assign(FR, {"Chicken breast (pané)": "Blanc de poulet (pané)", "Boneless fillet; 158–220 EGP depending on the shop": "Filet sans os ; 158 à 220 EGP selon le magasin"});
if (typeof FR !== 'undefined') Object.assign(FR, {"Ful with eggs": "Fèves aux œufs", "Feteer with black molasses": "Feteer à la mélasse", "Bessara (fava & green herb dip)": "Bessara (purée de fèves aux herbes)", "Hummus el sham (hot chickpea soup)": "Hummus el sham (soupe chaude de pois chiches)", "Rice with brown lentils & crispy onions": "Riz aux lentilles brunes et oignons croustillants", "Roz meammar (baked milk rice) with chicken": "Roz meammar (riz au lait cuit au four) et poulet", "Chicken & potato tray": "Plat de poulet aux pommes de terre", "Torly (mixed vegetable stew) with rice": "Torly (ragoût de légumes) et riz", "Kebab halla (beef with onions) & rice": "Kebab halla (bœuf aux oignons) et riz", "Orzo soup with chicken": "Soupe d'orzo au poulet", "Fried eggplant & potato sandwiches": "Sandwichs aubergines et frites", "Vegetable soup & bread": "Soupe de légumes et pain", "Sayadeya (fish with brown onion rice)": "Sayadeya (poisson et riz aux oignons)", "Kofta sandwiches with tahini": "Sandwichs de kofta au tahini", "Mahalabia (milk pudding)": "Mahalabia (crème au lait)", "Ghorayeba (melt-in-the-mouth cookies)": "Ghorayeba (sablés fondants)"});
if (typeof localizeData === "function") localizeData();
