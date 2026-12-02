/* Mezanety price & recipe data.
   Prices in Egyptian pounds (EGP), checked 30 November 2026 against published reports.
   src: "p" = average from the Cabinet IDSC price portal (via Arab Finance, Sada Elbalad, Banker)
        "r" = average retail price reported by news sites
        "w" = Obour wholesale market mid-price + typical 3–7 EGP shop markup
        "o" = official maximum price (Ministry of Supply)
        "e" = our estimate — please update with prices from your local shop.
   d: date of the report the price comes from.
   hist: approximate yearly average price, 2022 → 2026 (same unit as "histUnit" or the item unit). */
// the 10 recipes in the free plan (they cover breakfast, lunch, dinner and a snack); Plus and Family get all of them
const FREE_RECIPES = new Set(["ful-medames","shakshuka","taameya","koshary","molokhia","chicken-rice","mahshi","lentil-soup","fruit","rice-pudding"]);
let PRICES_UPDATED = "late November 2026";
const SRC = {p:"Price portal", r:"Shop average", w:"Market + markup", o:"Official price", e:"Estimate"};
const SRC_LONG = {p:"Average from the Cabinet's IDSC price portal", r:"Average shop price reported in the news", w:"Obour wholesale market mid-price plus a typical 3–7 EGP shop markup", o:"Official maximum price set by the Ministry of Supply", e:"Our estimate, not checked against a report"};
/* Daily averages from the Cabinet's IDSC price portal, November 2026 (reported by Arab Finance). */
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
/* Obour wholesale price ranges (EGP/kg), November 2026: [low, high] per day. */
const WHOLESALE = {
  days: [1, 6, 9, 15, 19],
  series: [
    {id:"tomatoes", name:"Tomatoes", v:[[7,18],[10,20],[10,18],[12.5,17.5],[10,15]]},
    {id:"potatoes", name:"Potatoes", v:[[12,20],[15,21],[16,22],[12,22],[14,22]]}
  ]
};
const YEARS = [2022, 2023, 2024, 2025, 2026];

const ITEMS = [
  {id:"eggs",     name:"Eggs",              ar:"بيض",          cat:"Protein",          unit:"pc", price:3.83,  src:"p", d:"19 Nov", note:"Carton of 30 ≈ 115 EGP", hist:[60,140,160,150,115], histUnit:"tray of 30"},
  {id:"chicken",  name:"Chicken",           ar:"فراخ",         cat:"Protein",          unit:"kg", price:78,  src:"r", d:"29 Nov", hist:[35,75,90,85,78]},
  {id:"beef",     name:"Beef",              ar:"لحمة",         cat:"Protein",          unit:"kg", price:435, src:"r", d:"29 Nov", hist:[150,280,380,420,435]},
  {id:"tilapia",  name:"Tilapia fish",      ar:"سمك بلطي",     cat:"Protein",          unit:"kg", price:85,  src:"r", d:"29 Nov"},
  {id:"liver",    name:"Beef liver",        ar:"كبدة",         cat:"Protein",          unit:"kg", price:425,   src:"r", d:"29 Nov"},
  {id:"sardines", name:"Sardines",          ar:"سردين",        cat:"Protein",          unit:"kg", price:65,    src:"w", d:"8 Nov", note:"Fresh; frozen is 25–45 EGP wholesale"},
  {id:"tuna",     name:"Canned tuna",       ar:"تونة",         cat:"Protein",          unit:"pc", price:45,    src:"e", d:"Nov 2026"},
  {id:"ful",      name:"Fava beans (ful)",  ar:"فول",          cat:"Grains & legumes", unit:"kg", price:62.35,    src:"p", d:"9 Nov", hist:[20,40,55,55,62]},
  {id:"lentils",  name:"Lentils",           ar:"عدس",          cat:"Grains & legumes", unit:"kg", price:68.63,    src:"p", d:"9 Nov", hist:[30,50,60,62,69]},
  {id:"chickpeas",name:"Chickpeas",         ar:"حمص",          cat:"Grains & legumes", unit:"kg", price:70,    src:"e", d:"Nov 2026"},
  {id:"rice",     name:"Rice",              ar:"أرز",          cat:"Grains & legumes", unit:"kg", price:35.18, src:"p", d:"14 Nov", hist:[12,22,32,33,35]},
  {id:"pasta",    name:"Pasta",             ar:"مكرونة",       cat:"Grains & legumes", unit:"kg", price:29.51, src:"p", d:"9 Nov"},
  {id:"flour",    name:"Flour",             ar:"دقيق",         cat:"Grains & legumes", unit:"kg", price:27.53, src:"p", d:"13 Nov"},
  {id:"semolina", name:"Semolina",          ar:"سميد",         cat:"Grains & legumes", unit:"kg", price:35,    src:"e", d:"Nov 2026"},
  {id:"bread",    name:"Baladi bread",      ar:"عيش بلدي",     cat:"Grains & legumes", unit:"pc", price:2,   src:"o", d:"Aug 2026", note:"Official max for an 80 g loaf"},
  {id:"milk",     name:"Milk",              ar:"لبن",          cat:"Dairy",            unit:"L",  price:47.1,  src:"p", d:"19 Nov", hist:[18,30,40,42,47]},
  {id:"cheese",   name:"White cheese",      ar:"جبنة بيضاء",   cat:"Dairy",            unit:"kg", price:153.75,   src:"p", d:"Sep 2026"},
  {id:"yogurt",   name:"Yogurt cup",        ar:"زبادي",        cat:"Dairy",            unit:"pc", price:12,    src:"e", d:"Nov 2026"},
  {id:"tomatoes", name:"Tomatoes",          ar:"طماطم",        cat:"Vegetables",       unit:"kg", price:22,    src:"r", d:"19 Nov"},
  {id:"potatoes", name:"Potatoes",          ar:"بطاطس",        cat:"Vegetables",       unit:"kg", price:22.5,    src:"r", d:"19 Nov"},
  {id:"onions",   name:"Onions",            ar:"بصل",          cat:"Vegetables",       unit:"kg", price:22.5,    src:"r", d:"19 Nov"},
  {id:"garlic",   name:"Garlic",            ar:"ثوم",          cat:"Vegetables",       unit:"kg", price:33,    src:"w", d:"19 Nov"},
  {id:"zucchini", name:"Zucchini",          ar:"كوسة",         cat:"Vegetables",       unit:"kg", price:16,    src:"r", d:"11 Nov"},
  {id:"cucumber", name:"Cucumber",          ar:"خيار",         cat:"Vegetables",       unit:"kg", price:20,    src:"r", d:"11 Nov"},
  {id:"peppers",  name:"Bell peppers",      ar:"فلفل رومي",    cat:"Vegetables",       unit:"kg", price:14,    src:"r", d:"11 Nov"},
  {id:"eggplant", name:"Eggplant",          ar:"باذنجان",      cat:"Vegetables",       unit:"kg", price:10,    src:"w", d:"19 Nov"},
  {id:"molokhia", name:"Molokhia",          ar:"ملوخية",       cat:"Vegetables",       unit:"kg", price:15,    src:"w", d:"19 Nov"},
  {id:"carrots",  name:"Carrots",           ar:"جزر",          cat:"Vegetables",       unit:"kg", price:18,    src:"r", d:"11 Nov"},
  {id:"peas",     name:"Peas",              ar:"بسلة",         cat:"Vegetables",       unit:"kg", price:60,    src:"r", d:"11 Nov"},
  {id:"okra",     name:"Okra",              ar:"بامية",        cat:"Vegetables",       unit:"kg", price:50,    src:"w", d:"19 Nov"},
  {id:"greenbeans",name:"Green beans",      ar:"فاصوليا خضراء",cat:"Vegetables",       unit:"kg", price:25,    src:"w", d:"19 Nov"},
  {id:"spinach",  name:"Spinach",           ar:"سبانخ",        cat:"Vegetables",       unit:"kg", price:30,    src:"r", d:"11 Nov"},
  {id:"cabbage",  name:"Cabbage",           ar:"كرنب",         cat:"Vegetables",       unit:"kg", price:15,    src:"e", d:"11 Nov", note:"Based on Obour: about 20 EGP a head"},
  {id:"cauliflower",name:"Cauliflower",     ar:"قرنبيط",       cat:"Vegetables",       unit:"kg", price:10,    src:"w", d:"11 Nov"},
  {id:"taro",     name:"Taro (qolqas)",     ar:"قلقاس",        cat:"Vegetables",       unit:"kg", price:20,    src:"r", d:"11 Nov"},
  {id:"sweetpot", name:"Sweet potatoes",    ar:"بطاطا",        cat:"Vegetables",       unit:"kg", price:10,    src:"r", d:"11 Nov"},
  {id:"lemons",   name:"Lemons",            ar:"ليمون",        cat:"Vegetables",       unit:"kg", price:22,    src:"w", d:"11 Nov"},
  {id:"bananas",  name:"Bananas",           ar:"موز",          cat:"Fruit",            unit:"kg", price:29,    src:"w", d:"11 Nov", note:"Local bananas"},
  {id:"oranges",  name:"Oranges",           ar:"برتقال",       cat:"Fruit",            unit:"kg", price:18,    src:"w", d:"11 Nov"},
  {id:"guava",    name:"Guava",             ar:"جوافة",        cat:"Fruit",            unit:"kg", price:20,    src:"w", d:"11 Nov"},
  {id:"dates",    name:"Dates",             ar:"بلح",          cat:"Fruit",            unit:"kg", price:22,    src:"w", d:"11 Nov"},
  {id:"oil",      name:"Cooking oil",       ar:"زيت",          cat:"Pantry",           unit:"L",  price:105.36,    src:"p", d:"9 Nov", note:"Sunflower oil"},
  {id:"sugar",    name:"Sugar",             ar:"سكر",          cat:"Pantry",           unit:"kg", price:35.68, src:"p", d:"16 Nov", hist:[12,25,38,33,36]},
  {id:"tea",      name:"Tea",               ar:"شاي",          cat:"Pantry",           unit:"kg", price:238.25,src:"p", d:"16 Nov"},
  {id:"tahini",   name:"Tahini",            ar:"طحينة",        cat:"Pantry",           unit:"kg", price:150,   src:"e", d:"Nov 2026"},
  {id:"halawa",   name:"Halawa",            ar:"حلاوة طحينية", cat:"Pantry",           unit:"kg", price:120,   src:"e", d:"Nov 2026"},
  {id:"molasses", name:"Black molasses",    ar:"عسل أسود",     cat:"Pantry",           unit:"kg", price:60,    src:"e", d:"Nov 2026"},
  {id:"nuts",     name:"Mixed nuts",        ar:"مكسرات",       cat:"Pantry",           unit:"kg", price:400,   src:"e", d:"Nov 2026"}
];
const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));

/* Recipes: "ing" is the amount PER ADULT SERVING — grams for kg items, ml for L items, pieces for pc items.
   type: veg | egg | dairy | chicken | beef | fish */
const RECIPES = [
  {id:"ful-medames", name:"Ful medames with bread", ar:"فول مدمس", meals:["breakfast","dinner"], type:"veg", time:15, opt:["bread"],
   ing:{ful:70,oil:5,bread:1.5,tomatoes:50,lemons:5},
   steps:["Soak dried ful overnight, then simmer for 2–3 hours until soft (or cook a big batch for the week).","Mash lightly with a little cooking water.","Add oil, lemon juice, salt and cumin.","Serve with chopped tomatoes and warm baladi bread."]},
  {id:"shakshuka", name:"Eggs with tomatoes", ar:"بيض بالطماطم", meals:["breakfast","dinner"], type:"egg", time:15, opt:["bread"],
   ing:{eggs:1.5,tomatoes:80,onions:30,oil:5,bread:1},
   steps:["Fry chopped onion in oil until soft.","Add grated tomatoes, salt and pepper; cook 5 minutes.","Crack in the eggs, cover and cook until set.","Serve hot with bread."]},
  {id:"taameya", name:"Homemade ta'meya (falafel)", ar:"طعمية", meals:["breakfast","dinner"], type:"veg", time:30,
   ing:{ful:50,onions:20,garlic:5,oil:20,bread:1.5,tomatoes:40},
   steps:["Soak split fava beans overnight and drain well.","Blend with onion, garlic, herbs, salt and cumin.","Shape small discs and fry in hot oil until golden.","Stuff into bread with tomatoes."]},
  {id:"cheese-sandwich", name:"White cheese, tomato & cucumber", ar:"جبنة وطماطم وخيار", meals:["breakfast","dinner"], type:"dairy", time:5, opt:["bread"],
   ing:{cheese:50,cucumber:60,tomatoes:50,bread:1.5},
   steps:["Slice tomatoes and cucumber.","Mash the cheese with a little oil and dried mint if you like.","Serve with bread."]},
  {id:"boiled-eggs", name:"Boiled eggs plate", ar:"بيض مسلوق", meals:["breakfast"], type:"egg", time:12, opt:["bread"],
   ing:{eggs:2,bread:1,cucumber:50,tomatoes:50},
   steps:["Boil the eggs for 9 minutes, then cool in cold water.","Peel and season with salt and cumin.","Serve with bread and sliced vegetables."]},
  {id:"koshary", name:"Koshary", ar:"كشري", meals:["lunch"], type:"veg", time:60,
   ing:{rice:60,lentils:40,pasta:50,chickpeas:20,onions:60,tomatoes:90,garlic:5,oil:15},
   steps:["Cook brown lentils, then cook the rice with the lentils.","Boil the pasta; warm the chickpeas.","Fry thinly sliced onions until crispy.","Make a garlic-vinegar tomato sauce and layer everything, onions on top."]},
  {id:"chicken-rice", name:"Roast chicken, rice & salad", ar:"فراخ وأرز وسلطة", meals:["lunch"], type:"chicken", time:70,
   ing:{chicken:220,rice:90,oil:10,tomatoes:60,cucumber:60,onions:20},
   steps:["Season the chicken with onion, salt, pepper and spices.","Roast at 200°C for about 50 minutes.","Cook rice with a little oil (fry the vermicelli first if you have it).","Serve with a chopped tomato and cucumber salad."]},
  {id:"molokhia", name:"Molokhia with chicken & rice", ar:"ملوخية بالفراخ", meals:["lunch"], type:"chicken", time:60,
   ing:{molokhia:100,chicken:160,rice:80,garlic:8,oil:10},
   steps:["Boil the chicken with onion to make stock; then brown the chicken in the oven.","Bring the stock to a boil and stir in chopped molokhia.","Fry garlic and coriander until golden and add it to the pot (the 'tasha').","Serve with rice and the chicken."]},
  {id:"fattah", name:"Fattah with beef", ar:"فتة باللحمة", meals:["lunch"], type:"beef", time:90,
   ing:{beef:120,rice:80,bread:1,garlic:8,oil:10,tomatoes:60},
   steps:["Simmer the beef with onion and spices until tender; keep the broth.","Toast the bread and soak it with a little broth.","Layer rice over the bread.","Top with garlic-vinegar tomato sauce and the beef."]},
  {id:"tilapia", name:"Grilled tilapia & rice", ar:"سمك بلطي مشوي", meals:["lunch"], type:"fish", time:45,
   ing:{tilapia:250,rice:90,lemons:10,onions:30,oil:10,tomatoes:50},
   steps:["Season fish with garlic, lemon, cumin and salt.","Grill or bake on sliced onions and tomatoes for 25 minutes.","Cook the rice (sayadeya style: with browned onions).","Serve with lemon."]},
  {id:"mahshi", name:"Mahshi (stuffed zucchini & peppers)", ar:"محشي", meals:["lunch"], type:"veg", time:90,
   ing:{zucchini:150,peppers:50,rice:70,tomatoes:90,onions:30,oil:15},
   steps:["Core the zucchini and peppers.","Mix rice with grated tomato, onion, herbs, oil and spices.","Stuff the vegetables loosely.","Pack in a pot, cover with tomato broth and simmer 45 minutes."]},
  {id:"potato-stew", name:"Potato stew with rice", ar:"بطاطس بالصلصة", meals:["lunch"], type:"veg", time:50,
   ing:{potatoes:200,tomatoes:100,onions:30,rice:80,oil:15},
   steps:["Fry onion, add cubed potatoes.","Add grated tomatoes, water, salt and pepper.","Simmer until the potatoes are soft (or bake in a tray).","Serve with rice."]},
  {id:"lentil-soup", name:"Lentil soup & bread", ar:"شوربة عدس", meals:["lunch","dinner"], type:"veg", time:40, opt:["bread"],
   ing:{lentils:70,onions:30,potatoes:40,oil:8,bread:1.5,lemons:5},
   steps:["Boil yellow lentils with onion, potato and a carrot if you have one.","Blend until smooth and season with cumin and salt.","Fry a little onion in oil to pour on top.","Serve with lemon and toasted bread."]},
  {id:"bechamel", name:"Macarona béchamel", ar:"مكرونة بشاميل", meals:["lunch"], type:"beef", time:75,
   ing:{pasta:100,beef:60,milk:120,flour:15,oil:10,onions:20},
   steps:["Boil the pasta.","Cook minced beef with onion and spices.","Make béchamel: cook flour in oil, whisk in milk until thick.","Layer pasta, meat, pasta, béchamel; bake until golden."]},
  {id:"baba-ghanoush", name:"Baba ghanoush & bread", ar:"بابا غنوج", meals:["dinner"], type:"veg", time:30, opt:["bread"],
   ing:{eggplant:150,tahini:20,garlic:3,lemons:5,bread:1.5},
   steps:["Roast the eggplant until soft and smoky.","Peel and mash.","Mix with tahini, garlic, lemon and salt.","Serve with bread."]},
  {id:"yogurt-banana", name:"Yogurt with banana", ar:"زبادي بالموز", meals:["breakfast","dinner"], type:"dairy", time:3,
   ing:{yogurt:1,bananas:100},
   steps:["Slice the banana into the yogurt.","Add a little sugar or honey if you like."]},
  {id:"potato-omelette", name:"Potato omelette (eggah)", ar:"عجة بالبطاطس", meals:["breakfast","dinner"], type:"egg", time:20,
   ing:{eggs:1.5,potatoes:80,onions:20,oil:10,tomatoes:40},
   steps:["Cut the potatoes into small cubes and fry until soft.","Beat the eggs with salt, pepper and chopped onion.","Pour over the potatoes and cook on low heat, covered, until set.","Serve with sliced tomatoes (and bread if you eat it)."]},
  {id:"halawa", name:"Halawa & bread", ar:"حلاوة وعيش", meals:["breakfast","dinner"], type:"veg", time:2,
   ing:{halawa:40,bread:1.5,cucumber:40},
   steps:["Break the halawa into pieces.","Serve with warm bread and cucumber on the side."]},
  {id:"molasses-tahini", name:"Black molasses & tahini", ar:"عسل أسود وطحينة", meals:["breakfast","dinner"], type:"veg", time:2,
   ing:{molasses:30,tahini:20,bread:1.5},
   steps:["Pour the molasses into a plate.","Swirl the tahini through it.","Dip with warm baladi bread."]},
  {id:"tuna-sandwich", name:"Tuna, tomato & pepper sandwiches", ar:"سندوتشات تونة", meals:["breakfast","dinner"], type:"fish", time:10,
   ing:{tuna:0.25,tomatoes:40,peppers:20,onions:15,lemons:5,bread:1.5},
   steps:["Drain the tuna and flake it.","Mix with chopped tomato, pepper, onion, lemon and a little cumin.","Stuff into the bread."]},
  {id:"hummus", name:"Hummus & bread", ar:"حمص بالطحينة", meals:["dinner"], type:"veg", time:20, opt:["bread"],
   ing:{chickpeas:60,tahini:20,lemons:5,garlic:3,oil:5,bread:1.5},
   steps:["Soak chickpeas overnight and boil until very soft.","Blend with tahini, garlic, lemon, salt and a little cooking water.","Pour a little oil on top.","Serve with bread."]},
  {id:"hawawshi", name:"Hawawshi", ar:"حواوشي", meals:["lunch","dinner"], type:"beef", time:40,
   ing:{beef:80,onions:30,peppers:20,oil:5,bread:1.5,tomatoes:40},
   steps:["Mix minced beef with grated onion, chopped pepper, salt and spices.","Open each loaf and spread the meat thinly inside.","Brush with a little oil and bake at 200°C for about 20 minutes.","Serve hot with tomato slices."]},
  {id:"liver", name:"Alexandrian liver sandwiches", ar:"كبدة إسكندراني", meals:["lunch","dinner"], type:"beef", time:20,
   ing:{liver:100,peppers:30,garlic:5,lemons:5,oil:8,bread:1.5},
   steps:["Cut the liver into thin strips.","Fry quickly in hot oil with garlic and hot green pepper.","Add cumin, salt and a squeeze of lemon.","Stuff into bread."]},
  {id:"chicken-shawarma", name:"Chicken shawarma wraps", ar:"شاورما فراخ", meals:["lunch","dinner"], type:"chicken", time:35,
   ing:{chicken:150,tahini:15,garlic:5,cucumber:40,tomatoes:40,lemons:5,oil:5,bread:1.5},
   steps:["Cut the chicken into strips and marinate with garlic, lemon and shawarma spices.","Fry in a hot pan until browned.","Mix tahini with lemon and water to make a sauce.","Wrap the chicken in bread with cucumber, tomato and tahini."]},
  {id:"bamya", name:"Okra stew with beef & rice", ar:"بامية باللحمة", meals:["lunch"], type:"beef", time:75,
   ing:{okra:120,beef:70,tomatoes:80,onions:25,garlic:5,oil:10,rice:80},
   steps:["Simmer the beef with onion until tender; keep the broth.","Fry onion, add grated tomato and broth.","Add the okra and beef and simmer 25 minutes (or bake in a clay pot).","Finish with fried garlic and coriander. Serve with rice."]},
  {id:"peas-carrots", name:"Peas & carrots with chicken & rice", ar:"بسلة بالجزر والفراخ", meals:["lunch"], type:"chicken", time:60,
   ing:{peas:80,carrots:60,chicken:120,tomatoes:80,onions:25,oil:10,rice:80},
   steps:["Brown the chicken pieces and set aside.","Fry onion, add peas, diced carrots and grated tomato.","Return the chicken, add water and simmer 30 minutes.","Serve with rice."]},
  {id:"fasolia", name:"Green bean stew with rice", ar:"فاصوليا خضراء", meals:["lunch"], type:"veg", time:50,
   ing:{greenbeans:150,carrots:30,tomatoes:80,onions:25,oil:10,rice:80},
   steps:["Cut the beans into short pieces.","Fry onion, add beans, carrot and grated tomato.","Add water and simmer until soft.","Serve with rice."]},
  {id:"spinach", name:"Spinach stew with rice", ar:"سبانخ", meals:["lunch"], type:"veg", time:40,
   ing:{spinach:180,onions:30,garlic:5,tomatoes:40,chickpeas:20,oil:10,rice:80},
   steps:["Wash and chop the spinach.","Fry onion and garlic, add the spinach and let it wilt.","Add a little tomato, cooked chickpeas and water; simmer 15 minutes.","Serve with rice and lemon."]},
  {id:"qolqas", name:"Taro soup with greens", ar:"قلقاس", meals:["lunch"], type:"beef", time:70,
   ing:{taro:150,spinach:60,beef:50,garlic:5,oil:10,rice:80},
   steps:["Simmer the beef in water to make broth.","Peel and cube the taro (wear gloves).","Blend the greens with garlic and add to the broth with the taro.","Simmer until the taro is soft. Serve with rice."]},
  {id:"sardines", name:"Fried sardines & rice", ar:"سردين مقلي", meals:["lunch"], type:"fish", time:35,
   ing:{sardines:200,flour:15,oil:25,rice:80,lemons:10,tomatoes:50},
   steps:["Clean the sardines and season with garlic, cumin and salt.","Dust lightly with flour.","Fry in hot oil until crispy.","Serve with rice, lemon and a tomato salad."]},
  {id:"chicken-pane", name:"Chicken pané with pasta", ar:"فراخ بانيه ومكرونة", meals:["lunch"], type:"chicken", time:45,
   ing:{chicken:150,eggs:0.5,flour:20,oil:25,pasta:90,tomatoes:80,garlic:3},
   steps:["Slice the chicken breast thinly and season.","Dip in flour, then egg, then flour again.","Fry until golden on both sides.","Serve with pasta in a quick tomato-garlic sauce."]},
  {id:"kofta-tray", name:"Kofta & potato tray", ar:"صينية كفتة بالبطاطس", meals:["lunch"], type:"beef", time:60, opt:["bread"],
   ing:{beef:100,potatoes:150,tomatoes:100,onions:30,oil:10,bread:1},
   steps:["Mix minced beef with grated onion, parsley and spices; shape into fingers.","Layer sliced potatoes and kofta in a tray.","Pour tomato sauce over the top.","Bake at 200°C for 40 minutes."]},
  {id:"moussaka", name:"Egyptian moussaka (eggplant)", ar:"مسقعة", meals:["lunch","dinner"], type:"veg", time:50,
   ing:{eggplant:200,peppers:40,tomatoes:100,onions:25,garlic:5,oil:25,rice:60},
   steps:["Slice and fry (or bake) the eggplant and peppers.","Make a tomato sauce with onion and garlic.","Layer the vegetables in a tray and pour the sauce over.","Bake 20 minutes. Serve with rice or bread."]},
  {id:"mahshi-koromb", name:"Stuffed cabbage rolls", ar:"محشي كرنب", meals:["lunch"], type:"veg", time:100,
   ing:{cabbage:200,rice:70,tomatoes:80,onions:25,garlic:5,oil:15},
   steps:["Boil the cabbage leaves until soft.","Mix rice with tomato, onion, herbs, oil and spices.","Roll small amounts of filling in each leaf.","Pack in a pot with garlic and broth; simmer 45 minutes."]},
  {id:"pasta-tomato", name:"Pasta in tomato sauce with cheese", ar:"مكرونة بالصلصة", meals:["lunch","dinner"], type:"veg", time:25, opt:["cheese"],
   ing:{pasta:110,tomatoes:120,onions:25,garlic:5,oil:10,cheese:20},
   steps:["Boil the pasta.","Fry onion and garlic, add grated tomato and cook 10 minutes.","Mix the sauce into the pasta.","Crumble a little white cheese on top."]},
  {id:"cauliflower", name:"Fried cauliflower & potatoes with rice", ar:"قرنبيط مقلي", meals:["lunch"], type:"egg", time:40,
   ing:{cauliflower:180,eggs:0.5,flour:15,oil:25,potatoes:60,rice:80},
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
   steps:["Boil water and milk, add tea and sugar, steep 3 minutes."]}
];


/* Shop prices seen on the shops' own websites (search listings), 30 November 2026.
   Prices change often and differ by branch, area and offer, so each is [lowest seen, highest seen]. */
const STORES = [
  {id:"talabat",   name:"Talabat Mart", url:"https://www.talabat.com/egypt/talabat-mart"},
  {id:"carrefour", name:"Carrefour",    url:"https://www.carrefouregypt.com/mafegy/en/"},
  {id:"portal",    name:"Market average", url:""}
];
const STORE_PRICES = [
  {id:"rice", short:"rice", name:"Egyptian rice, 1 kg", ar:"أرز",
   p:{talabat:[35.90,37.95], carrefour:[24.99,27.99], portal:[35.18]},
   what:{talabat:"talabat Premium Egyptian Rice", carrefour:"Darahem, Almazag, Ahl Alqema"}},
  {id:"sugar", short:"sugar", name:"White sugar, 1 kg", ar:"سكر",
   p:{talabat:[32.68,36.25], carrefour:[27.99,32.99], portal:[35.68]},
   what:{talabat:"talabat White Sugar", carrefour:"Akwam, Ahla Mazaq, El Mazag"}},
  {id:"flour", short:"flour", name:"White flour, 1 kg", ar:"دقيق",
   p:{talabat:[37.95,37.95], carrefour:[19.99,19.99], portal:[27.53]},
   what:{talabat:"Shahy Premium Flour", carrefour:"Ahla Mazaq White Flour"}},
  {id:"pasta", short:"pasta", name:"Pasta, 1 kg", ar:"مكرونة",
   p:{talabat:[36.95,37.00], portal:[29.51]},
   what:{talabat:"Lametna, El Maleka"}},
  {id:"oil", short:"cooking oil", name:"Mixed cooking oil, per litre", ar:"زيت خليط",
   p:{talabat:[81.54,95.71], carrefour:[81.44,89.99]},
   what:{talabat:"Helwa 4.5 L, Hanady 700 ml", carrefour:"Qaleya 4.5 L, Zaza 700 ml"}},
  {id:"eggs", short:"eggs", name:"Eggs, tray of 30", ar:"بيض ٣٠",
   p:{talabat:[125.71,174.95], carrefour:[135.99,153.99], portal:[114.8]},
   what:{talabat:"Happy Egg, talabat Fresh, Egyptian Growers", carrefour:"Healthy Choice, Premium, Royal"}}
];

/* ---------- helpers shared by every page ---------- */
// number formatters are slow to create, so make each one once and reuse it
const NF = {};
const nf = (loc, d) => NF[loc + d] || (NF[loc + d] = new Intl.NumberFormat(loc, {maximumFractionDigits: d}));
function egp(n){ const L = typeof LANG !== "undefined" ? LANG : "en"; const v = nf(L === "fr" ? "fr-FR" : "en-US", n < 100 ? 2 : 0).format(Math.round(n*100)/100); return L === "ar" ? v + " جنيه" : v + " EGP"; }
/* ingredients for this family: optional sides (like bread) are dropped if someone is allergic to them */
function ingFor(r, p){
  if (!p || !r.opt) return r.ing;
  const no = new Set(ALLERGENS.filter(a => p.allergies.includes(a.id)).flatMap(a => a.items));
  return Object.fromEntries(Object.entries(r.ing).filter(([id]) => !(r.opt.includes(id) && no.has(id))));
}
function costPerServing(r, p){
  return Object.entries(ingFor(r, p)).reduce((s,[id,q]) => {
    const it = ITEM[id]; return s + (it.unit==="pc" ? q*it.price : q/1000*it.price);
  }, 0);
}
function unitLabel(it){ return t(it.unit==="pc" ? "piece" : it.unit==="L" ? "litre" : "kg"); }
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function store(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem("mezanety-"+k)); localStorage.setItem("mezanety-"+k, JSON.stringify(v)); }catch(e){ return null; } }

/* ---------- allergies & tastes (used by the planner survey and the recipes filter) ---------- */
const ALLERGENS = [
  {id:"egg", short:"Eggs",    name:"Eggs",               ar:"بيض",      items:["eggs"]},
  {id:"dairy", short:"Dairy",  name:"Milk & dairy",       ar:"ألبان",    items:["milk","cheese","yogurt"]},
  {id:"gluten", short:"Gluten", name:"Wheat / gluten",     ar:"قمح",      items:["bread","flour","pasta","semolina"]},
  {id:"fish", short:"Fish",   name:"Fish",               ar:"سمك",      items:["tilapia","sardines","tuna"]},
  {id:"sesame", short:"Sesame", name:"Sesame (tahini, halawa)", ar:"سمسم", items:["tahini","halawa"]},
  {id:"nuts", short:"Nuts",   name:"Nuts",               ar:"مكسرات",   items:["nuts"]},
  {id:"fava", short:"Fava",   name:"Fava beans (favism / G6PD)", ar:"فول", items:["ful"]}
];
const TASTES = [
  {id:"chicken",  name:"Chicken",          ar:"فراخ",     items:["chicken"]},
  {id:"beef",     name:"Beef & mince",     ar:"لحمة",     items:["beef"]},
  {id:"liver",    name:"Liver",            ar:"كبدة",     items:["liver"]},
  {id:"fish",     name:"Fish & tuna",      ar:"سمك",      items:["tilapia","sardines","tuna"]},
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
if (typeof localizeData === "function") localizeData();
