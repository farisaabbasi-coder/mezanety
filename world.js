/* Mezanety world recipes (Family plan, optional): dishes from around the world, made halal and with
   ingredients you can buy in Egypt. Loaded after data.js, only on the pages that use recipes.
   Egyptian dishes stay the default everywhere: world dishes show only when a Family member turns on
   "Dishes from around the world" (saved as store("world")).
   Amounts are per ADULT serving, like data.js: grams for kg items, ml for L items, pieces for pc items. */

/* ---------- ingredients the Egyptian recipes didn't need ---------- */
const WORLD_ITEMS = [
  {id:"mince",     name:"Minced beef",          ar:"لحمة مفرومة",     cat:"Protein",          unit:"kg", price:455,  src:"r", d:"16 Dec", note:"430–480 EGP at the butcher"},
  {id:"lamb",      name:"Lamb",                 ar:"لحمة ضاني",       cat:"Protein",          unit:"kg", price:485,  src:"r", d:"8 Dec"},
  {id:"shrimp",    name:"Shrimp (medium)",      ar:"جمبري وسط",       cat:"Protein",          unit:"kg", price:415,  src:"r", d:"14 Dec"},
  {id:"butter",    name:"Butter",               ar:"زبدة",            cat:"Dairy",            unit:"kg", price:420,  src:"e", d:"Dec 2026"},
  {id:"mozzarella",name:"Mozzarella",           ar:"موتزاريلا",       cat:"Dairy",            unit:"kg", price:380,  src:"e", d:"Dec 2026"},
  {id:"roumi",     name:"Roumi cheese",         ar:"جبنة رومي",       cat:"Dairy",            unit:"kg", price:330.46, src:"p", d:"11 Dec", note:"Hard yellow cheese; works where recipes ask for cheddar or parmesan"},
  {id:"cream",     name:"Cooking cream",        ar:"كريمة طبخ",       cat:"Dairy",            unit:"L",  price:220,  src:"e", d:"Dec 2026"},
  {id:"bulgur",    name:"Bulgur",               ar:"برغل",            cat:"Grains & legumes", unit:"kg", price:45,   src:"e", d:"Dec 2026"},
  {id:"couscous",  name:"Couscous",             ar:"كسكسي",           cat:"Grains & legumes", unit:"kg", price:70,   src:"e", d:"Dec 2026"},
  {id:"oats",      name:"Oats",                 ar:"شوفان",           cat:"Grains & legumes", unit:"kg", price:110,  src:"e", d:"Dec 2026"},
  {id:"noodles",   name:"Noodles",              ar:"نودلز",           cat:"Grains & legumes", unit:"kg", price:120,  src:"e", d:"Dec 2026"},
  {id:"whitebeans",name:"White beans (dried)",  ar:"فاصوليا بيضا ناشفة", cat:"Grains & legumes", unit:"kg", price:65, src:"r", d:"16 Dec", note:"60–70 EGP loose (Sohag supply directorate)"},
  {id:"toast",     name:"Toast bread (slice)",  ar:"عيش توست (شريحة)", cat:"Grains & legumes", unit:"pc", price:2.5, src:"e", d:"Dec 2026", note:"A 20-slice loaf ≈ 50 EGP"},
  {id:"mushrooms", name:"Mushrooms",            ar:"مشروم",           cat:"Vegetables",       unit:"kg", price:105,  src:"w", d:"26 Nov", note:"Obour: about 200 EGP for a 2 kg carton"},
  {id:"lettuce",   name:"Lettuce",              ar:"خس",              cat:"Vegetables",       unit:"pc", price:12,   src:"w", d:"1 Dec"},
  {id:"broccoli",  name:"Broccoli",             ar:"بروكلي",          cat:"Vegetables",       unit:"kg", price:26,   src:"w", d:"1 Dec"},
  {id:"colpeppers",name:"Colored peppers",      ar:"فلفل ألوان",      cat:"Vegetables",       unit:"kg", price:35,   src:"w", d:"8 Dec"},
  {id:"hotpepper", name:"Hot peppers",          ar:"فلفل حامي",       cat:"Vegetables",       unit:"kg", price:13,   src:"w", d:"8 Dec"},
  {id:"beetroot",  name:"Beetroot",             ar:"بنجر",            cat:"Vegetables",       unit:"kg", price:11.5, src:"w", d:"8 Dec"},
  {id:"ginger",    name:"Fresh ginger",         ar:"جنزبيل فريش",     cat:"Vegetables",       unit:"kg", price:120,  src:"e", d:"Dec 2026"},
  {id:"herbs",     name:"Fresh herbs (bunch)",  ar:"خضرة (حزمة)",     cat:"Vegetables",       unit:"pc", price:5,    src:"e", d:"Dec 2026", note:"Parsley, coriander, dill or mint"},
  {id:"apples",    name:"Apples",               ar:"تفاح",            cat:"Fruit",            unit:"kg", price:80,   src:"w", d:"16 Dec"},
  {id:"mango",     name:"Mango",                ar:"مانجا",           cat:"Fruit",            unit:"kg", price:41.5, src:"w", d:"16 Dec"},
  {id:"strawberries",name:"Strawberries",       ar:"فراولة",          cat:"Fruit",            unit:"kg", price:24,   src:"w", d:"16 Dec"},
  {id:"tompaste",  name:"Tomato paste (320 g can)", ar:"صلصة طماطم (علبة 320 جم)", cat:"Pantry", unit:"pc", price:22.5, src:"r", d:"16 Dec", note:"20–25 EGP (Sohag supply directorate)"},
  {id:"vinegar",   name:"Vinegar",              ar:"خل",              cat:"Pantry",           unit:"L",  price:17.5, src:"r", d:"16 Dec"},
  {id:"soy",       name:"Soy sauce",            ar:"صويا صوص",        cat:"Pantry",           unit:"L",  price:180,  src:"e", d:"Dec 2026"},
  {id:"coconut",   name:"Coconut milk (400 ml can)", ar:"لبن جوز هند (علبة 400 مل)", cat:"Pantry", unit:"pc", price:85, src:"e", d:"Dec 2026"},
  {id:"pbutter",   name:"Peanut butter",        ar:"زبدة فول سوداني", cat:"Pantry",           unit:"kg", price:350,  src:"e", d:"Dec 2026"},
  {id:"honey",     name:"Honey",                ar:"عسل نحل",         cat:"Pantry",           unit:"kg", price:250,  src:"e", d:"Dec 2026"},
  {id:"cocoa",     name:"Cocoa powder",         ar:"كاكاو بودرة",     cat:"Pantry",           unit:"kg", price:450,  src:"e", d:"Dec 2026"},
  {id:"spices",    name:"Spices",               ar:"توابل",           cat:"Pantry",           unit:"kg", price:400,  src:"e", d:"Dec 2026", note:"Cumin, pepper, paprika, curry, cinnamon and the like"},
  {id:"yeast",     name:"Dry yeast (sachet)",   ar:"خميرة (كيس)",     cat:"Pantry",           unit:"pc", price:7,    src:"e", d:"Dec 2026"},
  {id:"corn",      name:"Sweet corn (can)",     ar:"ذرة حلوة (علبة)", cat:"Pantry",           unit:"pc", price:40,   src:"e", d:"Dec 2026"},
  {id:"mayo",      name:"Mayonnaise",           ar:"مايونيز",         cat:"Pantry",           unit:"kg", price:160,  src:"e", d:"Dec 2026"},
];
for (const it of WORLD_ITEMS) { it.world = true; ITEMS.push(it); ITEM[it.id] = it; }
if (typeof AR !== "undefined") Object.assign(AR, Object.fromEntries(WORLD_ITEMS.map(i => [i.name, i.ar])));
if (typeof FR !== "undefined") Object.assign(FR, {
  "Minced beef": "Bœuf haché", "Lamb": "Agneau", "Shrimp (medium)": "Crevettes (moyennes)", "Butter": "Beurre", "Mozzarella": "Mozzarella",
  "Roumi cheese": "Fromage roumi", "Cooking cream": "Crème de cuisson", "Bulgur": "Boulgour", "Couscous": "Couscous", "Oats": "Flocons d'avoine",
  "Noodles": "Nouilles", "White beans (dried)": "Haricots blancs (secs)", "Toast bread (slice)": "Pain de mie (tranche)", "Mushrooms": "Champignons",
  "Lettuce": "Laitue", "Broccoli": "Brocoli", "Colored peppers": "Poivrons de couleur", "Hot peppers": "Piments", "Beetroot": "Betterave",
  "Fresh ginger": "Gingembre frais", "Fresh herbs (bunch)": "Herbes fraîches (botte)", "Apples": "Pommes", "Mango": "Mangue", "Strawberries": "Fraises",
  "Tomato paste (320 g can)": "Concentré de tomate (boîte de 320 g)", "Vinegar": "Vinaigre", "Soy sauce": "Sauce soja",
  "Coconut milk (400 ml can)": "Lait de coco (boîte de 400 ml)", "Peanut butter": "Beurre de cacahuète", "Honey": "Miel", "Cocoa powder": "Cacao en poudre",
  "Spices": "Épices", "Dry yeast (sachet)": "Levure sèche (sachet)", "Sweet corn (can)": "Maïs doux (boîte)", "Mayonnaise": "Mayonnaise",
  "430–480 EGP at the butcher": "430 à 480 EGP chez le boucher", "Hard yellow cheese; works where recipes ask for cheddar or parmesan": "Fromage jaune à pâte dure ; remplace le cheddar ou le parmesan",
  "60–70 EGP loose (Sohag supply directorate)": "60 à 70 EGP en vrac (direction de l'approvisionnement de Sohag)", "A 20-slice loaf ≈ 50 EGP": "Un pain de 20 tranches ≈ 50 EGP",
  "Obour: about 200 EGP for a 2 kg carton": "Obour : environ 200 EGP le carton de 2 kg", "Parsley, coriander, dill or mint": "Persil, coriandre, aneth ou menthe",
  "20–25 EGP (Sohag supply directorate)": "20 à 25 EGP (direction de l'approvisionnement de Sohag)", "Cumin, pepper, paprika, curry, cinnamon and the like": "Cumin, poivre, paprika, curry, cannelle, etc.",
});
if (typeof AR !== "undefined") Object.assign(AR, {
  "430–480 EGP at the butcher": "من 430 لـ480 جنيه عند الجزار", "Hard yellow cheese; works where recipes ask for cheddar or parmesan": "جبنة صفرا ناشفة؛ تنفع مكان الشيدر أو البارميزان",
  "60–70 EGP loose (Sohag supply directorate)": "من 60 لـ70 جنيه سايب (مديرية تموين سوهاج)", "A 20-slice loaf ≈ 50 EGP": "الكيس 20 شريحة ≈ 50 جنيه",
  "Obour: about 200 EGP for a 2 kg carton": "العبور: حوالي 200 جنيه للكرتونة 2 كيلو", "Parsley, coriander, dill or mint": "بقدونس أو كزبرة أو شبت أو نعناع",
  "20–25 EGP (Sohag supply directorate)": "من 20 لـ25 جنيه (مديرية تموين سوهاج)", "Cumin, pepper, paprika, curry, cinnamon and the like": "كمون وفلفل وبابريكا وكاري وقرفة وغيرهم",
});
/* the new items join the allergy and taste groups the food survey already uses */
const ALG = Object.fromEntries(ALLERGENS.map(a => [a.id, a]));
ALG.dairy.items.push("butter", "mozzarella", "roumi", "cream");
ALG.gluten.items.push("bulgur", "couscous", "noodles", "toast", "soy");
ALG.fish.items.push("shrimp");
ALG.nuts.items.push("pbutter");
ALG.egg.items.push("mayo");
const TST = Object.fromEntries(TASTES.map(x => [x.id, x]));
TST.beef.items.push("mince", "lamb"); TST.fish.items.push("shrimp"); TST.cheese.items.push("mozzarella", "roumi"); TST.pasta.items.push("noodles");
if (typeof NUTR !== "undefined") Object.assign(NUTR, WORLD_NUTR());
function WORLD_NUTR() { return {
  mince:{kcal:250,p:17}, lamb:{kcal:230,p:17}, shrimp:{kcal:60,p:13}, butter:{kcal:717,p:.9}, mozzarella:{kcal:300,p:22}, roumi:{kcal:390,p:25},
  cream:{kcal:200,p:2.5}, bulgur:{kcal:342,p:12}, couscous:{kcal:376,p:12.8}, oats:{kcal:389,p:16.9}, noodles:{kcal:380,p:12}, whitebeans:{kcal:333,p:23},
  toast:{kcal:67,p:2.3}, mushrooms:{kcal:22,p:3.1}, lettuce:{kcal:60,p:5}, broccoli:{kcal:34,p:2.8}, colpeppers:{kcal:26,p:1}, hotpepper:{kcal:40,p:1.9},
  beetroot:{kcal:43,p:1.6}, ginger:{kcal:80,p:1.8}, herbs:{kcal:18,p:1.5}, apples:{kcal:52,p:.3}, mango:{kcal:45,p:.6}, strawberries:{kcal:32,p:.7},
  tompaste:{kcal:262,p:14}, vinegar:{kcal:18,p:0}, soy:{kcal:60,p:8}, coconut:{kcal:760,p:7}, pbutter:{kcal:590,p:25}, honey:{kcal:304,p:.3},
  cocoa:{kcal:228,p:20}, spices:{kcal:300,p:12}, yeast:{kcal:35,p:4}, corn:{kcal:230,p:8}, mayo:{kcal:680,p:1},
}; }

/* ---------- cuisines ---------- */
const CUISINES = {
  it:["Italian","إيطالي","Italienne"], in:["Indian","هندي","Indienne"], cn:["Chinese","صيني","Chinoise"], jp:["Japanese","ياباني","Japonaise"],
  th:["Thai","تايلاندي","Thaïe"], kr:["Korean","كوري","Coréenne"], vn:["Vietnamese","فيتنامي","Vietnamienne"], id:["Indonesian & Malaysian","إندونيسي وماليزي","Indonésienne et malaise"],
  ph:["Filipino","فلبيني","Philippine"], mx:["Mexican","مكسيكي","Mexicaine"], us:["American","أمريكي","Américaine"], gb:["British & Irish","بريطاني وأيرلندي","Britannique et irlandaise"],
  fr:["French","فرنساوي","Française"], es:["Spanish","إسباني","Espagnole"], pt:["Portuguese","برتغالي","Portugaise"], gr:["Greek","يوناني","Grecque"],
  tr:["Turkish","تركي","Turque"], lv:["Levantine","شامي","Levantine"], gf:["Gulf & Yemeni","خليجي ويمني","Du Golfe et yéménite"], iq:["Iraqi","عراقي","Irakienne"],
  ir:["Persian","إيراني","Persane"], ma:["Moroccan","مغربي","Marocaine"], tn:["Tunisian & Algerian","تونسي وجزائري","Tunisienne et algérienne"],
  et:["Ethiopian","إثيوبي","Éthiopienne"], wa:["West African","غرب إفريقيا","Ouest-africaine"], ea:["East & South African","شرق وجنوب إفريقيا","Est et sud-africaine"],
  ru:["Russian & Eastern European","روسي وأوروبا الشرقية","Russe et d'Europe de l'Est"], de:["German & Central European","ألماني ووسط أوروبا","Allemande et d'Europe centrale"],
  cb:["Caribbean","كاريبي","Caribéenne"], sa:["South American","أمريكا الجنوبية","Sud-américaine"],
};
if (typeof AR !== "undefined") for (const [en, ar] of Object.values(CUISINES)) AR[en] = ar;
if (typeof FR !== "undefined") for (const [en, , fr] of Object.values(CUISINES)) FR[en] = fr;

/* W(id, English name, Arabic name, French name, cuisine, meals ("b"reakfast "l"unch "d"inner "s"nack), type, minutes, ingredients, steps EN, steps AR, steps FR) */
const WORLD = [];
const MEALS = {b:"breakfast", l:"lunch", d:"dinner", s:"snack"};
function W(id, name, ar, fr, c, m, type, time, ing, en, sa, sf) {
  const r = {id: "w-" + id, name, ar, fr, cuisine: c, meals: [...m].map(x => MEALS[x]), type, time, ing, steps: en, world: true};
  WORLD.push(r);
  if (typeof AR !== "undefined") { AR[name] = ar; en.forEach((s, i) => { if (sa[i]) AR[s] = sa[i]; }); }
  if (typeof FR !== "undefined") { FR[name] = fr; en.forEach((s, i) => { if (sf[i]) FR[s] = sf[i]; }); }
}
/* ---------- Italian ---------- */
W("spaghetti-pomodoro","Spaghetti pomodoro","سباجيتي بوميدورو","Spaghetti al pomodoro","it","ld","veg",25,{pasta:110,tomatoes:200,garlic:6,oil:12,herbs:.2,spices:1},
["Boil the spaghetti in salted water until just tender.","Fry garlic in oil, add chopped tomatoes and simmer 10 minutes.","Toss the pasta in the sauce and finish with torn herbs."],
["اسلق السباجيتي في مية بملح لحد ما تستوي.","شوّح التوم في الزيت، وزوّد الطماطم المقطعة وسيبها تغلي 10 دقايق.","قلّب المكرونة في الصوص وزيّنها بالخضرة."],
["Faites cuire les spaghetti dans l'eau salée jusqu'à ce qu'ils soient al dente.","Faites revenir l'ail dans l'huile, ajoutez les tomates coupées et laissez mijoter 10 minutes.","Mélangez les pâtes à la sauce et ajoutez les herbes."]);
W("spaghetti-bolognese","Spaghetti bolognese","سباجيتي بولونيز","Spaghetti bolognaise","it","ld","beef",50,{pasta:110,mince:120,tomatoes:150,tompaste:.1,onions:50,carrots:40,garlic:5,oil:10,spices:2},
["Brown the mince with chopped onion, carrot and garlic.","Add tomatoes and tomato paste and simmer 30 minutes.","Serve the sauce over boiled spaghetti."],
["حمّر اللحمة المفرومة مع البصل والجزر والتوم المفرومين.","زوّد الطماطم والصلصة وسيبها على نار هادية 30 دقيقة.","قدّم الصوص على السباجيتي المسلوقة."],
["Faites dorer la viande hachée avec l'oignon, la carotte et l'ail hachés.","Ajoutez les tomates et le concentré, puis laissez mijoter 30 minutes.","Servez la sauce sur les spaghetti cuits."]);
W("penne-arrabbiata","Penne arrabbiata","بيني أرابياتا","Penne all'arrabbiata","it","ld","veg",25,{pasta:110,tomatoes:200,garlic:6,hotpepper:15,oil:12,herbs:.2},
["Boil the penne until just tender.","Fry garlic and chopped hot pepper in oil, then add tomatoes and cook 10 minutes.","Mix the penne into the spicy sauce."],
["اسلق البيني لحد ما تستوي.","شوّح التوم والفلفل الحامي في الزيت، وبعدين زوّد الطماطم وسيبها 10 دقايق.","قلّب البيني في الصوص الحراق."],
["Faites cuire les penne al dente.","Faites revenir l'ail et le piment haché, ajoutez les tomates et laissez cuire 10 minutes.","Mélangez les penne à la sauce piquante."]);
W("pasta-alfredo","Chicken fettuccine Alfredo","فيتوتشيني ألفريدو بالفراخ","Fettuccine Alfredo au poulet","it","ld","chicken",30,{pasta:110,chickbreast:120,cream:80,butter:10,roumi:20,garlic:4,spices:1},
["Boil the pasta and cut the chicken into strips.","Fry the chicken in butter with garlic, then add cream and grated cheese.","Toss the pasta in the creamy sauce."],
["اسلق المكرونة وقطّع الفراخ شرايح.","شوّح الفراخ في الزبدة مع التوم، وبعدين زوّد الكريمة والجبنة المبشورة.","قلّب المكرونة في الصوص الكريمي."],
["Faites cuire les pâtes et coupez le poulet en lanières.","Faites revenir le poulet au beurre avec l'ail, puis ajoutez la crème et le fromage râpé.","Enrobez les pâtes de sauce crémeuse."]);
W("pasta-carbonara","Carbonara with smoked beef","كاربونارا باللحمة المدخنة","Carbonara au bœuf fumé","it","ld","egg",25,{pasta:110,eggs:2,roumi:25,beef:40,oil:5,spices:1},
["Boil the pasta and fry thin strips of beef until crisp.","Beat the eggs with grated cheese and black pepper.","Off the heat, toss the hot pasta with the egg mix and beef until creamy."],
["اسلق المكرونة وحمّر شرايح اللحمة الرفيعة لحد ما تقرمش.","اخفق البيض مع الجبنة المبشورة والفلفل الأسود.","بعيد عن النار، قلّب المكرونة السخنة مع خليط البيض واللحمة لحد ما تبقى كريمية."],
["Faites cuire les pâtes et dorez de fines lanières de bœuf.","Battez les œufs avec le fromage râpé et le poivre.","Hors du feu, mélangez les pâtes chaudes avec les œufs et le bœuf jusqu'à ce que ce soit crémeux."]);
W("pasta-pesto","Pasta with herb pesto","مكرونة بالبيستو","Pâtes au pesto","it","ld","veg",20,{pasta:110,herbs:.5,nuts:15,roumi:15,garlic:4,oil:20},
["Boil the pasta.","Blend herbs, nuts, garlic, cheese and oil into a thick sauce.","Mix the pesto into the hot pasta."],
["اسلق المكرونة.","اضرب الخضرة والمكسرات والتوم والجبنة والزيت في الخلاط لحد ما تبقى صوص تقيل.","قلّب البيستو في المكرونة السخنة."],
["Faites cuire les pâtes.","Mixez herbes, noix, ail, fromage et huile en une sauce épaisse.","Mélangez le pesto aux pâtes chaudes."]);
W("pasta-tuna","Pasta with tuna and tomato","مكرونة بالتونة والطماطم","Pâtes au thon et à la tomate","it","ld","fish",25,{pasta:110,tuna:.5,tomatoes:150,onions:30,garlic:4,oil:8,spices:1},
["Boil the pasta.","Fry onion and garlic, add tomatoes and cook 8 minutes, then stir in the tuna.","Toss the pasta in the sauce."],
["اسلق المكرونة.","شوّح البصل والتوم، زوّد الطماطم 8 دقايق، وبعدين التونة.","قلّب المكرونة في الصوص."],
["Faites cuire les pâtes.","Faites revenir l'oignon et l'ail, ajoutez les tomates 8 minutes puis le thon.","Mélangez les pâtes à la sauce."]);
W("shrimp-linguine","Shrimp linguine","لينجويني بالجمبري","Linguine aux crevettes","it","ld","fish",25,{pasta:110,shrimp:150,garlic:6,tomatoes:100,oil:12,lemons:10,herbs:.2},
["Boil the pasta.","Fry garlic in oil, add the shrimp and tomatoes and cook 5 minutes.","Add the pasta, lemon juice and herbs and toss."],
["اسلق المكرونة.","شوّح التوم في الزيت، زوّد الجمبري والطماطم 5 دقايق.","زوّد المكرونة وعصير الليمون والخضرة وقلّب."],
["Faites cuire les pâtes.","Faites revenir l'ail, ajoutez les crevettes et les tomates 5 minutes.","Ajoutez les pâtes, le citron et les herbes, puis mélangez."]);
W("mushroom-risotto","Mushroom risotto","ريزوتو بالمشروم","Risotto aux champignons","it","ld","veg",40,{rice:90,mushrooms:120,onions:40,butter:15,roumi:15,garlic:4},
["Fry onion and garlic in butter, then add the rice and stir 2 minutes.","Add hot water a ladle at a time, stirring, for about 20 minutes.","Stir in fried mushrooms and grated cheese."],
["شوّح البصل والتوم في الزبدة، وزوّد الرز وقلّب دقيقتين.","زوّد مية سخنة مغرفة مغرفة وانت بتقلّب حوالي 20 دقيقة.","قلّب فيه المشروم المشوّح والجبنة المبشورة."],
["Faites revenir l'oignon et l'ail au beurre, ajoutez le riz et remuez 2 minutes.","Versez l'eau chaude louche par louche en remuant pendant 20 minutes.","Incorporez les champignons poêlés et le fromage râpé."]);
W("chicken-risotto","Chicken and pea risotto","ريزوتو بالفراخ والبسلة","Risotto au poulet et petits pois","it","ld","chicken",40,{rice:90,chickbreast:110,peas:60,onions:40,butter:15,roumi:10},
["Fry diced chicken and onion in butter.","Add the rice, then hot water little by little, stirring, for 20 minutes.","Stir in the peas and cheese for the last 5 minutes."],
["شوّح مكعبات الفراخ والبصل في الزبدة.","زوّد الرز وبعدين المية السخنة شوية شوية وانت بتقلّب 20 دقيقة.","زوّد البسلة والجبنة في آخر 5 دقايق."],
["Faites revenir le poulet en dés et l'oignon au beurre.","Ajoutez le riz puis l'eau chaude peu à peu, en remuant, 20 minutes.","Ajoutez les petits pois et le fromage les 5 dernières minutes."]);
W("pizza-margherita","Pizza margherita","بيتزا مارجريتا","Pizza margherita","it","ld","dairy",60,{flour:120,yeast:.25,tomatoes:80,tompaste:.05,mozzarella:70,oil:10,herbs:.1},
["Knead flour, yeast, water and a little oil, and let it rise 40 minutes.","Roll it out and spread a quick tomato sauce on top.","Add mozzarella and bake in a very hot oven for 12 minutes."],
["اعجن الدقيق والخميرة والمية وشوية زيت، وسيبها تخمر 40 دقيقة.","افرد العجينة وادهن عليها صوص طماطم سريع.","حط الموتزاريلا واخبزها في فرن سخن جدًا 12 دقيقة."],
["Pétrissez farine, levure, eau et un peu d'huile, et laissez lever 40 minutes.","Étalez la pâte et couvrez d'une sauce tomate rapide.","Ajoutez la mozzarella et faites cuire au four très chaud 12 minutes."]);
W("pizza-chicken","Chicken and pepper pizza","بيتزا فراخ وفلفل","Pizza poulet et poivrons","it","ld","chicken",60,{flour:120,yeast:.25,tompaste:.08,chickbreast:80,colpeppers:50,mozzarella:60,oil:10},
["Make the dough and let it rise 40 minutes.","Roll it out, spread tomato paste and add cooked chicken strips and peppers.","Top with mozzarella and bake 12–15 minutes."],
["اعمل العجينة وسيبها تخمر 40 دقيقة.","افردها، وادهن الصلصة، وحط شرايح الفراخ المستوية والفلفل.","غطيها بالموتزاريلا واخبزها من 12 لـ15 دقيقة."],
["Préparez la pâte et laissez-la lever 40 minutes.","Étalez-la, nappez de concentré et ajoutez poulet cuit et poivrons.","Couvrez de mozzarella et enfournez 12 à 15 minutes."]);
W("pizza-veg","Vegetable pizza","بيتزا خضار","Pizza aux légumes","it","ld","dairy",60,{flour:120,yeast:.25,tompaste:.08,mushrooms:50,colpeppers:40,onions:30,mozzarella:60,oil:10},
["Make the dough and let it rise 40 minutes.","Spread tomato paste and add sliced mushrooms, peppers and onion.","Top with mozzarella and bake 12–15 minutes."],
["اعمل العجينة وسيبها تخمر 40 دقيقة.","ادهن الصلصة وحط المشروم والفلفل والبصل الشرايح.","غطيها بالموتزاريلا واخبزها من 12 لـ15 دقيقة."],
["Préparez la pâte et laissez lever 40 minutes.","Nappez de concentré et ajoutez champignons, poivrons et oignon émincés.","Couvrez de mozzarella et enfournez 12 à 15 minutes."]);
W("lasagna","Beef lasagna","لازانيا باللحمة","Lasagnes au bœuf","it","ld","beef",80,{pasta:90,mince:110,tomatoes:120,tompaste:.08,milk:120,flour:10,butter:10,mozzarella:40,onions:40},
["Cook the mince with onion, tomatoes and paste for 20 minutes.","Make a white sauce with butter, flour and milk.","Layer pasta sheets, meat sauce, white sauce and cheese, then bake 35 minutes."],
["سوّي اللحمة المفرومة مع البصل والطماطم والصلصة 20 دقيقة.","اعمل بشاميل بالزبدة والدقيق واللبن.","رص طبقات المكرونة وصوص اللحمة والبشاميل والجبنة، واخبزها 35 دقيقة."],
["Faites cuire la viande hachée avec l'oignon, les tomates et le concentré 20 minutes.","Préparez une béchamel avec beurre, farine et lait.","Alternez pâtes, sauce viande, béchamel et fromage, puis enfournez 35 minutes."]);
W("minestrone","Minestrone soup","شوربة مينيستروني","Minestrone","it","ld","veg",45,{whitebeans:30,pasta:30,carrots:60,zucchini:60,potatoes:60,tomatoes:100,onions:40,oil:10,herbs:.1},
["Soak the beans overnight and boil until soft.","Fry onion, add chopped vegetables, tomatoes and water and simmer 20 minutes.","Add the beans and small pasta and cook 10 minutes more."],
["انقع الفاصوليا من بالليل واسلقها لحد ما تطرى.","شوّح البصل وزوّد الخضار المقطع والطماطم والمية وسيبها 20 دقيقة.","زوّد الفاصوليا والمكرونة الصغيرة وسيبها 10 دقايق كمان."],
["Faites tremper les haricots la veille puis cuisez-les.","Faites revenir l'oignon, ajoutez légumes, tomates et eau, et laissez mijoter 20 minutes.","Ajoutez les haricots et les petites pâtes, et cuisez encore 10 minutes."]);
W("bruschetta","Tomato bruschetta","بروسكيتا بالطماطم","Bruschetta à la tomate","it","bs","veg",15,{bread:1,tomatoes:120,garlic:3,oil:10,herbs:.1},
["Toast slices of bread until crisp.","Rub with garlic and top with diced tomato, oil, salt and herbs.","Serve straight away."],
["حمّص شرايح العيش لحد ما تقرمش.","افركها بالتوم وحط عليها طماطم مكعبات وزيت وملح وخضرة.","قدّمها على طول."],
["Faites griller des tranches de pain.","Frottez d'ail et garnissez de tomate en dés, huile, sel et herbes.","Servez aussitôt."]);
W("caprese","Caprese salad","سلطة كابريزي","Salade caprese","it","ds","dairy",10,{tomatoes:150,mozzarella:60,oil:10,herbs:.1,bread:1},
["Slice the tomatoes and mozzarella.","Lay them in rows with herb leaves.","Drizzle with oil, add salt and serve with bread."],
["قطّع الطماطم والموتزاريلا شرايح.","رصهم صفوف مع ورق الخضرة.","رش زيت وملح وقدّمها مع العيش."],
["Coupez tomates et mozzarella en tranches.","Disposez-les en rangées avec les herbes.","Arrosez d'huile, salez et servez avec du pain."]);
W("frittata","Vegetable frittata","فريتاتا بالخضار","Frittata aux légumes","it","bd","egg",20,{eggs:3,potatoes:80,onions:30,spinach:50,roumi:15,oil:10},
["Fry diced potato and onion until soft, then add the spinach.","Pour beaten eggs with cheese over the vegetables.","Cook on low heat with a lid until set."],
["شوّح البطاطس والبصل المكعبات لحد ما يطروا، وزوّد السبانخ.","صب البيض المخفوق بالجبنة على الخضار.","سيبها على نار هادية بغطا لحد ما تتماسك."],
["Faites revenir pomme de terre et oignon en dés, puis ajoutez les épinards.","Versez les œufs battus au fromage sur les légumes.","Laissez prendre à feu doux, à couvert."]);
W("chicken-parm","Chicken parmigiana","فراخ بارميجانا","Poulet parmigiana","it","ld","chicken",45,{chickbreast:160,flour:15,eggs:.5,bread:.5,tompaste:.08,tomatoes:80,mozzarella:40,oil:20},
["Coat chicken breasts in flour, egg and crumbs, then fry until golden.","Cover with tomato sauce and mozzarella.","Bake 15 minutes until the cheese melts."],
["غطّي صدور الفراخ بالدقيق والبيض والعيش المطحون، وحمّرها.","غطيها بصوص طماطم وموتزاريلا.","اخبزها 15 دقيقة لحد ما الجبنة تسيح."],
["Panez les filets de poulet (farine, œuf, chapelure) et faites-les dorer.","Nappez de sauce tomate et de mozzarella.","Enfournez 15 minutes jusqu'à ce que le fromage fonde."]);
W("chicken-cacciatore","Chicken cacciatore","فراخ كاتشاتوري","Poulet chasseur à l'italienne","it","ld","chicken",60,{chicken:250,tomatoes:150,colpeppers:60,mushrooms:50,onions:50,garlic:5,oil:10,herbs:.1},
["Brown the chicken pieces in oil.","Add onion, peppers, mushrooms, garlic and tomatoes.","Cover and simmer 40 minutes; serve with bread or rice."],
["حمّر قطع الفراخ في الزيت.","زوّد البصل والفلفل والمشروم والتوم والطماطم.","غطيها وسيبها 40 دقيقة؛ قدّمها مع عيش أو رز."],
["Faites dorer les morceaux de poulet.","Ajoutez oignon, poivrons, champignons, ail et tomates.","Couvrez et laissez mijoter 40 minutes ; servez avec du pain ou du riz."]);
W("osso-buco","Beef osso buco","أوسو بوكو باللحمة","Osso buco de bœuf","it","ld","beef",120,{beef:220,carrots:50,onions:50,tomatoes:100,flour:10,oil:10,lemons:5,herbs:.1},
["Dust the beef in flour and brown it.","Add onion, carrot, tomatoes and water.","Cover and cook slowly 1½ hours; finish with lemon zest and herbs."],
["رش دقيق على اللحمة وحمّرها.","زوّد البصل والجزر والطماطم والمية.","غطيها وسيبها على نار هادية ساعة ونص؛ وزيّنها بقشر ليمون وخضرة."],
["Farinez la viande et faites-la dorer.","Ajoutez oignon, carotte, tomates et eau.","Couvrez et cuisez doucement 1 h 30 ; finissez au zeste de citron et aux herbes."]);
W("gnocchi","Potato gnocchi in tomato sauce","نيوكي البطاطس بصوص الطماطم","Gnocchis de pommes de terre, sauce tomate","it","ld","veg",60,{potatoes:220,flour:60,tomatoes:150,garlic:4,oil:10,roumi:10},
["Boil and mash the potatoes, then knead with flour into a soft dough.","Roll into ropes, cut small pieces and boil until they float.","Serve in a garlic tomato sauce with grated cheese."],
["اسلق البطاطس واهرسها، واعجنها مع الدقيق لحد ما تبقى عجينة طرية.","افردها أصابع وقطّعها حتت صغيرة واسلقها لحد ما تطفو.","قدّمها في صوص طماطم بالتوم مع جبنة مبشورة."],
["Cuisez et écrasez les pommes de terre, puis pétrissez avec la farine.","Roulez en boudins, coupez et pochez jusqu'à ce qu'ils remontent.","Servez dans une sauce tomate à l'ail avec du fromage râpé."]);
W("pasta-e-fagioli","Pasta and bean soup","شوربة مكرونة وفاصوليا","Pasta e fagioli","it","ld","veg",50,{whitebeans:50,pasta:50,tomatoes:100,onions:40,carrots:40,garlic:4,oil:10},
["Boil soaked beans until soft.","Fry onion, carrot and garlic, add tomatoes, beans and water.","Add small pasta and cook until thick."],
["اسلق الفاصوليا المنقوعة لحد ما تطرى.","شوّح البصل والجزر والتوم، وزوّد الطماطم والفاصوليا والمية.","زوّد المكرونة الصغيرة وسيبها لحد ما تتقل."],
["Cuisez les haricots trempés.","Faites revenir oignon, carotte et ail, ajoutez tomates, haricots et eau.","Ajoutez les petites pâtes et cuisez jusqu'à épaississement."]);
W("baked-ziti","Baked pasta with cheese","مكرونة في الفرن بالجبنة","Gratin de pâtes au fromage","it","ld","dairy",45,{pasta:110,tomatoes:150,tompaste:.08,mozzarella:50,cheese:40,onions:30,oil:8},
["Boil the pasta for half the usual time.","Mix with tomato sauce and white cheese.","Top with mozzarella and bake 25 minutes."],
["اسلق المكرونة نص الوقت.","اخلطها بصوص الطماطم والجبنة البيضا.","غطيها بالموتزاريلا واخبزها 25 دقيقة."],
["Faites cuire les pâtes à moitié.","Mélangez-les à la sauce tomate et au fromage blanc.","Couvrez de mozzarella et enfournez 25 minutes."]);
W("calzone","Cheese and spinach calzone","كالزوني بالجبنة والسبانخ","Calzone fromage et épinards","it","ld","dairy",60,{flour:120,yeast:.25,spinach:80,cheese:50,mozzarella:40,oil:10},
["Make the dough and let it rise.","Fill half of each round with cooked spinach and the cheeses, then fold and seal.","Bake 20 minutes until golden."],
["اعمل العجينة وسيبها تخمر.","احشي نص كل دايرة بالسبانخ المستوية والجبن، واقفلها كويس.","اخبزها 20 دقيقة لحد ما تحمر."],
["Préparez la pâte et laissez lever.","Garnissez la moitié de chaque disque d'épinards cuits et de fromages, repliez et soudez.","Enfournez 20 minutes jusqu'à ce qu'elle soit dorée."]);
W("focaccia","Herb focaccia","فوكاتشا بالأعشاب","Focaccia aux herbes","it","bs","veg",90,{flour:100,yeast:.25,oil:20,herbs:.1,tomatoes:40},
["Mix flour, yeast, water and oil into a wet dough and let it rise 1 hour.","Spread in an oiled tray, dimple with your fingers and add tomato and herbs.","Bake 20 minutes."],
["اخلط الدقيق والخميرة والمية والزيت لحد ما تبقى عجينة طرية، وسيبها تخمر ساعة.","افردها في صينية مدهونة، واعمل فيها حفر بصوابعك وحط طماطم وخضرة.","اخبزها 20 دقيقة."],
["Mélangez farine, levure, eau et huile en une pâte humide et laissez lever 1 heure.","Étalez dans un plat huilé, creusez avec les doigts et ajoutez tomates et herbes.","Enfournez 20 minutes."]);
W("panzanella","Bread and tomato salad","سلطة العيش والطماطم","Panzanella","it","ld","veg",15,{bread:1,tomatoes:150,cucumber:80,onions:20,oil:12,vinegar:8,herbs:.1},
["Tear stale bread into pieces.","Mix with chopped tomato, cucumber and onion.","Dress with oil, vinegar and salt and rest 10 minutes."],
["قطّع العيش البايت حتت.","اخلطه مع الطماطم والخيار والبصل المقطعين.","تبّله بالزيت والخل والملح وسيبه 10 دقايق."],
["Déchirez du pain rassis.","Mélangez avec tomates, concombre et oignon coupés.","Assaisonnez d'huile, de vinaigre et de sel, et laissez reposer 10 minutes."]);
W("eggplant-parm","Eggplant parmigiana","باذنجان بارميجانا","Aubergines à la parmesane","it","ld","dairy",60,{eggplant:250,tomatoes:150,tompaste:.05,mozzarella:50,roumi:10,oil:20},
["Slice and fry or grill the eggplant.","Layer it with tomato sauce and cheese in a dish.","Bake 25 minutes."],
["قطّع الباذنجان شرايح واقليه أو اشويه.","رصه طبقات مع صوص الطماطم والجبنة في صينية.","اخبزه 25 دقيقة."],
["Tranchez et faites frire ou griller les aubergines.","Alternez avec sauce tomate et fromage dans un plat.","Enfournez 25 minutes."]);
W("tiramisu-lite","Coffee-free tiramisu cups","كاسات تيراميسو من غير قهوة","Verrines façon tiramisu sans café","it","s","dairy",20,{toast:1,cream:40,cheese:20,sugar:12,cocoa:3,milk:30},
["Whip cream with soft white cheese and sugar.","Dip small pieces of toast in milk and layer with the cream in cups.","Dust with cocoa and chill."],
["اخفق الكريمة مع الجبنة البيضا الطرية والسكر.","اغمس حتت التوست في اللبن ورصها مع الكريمة في كاسات.","رش كاكاو ودخلها التلاجة."],
["Fouettez la crème avec le fromage frais et le sucre.","Trempez des morceaux de pain de mie dans le lait et alternez avec la crème.","Saupoudrez de cacao et réfrigérez."]);
W("panna-cotta","Panna cotta with strawberries","بانا كوتا بالفراولة","Panna cotta aux fraises","it","s","dairy",20,{cream:60,milk:60,sugar:15,strawberries:50},
["Warm cream, milk and sugar with a little cornflour until it thickens.","Pour into cups and chill 3 hours.","Top with crushed strawberries."],
["سخّن الكريمة واللبن والسكر مع شوية نشا لحد ما يتقل.","صبه في كاسات ودخله التلاجة 3 ساعات.","زيّنه بالفراولة المهروسة."],
["Chauffez crème, lait et sucre avec un peu de fécule jusqu'à épaississement.","Versez en verrines et réfrigérez 3 heures.","Garnissez de fraises écrasées."]);
W("italian-omelette","Mushroom and cheese omelette","أومليت بالمشروم والجبنة","Omelette champignons et fromage","it","bd","egg",15,{eggs:3,mushrooms:60,mozzarella:25,butter:8,herbs:.05,bread:1},
["Fry sliced mushrooms in butter.","Pour in beaten eggs and cook gently.","Add cheese, fold and serve with bread."],
["شوّح المشروم الشرايح في الزبدة.","صب البيض المخفوق وسيبه على نار هادية.","حط الجبنة واقفل الأومليت وقدّمه مع عيش."],
["Faites sauter les champignons émincés au beurre.","Versez les œufs battus et cuisez doucement.","Ajoutez le fromage, pliez et servez avec du pain."]);
W("arancini","Rice balls with cheese","كور الرز بالجبنة","Arancini au fromage","it","ds","dairy",50,{rice:80,mozzarella:30,eggs:.5,bread:.5,tompaste:.03,oil:20},
["Cook the rice until sticky and let it cool.","Shape balls around a piece of mozzarella, then coat in egg and crumbs.","Fry until golden and serve with tomato sauce."],
["سوّي الرز لحد ما يبقى لزق وسيبه يبرد.","شكّله كور حوالين حتة موتزاريلا، وغطيه بالبيض والعيش المطحون.","اقليه لحد ما يحمر وقدّمه مع صوص طماطم."],
["Cuisez le riz jusqu'à ce qu'il colle et laissez refroidir.","Formez des boules autour d'un morceau de mozzarella, puis panez.","Faites frire et servez avec une sauce tomate."]);
W("polenta-veg","Creamy semolina with vegetables","سميد كريمي بالخضار","Semoule crémeuse aux légumes","it","ld","dairy",30,{semolina:70,milk:150,butter:10,roumi:15,zucchini:80,mushrooms:50,oil:8},
["Cook the semolina slowly in milk and water until thick.","Stir in butter and cheese.","Serve with fried zucchini and mushrooms on top."],
["سوّي السميد على نار هادية في اللبن والمية لحد ما يتقل.","قلّب فيه الزبدة والجبنة.","قدّمه وعليه كوسة ومشروم مشوّحين."],
["Faites cuire la semoule doucement dans lait et eau jusqu'à épaississement.","Incorporez beurre et fromage.","Servez avec courgettes et champignons poêlés."]);
W("saltimbocca","Chicken with herbs and lemon","فراخ بالأعشاب والليمون","Poulet aux herbes et au citron","it","ld","chicken",30,{chickbreast:170,butter:10,lemons:15,herbs:.2,flour:8,potatoes:150,oil:8},
["Flatten the chicken and dust it with flour and herbs.","Fry in butter until golden, then add lemon juice and a splash of water.","Serve with roast potatoes."],
["رقّق الفراخ ورش عليها دقيق وخضرة.","حمّرها في الزبدة، وزوّد عصير ليمون وشوية مية.","قدّمها مع بطاطس في الفرن."],
["Aplatissez le poulet, farinez et ajoutez les herbes.","Dorez au beurre, puis ajoutez citron et un filet d'eau.","Servez avec des pommes de terre rôties."]);
W("ribollita","Tuscan bread and bean stew","يخنة توسكانا بالعيش والفاصوليا","Ribollita","it","ld","veg",60,{whitebeans:50,cabbage:100,carrots:50,onions:40,tomatoes:100,bread:1,oil:15},
["Boil soaked beans until soft.","Cook onion, carrot, cabbage and tomatoes in oil, then add beans and water.","Add torn stale bread and simmer until thick."],
["اسلق الفاصوليا المنقوعة لحد ما تطرى.","سوّي البصل والجزر والكرنب والطماطم في الزيت، وزوّد الفاصوليا والمية.","زوّد العيش البايت المقطع وسيبها لحد ما تتقل."],
["Cuisez les haricots trempés.","Faites cuire oignon, carotte, chou et tomates dans l'huile, ajoutez haricots et eau.","Ajoutez du pain rassis et laissez épaissir."]);

/* ---------- French ---------- */
W("quiche","Spinach and cheese quiche","كيش بالسبانخ والجبنة","Quiche épinards et fromage","fr","ld","egg",60,{flour:60,butter:30,eggs:2,milk:80,spinach:80,roumi:25},
["Rub flour and butter into a dough, line a dish and bake 10 minutes.","Whisk eggs, milk and grated cheese and add cooked spinach.","Pour into the case and bake 30 minutes."],
["افرك الدقيق والزبدة واعمل عجينة، وافردها في صينية واخبزها 10 دقايق.","اخفق البيض واللبن والجبنة المبشورة وزوّد السبانخ المستوية.","صب الخليط في العجينة واخبزها 30 دقيقة."],
["Sablez farine et beurre, foncez un moule et précuisez 10 minutes.","Battez œufs, lait et fromage râpé, puis ajoutez les épinards cuits.","Versez dans le fond de tarte et enfournez 30 minutes."]);
W("ratatouille","Ratatouille","راتاتوي","Ratatouille","fr","ld","veg",60,{eggplant:100,zucchini:100,colpeppers:60,tomatoes:150,onions:50,garlic:5,oil:15,herbs:.1},
["Cut all the vegetables into cubes.","Fry onion and garlic, then add peppers, eggplant and zucchini.","Add tomatoes and herbs and simmer 35 minutes."],
["قطّع كل الخضار مكعبات.","شوّح البصل والتوم، وزوّد الفلفل والباذنجان والكوسة.","زوّد الطماطم والخضرة وسيبها 35 دقيقة."],
["Coupez tous les légumes en dés.","Faites revenir oignon et ail, puis poivrons, aubergine et courgette.","Ajoutez tomates et herbes, et laissez mijoter 35 minutes."]);
W("onion-soup","French onion soup","شوربة البصل الفرنساوي","Soupe à l'oignon","fr","ld","dairy",60,{onions:250,butter:15,flour:8,bread:1,roumi:30},
["Cook sliced onions slowly in butter for 30 minutes until brown.","Add flour and water and simmer 15 minutes.","Top with toasted bread and grated cheese and grill until it melts."],
["سوّي البصل الشرايح على نار هادية في الزبدة 30 دقيقة لحد ما يدهب.","زوّد الدقيق والمية وسيبها 15 دقيقة.","حط عليها عيش محمّص وجبنة مبشورة وشوّحها في الفرن لحد ما تسيح."],
["Faites fondre les oignons émincés au beurre 30 minutes jusqu'à ce qu'ils brunissent.","Ajoutez la farine et l'eau, et laissez mijoter 15 minutes.","Couvrez de pain grillé et de fromage râpé, et gratinez."]);
W("croque-monsieur","Cheese and beef toastie","توست بالجبنة واللحمة","Croque-monsieur au bœuf","fr","bd","dairy",20,{toast:2,roumi:30,beef:30,milk:30,butter:8,flour:4},
["Make a little white sauce with butter, flour and milk.","Fill toast with thin beef slices and cheese and spread sauce on top.","Bake or grill until golden."],
["اعمل شوية بشاميل بالزبدة والدقيق واللبن.","احشي التوست بشرايح لحمة رفيعة وجبنة، وادهن البشاميل من فوق.","اخبزه أو شوّحه لحد ما يحمر."],
["Préparez un peu de béchamel avec beurre, farine et lait.","Garnissez le pain de mie de fines tranches de bœuf et de fromage, nappez de sauce.","Faites gratiner jusqu'à ce que ce soit doré."]);
W("crepes","Sweet crêpes","كريب حلو","Crêpes sucrées","fr","bs","egg",30,{flour:60,eggs:1,milk:150,sugar:10,butter:8,honey:15},
["Whisk flour, eggs, milk and sugar into a thin batter.","Pour a thin layer into a hot buttered pan and cook both sides.","Serve with honey."],
["اخفق الدقيق والبيض واللبن والسكر لحد ما تبقى عجينة خفيفة.","صب طبقة رفيعة في طاسة سخنة مدهونة زبدة وسوّيها من الناحيتين.","قدّمها بالعسل."],
["Fouettez farine, œufs, lait et sucre en une pâte fluide.","Versez une fine couche dans une poêle beurrée et cuisez des deux côtés.","Servez avec du miel."]);
W("crepes-savoury","Chicken and mushroom crêpes","كريب بالفراخ والمشروم","Crêpes poulet et champignons","fr","ld","chicken",40,{flour:60,eggs:1,milk:150,chickbreast:100,mushrooms:60,cream:30,butter:8},
["Make thin crêpes.","Cook chicken strips and mushrooms with a little cream.","Fill and fold the crêpes and warm them in the oven."],
["اعمل كريب رفيع.","سوّي شرايح الفراخ والمشروم بشوية كريمة.","احشي الكريب واطويه وسخّنه في الفرن."],
["Préparez des crêpes fines.","Faites cuire lanières de poulet et champignons avec un peu de crème.","Garnissez, pliez et réchauffez au four."]);
W("coq-au-vin","Chicken stew with mushrooms","يخنة فراخ بالمشروم","Poulet mijoté aux champignons","fr","ld","chicken",75,{chicken:250,mushrooms:80,onions:60,carrots:50,tompaste:.05,flour:8,butter:10,herbs:.1},
["Brown the chicken in butter.","Add onions, carrots, mushrooms, tomato paste, flour and water.","Cover and simmer 50 minutes."],
["حمّر الفراخ في الزبدة.","زوّد البصل والجزر والمشروم والصلصة والدقيق والمية.","غطيها وسيبها 50 دقيقة."],
["Faites dorer le poulet au beurre.","Ajoutez oignons, carottes, champignons, concentré, farine et eau.","Couvrez et laissez mijoter 50 minutes."]);
W("boeuf-bourguignon","Beef bourguignon (halal)","بوف بورجينيون حلال","Bœuf bourguignon (halal)","fr","ld","beef",150,{beef:220,mushrooms:70,onions:60,carrots:60,tompaste:.08,flour:10,oil:10,herbs:.1},
["Brown cubes of beef in oil.","Add onions, carrots, tomato paste, flour and water instead of wine.","Simmer 2 hours, adding the mushrooms for the last 30 minutes."],
["حمّر مكعبات اللحمة في الزيت.","زوّد البصل والجزر والصلصة والدقيق والمية بدل النبيذ.","سيبها ساعتين على نار هادية وزوّد المشروم في آخر نص ساعة."],
["Faites dorer le bœuf en cubes.","Ajoutez oignons, carottes, concentré, farine et eau à la place du vin.","Laissez mijoter 2 heures, avec les champignons les 30 dernières minutes."]);
W("gratin-dauphinois","Potato gratin","جراتان بطاطس","Gratin dauphinois","fr","ld","dairy",70,{potatoes:250,cream:60,milk:80,garlic:3,roumi:20,butter:5},
["Slice the potatoes thinly.","Layer them in a buttered dish and pour over milk and cream with garlic.","Top with cheese and bake 50 minutes."],
["قطّع البطاطس شرايح رفيعة.","رصها في صينية مدهونة زبدة وصب عليها اللبن والكريمة بالتوم.","حط الجبنة واخبزها 50 دقيقة."],
["Émincez finement les pommes de terre.","Disposez-les dans un plat beurré et versez lait et crème à l'ail.","Parsemez de fromage et enfournez 50 minutes."]);
W("nicoise","Salade niçoise","سلطة نيسواز","Salade niçoise","fr","ld","fish",25,{tuna:.5,eggs:1,potatoes:100,greenbeans:70,tomatoes:80,lettuce:.25,oil:10,vinegar:5},
["Boil the potatoes, beans and egg.","Arrange with lettuce, tomato and tuna.","Dress with oil and vinegar."],
["اسلق البطاطس والفاصوليا والبيضة.","رصهم مع الخس والطماطم والتونة.","تبّلها بالزيت والخل."],
["Faites cuire pommes de terre, haricots et œuf.","Disposez avec laitue, tomate et thon.","Assaisonnez d'huile et de vinaigre."]);
W("croque-veg","Vegetable soup with cream","شوربة خضار بالكريمة","Velouté de légumes","fr","ld","veg",35,{potatoes:100,carrots:80,zucchini:80,onions:40,cream:20,butter:8},
["Cook the vegetables in butter, then cover with water.","Simmer 20 minutes and blend until smooth.","Stir in a little cream."],
["سوّي الخضار في الزبدة وغطيها بالمية.","سيبها 20 دقيقة واضربها في الخلاط لحد ما تنعم.","قلّب فيها شوية كريمة."],
["Faites revenir les légumes au beurre, couvrez d'eau.","Laissez cuire 20 minutes et mixez finement.","Ajoutez un peu de crème."]);
W("pot-au-feu","Beef and vegetable pot","حلة لحمة بالخضار","Pot-au-feu","fr","ld","beef",150,{beef:200,carrots:80,potatoes:120,cabbage:80,onions:50,herbs:.1},
["Cover the beef with water and simmer 1½ hours.","Add carrots, onion, potatoes and cabbage.","Cook 40 minutes more and serve the broth with the meat."],
["غطّي اللحمة بالمية وسيبها ساعة ونص.","زوّد الجزر والبصل والبطاطس والكرنب.","سيبها 40 دقيقة كمان وقدّم الشوربة مع اللحمة."],
["Couvrez le bœuf d'eau et laissez frémir 1 h 30.","Ajoutez carottes, oignon, pommes de terre et chou.","Cuisez encore 40 minutes et servez le bouillon avec la viande."]);
W("fish-meuniere","Fish in lemon butter","سمك بالزبدة والليمون","Poisson meunière","fr","ld","fish",25,{tilapia:350,flour:10,butter:15,lemons:20,herbs:.1,potatoes:150},
["Dust the fish fillets in flour.","Fry in butter until golden on both sides.","Add lemon juice and herbs and serve with boiled potatoes."],
["رش دقيق على فيليه السمك.","حمّره في الزبدة من الناحيتين.","زوّد عصير ليمون وخضرة وقدّمه مع بطاطس مسلوقة."],
["Farinez les filets de poisson.","Faites-les dorer au beurre des deux côtés.","Ajoutez citron et herbes et servez avec des pommes de terre vapeur."]);
W("french-toast","French toast","فرنش توست","Pain perdu","fr","bs","egg",15,{toast:2,eggs:1,milk:60,sugar:8,butter:8,bananas:80},
["Beat egg, milk and sugar.","Soak the toast slices and fry in butter until golden.","Serve with sliced banana."],
["اخفق البيض واللبن والسكر.","اغمس شرايح التوست واقليها في الزبدة لحد ما تحمر.","قدّمها مع موز شرايح."],
["Battez œuf, lait et sucre.","Trempez le pain de mie et dorez-le au beurre.","Servez avec des rondelles de banane."]);
W("chicken-provencal","Chicken provençal","فراخ بروفنسال","Poulet à la provençale","fr","ld","chicken",60,{chicken:250,tomatoes:150,colpeppers:50,onions:40,garlic:6,oil:12,herbs:.15},
["Brown the chicken in oil.","Add onion, garlic, peppers, tomatoes and herbs.","Cover and cook 40 minutes."],
["حمّر الفراخ في الزيت.","زوّد البصل والتوم والفلفل والطماطم والخضرة.","غطيها وسيبها 40 دقيقة."],
["Dorez le poulet à l'huile.","Ajoutez oignon, ail, poivrons, tomates et herbes.","Couvrez et cuisez 40 minutes."]);
W("lentil-salad-fr","Warm lentil salad","سلطة عدس دافية","Salade tiède de lentilles","fr","ld","veg",35,{lentils:70,carrots:50,onions:30,oil:12,vinegar:8,herbs:.15},
["Boil brown lentils until just soft.","Mix with diced carrot and onion.","Dress warm with oil, vinegar and herbs."],
["اسلق العدس بجبة لحد ما يطرى من غير ما يتهرس.","اخلطه مع الجزر والبصل المكعبات.","تبّله وهو دافي بالزيت والخل والخضرة."],
["Faites cuire les lentilles brunes.","Mélangez avec carotte et oignon en dés.","Assaisonnez tiède d'huile, de vinaigre et d'herbes."]);
W("tarte-tatin","Upside-down apple tart","تارت التفاح المقلوبة","Tarte Tatin","fr","s","veg",60,{apples:120,sugar:20,butter:15,flour:40},
["Melt sugar and butter in a pan until golden.","Add apple slices and cover with a simple butter dough.","Bake 30 minutes and turn it out upside down."],
["سيّح السكر والزبدة في طاسة لحد ما يدهبوا.","حط شرايح التفاح وغطيها بعجينة زبدة بسيطة.","اخبزها 30 دقيقة واقلبها."],
["Faites caraméliser sucre et beurre.","Ajoutez les pommes et couvrez d'une pâte au beurre.","Enfournez 30 minutes et démoulez à l'envers."]);
W("chocolate-mousse","Chocolate mousse","موس الشوكولاتة","Mousse au chocolat","fr","s","egg",20,{cocoa:10,cream:50,sugar:15,eggs:.5},
["Whip the cream until thick.","Mix cocoa and sugar with the egg yolk, then fold in the cream.","Chill 2 hours before serving."],
["اخفق الكريمة لحد ما تتقل.","اخلط الكاكاو والسكر مع صفار البيض، وقلّب فيهم الكريمة براحة.","دخلها التلاجة ساعتين قبل التقديم."],
["Fouettez la crème.","Mélangez cacao, sucre et jaune d'œuf, puis incorporez la crème.","Réfrigérez 2 heures."]);
W("croissant-egg","Egg and cheese breakfast toast","توست فطار بالبيض والجبنة","Tartine œuf et fromage","fr","b","egg",10,{toast:2,eggs:2,roumi:20,butter:6,tomatoes:50},
["Fry or scramble the eggs in butter.","Toast the bread and melt cheese on top.","Add the eggs and sliced tomato."],
["اقلي أو اعمل البيض مخفوق في الزبدة.","حمّص العيش وسيّح عليه الجبنة.","حط البيض وشرايح الطماطم."],
["Faites cuire les œufs au beurre.","Grillez le pain et faites-y fondre le fromage.","Ajoutez les œufs et des tranches de tomate."]);

/* ---------- Spanish & Portuguese ---------- */
W("paella","Chicken and seafood paella","بايلا بالفراخ والسي فود","Paella poulet et fruits de mer","es","ld","fish",60,{rice:90,chicken:150,shrimp:80,colpeppers:50,peas:40,tomatoes:80,onions:40,garlic:5,oil:15,spices:2},
["Brown chicken pieces in a wide pan, then fry onion, garlic and peppers.","Add rice, tomatoes, spices and water and cook without stirring 20 minutes.","Add shrimp and peas for the last 8 minutes."],
["حمّر قطع الفراخ في طاسة واسعة، وبعدين شوّح البصل والتوم والفلفل.","زوّد الرز والطماطم والتوابل والمية وسيبه 20 دقيقة من غير تقليب.","زوّد الجمبري والبسلة في آخر 8 دقايق."],
["Faites dorer le poulet dans une grande poêle, puis oignon, ail et poivrons.","Ajoutez riz, tomates, épices et eau et laissez cuire 20 minutes sans remuer.","Ajoutez crevettes et petits pois les 8 dernières minutes."]);
W("paella-veg","Vegetable paella","بايلا خضار","Paella aux légumes","es","ld","veg",50,{rice:90,colpeppers:60,greenbeans:60,peas:40,tomatoes:100,onions:40,garlic:5,oil:15,spices:2},
["Fry onion, garlic and peppers in a wide pan.","Add beans, rice, tomatoes, spices and water.","Cook 20 minutes without stirring, then add the peas."],
["شوّح البصل والتوم والفلفل في طاسة واسعة.","زوّد الفاصوليا والرز والطماطم والتوابل والمية.","سيبه 20 دقيقة من غير تقليب وبعدين زوّد البسلة."],
["Faites revenir oignon, ail et poivrons dans une grande poêle.","Ajoutez haricots, riz, tomates, épices et eau.","Cuisez 20 minutes sans remuer, puis ajoutez les petits pois."]);
W("tortilla-espanola","Spanish potato omelette","تورتيلا إسباني بالبطاطس","Tortilla espagnole","es","bld","egg",40,{eggs:3,potatoes:180,onions:50,oil:20},
["Cook thin potato and onion slices slowly in oil until soft.","Mix with beaten eggs.","Cook on low heat, flip with a plate and cook the other side."],
["سوّي شرايح البطاطس والبصل الرفيعة على نار هادية في الزيت لحد ما تطرى.","اخلطهم مع البيض المخفوق.","سيبها على نار هادية، واقلبها بطبق، وسوّي الناحية التانية."],
["Faites confire pommes de terre et oignon émincés dans l'huile.","Mélangez aux œufs battus.","Cuisez à feu doux, retournez avec une assiette et cuisez l'autre face."]);
W("gazpacho","Gazpacho","جازباتشو","Gaspacho","es","ls","veg",15,{tomatoes:250,cucumber:80,colpeppers:40,garlic:3,bread:.5,oil:12,vinegar:8},
["Blend tomatoes, cucumber, pepper, garlic and bread.","Add oil, vinegar and salt and blend again.","Chill well and serve cold."],
["اضرب الطماطم والخيار والفلفل والتوم والعيش في الخلاط.","زوّد الزيت والخل والملح واضربهم تاني.","دخلها التلاجة وقدّمها ساقعة."],
["Mixez tomates, concombre, poivron, ail et pain.","Ajoutez huile, vinaigre et sel, puis mixez à nouveau.","Servez bien frais."]);
W("patatas-bravas","Patatas bravas","باتاتاس برافاس","Patatas bravas","es","ds","veg",40,{potatoes:250,tompaste:.08,hotpepper:10,garlic:3,oil:25,spices:2},
["Cut potatoes into cubes and roast or fry until crisp.","Cook tomato paste with garlic, chili and paprika into a spicy sauce.","Pour the sauce over the potatoes."],
["قطّع البطاطس مكعبات واشويها أو اقليها لحد ما تقرمش.","سوّي الصلصة مع التوم والفلفل الحامي والبابريكا لحد ما تبقى صوص حراق.","صب الصوص على البطاطس."],
["Coupez les pommes de terre en dés et faites-les rôtir ou frire.","Cuisez le concentré avec ail, piment et paprika en sauce épicée.","Nappez les pommes de terre de sauce."]);
W("gambas-ajillo","Garlic shrimp","جمبري بالتوم","Gambas al ajillo","es","ld","fish",15,{shrimp:180,garlic:10,oil:20,hotpepper:5,herbs:.1,bread:1},
["Warm plenty of oil with sliced garlic and chili.","Add the shrimp and cook 3–4 minutes.","Finish with herbs and serve with bread for the oil."],
["سخّن زيت كتير مع التوم الشرايح والفلفل الحامي.","زوّد الجمبري وسيبه 3 لـ4 دقايق.","زيّنه بالخضرة وقدّمه مع عيش تغمسه في الزيت."],
["Chauffez beaucoup d'huile avec ail émincé et piment.","Ajoutez les crevettes 3 à 4 minutes.","Parsemez d'herbes et servez avec du pain."]);
W("albondigas","Spanish meatballs in tomato sauce","كفتة إسباني بصوص الطماطم","Albóndigas","es","ld","beef",45,{mince:140,bread:.3,eggs:.3,onions:40,garlic:4,tomatoes:150,oil:10,spices:2,rice:70},
["Mix mince, soaked bread, egg, garlic and spices and roll into balls.","Brown the meatballs, then simmer in tomato sauce 20 minutes.","Serve with rice."],
["اخلط اللحمة المفرومة والعيش المنقوع والبيض والتوم والتوابل واعملها كور.","حمّر الكور، وسيبها في صوص الطماطم 20 دقيقة.","قدّمها مع رز."],
["Mélangez viande hachée, pain trempé, œuf, ail et épices, et formez des boulettes.","Dorez-les puis laissez mijoter 20 minutes dans la sauce tomate.","Servez avec du riz."]);
W("pisto","Pisto with fried egg","بيستو بالبيضة المقلية","Pisto et œuf au plat","es","bld","egg",35,{zucchini:100,colpeppers:60,tomatoes:150,onions:50,eggs:1,oil:15,bread:1},
["Cook onion and pepper in oil, then add zucchini.","Add tomatoes and cook 20 minutes until thick.","Top with a fried egg and serve with bread."],
["سوّي البصل والفلفل في الزيت، وزوّد الكوسة.","زوّد الطماطم وسيبها 20 دقيقة لحد ما تتقل.","حط عليها بيضة مقلية وقدّمها مع عيش."],
["Faites revenir oignon et poivron, puis ajoutez la courgette.","Ajoutez les tomates et cuisez 20 minutes.","Servez avec un œuf au plat et du pain."]);
W("spanish-chickpea-stew","Chickpea and spinach stew","يخنة حمص بالسبانخ","Pois chiches aux épinards","es","ld","veg",30,{chickpeas:70,spinach:150,garlic:5,bread:.3,oil:15,spices:2,vinegar:5},
["Boil soaked chickpeas until soft.","Fry garlic and bread, crush them with spices and vinegar.","Simmer the chickpeas and spinach with the garlic paste 10 minutes."],
["اسلق الحمص المنقوع لحد ما يطرى.","حمّر التوم والعيش، واهرسهم مع التوابل والخل.","سيب الحمص والسبانخ مع خليط التوم 10 دقايق."],
["Cuisez les pois chiches trempés.","Faites frire ail et pain, écrasez-les avec épices et vinaigre.","Mijotez pois chiches et épinards avec cette pâte 10 minutes."]);
W("churros","Churros with chocolate","تشوروز بالشوكولاتة","Churros au chocolat","es","s","veg",30,{flour:50,sugar:15,oil:25,cocoa:5,milk:80},
["Mix flour with boiling water into a stiff dough.","Pipe strips into hot oil and fry, then roll in sugar.","Serve with a hot cocoa and milk dip."],
["اخلط الدقيق مع مية مغلية لحد ما تبقى عجينة ناشفة.","اعصرها أصابع في زيت سخن واقليها، وبعدين لفها في السكر.","قدّمها مع صوص كاكاو باللبن سخن."],
["Mélangez farine et eau bouillante en pâte ferme.","Pochez des bandes dans l'huile chaude, puis roulez dans le sucre.","Servez avec un chocolat chaud au lait."]);
W("pan-tomate","Bread with tomato","عيش بالطماطم","Pan con tomate","es","bs","veg",10,{bread:1,tomatoes:100,garlic:2,oil:10},
["Toast the bread.","Rub with garlic and grated tomato.","Drizzle with oil and salt."],
["حمّص العيش.","افركه بالتوم والطماطم المبشورة.","رش زيت وملح."],
["Grillez le pain.","Frottez d'ail et de tomate râpée.","Arrosez d'huile et salez."]);
W("caldo-verde","Portuguese potato and greens soup","شوربة بطاطس وخضرة برتغالي","Caldo verde","pt","ld","veg",35,{potatoes:200,cabbage:80,onions:40,garlic:4,oil:12},
["Boil potatoes, onion and garlic until soft, then mash into the water.","Add finely shredded cabbage.","Cook 5 minutes and finish with oil."],
["اسلق البطاطس والبصل والتوم لحد ما يطروا، واهرسهم في المية.","زوّد الكرنب المقطع رفيع.","سيبها 5 دقايق وزوّد شوية زيت."],
["Cuisez pommes de terre, oignon et ail, puis écrasez-les dans l'eau.","Ajoutez le chou finement émincé.","Cuisez 5 minutes et finissez à l'huile."]);
W("piri-piri","Piri piri chicken","فراخ بيري بيري","Poulet piri-piri","pt","ld","chicken",60,{chicken:280,hotpepper:20,garlic:6,lemons:20,oil:15,spices:2,potatoes:150},
["Blend chili, garlic, lemon, oil and paprika.","Rub over the chicken and leave 30 minutes.","Roast or grill 40 minutes and serve with potatoes."],
["اضرب الفلفل الحامي والتوم والليمون والزيت والبابريكا.","ادهن بيهم الفراخ وسيبها 30 دقيقة.","اشويها 40 دقيقة وقدّمها مع بطاطس."],
["Mixez piment, ail, citron, huile et paprika.","Frottez le poulet et laissez mariner 30 minutes.","Rôtissez 40 minutes et servez avec des pommes de terre."]);
W("bacalhau","Fish with potatoes and eggs","سمك بالبطاطس والبيض","Poisson aux pommes de terre et œufs","pt","ld","fish",45,{tilapia:350,potatoes:180,onions:60,eggs:1,oil:20,herbs:.1},
["Fry onions slowly in oil and add flaked cooked fish.","Mix with thin fried potato sticks.","Stir in beaten egg until just set and add herbs."],
["شوّح البصل على نار هادية في الزيت وزوّد السمك المسلوق المفتت.","اخلطه مع أصابع بطاطس رفيعة مقلية.","قلّب فيه البيض المخفوق لحد ما يتماسك وزوّد الخضرة."],
["Faites fondre les oignons et ajoutez le poisson cuit émietté.","Mélangez avec des allumettes de pommes de terre frites.","Liez avec l'œuf battu et ajoutez les herbes."]);
W("pasteis-nata","Custard tarts","تارت الكاسترد","Pastéis de nata","pt","s","egg",45,{flour:30,butter:15,milk:80,eggs:.5,sugar:15},
["Line small tins with thin buttery dough.","Cook milk, egg yolk, sugar and a little flour into a custard.","Fill the tins and bake very hot 15 minutes."],
["افرد عجينة زبدة رفيعة في قوالب صغيرة.","سوّي اللبن وصفار البيض والسكر وشوية دقيق لحد ما يبقى كاسترد.","املى القوالب واخبزها في فرن سخن جدًا 15 دقيقة."],
["Foncez de petits moules de pâte au beurre.","Cuisez lait, jaune, sucre et un peu de farine en crème.","Remplissez et enfournez très chaud 15 minutes."]);

/* ---------- Greek ---------- */
W("greek-salad","Greek salad","سلطة يوناني","Salade grecque","gr","lds","dairy",10,{tomatoes:150,cucumber:100,onions:25,colpeppers:40,cheese:60,oil:12,herbs:.05},
["Cut tomato, cucumber, pepper and onion into chunks.","Add pieces of white cheese.","Dress with oil, salt and dried herbs."],
["قطّع الطماطم والخيار والفلفل والبصل حتت كبيرة.","زوّد حتت جبنة بيضا.","تبّلها بالزيت والملح والأعشاب الناشفة."],
["Coupez tomate, concombre, poivron et oignon en morceaux.","Ajoutez des morceaux de fromage blanc.","Assaisonnez d'huile, de sel et d'herbes séchées."]);
W("moussaka","Moussaka","مسقعة يوناني","Moussaka","gr","ld","beef",90,{eggplant:200,mince:110,tomatoes:120,onions:40,milk:100,flour:10,butter:10,roumi:15,spices:2},
["Fry eggplant slices and cook the mince with onion, tomato and cinnamon.","Layer eggplant and meat in a dish.","Cover with white sauce and cheese and bake 40 minutes."],
["اقلي شرايح الباذنجان وسوّي اللحمة المفرومة بالبصل والطماطم والقرفة.","رص الباذنجان واللحمة طبقات في صينية.","غطيها بالبشاميل والجبنة واخبزها 40 دقيقة."],
["Faites frire l'aubergine et cuisez la viande avec oignon, tomate et cannelle.","Alternez aubergine et viande dans un plat.","Couvrez de béchamel et de fromage, enfournez 40 minutes."]);
W("souvlaki","Chicken souvlaki with tzatziki","سوفلاكي فراخ بالتزاتزيكي","Souvlaki de poulet et tzatziki","gr","ld","chicken",40,{chickbreast:170,lemons:15,garlic:5,oil:10,yogurt:1,cucumber:50,bread:1,tomatoes:50},
["Marinate chicken cubes in lemon, garlic, oil and oregano.","Thread on skewers and grill 12 minutes.","Serve in bread with yogurt-cucumber sauce and tomato."],
["تبّل مكعبات الفراخ بالليمون والتوم والزيت والزعتر.","اشبكها في أسياخ واشويها 12 دقيقة.","قدّمها في عيش مع صوص الزبادي بالخيار والطماطم."],
["Marinez le poulet en dés dans citron, ail, huile et origan.","Enfilez sur des brochettes et grillez 12 minutes.","Servez dans du pain avec sauce yaourt-concombre et tomate."]);
W("spanakopita","Spinach and cheese pie","فطيرة السبانخ والجبنة","Spanakopita","gr","lds","dairy",60,{flour:70,spinach:150,cheese:60,eggs:.5,onions:30,oil:20},
["Cook spinach and onion and mix with cheese and egg.","Layer thin dough sheets brushed with oil, add the filling and cover.","Bake 35 minutes until crisp."],
["سوّي السبانخ والبصل واخلطهم مع الجبنة والبيض.","رص رقايق عجين رفيعة مدهونة زيت، وحط الحشو وغطيه.","اخبزها 35 دقيقة لحد ما تقرمش."],
["Faites cuire épinards et oignon, mélangez au fromage et à l'œuf.","Superposez des feuilles de pâte huilées, garnissez et couvrez.","Enfournez 35 minutes jusqu'à ce que ce soit croustillant."]);
W("fasolada","Greek bean soup","شوربة فاصوليا يوناني","Fasolada","gr","ld","veg",70,{whitebeans:80,tomatoes:100,carrots:60,onions:50,oil:15,herbs:.1},
["Soak the beans overnight.","Simmer with onion, carrot, tomato and water 1 hour.","Finish with oil and herbs."],
["انقع الفاصوليا من بالليل.","سيبها تغلي مع البصل والجزر والطماطم والمية ساعة.","زوّد الزيت والخضرة في الآخر."],
["Faites tremper les haricots la veille.","Mijotez avec oignon, carotte, tomate et eau 1 heure.","Finissez à l'huile et aux herbes."]);
W("gemista","Stuffed tomatoes and peppers","طماطم وفلفل محشي يوناني","Gemista","gr","ld","veg",75,{tomatoes:200,colpeppers:120,rice:60,onions:40,herbs:.2,oil:20,potatoes:80},
["Hollow out the tomatoes and peppers and keep the tomato flesh.","Mix rice with chopped flesh, onion, herbs and oil and fill them.","Bake with potato wedges 50 minutes."],
["فضّي الطماطم والفلفل واحتفظ بلب الطماطم.","اخلط الرز مع اللب والبصل والخضرة والزيت واحشيهم.","اخبزهم مع بطاطس مقطعة 50 دقيقة."],
["Évidez tomates et poivrons en gardant la chair.","Mélangez riz, chair hachée, oignon, herbes et huile, puis farcissez.","Enfournez avec des quartiers de pommes de terre 50 minutes."]);
W("greek-lemon-soup","Lemon chicken soup","شوربة فراخ بالليمون","Soupe avgolemono","gr","ld","chicken",45,{chicken:150,rice:40,eggs:1,lemons:25,onions:30},
["Boil the chicken with onion to make a broth, then shred the meat.","Cook the rice in the broth.","Whisk egg with lemon, add hot broth slowly, then stir it back in."],
["اسلق الفراخ مع البصل واعمل شوربة، وقطّع اللحم.","سوّي الرز في الشوربة.","اخفق البيض بالليمون، وزوّد عليه شوربة سخنة براحة، ورجّعه للحلة."],
["Cuisez le poulet avec l'oignon pour le bouillon, puis effilochez.","Cuisez le riz dans le bouillon.","Battez œuf et citron, tempérez avec le bouillon, puis remettez dans la casserole."]);
W("greek-yogurt-honey","Yogurt with honey and nuts","زبادي بالعسل والمكسرات","Yaourt au miel et aux noix","gr","bs","dairy",5,{yogurt:2,honey:15,nuts:10},
["Spoon the yogurt into a bowl.","Drizzle with honey.","Scatter chopped nuts on top."],
["حط الزبادي في طبق.","رش عليه عسل.","زيّنه بالمكسرات المجروشة."],
["Versez le yaourt dans un bol.","Arrosez de miel.","Parsemez de noix concassées."]);
W("kleftiko","Slow-baked lamb with potatoes","ضاني في الفرن بالبطاطس","Agneau kleftiko","gr","ld","beef",150,{lamb:250,potatoes:180,lemons:15,garlic:6,onions:40,oil:12,herbs:.1},
["Rub the lamb with garlic, lemon, oil and oregano.","Put it in a dish with potatoes and onion, and cover tightly.","Bake slowly 2 hours."],
["ادهن الضاني بالتوم والليمون والزيت والزعتر.","حطه في صينية مع البطاطس والبصل، وغطيه كويس.","اخبزه على نار هادية ساعتين."],
["Frottez l'agneau d'ail, citron, huile et origan.","Placez-le avec pommes de terre et oignon, couvrez bien.","Cuisez au four doux 2 heures."]);
W("greek-baked-fish","Baked fish with tomatoes","سمك في الفرن بالطماطم","Poisson au four à la tomate","gr","ld","fish",45,{tilapia:400,tomatoes:150,onions:50,garlic:5,oil:15,herbs:.15,potatoes:120},
["Put the fish in a dish with sliced potatoes.","Cover with tomato, onion, garlic, herbs and oil.","Bake 35 minutes."],
["حط السمك في صينية مع بطاطس شرايح.","غطيه بالطماطم والبصل والتوم والخضرة والزيت.","اخبزه 35 دقيقة."],
["Placez le poisson dans un plat avec des pommes de terre en tranches.","Couvrez de tomate, oignon, ail, herbes et huile.","Enfournez 35 minutes."]);
W("tzatziki-plate","Tzatziki with bread and vegetables","تزاتزيكي بالعيش والخضار","Tzatziki, pain et crudités","gr","s","dairy",10,{yogurt:1.5,cucumber:60,garlic:2,carrots:50,bread:.5,oil:5},
["Grate the cucumber and squeeze out the water.","Mix with yogurt, garlic, oil and salt.","Serve with bread and carrot sticks."],
["ابشر الخيار واعصره من المية.","اخلطه مع الزبادي والتوم والزيت والملح.","قدّمه مع عيش وأصابع جزر."],
["Râpez le concombre et pressez-le.","Mélangez avec yaourt, ail, huile et sel.","Servez avec pain et bâtonnets de carotte."]);
W("pastitsio","Pastitsio","باستيتسيو","Pastitsio","gr","ld","beef",80,{pasta:100,mince:110,tomatoes:100,onions:40,milk:120,flour:10,butter:10,roumi:15,spices:2},
["Boil the pasta and cook the mince with onion, tomato and cinnamon.","Layer pasta and meat in a dish.","Pour white sauce over, add cheese and bake 35 minutes."],
["اسلق المكرونة وسوّي اللحمة المفرومة بالبصل والطماطم والقرفة.","رص المكرونة واللحمة طبقات في صينية.","صب البشاميل وحط الجبنة واخبزها 35 دقيقة."],
["Cuisez les pâtes et la viande avec oignon, tomate et cannelle.","Alternez pâtes et viande dans un plat.","Nappez de béchamel, ajoutez le fromage et enfournez 35 minutes."]);
/* ---------- Indian ---------- */
W("butter-chicken","Butter chicken","فراخ بالزبدة الهندي","Poulet au beurre","in","ld","chicken",50,{chickbreast:170,yogurt:.5,tompaste:.1,butter:15,cream:40,garlic:5,ginger:8,spices:4,rice:80},
["Marinate chicken in yogurt and spices, then fry until browned.","Cook butter, garlic, ginger and tomato paste, then add cream.","Simmer the chicken in the sauce 10 minutes and serve with rice."],
["تبّل الفراخ بالزبادي والتوابل وحمّرها.","سوّي الزبدة والتوم والجنزبيل والصلصة، وزوّد الكريمة.","سيب الفراخ في الصوص 10 دقايق وقدّمها مع رز."],
["Marinez le poulet au yaourt et aux épices, puis dorez-le.","Faites cuire beurre, ail, gingembre et concentré, ajoutez la crème.","Mijotez le poulet 10 minutes dans la sauce et servez avec du riz."]);
W("chicken-tikka","Chicken tikka masala","فراخ تكا ماسالا","Poulet tikka masala","in","ld","chicken",50,{chickbreast:170,yogurt:.5,tomatoes:150,onions:50,cream:30,garlic:5,ginger:8,oil:12,spices:5,rice:80},
["Marinate chicken in yogurt and spices and grill until charred.","Cook onion, garlic, ginger, spices and tomatoes into a thick sauce, then add cream.","Add the chicken, simmer 10 minutes and serve with rice."],
["تبّل الفراخ بالزبادي والتوابل واشويها.","سوّي البصل والتوم والجنزبيل والتوابل والطماطم لحد ما يتقل، وزوّد الكريمة.","زوّد الفراخ وسيبها 10 دقايق وقدّمها مع رز."],
["Marinez le poulet au yaourt et aux épices et grillez-le.","Cuisez oignon, ail, gingembre, épices et tomates en sauce épaisse, ajoutez la crème.","Ajoutez le poulet, mijotez 10 minutes, servez avec du riz."]);
W("chicken-curry","Home-style chicken curry","كاري فراخ بيتي","Curry de poulet maison","in","ld","chicken",50,{chicken:250,onions:80,tomatoes:120,garlic:6,ginger:8,oil:15,spices:5,rice:80},
["Fry onions until deep golden, then add garlic, ginger and spices.","Add tomatoes and chicken and stir well.","Add a little water, cover and cook 35 minutes; serve with rice."],
["حمّر البصل كويس، وزوّد التوم والجنزبيل والتوابل.","زوّد الطماطم والفراخ وقلّب كويس.","زوّد شوية مية وغطيها 35 دقيقة؛ وقدّمها مع رز."],
["Dorez bien les oignons, puis ajoutez ail, gingembre et épices.","Ajoutez tomates et poulet, et mélangez.","Ajoutez un peu d'eau, couvrez 35 minutes ; servez avec du riz."]);
W("chicken-biryani","Chicken biryani","برياني فراخ","Biryani au poulet","in","ld","chicken",75,{chicken:250,rice:90,yogurt:.5,onions:80,tomatoes:60,garlic:5,ginger:6,oil:20,spices:5,herbs:.2},
["Marinate chicken in yogurt and spices; fry sliced onions until crisp.","Cook the chicken with tomatoes until almost done; boil the rice halfway.","Layer rice over chicken with fried onions and herbs, cover and steam 25 minutes."],
["تبّل الفراخ بالزبادي والتوابل؛ وحمّر البصل الشرايح لحد ما يقرمش.","سوّي الفراخ مع الطماطم لحد ما قربت تستوي؛ واسلق الرز لنصه.","رص الرز على الفراخ مع البصل المحمر والخضرة، وغطيها على البخار 25 دقيقة."],
["Marinez le poulet au yaourt et aux épices ; faites frire les oignons émincés.","Cuisez le poulet avec les tomates ; précuisez le riz à moitié.","Superposez le riz sur le poulet avec oignons frits et herbes, couvrez et cuisez à l'étuvée 25 minutes."]);
W("lamb-biryani","Lamb biryani","برياني ضاني","Biryani d'agneau","in","ld","beef",100,{lamb:200,rice:90,yogurt:.5,onions:80,garlic:5,ginger:6,oil:20,spices:5,herbs:.2},
["Marinate lamb in yogurt and spices and cook slowly 45 minutes.","Boil the rice halfway and fry onions until crisp.","Layer rice over the lamb with onions and herbs, cover and steam 25 minutes."],
["تبّل الضاني بالزبادي والتوابل وسوّيه على نار هادية 45 دقيقة.","اسلق الرز لنصه وحمّر البصل لحد ما يقرمش.","رص الرز على الضاني مع البصل والخضرة، وغطيه على البخار 25 دقيقة."],
["Marinez l'agneau et cuisez-le doucement 45 minutes.","Précuisez le riz et faites frire les oignons.","Superposez riz, oignons et herbes sur l'agneau, couvrez et cuisez à l'étuvée 25 minutes."]);
W("dal-tadka","Dal tadka","دال تادكا","Dal tadka","in","ld","veg",35,{lentils:80,tomatoes:80,onions:40,garlic:5,ginger:5,oil:12,spices:4,rice:70},
["Boil yellow lentils with turmeric until soft.","Fry cumin, garlic, onion and tomato in oil.","Pour the hot spiced oil over the dal and serve with rice."],
["اسلق العدس الأصفر بالكركم لحد ما يستوي.","شوّح الكمون والتوم والبصل والطماطم في الزيت.","صب الزيت المتبّل السخن على العدس وقدّمه مع رز."],
["Cuisez les lentilles jaunes au curcuma.","Faites revenir cumin, ail, oignon et tomate dans l'huile.","Versez cette huile épicée sur le dal et servez avec du riz."]);
W("chana-masala","Chana masala","تشانا ماسالا","Chana masala","in","ld","veg",40,{chickpeas:80,onions:60,tomatoes:120,garlic:5,ginger:6,oil:12,spices:5,bread:1},
["Boil soaked chickpeas until soft.","Fry onion, garlic, ginger and spices, then add tomatoes.","Add the chickpeas and simmer 15 minutes; serve with bread."],
["اسلق الحمص المنقوع لحد ما يطرى.","شوّح البصل والتوم والجنزبيل والتوابل، وزوّد الطماطم.","زوّد الحمص وسيبه 15 دقيقة؛ وقدّمه مع عيش."],
["Cuisez les pois chiches trempés.","Faites revenir oignon, ail, gingembre et épices, ajoutez les tomates.","Ajoutez les pois chiches 15 minutes ; servez avec du pain."]);
W("aloo-gobi","Potato and cauliflower curry","كاري بطاطس وقرنبيط","Aloo gobi","in","ld","veg",35,{potatoes:150,cauliflower:150,onions:40,tomatoes:60,garlic:4,ginger:5,oil:15,spices:4},
["Fry onion, garlic and ginger with spices.","Add potato cubes and cauliflower pieces and stir to coat.","Add tomatoes, cover and cook 20 minutes."],
["شوّح البصل والتوم والجنزبيل مع التوابل.","زوّد مكعبات البطاطس وحتت القرنبيط وقلّب.","زوّد الطماطم وغطيها 20 دقيقة."],
["Faites revenir oignon, ail et gingembre avec les épices.","Ajoutez pommes de terre et chou-fleur et enrobez-les.","Ajoutez les tomates, couvrez et cuisez 20 minutes."]);
W("palak-paneer","Spinach with cheese cubes","سبانخ بمكعبات الجبنة","Palak paneer","in","ld","dairy",35,{spinach:200,cheese:80,onions:40,garlic:5,ginger:5,cream:20,oil:12,spices:3,bread:1},
["Boil the spinach briefly and blend it.","Fry onion, garlic, ginger and spices, add the spinach and cream.","Add cubes of white cheese, warm through and serve with bread."],
["اسلق السبانخ شوية واضربها في الخلاط.","شوّح البصل والتوم والجنزبيل والتوابل، وزوّد السبانخ والكريمة.","زوّد مكعبات الجبنة البيضا وسخّنها وقدّمها مع عيش."],
["Blanchissez et mixez les épinards.","Faites revenir oignon, ail, gingembre et épices, ajoutez épinards et crème.","Ajoutez des cubes de fromage, réchauffez et servez avec du pain."]);
W("rajma","Red bean curry","كاري فاصوليا","Rajma","in","ld","veg",50,{whitebeans:80,onions:50,tomatoes:120,garlic:5,ginger:5,oil:12,spices:4,rice:70},
["Boil soaked beans until soft.","Fry onion, garlic, ginger and spices, then add tomatoes.","Simmer the beans in the sauce 20 minutes and serve with rice."],
["اسلق الفاصوليا المنقوعة لحد ما تطرى.","شوّح البصل والتوم والجنزبيل والتوابل، وزوّد الطماطم.","سيب الفاصوليا في الصوص 20 دقيقة وقدّمها مع رز."],
["Cuisez les haricots trempés.","Faites revenir oignon, ail, gingembre et épices, puis les tomates.","Mijotez les haricots 20 minutes dans la sauce, servez avec du riz."]);
W("keema-matar","Minced beef with peas","كيما باللحمة المفرومة والبسلة","Keema matar","in","ld","beef",40,{mince:140,peas:80,onions:50,tomatoes:80,garlic:5,ginger:5,oil:10,spices:4,bread:1},
["Fry onion, garlic and ginger, then brown the mince.","Add spices, tomatoes and peas.","Cook 20 minutes and serve with bread."],
["شوّح البصل والتوم والجنزبيل، وحمّر اللحمة المفرومة.","زوّد التوابل والطماطم والبسلة.","سيبها 20 دقيقة وقدّمها مع عيش."],
["Faites revenir oignon, ail et gingembre, puis dorez la viande.","Ajoutez épices, tomates et petits pois.","Cuisez 20 minutes et servez avec du pain."]);
W("rogan-josh","Lamb rogan josh","ضاني روجان جوش","Rogan josh d'agneau","in","ld","beef",100,{lamb:200,yogurt:.5,onions:60,tomatoes:80,garlic:5,ginger:6,oil:15,spices:5,rice:80},
["Brown the lamb in oil.","Add onion, garlic, ginger, spices, yogurt and tomatoes.","Cover and cook slowly 1 hour; serve with rice."],
["حمّر الضاني في الزيت.","زوّد البصل والتوم والجنزبيل والتوابل والزبادي والطماطم.","غطيه وسيبه على نار هادية ساعة؛ وقدّمه مع رز."],
["Dorez l'agneau.","Ajoutez oignon, ail, gingembre, épices, yaourt et tomates.","Couvrez et cuisez doucement 1 heure ; servez avec du riz."]);
W("fish-curry-in","Kerala fish curry","كاري سمك كيرالا","Curry de poisson du Kerala","in","ld","fish",35,{tilapia:350,coconut:.3,tomatoes:80,onions:40,garlic:4,ginger:5,oil:10,spices:4,rice:80},
["Fry onion, garlic, ginger and spices.","Add tomatoes and coconut milk and simmer 5 minutes.","Add fish pieces, cook 10 minutes and serve with rice."],
["شوّح البصل والتوم والجنزبيل والتوابل.","زوّد الطماطم ولبن جوز الهند وسيبه 5 دقايق.","زوّد حتت السمك 10 دقايق وقدّمه مع رز."],
["Faites revenir oignon, ail, gingembre et épices.","Ajoutez tomates et lait de coco, mijotez 5 minutes.","Ajoutez le poisson 10 minutes et servez avec du riz."]);
W("prawn-masala","Shrimp masala","جمبري ماسالا","Crevettes masala","in","ld","fish",30,{shrimp:170,onions:60,tomatoes:120,garlic:5,ginger:5,oil:12,spices:4,rice:80},
["Fry onion, garlic, ginger and spices until fragrant.","Add tomatoes and cook into a thick sauce.","Add the shrimp for 5 minutes and serve with rice."],
["شوّح البصل والتوم والجنزبيل والتوابل لحد ما ريحتهم تطلع.","زوّد الطماطم وسيبها لحد ما تتقل.","زوّد الجمبري 5 دقايق وقدّمه مع رز."],
["Faites revenir oignon, ail, gingembre et épices.","Ajoutez les tomates et réduisez en sauce épaisse.","Ajoutez les crevettes 5 minutes, servez avec du riz."]);
W("egg-curry","Egg curry","كاري بيض","Curry d'œufs","in","ld","egg",30,{eggs:3,onions:60,tomatoes:120,garlic:4,ginger:5,oil:12,spices:4,rice:70},
["Boil and peel the eggs.","Make a sauce with onion, garlic, ginger, spices and tomatoes.","Add the eggs, simmer 8 minutes and serve with rice."],
["اسلق البيض وقشّره.","اعمل صوص بالبصل والتوم والجنزبيل والتوابل والطماطم.","زوّد البيض وسيبه 8 دقايق وقدّمه مع رز."],
["Faites durcir et écalez les œufs.","Préparez une sauce oignon, ail, gingembre, épices et tomates.","Ajoutez les œufs 8 minutes, servez avec du riz."]);
W("masala-omelette","Masala omelette","أومليت ماسالا","Omelette masala","in","bd","egg",10,{eggs:3,onions:25,tomatoes:40,hotpepper:5,herbs:.1,oil:8,bread:1},
["Beat eggs with chopped onion, tomato, chili and herbs.","Fry in oil until set on both sides.","Serve with bread."],
["اخفق البيض مع البصل والطماطم والفلفل الحامي والخضرة المفرومين.","اقليه في الزيت لحد ما يتماسك من الناحيتين.","قدّمه مع عيش."],
["Battez les œufs avec oignon, tomate, piment et herbes.","Cuisez dans l'huile des deux côtés.","Servez avec du pain."]);
W("poha","Spiced rice flakes with peas","أرز متبّل بالبسلة (بوها)","Poha aux petits pois","in","b","veg",20,{rice:60,peas:40,onions:30,potatoes:60,oil:10,spices:2,lemons:8,nuts:8},
["Cook rice until just soft and spread it out.","Fry onion, potato and spices, then add peas.","Mix in the rice, lemon juice and nuts."],
["سوّي الرز لحد ما يستوي وافرده.","شوّح البصل والبطاطس والتوابل، وزوّد البسلة.","قلّب فيهم الرز وعصير الليمون والمكسرات."],
["Cuisez le riz et étalez-le.","Faites revenir oignon, pomme de terre et épices, puis les petits pois.","Mélangez le riz, le citron et les noix."]);
W("upma","Savoury semolina with vegetables","سميد مالح بالخضار","Upma","in","b","veg",20,{semolina:70,onions:30,carrots:40,peas:30,oil:10,spices:2},
["Toast the semolina in a dry pan.","Fry onion, carrot, peas and spices in oil, then add hot water.","Stir in the semolina and cook until thick and fluffy."],
["حمّص السميد في طاسة ناشفة.","شوّح البصل والجزر والبسلة والتوابل في الزيت، وزوّد مية سخنة.","قلّب فيهم السميد لحد ما يتقل وينفش."],
["Faites griller la semoule à sec.","Faites revenir oignon, carotte, petits pois et épices, ajoutez de l'eau chaude.","Incorporez la semoule et cuisez jusqu'à épaississement."]);
W("paratha","Potato-stuffed flatbread","عيش محشي بطاطس (براتا)","Aloo paratha","in","bl","veg",40,{flour:90,potatoes:120,onions:20,oil:12,spices:2,yogurt:.5},
["Mash boiled potato with onion and spices.","Wrap it in flour dough and roll out flat.","Cook on a hot pan with a little oil and serve with yogurt."],
["اهرس البطاطس المسلوقة مع البصل والتوابل.","لفها في عجينة دقيق وافردها رفيعة.","سوّيها على طاسة سخنة بشوية زيت وقدّمها مع زبادي."],
["Écrasez la pomme de terre cuite avec oignon et épices.","Enveloppez de pâte et abaissez.","Cuisez à la poêle avec un peu d'huile ; servez avec du yaourt."]);
W("chapati-dal","Chapati with spiced lentils","شباتي بالعدس المتبّل","Chapati et lentilles épicées","in","ld","veg",40,{flour:80,lentils:60,onions:30,tomatoes:50,oil:12,spices:3},
["Knead flour and water and roll thin breads.","Cook them on a dry hot pan.","Serve with lentils cooked with onion, tomato and spices."],
["اعجن الدقيق والمية وافرد أرغفة رفيعة.","سوّيها على طاسة ناشفة سخنة.","قدّمها مع عدس مستوي بالبصل والطماطم والتوابل."],
["Pétrissez farine et eau et abaissez des galettes fines.","Cuisez-les à sec dans une poêle chaude.","Servez avec des lentilles à l'oignon, à la tomate et aux épices."]);
W("vegetable-korma","Vegetable korma","كورما خضار","Korma de légumes","in","ld","veg",40,{potatoes:100,carrots:60,peas:50,cauliflower:80,onions:50,cream:30,nuts:15,oil:12,spices:4,rice:70},
["Fry onion and spices, then add the vegetables.","Add water and cook 15 minutes.","Stir in cream and ground nuts and serve with rice."],
["شوّح البصل والتوابل، وزوّد الخضار.","زوّد مية وسيبها 15 دقيقة.","قلّب فيها الكريمة والمكسرات المطحونة وقدّمها مع رز."],
["Faites revenir oignon et épices, ajoutez les légumes.","Ajoutez de l'eau et cuisez 15 minutes.","Incorporez crème et noix moulues ; servez avec du riz."]);
W("tandoori-chicken","Oven tandoori chicken","فراخ تندوري في الفرن","Poulet tandoori au four","in","ld","chicken",60,{chicken:280,yogurt:1,lemons:10,garlic:5,ginger:5,spices:5,cucumber:50,onions:30},
["Cut slits in the chicken and rub with lemon and salt.","Cover with yogurt, garlic, ginger and tandoori spices and leave 1 hour.","Roast in a hot oven 40 minutes; serve with onion and cucumber."],
["اعمل شقوق في الفراخ وادهنها بالليمون والملح.","غطيها بالزبادي والتوم والجنزبيل وتوابل التندوري وسيبها ساعة.","اشويها في فرن سخن 40 دقيقة؛ وقدّمها مع بصل وخيار."],
["Entaillez le poulet, frottez de citron et de sel.","Enduisez de yaourt, ail, gingembre et épices tandoori, laissez 1 heure.","Rôtissez au four chaud 40 minutes ; servez avec oignon et concombre."]);
W("samosa","Vegetable samosas","سمبوسك خضار هندي","Samoussas aux légumes","in","s","veg",50,{flour:50,potatoes:100,peas:30,onions:20,oil:25,spices:2},
["Make a stiff dough with flour, oil and water.","Fill with spiced potato and peas and fold into triangles.","Fry until golden."],
["اعمل عجينة ناشفة بالدقيق والزيت والمية.","احشيها بالبطاطس والبسلة المتبّلين واطويها مثلثات.","اقليها لحد ما تحمر."],
["Préparez une pâte ferme avec farine, huile et eau.","Garnissez de pommes de terre et petits pois épicés, pliez en triangles.","Faites frire jusqu'à ce qu'ils soient dorés."]);
W("pakora","Vegetable pakoras","باكورا خضار","Pakoras de légumes","in","s","veg",25,{chickpeas:30,onions:60,spinach:40,potatoes:40,oil:20,spices:2},
["Grind the chickpeas into flour, or use plain flour.","Mix with sliced onion, spinach, potato, spices and water.","Drop spoonfuls into hot oil and fry until crisp."],
["اطحن الحمص دقيق، أو استخدم دقيق عادي.","اخلطه مع البصل والسبانخ والبطاطس الشرايح والتوابل والمية.","نزّل معالق في زيت سخن واقليها لحد ما تقرمش."],
["Moulez les pois chiches en farine, ou utilisez de la farine.","Mélangez oignon, épinards, pomme de terre émincés, épices et eau.","Faites frire des cuillerées jusqu'à ce qu'elles soient croustillantes."]);
W("raita-salad","Cucumber raita with rice","رايتا بالخيار مع رز","Raïta au concombre et riz","in","ls","dairy",10,{yogurt:1.5,cucumber:80,herbs:.1,spices:1,rice:60},
["Grate the cucumber.","Mix with yogurt, mint and roasted cumin.","Serve cold with rice or on the side."],
["ابشر الخيار.","اخلطه مع الزبادي والنعناع والكمون المحمص.","قدّمه ساقع مع رز أو جنب الأكل."],
["Râpez le concombre.","Mélangez au yaourt, à la menthe et au cumin grillé.","Servez frais avec du riz ou en accompagnement."]);
W("kheer","Rice pudding with cardamom","أرز باللبن بالهيل","Kheer à la cardamome","in","s","dairy",40,{rice:25,milk:200,sugar:20,nuts:8,spices:.5},
["Simmer rice in milk, stirring, for 30 minutes.","Add sugar and cardamom.","Top with chopped nuts and serve warm or cold."],
["سيب الرز يغلي في اللبن وانت بتقلّب 30 دقيقة.","زوّد السكر والحبهان.","زيّنه بالمكسرات وقدّمه دافي أو ساقع."],
["Mijotez le riz dans le lait 30 minutes en remuant.","Ajoutez sucre et cardamome.","Parsemez de noix et servez tiède ou froid."]);
W("mango-lassi","Mango lassi","لاسي بالمانجا","Lassi à la mangue","in","bs","dairy",5,{yogurt:1.5,mango:120,milk:80,sugar:8},
["Peel and chop the mango.","Blend with yogurt, milk and sugar.","Serve cold."],
["قشّر المانجا وقطّعها.","اضربها في الخلاط مع الزبادي واللبن والسكر.","قدّمها ساقعة."],
["Épluchez et coupez la mangue.","Mixez avec yaourt, lait et sucre.","Servez frais."]);
W("chicken-65","Crispy spiced chicken bites","قطع فراخ مقرمشة متبّلة","Bouchées de poulet épicées","in","ds","chicken",35,{chickbreast:150,yogurt:.3,flour:15,garlic:4,ginger:4,hotpepper:5,oil:25,spices:3},
["Mix chicken pieces with yogurt, garlic, ginger and spices.","Toss in flour and fry until crisp.","Finish with fried chili and serve hot."],
["اخلط حتت الفراخ مع الزبادي والتوم والجنزبيل والتوابل.","لفها في الدقيق واقليها لحد ما تقرمش.","زوّد فلفل حامي مقلي وقدّمها سخنة."],
["Mélangez le poulet avec yaourt, ail, gingembre et épices.","Farinez et faites frire.","Ajoutez du piment frit et servez chaud."]);
W("jeera-rice-dal","Cumin rice with lentils","رز بالكمون مع عدس","Riz au cumin et lentilles","in","ld","veg",35,{rice:80,lentils:50,onions:30,oil:12,spices:3,tomatoes:50},
["Fry cumin seeds in oil, add rice and water and cook.","Cook the lentils with onion, tomato and turmeric.","Serve the rice with the lentils."],
["شوّح الكمون الحب في الزيت، وزوّد الرز والمية وسوّيه.","سوّي العدس مع البصل والطماطم والكركم.","قدّم الرز مع العدس."],
["Faites revenir le cumin, ajoutez riz et eau et cuisez.","Cuisez les lentilles avec oignon, tomate et curcuma.","Servez le riz avec les lentilles."]);
W("pav-bhaji","Mashed vegetable curry with buns","باو باجي","Pav bhaji","in","ld","veg",40,{potatoes:150,cauliflower:60,peas:40,colpeppers:40,tomatoes:100,onions:40,butter:15,spices:4,toast:2},
["Boil and mash the vegetables.","Cook onion, tomatoes, butter and spices, then add the mash.","Serve hot with buttered toasted bread."],
["اسلق الخضار واهرسها.","سوّي البصل والطماطم والزبدة والتوابل، وزوّد الهريس.","قدّمها سخنة مع عيش محمّص بالزبدة."],
["Cuisez et écrasez les légumes.","Faites cuire oignon, tomates, beurre et épices, ajoutez la purée.","Servez chaud avec du pain grillé beurré."]);
W("dosa-potato","Rice pancake with spiced potato","كريب رز بالبطاطس المتبّلة","Dosa aux pommes de terre","in","bl","veg",40,{rice:50,lentils:20,potatoes:120,onions:30,oil:12,spices:2},
["Soak rice and lentils, blend into a batter and rest overnight.","Spread thin on a hot pan and cook until crisp.","Fill with spiced potato and fold."],
["انقع الرز والعدس واضربهم عجينة وسيبها للصبح.","افردها رفيعة على طاسة سخنة لحد ما تقرمش.","احشيها بالبطاطس المتبّلة واطويها."],
["Trempez riz et lentilles, mixez en pâte et laissez reposer la nuit.","Étalez finement à la poêle chaude jusqu'à ce que ce soit croustillant.","Garnissez de pommes de terre épicées et pliez."]);
W("butter-lentils","Creamy black lentils","عدس كريمي بالزبدة","Dal makhani","in","ld","veg",60,{lentils:80,whitebeans:20,tompaste:.06,butter:15,cream:25,garlic:4,ginger:4,spices:3,rice:70},
["Simmer lentils and beans until very soft.","Cook butter, garlic, ginger, tomato paste and spices.","Add the lentils and cream, simmer 15 minutes and serve with rice."],
["سيب العدس والفاصوليا يغلوا لحد ما يطروا خالص.","سوّي الزبدة والتوم والجنزبيل والصلصة والتوابل.","زوّد العدس والكريمة وسيبهم 15 دقيقة وقدّمهم مع رز."],
["Mijotez lentilles et haricots jusqu'à ce qu'ils soient très tendres.","Faites cuire beurre, ail, gingembre, concentré et épices.","Ajoutez lentilles et crème 15 minutes ; servez avec du riz."]);
W("chicken-saag","Chicken with spinach","فراخ بالسبانخ","Poulet saag","in","ld","chicken",45,{chickbreast:150,spinach:150,onions:50,tomatoes:60,garlic:5,ginger:5,oil:12,spices:4,bread:1},
["Brown the chicken with onion, garlic and ginger.","Add spices, tomatoes and chopped spinach.","Cook 20 minutes and serve with bread."],
["حمّر الفراخ مع البصل والتوم والجنزبيل.","زوّد التوابل والطماطم والسبانخ المفرومة.","سيبها 20 دقيقة وقدّمها مع عيش."],
["Dorez le poulet avec oignon, ail et gingembre.","Ajoutez épices, tomates et épinards hachés.","Cuisez 20 minutes et servez avec du pain."]);
W("nihari","Slow-cooked spiced beef","لحمة مطبوخة على مهلها بالتوابل","Nihari","in","ld","beef",180,{beef:220,onions:60,flour:10,garlic:5,ginger:6,oil:15,spices:5,bread:1,lemons:5},
["Brown beef with onion, garlic, ginger and spices.","Cover with water and cook very slowly 2½ hours.","Thicken with flour and serve with bread and lemon."],
["حمّر اللحمة مع البصل والتوم والجنزبيل والتوابل.","غطيها بالمية وسيبها على نار هادية جدًا ساعتين ونص.","تقّلها بالدقيق وقدّمها مع عيش وليمون."],
["Dorez le bœuf avec oignon, ail, gingembre et épices.","Couvrez d'eau et cuisez très doucement 2 h 30.","Liez à la farine et servez avec pain et citron."]);
W("haleem","Wheat, lentil and beef porridge","هريس قمح وعدس ولحمة","Haleem","in","ld","beef",150,{beef:120,bulgur:50,lentils:30,onions:50,garlic:4,ginger:4,oil:15,spices:4,lemons:5},
["Simmer beef, bulgur and lentils with spices until very soft.","Beat with a spoon until thick and stringy.","Top with fried onions and lemon."],
["سيب اللحمة والبرغل والعدس مع التوابل يغلوا لحد ما يطروا خالص.","اضربهم بالمعلقة لحد ما يتقلوا.","زيّنها بالبصل المحمر والليمون."],
["Mijotez bœuf, boulgour et lentilles avec les épices.","Battez jusqu'à obtenir une texture épaisse.","Garnissez d'oignons frits et de citron."]);
/* ---------- Chinese ---------- */
W("egg-fried-rice","Egg fried rice","رز مقلي بالبيض","Riz cantonais aux œufs","cn","ld","egg",20,{rice:90,eggs:2,peas:40,carrots:40,onions:20,soy:15,oil:12},
["Cook the rice and let it cool.","Scramble the eggs in a hot pan, then add vegetables.","Add the rice and soy sauce and stir-fry 5 minutes."],
["سوّي الرز وسيبه يبرد.","اخفق البيض في طاسة سخنة، وزوّد الخضار.","زوّد الرز والصويا صوص وقلّب على نار عالية 5 دقايق."],
["Cuisez le riz et laissez-le refroidir.","Brouillez les œufs à feu vif, ajoutez les légumes.","Ajoutez riz et sauce soja, sautez 5 minutes."]);
W("chicken-fried-rice","Chicken fried rice","رز مقلي بالفراخ","Riz frit au poulet","cn","ld","chicken",25,{rice:90,chickbreast:100,eggs:1,peas:30,carrots:30,soy:15,oil:12,onions:20},
["Stir-fry chicken strips until cooked.","Add egg, vegetables and cold cooked rice.","Season with soy sauce and toss on high heat."],
["قلّب شرايح الفراخ على نار عالية لحد ما تستوي.","زوّد البيض والخضار والرز المستوي البارد.","تبّل بالصويا صوص وقلّب على نار عالية."],
["Sautez des lanières de poulet.","Ajoutez œuf, légumes et riz cuit froid.","Assaisonnez de sauce soja et sautez à feu vif."]);
W("shrimp-fried-rice","Shrimp fried rice","رز مقلي بالجمبري","Riz frit aux crevettes","cn","ld","fish",25,{rice:90,shrimp:120,eggs:1,peas:30,onions:20,garlic:3,soy:15,oil:12},
["Stir-fry garlic and shrimp 3 minutes.","Add egg, peas and cold rice.","Season with soy sauce and toss."],
["قلّب التوم والجمبري 3 دقايق.","زوّد البيض والبسلة والرز البارد.","تبّل بالصويا صوص وقلّب."],
["Sautez l'ail et les crevettes 3 minutes.","Ajoutez œuf, petits pois et riz froid.","Assaisonnez de soja et mélangez."]);
W("sweet-sour-chicken","Sweet and sour chicken","فراخ سويت آند ساور","Poulet aigre-doux","cn","ld","chicken",35,{chickbreast:160,colpeppers:60,onions:40,tompaste:.06,vinegar:15,sugar:15,flour:15,oil:20,rice:80},
["Coat chicken pieces in flour and fry until crisp.","Cook peppers and onion, then add tomato paste, vinegar, sugar and water.","Toss the chicken in the sauce and serve with rice."],
["لف حتت الفراخ في الدقيق واقليها لحد ما تقرمش.","سوّي الفلفل والبصل، وزوّد الصلصة والخل والسكر والمية.","قلّب الفراخ في الصوص وقدّمها مع رز."],
["Farinez le poulet et faites-le frire.","Faites revenir poivrons et oignon, ajoutez concentré, vinaigre, sucre et eau.","Enrobez le poulet de sauce, servez avec du riz."]);
W("kung-pao","Kung pao chicken","فراخ كونغ باو","Poulet kung pao","cn","ld","chicken",25,{chickbreast:160,nuts:20,hotpepper:10,garlic:4,ginger:4,soy:20,vinegar:5,sugar:6,oil:12,rice:80},
["Stir-fry chicken cubes until golden.","Add chili, garlic and ginger, then soy, vinegar and sugar.","Toss in the nuts and serve with rice."],
["قلّب مكعبات الفراخ على نار عالية لحد ما تدهب.","زوّد الفلفل الحامي والتوم والجنزبيل، وبعدين الصويا والخل والسكر.","زوّد المكسرات وقدّمها مع رز."],
["Sautez le poulet en dés.","Ajoutez piment, ail et gingembre, puis soja, vinaigre et sucre.","Ajoutez les noix et servez avec du riz."]);
W("beef-broccoli","Beef with broccoli","لحمة بالبروكلي","Bœuf au brocoli","cn","ld","beef",25,{beef:150,broccoli:150,garlic:4,ginger:4,soy:20,sugar:4,oil:12,rice:80},
["Slice the beef thinly and stir-fry quickly.","Add broccoli, garlic and ginger and a splash of water.","Add soy sauce and sugar, toss and serve with rice."],
["قطّع اللحمة شرايح رفيعة وقلّبها بسرعة على نار عالية.","زوّد البروكلي والتوم والجنزبيل وشوية مية.","زوّد الصويا والسكر وقلّب وقدّمها مع رز."],
["Émincez finement le bœuf et saisissez-le.","Ajoutez brocoli, ail, gingembre et un peu d'eau.","Ajoutez soja et sucre, servez avec du riz."]);
W("chow-mein","Chicken chow mein","تشاو مين بالفراخ","Chow mein au poulet","cn","ld","chicken",25,{noodles:90,chickbreast:100,cabbage:80,carrots:40,onions:30,soy:20,oil:12},
["Boil the noodles and drain.","Stir-fry chicken, cabbage, carrot and onion.","Add the noodles and soy sauce and toss on high heat."],
["اسلق النودلز وصفّيها.","قلّب الفراخ والكرنب والجزر والبصل على نار عالية.","زوّد النودلز والصويا صوص وقلّب."],
["Cuisez les nouilles et égouttez.","Sautez poulet, chou, carotte et oignon.","Ajoutez nouilles et soja, sautez à feu vif."]);
W("veg-noodles","Vegetable stir-fry noodles","نودلز بالخضار","Nouilles sautées aux légumes","cn","ld","veg",20,{noodles:90,colpeppers:50,cabbage:60,carrots:40,mushrooms:40,garlic:4,soy:20,oil:12},
["Boil the noodles.","Stir-fry garlic and the sliced vegetables 4 minutes.","Add noodles and soy sauce and toss."],
["اسلق النودلز.","قلّب التوم والخضار الشرايح 4 دقايق.","زوّد النودلز والصويا وقلّب."],
["Cuisez les nouilles.","Sautez ail et légumes émincés 4 minutes.","Ajoutez nouilles et soja, mélangez."]);
W("mapo-tofu","Spicy mince and egg-tofu","مابو بالمفروم والبيض","Mapo au bœuf haché","cn","ld","beef",25,{mince:100,eggs:2,garlic:4,ginger:4,hotpepper:8,soy:15,oil:10,rice:80},
["Steam beaten eggs until set like soft tofu and cut into cubes.","Fry mince with garlic, ginger and chili, then add soy and water.","Add the egg cubes gently and serve with rice."],
["بخّر البيض المخفوق لحد ما يتماسك زي التوفو وقطّعه مكعبات.","شوّح المفروم مع التوم والجنزبيل والفلفل الحامي، وزوّد الصويا والمية.","زوّد مكعبات البيض براحة وقدّمها مع رز."],
["Cuisez les œufs battus à la vapeur comme un tofu, coupez en cubes.","Faites revenir la viande avec ail, gingembre et piment, ajoutez soja et eau.","Ajoutez délicatement les cubes d'œuf, servez avec du riz."]);
W("hot-sour-soup","Hot and sour soup","شوربة حارة وحامضة","Soupe aigre-piquante","cn","ld","chicken",25,{chickbreast:70,mushrooms:50,eggs:1,carrots:30,soy:15,vinegar:15,hotpepper:5,flour:8},
["Simmer shredded chicken, mushrooms and carrot in water.","Add soy, vinegar and chili, then thicken with flour mixed in water.","Drizzle in beaten egg and stir."],
["سيب الفراخ المقطعة والمشروم والجزر يغلوا في المية.","زوّد الصويا والخل والفلفل الحامي، وتقّلها بدقيق مدوّب في مية.","صب البيض المخفوق خيط رفيع وقلّب."],
["Mijotez poulet effiloché, champignons et carotte dans l'eau.","Ajoutez soja, vinaigre et piment, liez à la farine délayée.","Versez l'œuf battu en filet en remuant."]);
W("corn-soup","Chicken and corn soup","شوربة فراخ وذرة","Soupe poulet et maïs","cn","ld","chicken",25,{chickbreast:80,corn:.4,eggs:1,flour:8,ginger:3},
["Simmer chicken and sweet corn with ginger 15 minutes.","Thicken with flour mixed in water.","Stir in beaten egg in thin ribbons."],
["سيب الفراخ والذرة مع الجنزبيل يغلوا 15 دقيقة.","تقّلها بدقيق مدوّب في مية.","قلّب فيها البيض المخفوق خيوط رفيعة."],
["Mijotez poulet et maïs avec le gingembre 15 minutes.","Liez à la farine délayée.","Incorporez l'œuf battu en filaments."]);
W("dumplings","Beef dumplings","دامبلنج باللحمة","Raviolis chinois au bœuf","cn","ld","beef",60,{flour:80,mince:100,cabbage:60,ginger:4,garlic:3,soy:15,oil:5},
["Make a dough with flour and hot water and rest 20 minutes.","Mix mince with chopped cabbage, ginger, garlic and soy.","Fill small rounds, fold and steam or pan-fry 10 minutes."],
["اعمل عجينة بالدقيق والمية السخنة وسيبها 20 دقيقة.","اخلط المفروم مع الكرنب المفروم والجنزبيل والتوم والصويا.","احشي دواير صغيرة واطويها وبخّرها أو حمّرها 10 دقايق."],
["Préparez une pâte farine-eau chaude, laissez reposer 20 minutes.","Mélangez viande, chou haché, gingembre, ail et soja.","Garnissez de petits disques, pliez et cuisez vapeur ou poêlés 10 minutes."]);
W("spring-rolls","Vegetable spring rolls","سبرينج رولز خضار","Rouleaux de printemps aux légumes","cn","s","veg",40,{flour:40,cabbage:80,carrots:40,noodles:20,soy:8,oil:25},
["Cook shredded cabbage, carrot and soaked noodles with soy.","Roll the filling in thin flour wrappers.","Fry until crisp."],
["سوّي الكرنب والجزر المبشورين والنودلز المنقوعة بالصويا.","لف الحشو في رقايق دقيق رفيعة.","اقليها لحد ما تقرمش."],
["Faites sauter chou, carotte et nouilles trempées au soja.","Roulez la farce dans de fines feuilles de pâte.","Faites frire jusqu'à ce qu'ils soient croustillants."]);
W("orange-chicken","Orange chicken","فراخ بالبرتقال","Poulet à l'orange","cn","ld","chicken",35,{chickbreast:160,oranges:120,flour:15,soy:15,sugar:10,garlic:3,oil:20,rice:80},
["Coat chicken in flour and fry until crisp.","Boil orange juice, soy, sugar and garlic until sticky.","Toss the chicken in the sauce and serve with rice."],
["لف الفراخ في الدقيق واقليها لحد ما تقرمش.","غلّي عصير البرتقال والصويا والسكر والتوم لحد ما يبقى لزق.","قلّب الفراخ في الصوص وقدّمها مع رز."],
["Farinez le poulet et faites-le frire.","Faites réduire jus d'orange, soja, sucre et ail.","Enrobez le poulet, servez avec du riz."]);
W("steamed-fish-cn","Steamed fish with ginger","سمك على البخار بالجنزبيل","Poisson vapeur au gingembre","cn","ld","fish",25,{tilapia:400,ginger:10,onions:20,soy:15,oil:10,rice:80},
["Put the fish on a plate with sliced ginger.","Steam 12 minutes.","Pour over soy sauce and hot oil with spring onion; serve with rice."],
["حط السمك في طبق مع الجنزبيل الشرايح.","بخّره 12 دقيقة.","صب عليه صويا وزيت سخن مع البصل الأخضر؛ وقدّمه مع رز."],
["Placez le poisson sur une assiette avec du gingembre émincé.","Cuisez à la vapeur 12 minutes.","Arrosez de soja et d'huile chaude à l'oignon, servez avec du riz."]);
W("tomato-egg","Tomato and egg stir-fry","بيض بالطماطم صيني","Œufs sautés à la tomate","cn","bld","egg",15,{eggs:3,tomatoes:180,sugar:3,oil:12,rice:70},
["Scramble the eggs softly and set aside.","Cook tomato wedges with a pinch of sugar until juicy.","Fold the eggs back in and serve with rice."],
["اخفق البيض واعمله طري وشيله على جنب.","سوّي الطماطم الحتت مع رشة سكر لحد ما تعمل عصير.","رجّع البيض وقلّب وقدّمه مع رز."],
["Brouillez les œufs mollets et réservez.","Cuisez les quartiers de tomate avec une pincée de sucre.","Remettez les œufs et servez avec du riz."]);
W("garlic-greens","Garlic stir-fried greens with rice","خضار مقلية بالتوم مع رز","Légumes verts sautés à l'ail","cn","ld","veg",15,{broccoli:120,spinach:100,garlic:6,soy:10,oil:12,rice:80},
["Heat oil and fry plenty of garlic.","Add broccoli, then spinach, and stir-fry until bright.","Season with soy and serve with rice."],
["سخّن الزيت وشوّح توم كتير.","زوّد البروكلي وبعدين السبانخ وقلّب لحد ما لونهم يفتح.","تبّل بالصويا وقدّمه مع رز."],
["Chauffez l'huile et faites revenir beaucoup d'ail.","Ajoutez brocoli puis épinards et sautez.","Assaisonnez de soja, servez avec du riz."]);
W("mongolian-beef","Mongolian beef","لحمة منغولي","Bœuf mongol","cn","ld","beef",25,{beef:160,onions:50,garlic:4,ginger:4,soy:25,sugar:10,flour:8,oil:15,rice:80},
["Toss thin beef slices in flour and fry until crisp.","Cook garlic, ginger, soy and sugar into a glaze.","Add the beef and onion and toss; serve with rice."],
["لف شرايح اللحمة الرفيعة في الدقيق واقليها لحد ما تقرمش.","سوّي التوم والجنزبيل والصويا والسكر لحد ما يبقى صوص لامع.","زوّد اللحمة والبصل وقلّب؛ وقدّمها مع رز."],
["Farinez de fines tranches de bœuf et faites-les frire.","Cuisez ail, gingembre, soja et sucre en laque.","Ajoutez bœuf et oignon, servez avec du riz."]);
W("congee","Chicken rice porridge","عصيدة رز بالفراخ","Congee au poulet","cn","bl","chicken",60,{rice:50,chickbreast:70,ginger:5,onions:10,soy:5},
["Simmer rice in lots of water with ginger for 50 minutes.","Add shredded chicken.","Finish with spring onion and a little soy."],
["سيب الرز يغلي في مية كتير مع الجنزبيل 50 دقيقة.","زوّد الفراخ المقطعة.","زيّنها بالبصل الأخضر وشوية صويا."],
["Mijotez le riz dans beaucoup d'eau avec le gingembre 50 minutes.","Ajoutez le poulet effiloché.","Finissez à la ciboule et un peu de soja."]);
W("sesame-noodles","Cold sesame noodles","نودلز ساقعة بالطحينة","Nouilles froides au sésame","cn","ls","veg",15,{noodles:90,tahini:20,soy:15,vinegar:5,sugar:4,cucumber:60,garlic:2},
["Boil the noodles and rinse in cold water.","Mix tahini, soy, vinegar, sugar and garlic into a sauce.","Toss with the noodles and cucumber strips."],
["اسلق النودلز واشطفها بمية ساقعة.","اخلط الطحينة والصويا والخل والسكر والتوم.","قلّبهم مع النودلز وأصابع الخيار."],
["Cuisez les nouilles et rincez-les à l'eau froide.","Mélangez sésame, soja, vinaigre, sucre et ail.","Mélangez aux nouilles et au concombre."]);

/* ---------- Japanese ---------- */
W("chicken-teriyaki","Chicken teriyaki","فراخ ترياكي","Poulet teriyaki","jp","ld","chicken",25,{chickbreast:170,soy:25,sugar:10,ginger:4,oil:8,rice:80,broccoli:60},
["Pan-fry the chicken until golden.","Add soy, sugar, ginger and a splash of water and cook until sticky.","Slice and serve with rice and broccoli."],
["حمّر الفراخ في الطاسة.","زوّد الصويا والسكر والجنزبيل وشوية مية لحد ما الصوص يتقل.","قطّعها وقدّمها مع رز وبروكلي."],
["Dorez le poulet à la poêle.","Ajoutez soja, sucre, gingembre et un peu d'eau, faites réduire.","Tranchez et servez avec riz et brocoli."]);
W("salmon-teriyaki","Fish teriyaki","سمك ترياكي","Poisson teriyaki","jp","ld","fish",20,{tilapia:350,soy:20,sugar:8,ginger:4,oil:8,rice:80,cucumber:50},
["Pan-fry the fish fillets.","Glaze with soy, sugar and ginger.","Serve with rice and cucumber."],
["حمّر فيليه السمك في الطاسة.","لمّعه بالصويا والسكر والجنزبيل.","قدّمه مع رز وخيار."],
["Poêlez les filets de poisson.","Laquez de soja, sucre et gingembre.","Servez avec riz et concombre."]);
W("chicken-katsu","Chicken katsu curry","فراخ كاتسو بالكاري","Poulet katsu au curry","jp","ld","chicken",45,{chickbreast:160,eggs:.5,bread:.5,flour:15,potatoes:80,carrots:50,onions:40,oil:25,spices:3,rice:80},
["Coat chicken in flour, egg and crumbs and fry until crisp.","Cook onion, potato and carrot with curry powder, flour and water into a thick sauce.","Slice the chicken and serve over rice with the curry."],
["غطّي الفراخ بالدقيق والبيض والعيش المطحون واقليها.","سوّي البصل والبطاطس والجزر بالكاري والدقيق والمية لحد ما يتقل.","قطّع الفراخ وقدّمها على رز مع الكاري."],
["Panez le poulet et faites-le frire.","Cuisez oignon, pomme de terre et carotte au curry, farine et eau.","Tranchez le poulet et servez sur du riz avec le curry."]);
W("oyakodon","Chicken and egg rice bowl","طبق رز بالفراخ والبيض","Oyakodon","jp","ld","chicken",25,{chickbreast:120,eggs:2,onions:50,soy:20,sugar:6,rice:90},
["Simmer onion and chicken in soy, sugar and water 8 minutes.","Pour beaten eggs over and cover until just set.","Slide onto a bowl of rice."],
["سيب البصل والفراخ في الصويا والسكر والمية 8 دقايق.","صب البيض المخفوق وغطيه لحد ما يتماسك.","حطه على طبق رز."],
["Mijotez oignon et poulet dans soja, sucre et eau 8 minutes.","Versez les œufs battus et couvrez jusqu'à ce qu'ils prennent.","Glissez sur un bol de riz."]);
W("gyudon","Beef rice bowl","طبق رز باللحمة الياباني","Gyudon","jp","ld","beef",25,{beef:130,onions:60,soy:20,sugar:8,ginger:3,rice:90},
["Slice the beef very thinly.","Simmer onion in soy, sugar, ginger and water, then add the beef for 3 minutes.","Serve over rice."],
["قطّع اللحمة شرايح رفيعة جدًا.","سيب البصل في الصويا والسكر والجنزبيل والمية، وزوّد اللحمة 3 دقايق.","قدّمها على رز."],
["Émincez très finement le bœuf.","Mijotez l'oignon dans soja, sucre, gingembre et eau, ajoutez le bœuf 3 minutes.","Servez sur du riz."]);
W("veg-sushi","Vegetable and egg sushi rolls","سوشي خضار وبيض","Makis légumes et œuf","jp","ls","egg",50,{rice:80,vinegar:10,sugar:5,eggs:1,cucumber:50,carrots:30,soy:10},
["Cook sticky rice and season with vinegar and sugar.","Make a thin omelette and cut it into strips with cucumber and carrot.","Roll the rice around the fillings, slice and serve with soy."],
["سوّي رز لزق وتبّله بالخل والسكر.","اعمل أومليت رفيع وقطّعه أصابع مع الخيار والجزر.","لف الرز حوالين الحشو وقطّعه وقدّمه بالصويا."],
["Cuisez du riz collant, assaisonnez de vinaigre et de sucre.","Faites une fine omelette, coupez en bâtonnets avec concombre et carotte.","Roulez le riz autour, tranchez et servez avec du soja."]);
W("tuna-onigiri","Tuna rice balls","كور رز بالتونة","Onigiri au thon","jp","bs","fish",25,{rice:80,tuna:.4,mayo:10,soy:5},
["Cook sticky rice.","Mix tuna with mayonnaise.","Shape the rice into triangles around the tuna."],
["سوّي رز لزق.","اخلط التونة بالمايونيز.","شكّل الرز مثلثات حوالين التونة."],
["Cuisez du riz collant.","Mélangez le thon à la mayonnaise.","Façonnez des triangles de riz autour du thon."]);
W("miso-noodle-soup","Chicken noodle soup, Japanese style","شوربة نودلز بالفراخ ياباني","Soupe de nouilles au poulet à la japonaise","jp","ld","chicken",30,{noodles:80,chickbreast:90,eggs:1,spinach:50,soy:20,ginger:4,onions:15},
["Simmer chicken in water with ginger and soy.","Add noodles and spinach and cook 5 minutes.","Serve with a halved boiled egg and spring onion."],
["سيب الفراخ تغلي في المية مع الجنزبيل والصويا.","زوّد النودلز والسبانخ 5 دقايق.","قدّمها مع نص بيضة مسلوقة وبصل أخضر."],
["Mijotez le poulet dans l'eau avec gingembre et soja.","Ajoutez nouilles et épinards 5 minutes.","Servez avec un demi-œuf dur et de la ciboule."]);
W("yakisoba","Yakisoba","ياكيسوبا","Yakisoba","jp","ld","chicken",20,{noodles:90,chickbreast:80,cabbage:80,carrots:30,onions:30,soy:15,tompaste:.03,sugar:4,oil:12},
["Boil the noodles.","Stir-fry chicken, cabbage, carrot and onion.","Add noodles with a sauce of soy, tomato paste and sugar and toss."],
["اسلق النودلز.","قلّب الفراخ والكرنب والجزر والبصل على نار عالية.","زوّد النودلز مع صوص الصويا والصلصة والسكر وقلّب."],
["Cuisez les nouilles.","Sautez poulet, chou, carotte et oignon.","Ajoutez les nouilles et une sauce soja-concentré-sucre."]);
W("tempura","Shrimp and vegetable tempura","تمبورا جمبري وخضار","Tempura crevettes et légumes","jp","ld","fish",30,{shrimp:120,sweetpot:80,zucchini:60,flour:40,eggs:.5,oil:30,soy:10,rice:70},
["Mix flour, egg and ice-cold water lightly into a lumpy batter.","Dip shrimp and vegetable slices and fry until pale gold.","Serve with soy dip and rice."],
["اخلط الدقيق والبيض والمية الساقعة جدًا خلط خفيف.","اغمس الجمبري وشرايح الخضار واقليهم لحد ما يدهبوا.","قدّمهم مع صويا ورز."],
["Mélangez légèrement farine, œuf et eau glacée.","Trempez crevettes et légumes et faites frire.","Servez avec sauce soja et riz."]);
W("okonomiyaki","Cabbage pancake","بان كيك الكرنب الياباني","Okonomiyaki","jp","ld","egg",25,{cabbage:150,flour:40,eggs:2,onions:20,mayo:10,tompaste:.03,oil:10},
["Mix shredded cabbage with flour, eggs and a little water.","Fry thick pancakes on both sides.","Top with a tomato-soy sauce and mayonnaise."],
["اخلط الكرنب المقطع رفيع مع الدقيق والبيض وشوية مية.","اقلي بان كيك تخين من الناحيتين.","حط عليه صوص طماطم بالصويا ومايونيز."],
["Mélangez chou émincé, farine, œufs et un peu d'eau.","Cuisez d'épaisses galettes des deux côtés.","Nappez de sauce tomate-soja et de mayonnaise."]);
W("tamagoyaki","Rolled sweet omelette","أومليت ملفوف ياباني","Tamagoyaki","jp","b","egg",15,{eggs:3,sugar:5,soy:5,oil:5,rice:60},
["Beat eggs with sugar and soy.","Cook thin layers in a pan, rolling each one up.","Slice and serve with rice."],
["اخفق البيض مع السكر والصويا.","سوّي طبقات رفيعة في الطاسة ولف كل طبقة.","قطّعه وقدّمه مع رز."],
["Battez les œufs avec sucre et soja.","Cuisez de fines couches en les roulant au fur et à mesure.","Tranchez et servez avec du riz."]);
W("japanese-curry","Japanese beef curry","كاري لحمة ياباني","Curry japonais au bœuf","jp","ld","beef",60,{beef:140,potatoes:100,carrots:60,onions:60,flour:12,butter:10,spices:4,apples:30,rice:80},
["Brown beef and onion.","Add potato, carrot, grated apple and water and simmer 30 minutes.","Stir in a roux of butter, flour and curry powder until thick; serve with rice."],
["حمّر اللحمة والبصل.","زوّد البطاطس والجزر والتفاح المبشور والمية وسيبها 30 دقيقة.","قلّب فيها زبدة ودقيق وكاري لحد ما تتقل؛ وقدّمها مع رز."],
["Dorez bœuf et oignon.","Ajoutez pomme de terre, carotte, pomme râpée et eau, mijotez 30 minutes.","Liez avec un roux beurre-farine-curry ; servez avec du riz."]);
W("chicken-yakitori","Chicken skewers yakitori","أسياخ فراخ ياكيتوري","Brochettes yakitori","jp","ds","chicken",25,{chickbreast:150,onions:40,soy:20,sugar:8,rice:60},
["Thread chicken and onion pieces onto skewers.","Grill, brushing with soy and sugar glaze.","Serve with a little rice."],
["اشبك حتت الفراخ والبصل في أسياخ.","اشويها وادهنها بصوص الصويا والسكر.","قدّمها مع شوية رز."],
["Enfilez poulet et oignon sur des brochettes.","Grillez en badigeonnant de laque soja-sucre.","Servez avec un peu de riz."]);
W("udon-veg","Udon-style noodle soup with vegetables","شوربة نودلز بالخضار","Soupe de nouilles aux légumes","jp","ld","veg",25,{noodles:90,mushrooms:60,spinach:50,carrots:30,soy:20,ginger:4},
["Simmer water with soy, ginger and mushrooms.","Add noodles, carrot and spinach.","Cook 5 minutes and serve hot."],
["سيب المية تغلي مع الصويا والجنزبيل والمشروم.","زوّد النودلز والجزر والسبانخ.","سيبها 5 دقايق وقدّمها سخنة."],
["Mijotez l'eau avec soja, gingembre et champignons.","Ajoutez nouilles, carotte et épinards.","Cuisez 5 minutes et servez chaud."]);

/* ---------- Korean ---------- */
W("bibimbap","Bibimbap","بيبيمباب","Bibimbap","kr","ld","beef",40,{rice:90,mince:80,eggs:1,spinach:60,carrots:40,mushrooms:40,soy:15,hotpepper:5,oil:12},
["Cook rice and fry the mince with soy.","Sauté spinach, carrot and mushrooms separately.","Arrange everything on rice with a fried egg and chili sauce, then mix."],
["سوّي الرز وشوّح المفروم بالصويا.","شوّح السبانخ والجزر والمشروم كل واحد لوحده.","رص كل حاجة على الرز مع بيضة مقلية وصوص حراق واخلطهم."],
["Cuisez le riz et faites revenir la viande au soja.","Sautez séparément épinards, carotte et champignons.","Disposez sur le riz avec un œuf au plat et sauce pimentée, puis mélangez."]);
W("bulgogi","Beef bulgogi","لحمة بولجوجي","Bulgogi de bœuf","kr","ld","beef",40,{beef:160,onions:50,garlic:5,soy:25,sugar:10,apples:30,oil:10,rice:80,lettuce:.2},
["Marinate thin beef slices in soy, sugar, garlic and grated apple 30 minutes.","Stir-fry with onion on high heat.","Serve with rice and lettuce leaves."],
["تبّل شرايح اللحمة الرفيعة بالصويا والسكر والتوم والتفاح المبشور 30 دقيقة.","قلّبها مع البصل على نار عالية.","قدّمها مع رز وورق خس."],
["Marinez le bœuf émincé dans soja, sucre, ail et pomme râpée 30 minutes.","Saisissez avec l'oignon à feu vif.","Servez avec riz et feuilles de laitue."]);
W("korean-fried-chicken","Korean fried chicken","فراخ مقلية كوري","Poulet frit coréen","kr","ld","chicken",45,{chicken:250,flour:25,garlic:5,tompaste:.04,hotpepper:8,honey:15,soy:10,oil:30},
["Coat chicken pieces in flour and fry twice until very crisp.","Cook garlic, chili, tomato paste, honey and soy into a sticky sauce.","Toss the chicken in the sauce."],
["لف قطع الفراخ في الدقيق واقليها مرتين لحد ما تقرمش جدًا.","سوّي التوم والفلفل الحامي والصلصة والعسل والصويا لحد ما يبقى صوص لزق.","قلّب الفراخ في الصوص."],
["Farinez le poulet et faites-le frire deux fois.","Cuisez ail, piment, concentré, miel et soja en sauce collante.","Enrobez le poulet."]);
W("kimchi-fried-rice","Spicy cabbage fried rice","رز مقلي بالكرنب الحراق","Riz frit au chou épicé","kr","ld","egg",25,{rice:90,cabbage:100,vinegar:10,hotpepper:8,eggs:1,soy:10,oil:12},
["Quick-pickle shredded cabbage with vinegar, chili and salt.","Stir-fry it, then add cold rice and soy.","Top with a fried egg."],
["خلّل الكرنب المقطع بسرعة بالخل والفلفل الحامي والملح.","قلّبه على نار عالية، وزوّد الرز البارد والصويا.","حط فوقه بيضة مقلية."],
["Marinez rapidement le chou dans vinaigre, piment et sel.","Sautez-le, puis ajoutez riz froid et soja.","Couronnez d'un œuf au plat."]);
W("japchae","Glass noodles with vegetables","نودلز بالخضار كوري","Japchae","kr","ld","beef",30,{noodles:80,beef:70,spinach:60,carrots:40,colpeppers:40,mushrooms:40,soy:20,sugar:5,oil:12},
["Boil the noodles and rinse.","Stir-fry beef strips and the vegetables.","Toss everything with soy, sugar and a little oil."],
["اسلق النودلز واشطفها.","قلّب شرايح اللحمة والخضار على نار عالية.","قلّب كل حاجة مع الصويا والسكر وشوية زيت."],
["Cuisez les nouilles et rincez.","Sautez lanières de bœuf et légumes.","Mélangez le tout avec soja, sucre et un peu d'huile."]);
W("korean-egg-roll","Korean rolled omelette","أومليت ملفوف كوري","Omelette roulée coréenne","kr","b","egg",15,{eggs:3,carrots:20,onions:15,oil:5,rice:60},
["Beat eggs with finely chopped carrot and spring onion.","Cook in thin layers and roll up.","Slice and serve with rice."],
["اخفق البيض مع الجزر والبصل الأخضر المفرومين ناعم.","سوّيه طبقات رفيعة ولفه.","قطّعه وقدّمه مع رز."],
["Battez les œufs avec carotte et ciboule hachées.","Cuisez en fines couches et roulez.","Tranchez et servez avec du riz."]);
W("tteokbokki","Spicy rice cakes","كعك الرز الحراق","Tteokbokki","kr","s","veg",30,{rice:70,tompaste:.05,hotpepper:10,sugar:8,cabbage:50,eggs:.5,soy:8},
["Pound cooked sticky rice and shape it into small logs.","Simmer chili, tomato paste, sugar and soy with water and cabbage.","Add the rice cakes and boiled egg and cook until glossy."],
["اهرس الرز اللزق المستوي وشكّله أصابع صغيرة.","سيب الفلفل الحامي والصلصة والسكر والصويا يغلوا مع المية والكرنب.","زوّد أصابع الرز والبيض المسلوق لحد ما الصوص يلمع."],
["Pilez du riz collant cuit et façonnez de petits bâtonnets.","Mijotez piment, concentré, sucre et soja avec eau et chou.","Ajoutez les bâtonnets et l'œuf dur jusqu'à ce que ce soit brillant."]);
W("korean-beef-soup","Beef and radish soup","شوربة لحمة بالفجل","Soupe de bœuf au radis","kr","ld","beef",80,{beef:130,potatoes:80,onions:30,garlic:4,soy:15,rice:70},
["Simmer beef in water 1 hour.","Add sliced potato or radish, garlic and soy.","Cook 15 minutes and serve with rice."],
["سيب اللحمة تغلي في المية ساعة.","زوّد البطاطس أو الفجل الشرايح والتوم والصويا.","سيبها 15 دقيقة وقدّمها مع رز."],
["Mijotez le bœuf 1 heure.","Ajoutez pomme de terre ou radis émincé, ail et soja.","Cuisez 15 minutes et servez avec du riz."]);
W("dakgalbi","Spicy chicken stir-fry","فراخ حراقة مقلية كوري","Dakgalbi","kr","ld","chicken",30,{chickbreast:150,cabbage:100,sweetpot:80,onions:40,tompaste:.05,hotpepper:10,soy:15,sugar:6,oil:12,rice:70},
["Marinate chicken in chili, tomato paste, soy and sugar.","Stir-fry with cabbage, sweet potato and onion until cooked.","Serve with rice."],
["تبّل الفراخ بالفلفل الحامي والصلصة والصويا والسكر.","قلّبها مع الكرنب والبطاطا والبصل لحد ما تستوي.","قدّمها مع رز."],
["Marinez le poulet dans piment, concentré, soja et sucre.","Sautez avec chou, patate douce et oignon.","Servez avec du riz."]);
W("korean-pancake","Vegetable pancake","بان كيك خضار كوري","Pajeon aux légumes","kr","ds","egg",25,{flour:60,eggs:1,zucchini:60,onions:30,carrots:30,oil:12,soy:8,vinegar:5},
["Mix flour, egg and water with sliced vegetables.","Fry a thin, wide pancake until crisp on both sides.","Cut into squares and dip in soy and vinegar."],
["اخلط الدقيق والبيض والمية مع الخضار الشرايح.","اقلي بان كيك رفيع وواسع لحد ما يقرمش من الناحيتين.","قطّعه مربعات وغمّسه في صويا وخل."],
["Mélangez farine, œuf et eau avec les légumes émincés.","Cuisez une grande galette fine des deux côtés.","Coupez en carrés et trempez dans soja-vinaigre."]);
/* ---------- Thai ---------- */
W("pad-thai","Chicken pad thai","باد تاي بالفراخ","Pad thaï au poulet","th","ld","chicken",30,{noodles:90,chickbreast:100,eggs:1,nuts:15,lemons:10,soy:15,sugar:8,tompaste:.02,oil:12,onions:15},
["Soak or boil the noodles.","Stir-fry chicken, push aside and scramble the egg.","Add noodles with soy, sugar, lime and a little tomato paste; top with nuts."],
["انقع أو اسلق النودلز.","قلّب الفراخ على نار عالية، وزقها على جنب واخفق البيضة.","زوّد النودلز بالصويا والسكر والليمون وشوية صلصة؛ وزيّنها بالمكسرات."],
["Faites tremper ou cuire les nouilles.","Sautez le poulet, poussez-le et brouillez l'œuf.","Ajoutez nouilles, soja, sucre, citron vert et un peu de concentré ; parsemez de noix."]);
W("shrimp-pad-thai","Shrimp pad thai","باد تاي بالجمبري","Pad thaï aux crevettes","th","ld","fish",30,{noodles:90,shrimp:120,eggs:1,nuts:15,lemons:10,soy:15,sugar:8,oil:12,onions:15},
["Soak or boil the noodles.","Stir-fry the shrimp and scramble the egg beside it.","Toss in noodles with soy, sugar and lime and top with nuts."],
["انقع أو اسلق النودلز.","قلّب الجمبري واخفق البيضة جنبه.","زوّد النودلز بالصويا والسكر والليمون وزيّنها بالمكسرات."],
["Faites tremper ou cuire les nouilles.","Sautez les crevettes et brouillez l'œuf à côté.","Ajoutez nouilles, soja, sucre et citron, parsemez de noix."]);
W("green-curry","Thai green chicken curry","كاري أخضر تايلاندي بالفراخ","Curry vert thaï au poulet","th","ld","chicken",35,{chickbreast:150,coconut:.35,greenbeans:60,eggplant:60,hotpepper:10,herbs:.3,garlic:4,ginger:5,sugar:4,rice:80},
["Blend chili, herbs, garlic and ginger into a green paste.","Fry the paste, add coconut milk and chicken and simmer 10 minutes.","Add beans and eggplant, cook 5 minutes and serve with rice."],
["اضرب الفلفل الحامي والخضرة والتوم والجنزبيل لحد ما يبقوا معجون أخضر.","شوّح المعجون، وزوّد لبن جوز الهند والفراخ وسيبها 10 دقايق.","زوّد الفاصوليا والباذنجان 5 دقايق وقدّمها مع رز."],
["Mixez piment, herbes, ail et gingembre en pâte verte.","Faites revenir la pâte, ajoutez lait de coco et poulet, mijotez 10 minutes.","Ajoutez haricots et aubergine 5 minutes, servez avec du riz."]);
W("red-curry","Thai red beef curry","كاري أحمر تايلاندي باللحمة","Curry rouge thaï au bœuf","th","ld","beef",40,{beef:140,coconut:.35,colpeppers:60,hotpepper:10,tompaste:.03,garlic:4,ginger:5,sugar:4,rice:80},
["Fry chili, garlic, ginger and tomato paste.","Add coconut milk and thin beef slices and simmer 15 minutes.","Add peppers, cook 5 minutes and serve with rice."],
["شوّح الفلفل الحامي والتوم والجنزبيل والصلصة.","زوّد لبن جوز الهند وشرايح اللحمة الرفيعة وسيبها 15 دقيقة.","زوّد الفلفل 5 دقايق وقدّمها مع رز."],
["Faites revenir piment, ail, gingembre et concentré.","Ajoutez lait de coco et bœuf émincé, mijotez 15 minutes.","Ajoutez les poivrons 5 minutes, servez avec du riz."]);
W("massaman","Massaman potato and chicken curry","كاري ماسامان بالفراخ والبطاطس","Curry massaman","th","ld","chicken",50,{chicken:220,potatoes:120,coconut:.3,onions:40,nuts:15,spices:4,sugar:5,rice:70},
["Fry onion and spices, then brown the chicken.","Add coconut milk, potatoes and water and simmer 30 minutes.","Stir in nuts and serve with rice."],
["شوّح البصل والتوابل، وحمّر الفراخ.","زوّد لبن جوز الهند والبطاطس والمية وسيبها 30 دقيقة.","زوّد المكسرات وقدّمها مع رز."],
["Faites revenir oignon et épices, dorez le poulet.","Ajoutez lait de coco, pommes de terre et eau, mijotez 30 minutes.","Ajoutez les noix et servez avec du riz."]);
W("tom-yum","Tom yum shrimp soup","شوربة توم يم بالجمبري","Soupe tom yum aux crevettes","th","ld","fish",25,{shrimp:120,mushrooms:60,tomatoes:60,lemons:20,hotpepper:8,ginger:6,herbs:.2,rice:50},
["Simmer water with ginger, chili and tomatoes 10 minutes.","Add mushrooms and shrimp and cook 4 minutes.","Finish with lime juice and herbs; serve with a little rice."],
["سيب المية تغلي مع الجنزبيل والفلفل الحامي والطماطم 10 دقايق.","زوّد المشروم والجمبري 4 دقايق.","زوّد عصير الليمون والخضرة؛ وقدّمها مع شوية رز."],
["Mijotez l'eau avec gingembre, piment et tomates 10 minutes.","Ajoutez champignons et crevettes 4 minutes.","Finissez au citron vert et aux herbes."]);
W("tom-kha","Coconut chicken soup","شوربة فراخ بجوز الهند","Tom kha kai","th","ld","chicken",25,{chickbreast:110,coconut:.3,mushrooms:50,ginger:6,lemons:15,hotpepper:5,herbs:.2},
["Simmer coconut milk and water with ginger and chili.","Add sliced chicken and mushrooms and cook 10 minutes.","Finish with lime and herbs."],
["سيب لبن جوز الهند والمية يغلوا مع الجنزبيل والفلفل الحامي.","زوّد الفراخ الشرايح والمشروم 10 دقايق.","زوّد الليمون والخضرة."],
["Mijotez lait de coco et eau avec gingembre et piment.","Ajoutez poulet émincé et champignons 10 minutes.","Finissez au citron vert et aux herbes."]);
W("thai-basil-chicken","Thai basil chicken with egg","فراخ بالريحان التايلاندي والبيض","Poulet au basilic thaï","th","ld","chicken",20,{chickbreast:150,garlic:6,hotpepper:8,herbs:.3,soy:15,sugar:4,eggs:1,oil:15,rice:80},
["Chop the chicken finely and fry with garlic and chili.","Add soy, sugar and plenty of basil.","Serve on rice with a crispy fried egg."],
["افرم الفراخ ناعم وشوّحها مع التوم والفلفل الحامي.","زوّد الصويا والسكر وريحان كتير.","قدّمها على رز مع بيضة مقلية مقرمشة."],
["Hachez le poulet et faites-le revenir avec ail et piment.","Ajoutez soja, sucre et beaucoup de basilic.","Servez sur du riz avec un œuf frit croustillant."]);
W("thai-fried-rice","Thai pineapple-style fried rice","رز مقلي تايلاندي","Riz frit thaï","th","ld","chicken",25,{rice:90,chickbreast:90,mango:50,eggs:1,onions:20,soy:15,nuts:10,oil:12},
["Stir-fry chicken and onion.","Add egg, cold rice, soy and diced mango.","Toss well and top with nuts."],
["قلّب الفراخ والبصل على نار عالية.","زوّد البيض والرز البارد والصويا والمانجا المكعبات.","قلّب كويس وزيّنها بالمكسرات."],
["Sautez poulet et oignon.","Ajoutez œuf, riz froid, soja et mangue en dés.","Mélangez et parsemez de noix."]);
W("larb","Spicy minced beef salad","سلطة لحمة مفرومة حراقة","Larb de bœuf","th","ld","beef",20,{mince:130,onions:30,herbs:.3,lemons:20,hotpepper:6,rice:20,lettuce:.25,soy:8},
["Toast a spoon of rice and crush it.","Cook the mince without oil, then mix with lime, soy, chili, onion and herbs.","Add the toasted rice and serve in lettuce leaves."],
["حمّص معلقة رز واجرشها.","سوّي المفروم من غير زيت، واخلطه مع الليمون والصويا والفلفل الحامي والبصل والخضرة.","زوّد الرز المحمص وقدّمه في ورق خس."],
["Grillez une cuillère de riz et concassez-la.","Cuisez la viande sans huile, mélangez citron, soja, piment, oignon et herbes.","Ajoutez le riz grillé et servez dans des feuilles de laitue."]);
W("papaya-salad","Green mango salad","سلطة مانجا خضرا","Salade de mangue verte","th","ls","veg",15,{mango:150,carrots:50,tomatoes:50,nuts:15,lemons:15,sugar:6,hotpepper:4,soy:8},
["Shred unripe mango and carrot.","Pound garlic and chili with lime, sugar and soy.","Toss with tomato and nuts."],
["ابشر المانجا الخضرا والجزر.","اهرس التوم والفلفل الحامي مع الليمون والسكر والصويا.","قلّبهم مع الطماطم والمكسرات."],
["Râpez mangue verte et carotte.","Pilez ail et piment avec citron vert, sucre et soja.","Mélangez avec tomate et noix."]);
W("satay","Chicken satay with peanut sauce","ساتاي فراخ بصوص الفول السوداني","Satay de poulet","th","ds","chicken",35,{chickbreast:150,pbutter:25,coconut:.1,soy:10,sugar:5,spices:2,rice:60,cucumber:40},
["Marinate chicken strips in soy and spices and thread onto skewers.","Grill 10 minutes.","Serve with a warm peanut, coconut and soy sauce, rice and cucumber."],
["تبّل شرايح الفراخ بالصويا والتوابل واشبكها في أسياخ.","اشويها 10 دقايق.","قدّمها مع صوص دافي من زبدة الفول السوداني وجوز الهند والصويا، ورز وخيار."],
["Marinez des lanières de poulet au soja et aux épices, embrochez.","Grillez 10 minutes.","Servez avec une sauce tiède cacahuète-coco-soja, riz et concombre."]);
W("mango-sticky-rice","Mango sticky rice","رز لزق بالمانجا","Riz gluant à la mangue","th","s","veg",40,{rice:50,coconut:.15,sugar:15,mango:120},
["Cook sticky rice.","Warm coconut milk with sugar and pour over the rice.","Serve with sliced mango."],
["سوّي رز لزق.","سخّن لبن جوز الهند بالسكر وصبه على الرز.","قدّمه مع شرايح مانجا."],
["Cuisez du riz gluant.","Chauffez le lait de coco sucré et versez-le sur le riz.","Servez avec de la mangue en tranches."]);
W("drunken-noodles","Spicy beef noodles","نودلز لحمة حراقة","Nouilles sautées épicées au bœuf","th","ld","beef",25,{noodles:90,beef:110,colpeppers:50,hotpepper:8,garlic:5,herbs:.2,soy:20,sugar:5,oil:12},
["Boil wide noodles.","Stir-fry beef with garlic, chili and peppers.","Add noodles, soy, sugar and basil and toss."],
["اسلق النودلز العريضة.","قلّب اللحمة مع التوم والفلفل الحامي والفلفل الألوان.","زوّد النودلز والصويا والسكر والريحان وقلّب."],
["Cuisez des nouilles larges.","Sautez le bœuf avec ail, piment et poivrons.","Ajoutez nouilles, soja, sucre et basilic."]);
W("thai-fish-cakes","Thai fish cakes","أقراص سمك تايلاندي","Galettes de poisson thaïes","th","ds","fish",30,{tilapia:300,greenbeans:30,eggs:.5,hotpepper:5,herbs:.2,flour:10,oil:20,cucumber:50,vinegar:8},
["Blend raw fish with egg, chili, herbs and flour.","Mix in chopped green beans and shape small cakes.","Fry and serve with cucumber in sweet vinegar."],
["اضرب السمك النيء مع البيض والفلفل الحامي والخضرة والدقيق.","زوّد الفاصوليا المفرومة وشكّلها أقراص صغيرة.","اقليها وقدّمها مع خيار في خل مسكّر."],
["Mixez le poisson cru avec œuf, piment, herbes et farine.","Ajoutez les haricots hachés et formez des galettes.","Faites frire et servez avec concombre au vinaigre sucré."]);

/* ---------- Vietnamese ---------- */
W("pho","Beef pho","فو باللحمة","Phở au bœuf","vn","ld","beef",120,{beef:140,noodles:80,onions:40,ginger:8,spices:2,herbs:.3,lemons:10,soy:10},
["Char onion and ginger and simmer with beef, star anise and cinnamon 1½ hours.","Slice the beef thinly and boil the noodles.","Pour the hot broth over noodles and beef and add herbs and lime."],
["حمّص البصل والجنزبيل على النار وسيبهم يغلوا مع اللحمة والينسون النجمي والقرفة ساعة ونص.","قطّع اللحمة رفيع واسلق النودلز.","صب الشوربة السخنة على النودلز واللحمة وزوّد الخضرة والليمون."],
["Faites griller oignon et gingembre, mijotez avec bœuf, anis étoilé et cannelle 1 h 30.","Émincez le bœuf et cuisez les nouilles.","Versez le bouillon chaud et ajoutez herbes et citron vert."]);
W("chicken-pho","Chicken pho","فو بالفراخ","Phở au poulet","vn","ld","chicken",70,{chicken:200,noodles:80,onions:40,ginger:8,spices:2,herbs:.3,lemons:10},
["Simmer chicken with charred onion, ginger and spices 50 minutes.","Shred the chicken and boil the noodles.","Serve noodles and chicken in the broth with herbs and lime."],
["سيب الفراخ تغلي مع البصل والجنزبيل المحمصين والتوابل 50 دقيقة.","قطّع الفراخ واسلق النودلز.","قدّم النودلز والفراخ في الشوربة مع الخضرة والليمون."],
["Mijotez le poulet avec oignon, gingembre grillés et épices 50 minutes.","Effilochez le poulet et cuisez les nouilles.","Servez dans le bouillon avec herbes et citron."]);
W("banh-mi","Banh mi chicken sandwich","ساندوتش بان مي بالفراخ","Bánh mì au poulet","vn","ld","chicken",25,{bread:1,chickbreast:100,carrots:40,cucumber:40,vinegar:10,sugar:4,herbs:.2,mayo:10,soy:8},
["Quick-pickle carrot strips in vinegar and sugar.","Grill chicken marinated in soy and slice it.","Fill bread with mayo, chicken, pickles, cucumber and herbs."],
["خلّل أصابع الجزر بسرعة في الخل والسكر.","اشوي الفراخ المتبّلة بالصويا وقطّعها.","احشي العيش بالمايونيز والفراخ والمخلل والخيار والخضرة."],
["Marinez rapidement la carotte au vinaigre et sucre.","Grillez le poulet mariné au soja et tranchez.","Garnissez le pain de mayo, poulet, pickles, concombre et herbes."]);
W("fresh-rolls","Fresh shrimp rolls","رولز طازة بالجمبري","Rouleaux de printemps frais","vn","ls","fish",30,{shrimp:90,noodles:30,lettuce:.25,carrots:30,cucumber:40,herbs:.2,flour:20,pbutter:15},
["Boil shrimp and noodles.","Wrap them with lettuce, carrot, cucumber and herbs in thin soft wrappers.","Serve with a peanut dip."],
["اسلق الجمبري والنودلز.","لفهم مع الخس والجزر والخيار والخضرة في رقايق طرية رفيعة.","قدّمهم مع صوص فول سوداني."],
["Cuisez crevettes et nouilles.","Roulez-les avec laitue, carotte, concombre et herbes dans des galettes souples.","Servez avec une sauce cacahuète."]);
W("bun-cha","Grilled meatball noodle bowl","طبق نودلز بالكفتة المشوية","Bún chả","vn","ld","beef",40,{mince:130,noodles:80,lettuce:.25,herbs:.2,carrots:30,vinegar:15,sugar:8,soy:10,garlic:3},
["Shape seasoned mince into patties and grill.","Mix vinegar, sugar, soy, garlic and water into a dipping sauce.","Serve with noodles, lettuce, carrot and herbs."],
["شكّل المفروم المتبّل أقراص واشويها.","اخلط الخل والسكر والصويا والتوم والمية وعمل صوص.","قدّمها مع النودلز والخس والجزر والخضرة."],
["Façonnez la viande assaisonnée en galettes et grillez.","Mélangez vinaigre, sucre, soja, ail et eau en sauce.","Servez avec nouilles, laitue, carotte et herbes."]);
W("caramel-fish","Caramel fish with rice","سمك بالكراميل مع رز","Poisson au caramel","vn","ld","fish",35,{tilapia:350,sugar:15,soy:15,garlic:4,onions:20,hotpepper:4,rice:80},
["Melt sugar until dark golden, then add soy, garlic and water.","Add fish pieces and simmer 15 minutes until sticky.","Serve with rice."],
["سيّح السكر لحد ما يغمق، وزوّد الصويا والتوم والمية.","زوّد حتت السمك وسيبها 15 دقيقة لحد ما الصوص يتقل.","قدّمه مع رز."],
["Faites caraméliser le sucre, ajoutez soja, ail et eau.","Ajoutez le poisson et laissez mijoter 15 minutes.","Servez avec du riz."]);
W("lemongrass-chicken","Lemon and garlic chicken","فراخ بالليمون والتوم","Poulet citron et ail","vn","ld","chicken",30,{chickbreast:160,lemons:20,garlic:6,soy:15,sugar:5,oil:10,rice:80,cucumber:50},
["Marinate chicken in lemon, garlic, soy and sugar.","Fry until caramelised.","Serve with rice and cucumber."],
["تبّل الفراخ بالليمون والتوم والصويا والسكر.","حمّرها لحد ما تتكرمل.","قدّمها مع رز وخيار."],
["Marinez le poulet dans citron, ail, soja et sucre.","Faites-le dorer jusqu'à ce qu'il caramélise.","Servez avec riz et concombre."]);
W("viet-veg-curry","Vietnamese sweet potato curry","كاري بطاطا فيتنامي","Curry vietnamien à la patate douce","vn","ld","veg",35,{sweetpot:150,carrots:60,coconut:.3,onions:40,ginger:5,spices:3,bread:1},
["Fry onion, ginger and curry powder.","Add sweet potato, carrot, coconut milk and water.","Simmer 20 minutes and serve with bread."],
["شوّح البصل والجنزبيل والكاري.","زوّد البطاطا والجزر ولبن جوز الهند والمية.","سيبها 20 دقيقة وقدّمها مع عيش."],
["Faites revenir oignon, gingembre et curry.","Ajoutez patate douce, carotte, lait de coco et eau.","Mijotez 20 minutes, servez avec du pain."]);

/* ---------- Indonesian & Malaysian ---------- */
W("nasi-goreng","Nasi goreng","ناسي جورينج","Nasi goreng","id","bld","egg",25,{rice:90,eggs:1,chickbreast:60,onions:30,garlic:4,hotpepper:5,soy:20,sugar:4,oil:12,cucumber:40},
["Fry onion, garlic and chili, then add chicken pieces.","Add cold rice and sweet soy (soy with sugar).","Top with a fried egg and serve with cucumber."],
["شوّح البصل والتوم والفلفل الحامي، وزوّد حتت الفراخ.","زوّد الرز البارد والصويا المسكّرة (صويا بسكر).","حط فوقه بيضة مقلية وقدّمه مع خيار."],
["Faites revenir oignon, ail et piment, ajoutez le poulet.","Ajoutez riz froid et soja sucré.","Couronnez d'un œuf au plat, servez avec du concombre."]);
W("mie-goreng","Mie goreng","مي جورينج","Mie goreng","id","ld","chicken",25,{noodles:90,chickbreast:80,cabbage:60,eggs:1,garlic:4,soy:20,sugar:5,oil:12},
["Boil the noodles.","Stir-fry garlic, chicken and cabbage, then add egg.","Add noodles with soy and sugar and toss."],
["اسلق النودلز.","قلّب التوم والفراخ والكرنب، وزوّد البيضة.","زوّد النودلز بالصويا والسكر وقلّب."],
["Cuisez les nouilles.","Sautez ail, poulet et chou, ajoutez l'œuf.","Ajoutez nouilles, soja et sucre."]);
W("rendang","Beef rendang","لحمة ريندانج","Rendang de bœuf","id","ld","beef",180,{beef:200,coconut:.4,onions:50,garlic:5,ginger:8,hotpepper:8,spices:4,rice:80},
["Blend onion, garlic, ginger and chili into a paste and fry.","Add beef and coconut milk and simmer uncovered 2½ hours.","Cook until the sauce is almost dry and dark; serve with rice."],
["اضرب البصل والتوم والجنزبيل والفلفل الحامي معجون وشوّحه.","زوّد اللحمة ولبن جوز الهند وسيبها مكشوفة ساعتين ونص.","سيبها لحد ما الصوص ينشف ويغمق؛ وقدّمها مع رز."],
["Mixez oignon, ail, gingembre et piment en pâte, faites revenir.","Ajoutez bœuf et lait de coco, mijotez à découvert 2 h 30.","Réduisez jusqu'à ce que la sauce soit presque sèche ; servez avec du riz."]);
W("gado-gado","Gado gado salad","سلطة جادو جادو","Gado-gado","id","ld","egg",30,{potatoes:100,greenbeans:60,cabbage:60,eggs:1,cucumber:40,pbutter:25,soy:8,sugar:4,lemons:8},
["Boil potato, beans, cabbage and egg.","Arrange with cucumber.","Pour over a peanut sauce made with peanut butter, soy, sugar, lime and water."],
["اسلق البطاطس والفاصوليا والكرنب والبيضة.","رصهم مع الخيار.","صب عليهم صوص من زبدة الفول السوداني والصويا والسكر والليمون والمية."],
["Cuisez pomme de terre, haricots, chou et œuf.","Disposez avec le concombre.","Nappez d'une sauce cacahuète, soja, sucre, citron et eau."]);
W("chicken-satay-id","Indonesian chicken skewers","أسياخ فراخ إندونيسي","Sate ayam","id","ld","chicken",35,{chickbreast:160,soy:20,sugar:8,garlic:4,pbutter:20,rice:80,cucumber:40},
["Marinate chicken in soy, sugar and garlic and thread onto skewers.","Grill until charred.","Serve with peanut sauce, rice and cucumber."],
["تبّل الفراخ بالصويا والسكر والتوم واشبكها في أسياخ.","اشويها لحد ما تتحمر.","قدّمها مع صوص الفول السوداني والرز والخيار."],
["Marinez le poulet dans soja, sucre et ail, embrochez.","Grillez.","Servez avec sauce cacahuète, riz et concombre."]);
W("laksa","Coconut curry noodle soup","لاكسا شوربة نودلز بالكاري","Laksa","id","ld","fish",35,{noodles:80,shrimp:100,coconut:.35,eggs:1,hotpepper:6,ginger:5,garlic:4,spices:3,herbs:.2},
["Fry chili, ginger, garlic and curry spices.","Add coconut milk and water, then the shrimp.","Pour over noodles with a halved egg and herbs."],
["شوّح الفلفل الحامي والجنزبيل والتوم وتوابل الكاري.","زوّد لبن جوز الهند والمية، وبعدين الجمبري.","صبها على النودلز مع نص بيضة وخضرة."],
["Faites revenir piment, gingembre, ail et épices à curry.","Ajoutez lait de coco et eau, puis les crevettes.","Versez sur les nouilles avec un demi-œuf et des herbes."]);
W("nasi-lemak","Coconut rice with egg and peanuts","رز بجوز الهند مع بيض وفول سوداني","Nasi lemak","id","bl","egg",35,{rice:80,coconut:.2,eggs:1,nuts:20,cucumber:50,hotpepper:6,onions:30,tompaste:.03,sugar:4,oil:8},
["Cook the rice in coconut milk and water.","Make a quick chili sambal with onion, chili, tomato paste and sugar.","Serve with a boiled egg, nuts and cucumber."],
["سوّي الرز في لبن جوز الهند والمية.","اعمل صوص حراق سريع بالبصل والفلفل الحامي والصلصة والسكر.","قدّمه مع بيضة مسلوقة ومكسرات وخيار."],
["Cuisez le riz dans le lait de coco et l'eau.","Préparez un sambal rapide oignon-piment-concentré-sucre.","Servez avec œuf dur, cacahuètes et concombre."]);
W("chicken-rendang-curry","Malaysian chicken curry","كاري فراخ ماليزي","Curry de poulet malais","id","ld","chicken",50,{chicken:230,potatoes:100,coconut:.3,onions:50,garlic:4,ginger:5,spices:5,rice:80},
["Fry onion, garlic, ginger and curry spices.","Add chicken, potatoes, coconut milk and water.","Simmer 35 minutes and serve with rice."],
["شوّح البصل والتوم والجنزبيل وتوابل الكاري.","زوّد الفراخ والبطاطس ولبن جوز الهند والمية.","سيبها 35 دقيقة وقدّمها مع رز."],
["Faites revenir oignon, ail, gingembre et épices.","Ajoutez poulet, pommes de terre, lait de coco et eau.","Mijotez 35 minutes, servez avec du riz."]);

/* ---------- Filipino ---------- */
W("adobo","Chicken adobo","فراخ أدوبو","Adobo de poulet","ph","ld","chicken",50,{chicken:250,vinegar:30,soy:25,garlic:8,spices:1,rice:80},
["Put chicken, vinegar, soy, garlic, pepper and bay leaf in a pot.","Simmer covered 30 minutes.","Uncover and cook until the sauce is glossy; serve with rice."],
["حط الفراخ والخل والصويا والتوم والفلفل وورق اللورا في حلة.","غطيها وسيبها 30 دقيقة.","اكشفها وسيبها لحد ما الصوص يلمع؛ وقدّمها مع رز."],
["Mettez poulet, vinaigre, soja, ail, poivre et laurier dans une cocotte.","Mijotez à couvert 30 minutes.","Découvrez et réduisez jusqu'à ce que la sauce brille ; servez avec du riz."]);
W("pancit","Pancit noodles","نودلز بانسيت","Pancit","ph","ld","chicken",30,{noodles:90,chickbreast:80,cabbage:60,carrots:40,onions:30,garlic:4,soy:20,lemons:8,oil:10},
["Fry garlic, onion and chicken.","Add cabbage, carrot, soy and a little water.","Add soaked noodles, toss and serve with lemon."],
["شوّح التوم والبصل والفراخ.","زوّد الكرنب والجزر والصويا وشوية مية.","زوّد النودلز المنقوعة وقلّب وقدّمها مع ليمون."],
["Faites revenir ail, oignon et poulet.","Ajoutez chou, carotte, soja et un peu d'eau.","Ajoutez les nouilles trempées, servez avec du citron."]);
W("sinigang","Sour tamarind-style fish soup","شوربة سمك حامضة","Sinigang de poisson","ph","ld","fish",35,{tilapia:350,tomatoes:80,onions:30,spinach:60,greenbeans:50,lemons:25,rice:70},
["Simmer tomatoes and onion in water.","Add fish, beans and plenty of lemon juice and cook 10 minutes.","Add spinach and serve with rice."],
["سيب الطماطم والبصل يغلوا في المية.","زوّد السمك والفاصوليا وعصير ليمون كتير وسيبهم 10 دقايق.","زوّد السبانخ وقدّمها مع رز."],
["Mijotez tomates et oignon dans l'eau.","Ajoutez poisson, haricots et beaucoup de citron, cuisez 10 minutes.","Ajoutez les épinards, servez avec du riz."]);
W("tapsilog","Garlic rice with beef and egg","رز بالتوم مع لحمة وبيضة","Tapsilog","ph","b","beef",25,{beef:100,rice:80,garlic:8,eggs:1,soy:10,sugar:4,oil:12,tomatoes:50},
["Marinate thin beef slices in soy and sugar and fry.","Fry cooked rice with plenty of garlic.","Serve with a fried egg and tomato."],
["تبّل شرايح اللحمة الرفيعة بالصويا والسكر واقليها.","قلّب الرز المستوي مع توم كتير.","قدّمه مع بيضة مقلية وطماطم."],
["Marinez le bœuf émincé au soja et sucre, faites frire.","Sautez le riz cuit avec beaucoup d'ail.","Servez avec un œuf au plat et de la tomate."]);
W("lumpia","Meat lumpia rolls","لومبيا باللحمة","Lumpia à la viande","ph","s","beef",40,{flour:40,mince:80,carrots:30,onions:20,cabbage:40,soy:8,oil:25,vinegar:10},
["Cook mince with chopped vegetables and soy.","Roll the filling in thin wrappers.","Fry until crisp and serve with vinegar dip."],
["سوّي المفروم مع الخضار المفرومة والصويا.","لف الحشو في رقايق رفيعة.","اقليها لحد ما تقرمش وقدّمها مع صوص خل."],
["Cuisez la viande avec légumes hachés et soja.","Roulez dans de fines feuilles de pâte.","Faites frire et servez avec une sauce au vinaigre."]);
/* ---------- Mexican ---------- */
W("beef-tacos","Beef tacos","تاكو باللحمة","Tacos au bœuf","mx","ld","beef",30,{flour:70,mince:120,onions:30,tomatoes:80,lettuce:.2,cheese:25,spices:3,oil:8},
["Make small flatbreads from flour, water and oil and cook on a dry pan.","Fry the mince with onion and taco spices.","Fill with meat, lettuce, tomato and cheese."],
["اعمل أرغفة صغيرة من الدقيق والمية والزيت وسوّيها على طاسة ناشفة.","شوّح المفروم مع البصل وتوابل التاكو.","احشيها باللحمة والخس والطماطم والجبنة."],
["Faites de petites galettes farine-eau-huile et cuisez-les à sec.","Faites revenir la viande avec oignon et épices.","Garnissez de viande, laitue, tomate et fromage."]);
W("chicken-tacos","Chicken tacos with salsa","تاكو فراخ بالصلصة","Tacos au poulet et salsa","mx","ld","chicken",30,{flour:70,chickbreast:120,tomatoes:100,onions:30,hotpepper:5,lemons:10,herbs:.2,spices:3,oil:8},
["Make small flatbreads and cook them.","Grill spiced chicken and slice it.","Fill with chicken and a fresh salsa of tomato, onion, chili, lime and coriander."],
["اعمل أرغفة صغيرة وسوّيها.","اشوي الفراخ المتبّلة وقطّعها.","احشيها بالفراخ وصلصة طازة من الطماطم والبصل والفلفل الحامي والليمون والكزبرة."],
["Préparez et cuisez de petites galettes.","Grillez le poulet épicé et tranchez-le.","Garnissez de poulet et d'une salsa tomate-oignon-piment-citron-coriandre."]);
W("fish-tacos","Fish tacos","تاكو سمك","Tacos de poisson","mx","ld","fish",30,{flour:70,tilapia:300,cabbage:60,mayo:10,lemons:10,spices:2,oil:15},
["Make small flatbreads.","Season and fry the fish pieces.","Fill with fish, shredded cabbage and lime mayonnaise."],
["اعمل أرغفة صغيرة.","تبّل حتت السمك واقليها.","احشيها بالسمك والكرنب المقطع ومايونيز بالليمون."],
["Préparez de petites galettes.","Assaisonnez et faites frire le poisson.","Garnissez de poisson, chou émincé et mayonnaise au citron."]);
W("burrito","Bean and rice burrito","بوريتو فاصوليا ورز","Burrito haricots et riz","mx","ld","veg",40,{flour:80,whitebeans:50,rice:50,tomatoes:60,cheese:30,onions:20,spices:3,oil:8},
["Cook the beans with onion and spices and mash lightly.","Cook the rice with a little tomato.","Roll beans, rice and cheese in a large flatbread."],
["سوّي الفاصوليا مع البصل والتوابل واهرسها شوية.","سوّي الرز بشوية طماطم.","لف الفاصوليا والرز والجبنة في رغيف كبير."],
["Cuisez les haricots avec oignon et épices, écrasez-les légèrement.","Cuisez le riz avec un peu de tomate.","Roulez haricots, riz et fromage dans une grande galette."]);
W("chicken-burrito","Chicken burrito bowl","بوريتو بول بالفراخ","Bol burrito au poulet","mx","ld","chicken",35,{rice:80,chickbreast:120,whitebeans:40,corn:.25,tomatoes:60,lettuce:.2,cheese:20,lemons:10,spices:3},
["Cook rice with lime and grill spiced chicken.","Warm the beans and corn.","Build bowls with rice, chicken, beans, corn, tomato, lettuce and cheese."],
["سوّي الرز بالليمون واشوي الفراخ المتبّلة.","سخّن الفاصوليا والذرة.","رص في طبق الرز والفراخ والفاصوليا والذرة والطماطم والخس والجبنة."],
["Cuisez le riz au citron vert et grillez le poulet épicé.","Réchauffez haricots et maïs.","Composez des bols avec riz, poulet, haricots, maïs, tomate, laitue et fromage."]);
W("quesadilla","Cheese and pepper quesadilla","كيساديا بالجبنة والفلفل","Quesadilla fromage et poivrons","mx","lds","dairy",20,{flour:70,mozzarella:50,colpeppers:50,onions:20,oil:5},
["Make two thin flatbreads.","Fill with cheese and fried peppers and onion.","Cook on a pan until the cheese melts and cut into wedges."],
["اعمل رغيفين رفاع.","احشيهم بالجبنة والفلفل والبصل المشوّحين.","سوّيها في الطاسة لحد ما الجبنة تسيح وقطّعها مثلثات."],
["Préparez deux galettes fines.","Garnissez de fromage, poivrons et oignon poêlés.","Cuisez à la poêle jusqu'à ce que le fromage fonde."]);
W("chilli-con-carne","Chilli con carne","تشيلي كون كارني","Chili con carne","mx","ld","beef",60,{mince:130,whitebeans:50,tomatoes:150,tompaste:.06,onions:50,garlic:5,hotpepper:8,spices:4,rice:70},
["Brown mince with onion, garlic and chili.","Add tomatoes, paste, cooked beans and spices.","Simmer 40 minutes and serve with rice."],
["حمّر المفروم مع البصل والتوم والفلفل الحامي.","زوّد الطماطم والصلصة والفاصوليا المسلوقة والتوابل.","سيبها 40 دقيقة وقدّمها مع رز."],
["Dorez la viande avec oignon, ail et piment.","Ajoutez tomates, concentré, haricots cuits et épices.","Mijotez 40 minutes, servez avec du riz."]);
W("veg-chilli","Vegetable chilli","تشيلي خضار","Chili aux légumes","mx","ld","veg",50,{whitebeans:70,corn:.25,colpeppers:60,tomatoes:150,onions:40,garlic:4,hotpepper:6,spices:4,rice:70},
["Fry onion, garlic, peppers and chili.","Add tomatoes, cooked beans, corn and spices.","Simmer 30 minutes and serve with rice."],
["شوّح البصل والتوم والفلفل والفلفل الحامي.","زوّد الطماطم والفاصوليا المسلوقة والذرة والتوابل.","سيبها 30 دقيقة وقدّمها مع رز."],
["Faites revenir oignon, ail, poivrons et piment.","Ajoutez tomates, haricots cuits, maïs et épices.","Mijotez 30 minutes, servez avec du riz."]);
W("huevos-rancheros","Huevos rancheros","بيض رانشيروس","Huevos rancheros","mx","b","egg",20,{eggs:2,flour:50,tomatoes:120,onions:30,hotpepper:5,whitebeans:30,oil:10},
["Make a chunky tomato, onion and chili sauce.","Fry the eggs.","Serve the eggs on warm flatbreads with sauce and beans."],
["اعمل صوص طماطم وبصل وفلفل حامي حتت.","اقلي البيض.","قدّم البيض على أرغفة دافية بالصوص والفاصوليا."],
["Préparez une sauce tomate-oignon-piment.","Faites frire les œufs.","Servez sur des galettes chaudes avec la sauce et les haricots."]);
W("guacamole-alt","Pea guacamole with toast","جواكامولي بالبسلة مع توست","Guacamole de petits pois","mx","s","veg",15,{peas:100,lemons:15,onions:15,tomatoes:40,hotpepper:3,herbs:.15,oil:8,toast:2},
["Boil the peas and mash them.","Mix with lime, onion, tomato, chili and coriander.","Serve with toasted bread."],
["اسلق البسلة واهرسها.","اخلطها مع الليمون والبصل والطماطم والفلفل الحامي والكزبرة.","قدّمها مع توست محمّص."],
["Cuisez et écrasez les petits pois.","Mélangez citron vert, oignon, tomate, piment et coriandre.","Servez avec du pain grillé."]);
W("mexican-rice","Mexican tomato rice","رز مكسيكي بالطماطم","Riz à la mexicaine","mx","ld","veg",30,{rice:90,tomatoes:100,onions:30,garlic:4,peas:30,carrots:30,oil:12,spices:2},
["Fry the rice in oil until golden.","Add blended tomato, onion and garlic, then water.","Add peas and carrots and cook 18 minutes."],
["حمّر الرز في الزيت.","زوّد الطماطم والبصل والتوم المضروبين، وبعدين المية.","زوّد البسلة والجزر وسيبه 18 دقيقة."],
["Faites dorer le riz dans l'huile.","Ajoutez tomate, oignon et ail mixés, puis l'eau.","Ajoutez petits pois et carottes, cuisez 18 minutes."]);
W("enchiladas","Chicken enchiladas","إنشيلادا بالفراخ","Enchiladas au poulet","mx","ld","chicken",50,{flour:70,chickbreast:110,tomatoes:150,tompaste:.05,hotpepper:5,cheese:30,mozzarella:30,spices:3},
["Roll shredded spiced chicken in flatbreads.","Cover with a red chili tomato sauce.","Top with cheese and bake 20 minutes."],
["لف الفراخ المقطعة المتبّلة في أرغفة.","غطيها بصوص طماطم أحمر حراق.","حط الجبنة واخبزها 20 دقيقة."],
["Roulez le poulet effiloché épicé dans des galettes.","Nappez de sauce tomate pimentée.","Couvrez de fromage et enfournez 20 minutes."]);
W("tortilla-soup","Tortilla soup","شوربة تورتيا","Soupe tortilla","mx","ld","chicken",35,{chickbreast:80,tomatoes:150,onions:30,garlic:4,hotpepper:5,corn:.25,flour:30,oil:12,lemons:8},
["Simmer tomatoes, onion, garlic and chili and blend.","Add shredded chicken and corn and cook 10 minutes.","Top with crisp fried flatbread strips and lime."],
["سيب الطماطم والبصل والتوم والفلفل الحامي يغلوا واضربهم.","زوّد الفراخ المقطعة والذرة 10 دقايق.","زيّنها بشرايح عيش مقلية مقرمشة وليمون."],
["Mijotez tomates, oignon, ail et piment, puis mixez.","Ajoutez poulet effiloché et maïs 10 minutes.","Garnissez de lanières de galette frites et de citron."]);
W("elote","Mexican street corn","ذرة مكسيكي","Elote","mx","s","dairy",15,{corn:.5,mayo:10,cheese:15,lemons:8,spices:1},
["Heat the corn in a pan until charred.","Mix with mayonnaise, crumbled cheese and lime.","Sprinkle with chili powder."],
["سخّن الذرة في الطاسة لحد ما تتحمّر.","اخلطها مع المايونيز والجبنة المفتتة والليمون.","رش عليها شطة."],
["Faites griller le maïs à la poêle.","Mélangez avec mayonnaise, fromage émietté et citron vert.","Saupoudrez de piment."]);
W("fajitas","Chicken fajitas","فاهيتا فراخ","Fajitas au poulet","mx","ld","chicken",30,{chickbreast:140,colpeppers:80,onions:50,flour:70,lemons:10,spices:3,oil:12,yogurt:.5},
["Slice chicken, peppers and onion into strips.","Stir-fry hot with fajita spices and lime.","Serve in warm flatbreads with yogurt."],
["قطّع الفراخ والفلفل والبصل أصابع.","قلّبهم على نار عالية مع توابل الفاهيتا والليمون.","قدّمهم في أرغفة دافية مع زبادي."],
["Émincez poulet, poivrons et oignon.","Sautez à feu vif avec épices fajitas et citron.","Servez dans des galettes chaudes avec du yaourt."]);

/* ---------- American ---------- */
W("beef-burger","Classic beef burger","برجر لحمة كلاسيك","Burger de bœuf classique","us","ld","beef",25,{mince:150,bread:1,lettuce:.15,tomatoes:50,onions:20,roumi:20,potatoes:150,oil:15},
["Shape the mince into a thick patty and season.","Grill or fry 4 minutes each side and melt cheese on top.","Serve in a bun with lettuce, tomato and onion, and oven fries."],
["شكّل المفروم قرص تخين وتبّله.","اشويه أو حمّره 4 دقايق كل ناحية وسيّح عليه جبنة.","قدّمه في عيش مع خس وطماطم وبصل وبطاطس في الفرن."],
["Façonnez un steak épais et assaisonnez.","Grillez 4 minutes par face et faites fondre le fromage.","Servez dans un pain avec laitue, tomate, oignon et frites au four."]);
W("chicken-burger","Crispy chicken burger","برجر فراخ كريسبي","Burger de poulet croustillant","us","ld","chicken",35,{chickbreast:150,flour:20,eggs:.5,bread:1,lettuce:.15,mayo:15,oil:25},
["Coat the chicken in flour, egg and flour again.","Fry until crisp and cooked through.","Serve in a bun with lettuce and mayonnaise."],
["غطّي الفراخ بالدقيق والبيض والدقيق تاني.","اقليها لحد ما تقرمش وتستوي.","قدّمها في عيش مع خس ومايونيز."],
["Panez le poulet farine-œuf-farine.","Faites frire jusqu'à cuisson complète.","Servez dans un pain avec laitue et mayonnaise."]);
W("mac-cheese","Mac and cheese","ماك آند تشيز","Macaroni au fromage","us","ld","dairy",35,{pasta:110,milk:150,butter:15,flour:12,roumi:40,mozzarella:20},
["Boil the macaroni.","Make a sauce with butter, flour and milk and melt in the cheeses.","Mix with the pasta, top with more cheese and bake 15 minutes."],
["اسلق المكرونة.","اعمل صوص بالزبدة والدقيق واللبن وسيّح فيه الجبن.","اخلطه بالمكرونة وحط جبنة كمان واخبزها 15 دقيقة."],
["Faites cuire les macaronis.","Préparez une sauce beurre-farine-lait et faites-y fondre les fromages.","Mélangez aux pâtes, parsemez de fromage et gratinez 15 minutes."]);
W("pancakes","Fluffy pancakes with honey","بان كيك منفوش بالعسل","Pancakes moelleux au miel","us","bs","egg",25,{flour:70,eggs:1,milk:100,sugar:10,butter:8,honey:20,bananas:60},
["Whisk flour, sugar, egg, milk and a pinch of baking powder.","Cook small rounds on a buttered pan until bubbles appear, then flip.","Serve with honey and banana."],
["اخفق الدقيق والسكر والبيض واللبن ورشة بيكنج باودر.","سوّي دواير صغيرة في طاسة مدهونة زبدة لحد ما تظهر فقاقيع واقلبها.","قدّمها بالعسل والموز."],
["Fouettez farine, sucre, œuf, lait et une pincée de levure.","Cuisez de petits disques au beurre, retournez quand des bulles apparaissent.","Servez avec miel et banane."]);
W("bbq-chicken","Barbecue chicken with corn","فراخ باربكيو مع ذرة","Poulet barbecue et maïs","us","ld","chicken",60,{chicken:280,tompaste:.08,vinegar:10,sugar:12,honey:10,spices:3,corn:.3,potatoes:120},
["Mix tomato paste, vinegar, sugar, honey and spices into a sauce.","Brush over the chicken and roast 45 minutes, brushing again.","Serve with corn and potatoes."],
["اخلط الصلصة والخل والسكر والعسل والتوابل واعمل صوص.","ادهن بيه الفراخ واشويها 45 دقيقة وادهنها تاني.","قدّمها مع ذرة وبطاطس."],
["Mélangez concentré, vinaigre, sucre, miel et épices.","Badigeonnez le poulet et rôtissez 45 minutes en renouvelant.","Servez avec maïs et pommes de terre."]);
W("meatloaf","Meatloaf with mashed potatoes","رغيف لحمة مع بطاطس مهروسة","Pain de viande et purée","us","ld","beef",70,{mince:150,bread:.3,eggs:.5,onions:30,tompaste:.06,potatoes:200,milk:40,butter:10},
["Mix mince, soaked bread, egg, onion and seasoning and shape a loaf.","Brush with tomato paste and bake 50 minutes.","Serve slices with buttery mashed potato."],
["اخلط المفروم والعيش المنقوع والبيض والبصل والتوابل وشكّله رغيف.","ادهنه بالصلصة واخبزه 50 دقيقة.","قدّمه شرايح مع بطاطس مهروسة بالزبدة."],
["Mélangez viande, pain trempé, œuf, oignon et assaisonnement, formez un pain.","Badigeonnez de concentré et enfournez 50 minutes.","Servez en tranches avec une purée au beurre."]);
W("chicken-pot-pie","Chicken pot pie","تشيكن بوت باي","Tourte au poulet","us","ld","chicken",60,{chickbreast:120,flour:70,butter:30,milk:100,carrots:40,peas:40,potatoes:60,onions:30},
["Cook chicken and vegetables in a creamy sauce of butter, flour and milk.","Pour into a dish and cover with buttery dough.","Bake 30 minutes until golden."],
["سوّي الفراخ والخضار في صوص كريمي من الزبدة والدقيق واللبن.","صبه في صينية وغطيه بعجينة زبدة.","اخبزه 30 دقيقة لحد ما يحمر."],
["Cuisez poulet et légumes dans une sauce beurre-farine-lait.","Versez dans un plat et couvrez de pâte au beurre.","Enfournez 30 minutes."]);
W("clam-chowder","Fish chowder","شوربة سمك كريمية","Chaudrée de poisson","us","ld","fish",40,{tilapia:300,potatoes:120,onions:40,milk:150,butter:10,flour:8,corn:.2},
["Cook onion in butter, add flour, potatoes and water.","Simmer 15 minutes, then add milk, corn and fish pieces.","Cook 8 minutes more."],
["سوّي البصل في الزبدة، وزوّد الدقيق والبطاطس والمية.","سيبها 15 دقيقة، وبعدين زوّد اللبن والذرة وحتت السمك.","سيبها 8 دقايق كمان."],
["Faites fondre l'oignon au beurre, ajoutez farine, pommes de terre et eau.","Mijotez 15 minutes, puis ajoutez lait, maïs et poisson.","Cuisez encore 8 minutes."]);
W("coleslaw-sandwich","Tuna melt sandwich","ساندوتش تونة بالجبنة","Sandwich tuna melt","us","bld","fish",15,{toast:2,tuna:.5,mayo:10,roumi:20,onions:10,cabbage:40},
["Mix tuna with mayonnaise and onion.","Spread on toast and top with cheese.","Grill until melted and serve with shredded cabbage."],
["اخلط التونة بالمايونيز والبصل.","افردها على التوست وحط الجبنة.","شوّحها لحد ما تسيح وقدّمها مع كرنب مقطع."],
["Mélangez thon, mayonnaise et oignon.","Étalez sur le pain, couvrez de fromage.","Gratinez et servez avec du chou émincé."]);
W("grilled-cheese","Grilled cheese with tomato soup","توست جبنة مع شوربة طماطم","Croque au fromage et soupe de tomate","us","ld","dairy",25,{toast:2,roumi:30,butter:10,tomatoes:200,onions:30,milk:50},
["Cook tomatoes and onion, blend and add milk.","Fill toast with cheese and fry in butter until golden.","Serve the toastie with the soup."],
["سوّي الطماطم والبصل واضربهم وزوّد اللبن.","احشي التوست بالجبنة وحمّره في الزبدة.","قدّم التوست مع الشوربة."],
["Cuisez tomates et oignon, mixez et ajoutez le lait.","Garnissez le pain de fromage et dorez au beurre.","Servez avec la soupe."]);
W("buffalo-wings","Spicy chicken wings","أجنحة فراخ حراقة","Ailes de poulet épicées","us","ds","chicken",45,{chicken:250,butter:10,hotpepper:10,vinegar:5,spices:3,carrots:50,yogurt:.5},
["Season chicken pieces and bake until crisp, 40 minutes.","Melt butter with chili sauce and vinegar.","Toss and serve with carrot sticks and yogurt dip."],
["تبّل قطع الفراخ واخبزها لحد ما تقرمش 40 دقيقة.","سيّح الزبدة مع الشطة والخل.","قلّب الفراخ فيهم وقدّمها مع أصابع جزر وصوص زبادي."],
["Assaisonnez le poulet et cuisez au four 40 minutes.","Faites fondre beurre, sauce piquante et vinaigre.","Enrobez et servez avec carottes et sauce yaourt."]);
W("sloppy-joes","Sloppy joes","سلوبي جو","Sloppy joes","us","ld","beef",25,{mince:130,onions:30,colpeppers:30,tompaste:.08,sugar:5,vinegar:5,bread:1},
["Brown mince with onion and pepper.","Add tomato paste, sugar, vinegar and water and simmer 10 minutes.","Spoon into buns."],
["حمّر المفروم مع البصل والفلفل.","زوّد الصلصة والسكر والخل والمية وسيبه 10 دقايق.","حطه في العيش."],
["Dorez la viande avec oignon et poivron.","Ajoutez concentré, sucre, vinaigre et eau, mijotez 10 minutes.","Servez dans des petits pains."]);
W("cobb-salad","Cobb salad","سلطة كوب","Salade Cobb","us","ld","chicken",20,{chickbreast:110,eggs:1,lettuce:.3,tomatoes:80,roumi:20,corn:.15,oil:10,vinegar:6},
["Grill and slice the chicken; boil the egg.","Arrange lettuce, tomato, corn, egg, chicken and cheese in rows.","Dress with oil and vinegar."],
["اشوي الفراخ وقطّعها؛ واسلق البيضة.","رص الخس والطماطم والذرة والبيض والفراخ والجبنة صفوف.","تبّلها بالزيت والخل."],
["Grillez et tranchez le poulet ; faites durcir l'œuf.","Disposez laitue, tomate, maïs, œuf, poulet et fromage en rangées.","Assaisonnez d'huile et de vinaigre."]);
W("cornbread-chili","Corn muffins","مافن الذرة","Muffins au maïs","us","bs","egg",30,{flour:50,corn:.25,eggs:.5,milk:50,butter:10,sugar:8},
["Mix flour, sugar and a little baking powder.","Add egg, milk, melted butter and corn.","Bake in small cups 20 minutes."],
["اخلط الدقيق والسكر وشوية بيكنج باودر.","زوّد البيض واللبن والزبدة السايحة والذرة.","اخبزهم في قوالب صغيرة 20 دقيقة."],
["Mélangez farine, sucre et un peu de levure.","Ajoutez œuf, lait, beurre fondu et maïs.","Cuisez en petits moules 20 minutes."]);
W("oatmeal","Oatmeal with apple and cinnamon","شوفان بالتفاح والقرفة","Porridge pomme-cannelle","us","b","dairy",10,{oats:50,milk:200,apples:80,honey:10,spices:.5},
["Simmer oats in milk 5 minutes.","Add grated apple and cinnamon.","Sweeten with honey."],
["سيب الشوفان يغلي في اللبن 5 دقايق.","زوّد التفاح المبشور والقرفة.","حلّيه بالعسل."],
["Faites cuire l'avoine dans le lait 5 minutes.","Ajoutez la pomme râpée et la cannelle.","Sucrez au miel."]);
W("pb-banana-toast","Peanut butter banana toast","توست بزبدة الفول السوداني والموز","Tartine beurre de cacahuète et banane","us","bs","veg",5,{toast:2,pbutter:25,bananas:100,honey:5},
["Toast the bread.","Spread with peanut butter.","Top with sliced banana and a little honey."],
["حمّص العيش.","ادهنه بزبدة الفول السوداني.","حط عليه موز شرايح وشوية عسل."],
["Grillez le pain.","Tartinez de beurre de cacahuète.","Garnissez de banane et d'un peu de miel."]);
W("brownies","Cocoa brownies","براونيز بالكاكاو","Brownies au cacao","us","s","egg",40,{flour:20,cocoa:10,sugar:25,butter:15,eggs:.5,nuts:5},
["Melt butter and mix with sugar, cocoa and egg.","Fold in flour and nuts.","Bake 20 minutes and cut into squares."],
["سيّح الزبدة واخلطها مع السكر والكاكاو والبيض.","قلّب فيهم الدقيق والمكسرات براحة.","اخبزها 20 دقيقة وقطّعها مربعات."],
["Faites fondre le beurre, mélangez sucre, cacao et œuf.","Incorporez farine et noix.","Enfournez 20 minutes et coupez en carrés."]);
W("apple-pie","Apple pie","فطيرة التفاح","Tarte aux pommes","us","s","veg",70,{flour:50,butter:25,apples:120,sugar:15,spices:.5},
["Rub flour and butter into a dough and line a dish.","Fill with sliced apple, sugar and cinnamon.","Cover with dough and bake 45 minutes."],
["افرك الدقيق والزبدة واعمل عجينة وافردها في صينية.","املاها بالتفاح الشرايح والسكر والقرفة.","غطيها بعجينة واخبزها 45 دقيقة."],
["Sablez farine et beurre et foncez un moule.","Garnissez de pommes, sucre et cannelle.","Couvrez de pâte et enfournez 45 minutes."]);
W("scrambled-eggs-toast","Scrambled eggs on toast","بيض مخفوق على توست","Œufs brouillés sur toast","us","b","egg",10,{eggs:3,butter:8,milk:20,toast:2,tomatoes:50},
["Whisk eggs with a little milk.","Cook slowly in butter, stirring, until creamy.","Serve on toast with tomato."],
["اخفق البيض مع شوية لبن.","سوّيه على نار هادية في الزبدة وانت بتقلّب لحد ما يبقى كريمي.","قدّمه على توست مع طماطم."],
["Battez les œufs avec un peu de lait.","Cuisez doucement au beurre en remuant.","Servez sur du pain grillé avec de la tomate."]);
W("jambalaya","Chicken and shrimp jambalaya","جامبالايا بالفراخ والجمبري","Jambalaya poulet et crevettes","us","ld","chicken",45,{rice:85,chickbreast:90,shrimp:70,colpeppers:50,onions:40,tomatoes:100,garlic:4,spices:4,oil:12},
["Brown chicken, then fry onion, pepper and garlic.","Add rice, tomatoes, spices and water and cook 18 minutes.","Add shrimp for the last 5 minutes."],
["حمّر الفراخ، وبعدين شوّح البصل والفلفل والتوم.","زوّد الرز والطماطم والتوابل والمية وسيبه 18 دقيقة.","زوّد الجمبري في آخر 5 دقايق."],
["Dorez le poulet, puis oignon, poivron et ail.","Ajoutez riz, tomates, épices et eau, cuisez 18 minutes.","Ajoutez les crevettes les 5 dernières minutes."]);
W("fried-chicken","Southern fried chicken","فراخ مقلية على الطريقة الأمريكية","Poulet frit du Sud","us","ld","chicken",50,{chicken:280,milk:60,flour:30,spices:3,oil:35,cabbage:60,mayo:10},
["Soak chicken in milk with salt and spices.","Coat well in seasoned flour.","Fry until deep golden and serve with coleslaw."],
["انقع الفراخ في اللبن بالملح والتوابل.","غطيها كويس بالدقيق المتبّل.","اقليها لحد ما تدهب وقدّمها مع سلطة كرنب."],
["Faites tremper le poulet dans le lait épicé.","Enrobez de farine assaisonnée.","Faites frire et servez avec du coleslaw."]);
W("hot-dog-beef","Beef sausage hot dogs","هوت دوج بالسجق البقري","Hot-dogs saucisse de bœuf","us","ld","beef",20,{mince:110,spices:3,bread:1,onions:30,tompaste:.03,mayo:8},
["Shape spiced mince into sausages and grill.","Fry sliced onions until soft.","Serve in buns with onions and sauces."],
["شكّل المفروم المتبّل صوابع سجق واشويه.","شوّح البصل الشرايح لحد ما يطرى.","قدّمه في عيش مع البصل والصوصات."],
["Façonnez la viande épicée en saucisses et grillez.","Faites fondre les oignons émincés.","Servez dans des pains avec oignons et sauces."]);

/* ---------- British & Irish ---------- */
W("shepherds-pie","Shepherd's pie","شيبردز باي","Hachis Parmentier à l'anglaise","gb","ld","beef",70,{mince:130,onions:40,carrots:50,peas:40,tompaste:.05,potatoes:220,milk:40,butter:10},
["Cook mince with onion, carrot, peas and tomato paste.","Top with mashed potato.","Bake 25 minutes until golden."],
["سوّي المفروم مع البصل والجزر والبسلة والصلصة.","غطيه ببطاطس مهروسة.","اخبزه 25 دقيقة لحد ما يحمر."],
["Cuisez la viande avec oignon, carotte, petits pois et concentré.","Couvrez de purée.","Enfournez 25 minutes."]);
W("fish-chips","Fish and chips","فيش آند تشيبس","Fish and chips","gb","ld","fish",40,{tilapia:350,flour:40,potatoes:250,oil:40,lemons:10,peas:60},
["Cut potatoes into thick chips and fry or bake.","Dip fish in a thick flour and water batter and fry.","Serve with lemon and mashed peas."],
["قطّع البطاطس أصابع تخينة واقليها أو اشويها.","اغمس السمك في عجينة تقيلة من الدقيق والمية واقليه.","قدّمه مع ليمون وبسلة مهروسة."],
["Coupez des frites épaisses et faites-les frire ou cuire.","Plongez le poisson dans une pâte farine-eau et faites frire.","Servez avec citron et purée de petits pois."]);
W("full-breakfast","Full breakfast (halal)","فطار إنجليزي كامل (حلال)","Petit-déjeuner anglais (halal)","gb","b","egg",25,{eggs:2,beef:40,mushrooms:50,tomatoes:80,whitebeans:30,tompaste:.02,toast:2,oil:12},
["Fry eggs, thin beef slices, mushrooms and halved tomatoes.","Warm cooked beans in a little tomato sauce.","Serve everything with toast."],
["اقلي البيض وشرايح اللحمة الرفيعة والمشروم والطماطم المقسومة.","سخّن الفاصوليا المسلوقة في شوية صوص طماطم.","قدّم كل حاجة مع توست."],
["Faites frire œufs, fines tranches de bœuf, champignons et tomates.","Réchauffez les haricots dans un peu de sauce tomate.","Servez avec du pain grillé."]);
W("beans-on-toast","Beans on toast","فاصوليا على توست","Haricots sur toast","gb","bl","veg",20,{whitebeans:60,tompaste:.06,sugar:4,toast:2,butter:5},
["Cook soaked beans until soft.","Simmer them in tomato paste, a little sugar and water.","Serve on buttered toast."],
["اسلق الفاصوليا المنقوعة لحد ما تطرى.","سيبها في الصلصة وشوية سكر ومية.","قدّمها على توست بالزبدة."],
["Cuisez les haricots trempés.","Mijotez-les dans concentré, un peu de sucre et eau.","Servez sur du pain grillé beurré."]);
W("irish-stew","Irish lamb stew","يخنة ضاني أيرلندي","Ragoût irlandais","gb","ld","beef",120,{lamb:180,potatoes:200,carrots:80,onions:60,herbs:.1},
["Layer lamb, potatoes, carrots and onions in a pot.","Cover with water and season.","Simmer gently 1½ hours."],
["رص الضاني والبطاطس والجزر والبصل في حلة.","غطيهم بالمية وتبّلهم.","سيبهم على نار هادية ساعة ونص."],
["Superposez agneau, pommes de terre, carottes et oignons.","Couvrez d'eau et assaisonnez.","Mijotez doucement 1 h 30."]);
W("cottage-pie-veg","Lentil cottage pie","كوتيدج باي بالعدس","Cottage pie aux lentilles","gb","ld","veg",60,{lentils:70,carrots:60,onions:40,peas:40,tompaste:.05,potatoes:220,milk:40,butter:10},
["Cook lentils with onion, carrot, peas and tomato paste.","Top with mashed potato.","Bake 25 minutes."],
["سوّي العدس مع البصل والجزر والبسلة والصلصة.","غطيه ببطاطس مهروسة.","اخبزه 25 دقيقة."],
["Cuisez les lentilles avec oignon, carotte, petits pois et concentré.","Couvrez de purée.","Enfournez 25 minutes."]);
W("roast-chicken","Sunday roast chicken","فراخ روستو بالخضار","Poulet rôti du dimanche","gb","ld","chicken",90,{chicken:300,potatoes:200,carrots:80,onions:40,oil:15,flour:5,peas:50},
["Season the chicken and roast with potatoes, carrots and onion for 1¼ hours.","Make a gravy from the pan juices and a little flour.","Serve with peas."],
["تبّل الفراخ واشويها مع البطاطس والجزر والبصل ساعة وربع.","اعمل صوص من عصارة الصينية وشوية دقيق.","قدّمها مع بسلة."],
["Assaisonnez le poulet et rôtissez avec légumes 1 h 15.","Préparez une sauce avec le jus et un peu de farine.","Servez avec des petits pois."]);
W("cornish-pasty","Beef and potato pasty","فطيرة لحمة وبطاطس","Pasty au bœuf","gb","ld","beef",70,{flour:80,butter:25,beef:100,potatoes:80,onions:30,carrots:30},
["Make a buttery dough.","Fill with diced raw beef, potato, onion and carrot.","Fold, crimp and bake 45 minutes."],
["اعمل عجينة بالزبدة.","احشيها بمكعبات لحمة نية وبطاطس وبصل وجزر.","اطويها واقفلها واخبزها 45 دقيقة."],
["Préparez une pâte au beurre.","Garnissez de bœuf cru, pomme de terre, oignon et carotte en dés.","Pliez, soudez et enfournez 45 minutes."]);
W("scones","Scones with jam","سكونز بالمربى","Scones à la confiture","gb","s","dairy",30,{flour:50,butter:15,milk:30,sugar:8,strawberries:40,cream:15},
["Rub flour and butter, add milk and sugar to a soft dough.","Cut rounds and bake 12 minutes.","Serve with quick strawberry jam and cream."],
["افرك الدقيق والزبدة، وزوّد اللبن والسكر لحد ما تبقى عجينة طرية.","قطّعها دواير واخبزها 12 دقيقة.","قدّمها مع مربى فراولة سريعة وكريمة."],
["Sablez farine et beurre, ajoutez lait et sucre.","Découpez des disques et enfournez 12 minutes.","Servez avec confiture de fraises rapide et crème."]);
W("porridge-honey","Porridge with banana and honey","عصيدة شوفان بالموز والعسل","Porridge banane et miel","gb","b","dairy",10,{oats:50,milk:200,bananas:80,honey:10},
["Simmer oats in milk, stirring.","Top with sliced banana.","Drizzle with honey."],
["سيب الشوفان يغلي في اللبن وانت بتقلّب.","حط عليه موز شرايح.","رش عسل."],
["Cuisez l'avoine dans le lait en remuant.","Garnissez de banane.","Arrosez de miel."]);
W("bubble-squeak","Bubble and squeak with egg","بطاطس وكرنب محمرين مع بيضة","Bubble and squeak","gb","bl","egg",25,{potatoes:180,cabbage:100,onions:30,eggs:1,oil:15},
["Mash boiled potato with cooked cabbage and onion.","Fry in a pan until crisp on both sides.","Serve with a fried egg."],
["اهرس البطاطس المسلوقة مع الكرنب والبصل المستويين.","حمّرها في الطاسة لحد ما تقرمش من الناحيتين.","قدّمها مع بيضة مقلية."],
["Écrasez pommes de terre avec chou et oignon cuits.","Faites dorer à la poêle des deux côtés.","Servez avec un œuf au plat."]);
W("cauliflower-cheese","Cauliflower cheese","قرنبيط بالجبنة","Gratin de chou-fleur","gb","ld","dairy",40,{cauliflower:250,milk:150,butter:12,flour:12,roumi:35,bread:.5},
["Boil cauliflower until just soft.","Make a cheese sauce with butter, flour, milk and cheese.","Pour over, bake 20 minutes and serve with bread."],
["اسلق القرنبيط لحد ما يطرى.","اعمل صوص جبنة بالزبدة والدقيق واللبن والجبنة.","صبه عليه واخبزه 20 دقيقة وقدّمه مع عيش."],
["Cuisez le chou-fleur.","Préparez une sauce fromage beurre-farine-lait.","Nappez, gratinez 20 minutes et servez avec du pain."]);
/* ---------- Turkish ---------- */
W("menemen","Menemen","منمن","Menemen","tr","bd","egg",15,{eggs:3,tomatoes:150,colpeppers:50,onions:25,oil:10,bread:1},
["Fry peppers and onion in oil.","Add grated tomatoes and cook 5 minutes.","Stir in the eggs gently until soft-set and serve with bread."],
["شوّح الفلفل والبصل في الزيت.","زوّد الطماطم المبشورة وسيبها 5 دقايق.","قلّب فيها البيض براحة لحد ما يتماسك طري وقدّمه مع عيش."],
["Faites revenir poivrons et oignon.","Ajoutez les tomates râpées 5 minutes.","Incorporez doucement les œufs et servez avec du pain."]);
W("adana-kebab","Adana kebab","كباب أضنة","Kebab Adana","tr","ld","beef",35,{mince:160,onions:30,hotpepper:8,spices:3,bread:1,tomatoes:60,herbs:.15},
["Mix mince with grated onion, chili and spices.","Shape long kebabs on skewers and grill.","Serve with bread, grilled tomato and herbs."],
["اخلط المفروم مع البصل المبشور والفلفل الحامي والتوابل.","شكّله كباب طويل على أسياخ واشويه.","قدّمه مع عيش وطماطم مشوية وخضرة."],
["Mélangez la viande avec oignon râpé, piment et épices.","Façonnez de longs kebabs sur brochettes et grillez.","Servez avec pain, tomate grillée et herbes."]);
W("iskender","Iskender kebab","كباب إسكندر","Iskender kebab","tr","ld","beef",40,{beef:140,bread:1,tompaste:.06,butter:12,yogurt:1},
["Grill thin slices of beef.","Lay them on cubes of bread and pour over hot tomato sauce.","Add yogurt and drizzle with melted butter."],
["اشوي شرايح لحمة رفيعة.","حطها على مكعبات عيش وصب عليها صوص طماطم سخن.","حط زبادي ورش زبدة سايحة."],
["Grillez de fines tranches de bœuf.","Posez-les sur du pain en cubes et nappez de sauce tomate chaude.","Ajoutez yaourt et beurre fondu."]);
W("lahmacun","Lahmacun","لحم بعجين تركي","Lahmacun","tr","ld","beef",60,{flour:80,yeast:.2,mince:80,tomatoes:60,onions:30,colpeppers:30,herbs:.2,lemons:10,spices:2},
["Make a dough and roll very thin rounds.","Spread with mince mixed with tomato, onion, pepper and spices.","Bake hot 8 minutes and serve with herbs and lemon."],
["اعمل عجينة وافردها دواير رفيعة جدًا.","افرد عليها المفروم مخلوط بالطماطم والبصل والفلفل والتوابل.","اخبزها في فرن سخن 8 دقايق وقدّمها مع خضرة وليمون."],
["Préparez une pâte et abaissez des disques très fins.","Étalez la viande mélangée à tomate, oignon, poivron et épices.","Enfournez très chaud 8 minutes, servez avec herbes et citron."]);
W("pide","Cheese and egg pide","بيدا بالجبنة والبيض","Pide fromage et œuf","tr","ld","dairy",60,{flour:90,yeast:.25,cheese:50,mozzarella:30,eggs:1,butter:8},
["Make a dough and shape boat-like ovals.","Fill with cheese and bake 10 minutes.","Crack an egg in the middle and bake 5 more minutes, then brush with butter."],
["اعمل عجينة وشكّلها زي المركب.","احشيها بالجبنة واخبزها 10 دقايق.","اكسر بيضة في النص واخبزها 5 دقايق كمان، وادهنها زبدة."],
["Préparez une pâte en forme de barque.","Garnissez de fromage et enfournez 10 minutes.","Cassez un œuf au centre, 5 minutes de plus, puis beurrez."]);
W("mercimek","Turkish red lentil soup","شوربة عدس تركي","Soupe de lentilles turque","tr","ld","veg",35,{lentils:70,onions:40,carrots:40,tompaste:.03,butter:8,spices:2,lemons:8,bread:.5},
["Cook onion and carrot in butter with tomato paste.","Add lentils and water and simmer 25 minutes, then blend.","Serve with lemon, chili butter and bread."],
["سوّي البصل والجزر في الزبدة مع الصلصة.","زوّد العدس والمية وسيبها 25 دقيقة واضربها.","قدّمها مع ليمون وزبدة بالشطة وعيش."],
["Faites revenir oignon et carotte au beurre avec le concentré.","Ajoutez lentilles et eau, 25 minutes, puis mixez.","Servez avec citron, beurre pimenté et pain."]);
W("imam-bayildi","Stuffed eggplant imam bayildi","باذنجان إمام بايلدي","Imam bayildi","tr","ld","veg",60,{eggplant:250,onions:80,tomatoes:120,garlic:6,oil:25,herbs:.15,rice:60},
["Fry the whole eggplants lightly and split them.","Fill with onion, garlic and tomato cooked in oil.","Bake 30 minutes and serve with rice."],
["اقلي الباذنجان كامل شوية وافتحه بالطول.","احشيه بالبصل والتوم والطماطم المطبوخين في الزيت.","اخبزه 30 دقيقة وقدّمه مع رز."],
["Faites frire légèrement les aubergines entières et fendez-les.","Garnissez d'oignon, d'ail et de tomate cuits à l'huile.","Enfournez 30 minutes, servez avec du riz."]);
W("karniyarik","Eggplant stuffed with mince","باذنجان محشي مفروم تركي","Karnıyarık","tr","ld","beef",60,{eggplant:250,mince:100,onions:40,tomatoes:100,colpeppers:30,oil:20,rice:60},
["Fry the eggplants and split them open.","Fill with mince cooked with onion, pepper and tomato.","Bake 25 minutes and serve with rice."],
["اقلي الباذنجان وافتحه.","احشيه بالمفروم المطبوخ بالبصل والفلفل والطماطم.","اخبزه 25 دقيقة وقدّمه مع رز."],
["Faites frire les aubergines et ouvrez-les.","Garnissez de viande cuite avec oignon, poivron et tomate.","Enfournez 25 minutes, servez avec du riz."]);
W("manti","Turkish dumplings with yogurt","مانتي بالزبادي","Manti au yaourt","tr","ld","beef",70,{flour:80,mince:80,onions:20,yogurt:1,garlic:3,butter:10,tompaste:.02,spices:1},
["Roll thin dough and cut small squares.","Fill with spiced mince and pinch closed; boil 10 minutes.","Serve with garlic yogurt and red pepper butter."],
["افرد عجينة رفيعة وقطّعها مربعات صغيرة.","احشيها بالمفروم المتبّل واقفلها؛ واسلقها 10 دقايق.","قدّمها مع زبادي بالتوم وزبدة بالبابريكا."],
["Abaissez une pâte fine et découpez de petits carrés.","Garnissez de viande épicée, pincez ; pochez 10 minutes.","Servez avec yaourt à l'ail et beurre au paprika."]);
W("kofte-tr","Turkish köfte with salad","كفتة تركي بالسلطة","Köfte turques et salade","tr","ld","beef",30,{mince:150,onions:30,bread:.3,spices:2,tomatoes:80,cucumber:60,bulgur:40},
["Mix mince with onion, soaked bread and spices and shape small patties.","Grill or fry.","Serve with bulgur and a tomato-cucumber salad."],
["اخلط المفروم مع البصل والعيش المنقوع والتوابل وشكّله أقراص صغيرة.","اشويها أو اقليها.","قدّمها مع برغل وسلطة طماطم وخيار."],
["Mélangez viande, oignon, pain trempé et épices en petites galettes.","Grillez ou poêlez.","Servez avec boulgour et salade tomate-concombre."]);
W("bulgur-pilaf","Bulgur pilaf with tomato","برغل بالطماطم","Pilaf de boulgour à la tomate","tr","ld","veg",30,{bulgur:90,tomatoes:80,tompaste:.03,onions:30,colpeppers:30,butter:10},
["Cook onion and pepper in butter with tomato paste.","Add bulgur, chopped tomato and water.","Cover and cook 15 minutes, then rest 10 minutes."],
["سوّي البصل والفلفل في الزبدة مع الصلصة.","زوّد البرغل والطماطم المقطعة والمية.","غطيه 15 دقيقة وسيبه يرتاح 10 دقايق."],
["Faites revenir oignon et poivron au beurre avec le concentré.","Ajoutez boulgour, tomate et eau.","Couvrez 15 minutes puis laissez reposer 10 minutes."]);
W("simit-breakfast","Turkish breakfast plate","طبق فطار تركي","Petit-déjeuner turc","tr","b","dairy",10,{bread:1,cheese:40,eggs:1,tomatoes:60,cucumber:60,honey:10,butter:8},
["Boil the egg.","Arrange cheese, tomato and cucumber on a plate.","Serve with bread, butter and honey."],
["اسلق البيضة.","رص الجبنة والطماطم والخيار في طبق.","قدّمه مع عيش وزبدة وعسل."],
["Faites cuire l'œuf.","Disposez fromage, tomate et concombre.","Servez avec pain, beurre et miel."]);
W("sutlac","Baked rice pudding","أرز باللبن في الفرن","Sütlaç","tr","s","dairy",50,{rice:25,milk:200,sugar:20,spices:.5},
["Cook rice in water, then add milk and simmer 25 minutes.","Add sugar and pour into dishes.","Brown the tops under a hot grill and dust with cinnamon."],
["سوّي الرز في المية، وزوّد اللبن وسيبه 25 دقيقة.","زوّد السكر وصبه في طواجن.","حمّر الوش تحت شواية سخنة ورش قرفة."],
["Cuisez le riz à l'eau, ajoutez le lait et mijotez 25 minutes.","Sucrez et versez en ramequins.","Dorez sous le gril et saupoudrez de cannelle."]);
W("tavuk-sis","Chicken shish with rice","شيش طاووق تركي بالرز","Tavuk şiş et riz","tr","ld","chicken",40,{chickbreast:160,yogurt:.5,tompaste:.03,garlic:4,lemons:10,spices:2,rice:80,colpeppers:40},
["Marinate chicken cubes in yogurt, tomato paste, garlic and lemon.","Thread with peppers and grill 12 minutes.","Serve with buttery rice."],
["تبّل مكعبات الفراخ بالزبادي والصلصة والتوم والليمون.","اشبكها مع الفلفل واشويها 12 دقيقة.","قدّمها مع رز بالزبدة."],
["Marinez le poulet dans yaourt, concentré, ail et citron.","Embrochez avec poivrons et grillez 12 minutes.","Servez avec du riz au beurre."]);
W("borek","Cheese börek rolls","بوريك بالجبنة","Börek au fromage","tr","bs","dairy",45,{flour:60,cheese:60,eggs:.5,herbs:.15,butter:12,milk:30},
["Mix white cheese with egg and herbs.","Roll in thin dough sheets brushed with butter and milk.","Bake 25 minutes until golden."],
["اخلط الجبنة البيضا مع البيض والخضرة.","لفها في رقايق عجين مدهونة بالزبدة واللبن.","اخبزها 25 دقيقة لحد ما تحمر."],
["Mélangez fromage blanc, œuf et herbes.","Roulez dans des feuilles de pâte beurrées.","Enfournez 25 minutes."]);
W("hunkar","Beef on creamy eggplant","لحمة على باذنجان كريمي","Hünkar beğendi","tr","ld","beef",90,{beef:160,eggplant:200,milk:100,butter:12,flour:10,roumi:15,tomatoes:80,onions:40},
["Stew beef with onion and tomatoes 1 hour.","Roast eggplants, mash and stir into a cheese sauce.","Serve the beef on the eggplant cream."],
["سوّي اللحمة مع البصل والطماطم ساعة.","اشوي الباذنجان واهرسه وقلّبه في صوص جبنة.","قدّم اللحمة على كريمة الباذنجان."],
["Mijotez le bœuf avec oignon et tomates 1 heure.","Rôtissez les aubergines, écrasez-les dans une sauce fromage.","Servez le bœuf sur la crème d'aubergine."]);
W("baklava-lite","Easy baklava","بقلاوة سهلة","Baklava facile","tr","s","veg",60,{flour:30,nuts:20,butter:15,sugar:20,honey:10,lemons:3},
["Layer thin dough sheets brushed with butter and chopped nuts.","Cut into diamonds and bake 35 minutes.","Pour cool syrup of sugar, honey and lemon over the hot pastry."],
["رص رقايق عجين مدهونة زبدة مع مكسرات مجروشة.","قطّعها معينات واخبزها 35 دقيقة.","صب شربات ساقع من السكر والعسل والليمون على البقلاوة السخنة."],
["Superposez des feuilles beurrées et des noix hachées.","Coupez en losanges et enfournez 35 minutes.","Versez un sirop froid sucre-miel-citron sur la pâtisserie chaude."]);

/* ---------- Levantine ---------- */
W("shish-tawook","Shish tawook","شيش طاووق","Chich taouk","lv","ld","chicken",40,{chickbreast:170,yogurt:.5,garlic:5,lemons:15,tompaste:.02,oil:10,bread:1,potatoes:120},
["Marinate chicken in yogurt, garlic, lemon and tomato paste.","Thread on skewers and grill.","Serve with bread, garlic sauce and potatoes."],
["تبّل الفراخ بالزبادي والتوم والليمون والصلصة.","اشبكها في أسياخ واشويها.","قدّمها مع عيش وتومية وبطاطس."],
["Marinez le poulet dans yaourt, ail, citron et concentré.","Embrochez et grillez.","Servez avec pain, sauce à l'ail et pommes de terre."]);
W("chicken-shawarma-lv","Levantine chicken shawarma plate","طبق شاورما فراخ شامي","Assiette chawarma au poulet","lv","ld","chicken",40,{chickbreast:170,yogurt:.4,garlic:6,lemons:15,spices:4,oil:15,bread:1,cucumber:50,tomatoes:50},
["Marinate thin chicken slices with shawarma spices, lemon and yogurt.","Fry on high heat until charred.","Serve with bread, garlic sauce, pickles and tomato."],
["تبّل شرايح الفراخ الرفيعة بتوابل الشاورما والليمون والزبادي.","حمّرها على نار عالية.","قدّمها مع عيش وتومية ومخلل وطماطم."],
["Marinez de fines tranches de poulet aux épices chawarma.","Saisissez à feu vif.","Servez avec pain, sauce à l'ail, pickles et tomate."]);
W("tabbouleh","Tabbouleh","تبولة","Taboulé","lv","lds","veg",20,{bulgur:25,herbs:.6,tomatoes:120,onions:20,lemons:20,oil:15},
["Soak fine bulgur 10 minutes.","Chop plenty of parsley, mint, tomato and onion finely.","Mix with lemon juice, oil and salt."],
["انقع البرغل الناعم 10 دقايق.","افرم بقدونس ونعناع كتير وطماطم وبصل ناعم.","اخلطهم بعصير الليمون والزيت والملح."],
["Faites tremper le boulgour fin 10 minutes.","Hachez finement persil, menthe, tomate et oignon.","Assaisonnez de citron, huile et sel."]);
W("fattoush","Fattoush","فتوش","Fattouche","lv","lds","veg",20,{lettuce:.3,tomatoes:100,cucumber:80,colpeppers:30,herbs:.2,bread:.5,lemons:15,oil:15,spices:1},
["Toast or fry pieces of bread until crisp.","Chop lettuce, tomato, cucumber, pepper and herbs.","Toss with lemon, oil, sumac and the bread."],
["حمّص أو اقلي حتت العيش لحد ما تقرمش.","قطّع الخس والطماطم والخيار والفلفل والخضرة.","قلّبهم مع الليمون والزيت والسماق والعيش."],
["Grillez ou faites frire des morceaux de pain.","Coupez laitue, tomate, concombre, poivron et herbes.","Mélangez avec citron, huile, sumac et le pain."]);
W("mujaddara","Mujaddara","مجدّرة","Moujaddara","lv","ld","veg",50,{lentils:70,rice:50,onions:120,oil:20,spices:1,yogurt:.5},
["Boil brown lentils halfway, then add rice and cook together.","Fry sliced onions slowly until dark and crisp.","Top the lentils and rice with the onions and serve with yogurt."],
["اسلق العدس بجبة لنصه، وزوّد الرز وسوّيهم مع بعض.","حمّر البصل الشرايح على نار هادية لحد ما يغمق ويقرمش.","حط البصل على العدس والرز وقدّمه مع زبادي."],
["Précuisez les lentilles, ajoutez le riz et cuisez ensemble.","Faites frire lentement les oignons jusqu'à ce qu'ils soient bruns.","Garnissez et servez avec du yaourt."]);
W("maqluba","Maqluba","مقلوبة","Maqlouba","lv","ld","chicken",80,{chicken:220,rice:90,eggplant:120,cauliflower:80,tomatoes:50,oil:25,spices:4,nuts:8},
["Boil the chicken with spices and fry eggplant and cauliflower.","Layer tomato, chicken, vegetables and rice in a pot and add broth.","Cook 30 minutes, then turn it out upside down and top with nuts."],
["اسلق الفراخ بالتوابل واقلي الباذنجان والقرنبيط.","رص الطماطم والفراخ والخضار والرز في حلة وزوّد الشوربة.","سيبها 30 دقيقة واقلبها وزيّنها بالمكسرات."],
["Cuisez le poulet aux épices et faites frire aubergine et chou-fleur.","Superposez tomate, poulet, légumes et riz, ajoutez le bouillon.","Cuisez 30 minutes, démoulez à l'envers et parsemez de noix."]);
W("musakhan","Musakhan chicken with onions","مسخن","Moussakhan","lv","ld","chicken",70,{chicken:250,onions:150,oil:25,spices:4,bread:1.5,nuts:8},
["Roast chicken rubbed with sumac and spices.","Cook lots of sliced onion slowly in oil with sumac.","Spread onions on bread, top with chicken and bake 10 minutes."],
["اشوي الفراخ المدهونة بالسماق والتوابل.","سوّي بصل شرايح كتير على نار هادية في الزيت بالسماق.","افرد البصل على العيش وحط الفراخ واخبزه 10 دقايق."],
["Rôtissez le poulet frotté de sumac et d'épices.","Faites confire beaucoup d'oignons au sumac.","Étalez les oignons sur le pain, ajoutez le poulet et enfournez 10 minutes."]);
W("kibbeh","Baked kibbeh","كبة بالصينية","Kebbé au four","lv","ld","beef",70,{bulgur:60,mince:120,onions:40,nuts:10,spices:3,oil:15,yogurt:.5},
["Knead fine bulgur with half the mince and grated onion.","Spread half in a tray, add a layer of mince fried with onion and nuts, and cover.","Score, brush with oil and bake 35 minutes; serve with yogurt."],
["اعجن البرغل الناعم مع نص المفروم والبصل المبشور.","افرد نصه في صينية، وحط طبقة مفروم مشوّح بالبصل والمكسرات، وغطيه.","قطّعه وادهنه زيت واخبزه 35 دقيقة؛ وقدّمه مع زبادي."],
["Pétrissez boulgour fin, moitié de la viande et oignon râpé.","Étalez-en la moitié, ajoutez la viande sautée aux oignons et noix, couvrez.","Quadrillez, huilez et enfournez 35 minutes ; servez avec du yaourt."]);
W("manakish","Za'atar manakish","مناقيش زعتر","Manakish au zaatar","lv","bs","veg",50,{flour:80,yeast:.2,oil:20,herbs:.1,spices:3,tomatoes:40,cucumber:40},
["Make a dough and let it rise.","Roll rounds and spread with za'atar mixed with oil.","Bake 8 minutes and serve with tomato and cucumber."],
["اعمل عجينة وسيبها تخمر.","افردها دواير وادهنها زعتر بالزيت.","اخبزها 8 دقايق وقدّمها مع طماطم وخيار."],
["Préparez une pâte et laissez lever.","Abaissez des disques et étalez le zaatar à l'huile.","Enfournez 8 minutes, servez avec tomate et concombre."]);
W("manakish-cheese","Cheese manakish","مناقيش جبنة","Manakish au fromage","lv","bs","dairy",50,{flour:80,yeast:.2,mozzarella:40,cheese:30,oil:8},
["Make a dough and let it rise.","Roll rounds and cover with mixed cheeses.","Bake 8 minutes until bubbling."],
["اعمل عجينة وسيبها تخمر.","افردها دواير وغطيها بخليط الجبن.","اخبزها 8 دقايق لحد ما تفور."],
["Préparez une pâte et laissez lever.","Abaissez et couvrez de fromages.","Enfournez 8 minutes."]);
W("hummus-meat","Hummus with spiced mince","حمص باللحمة","Houmous à la viande","lv","ld","beef",30,{chickpeas:70,tahini:20,lemons:15,garlic:3,mince:80,nuts:8,oil:12,bread:1},
["Blend cooked chickpeas with tahini, lemon, garlic and water.","Fry mince with spices and pine nuts or almonds.","Spread the hummus, top with the meat and serve with bread."],
["اضرب الحمص المسلوق مع الطحينة والليمون والتوم والمية.","شوّح المفروم مع التوابل والمكسرات.","افرد الحمص وحط اللحمة فوقه وقدّمه مع عيش."],
["Mixez pois chiches cuits, tahini, citron, ail et eau.","Faites revenir la viande avec épices et pignons ou amandes.","Étalez le houmous, garnissez de viande, servez avec du pain."]);
W("moutabal","Moutabal","متبل","Moutabal","lv","ds","veg",30,{eggplant:200,tahini:20,lemons:10,garlic:3,yogurt:.3,oil:8,bread:1},
["Roast the eggplant until soft and smoky, then peel.","Mash with tahini, yogurt, lemon and garlic.","Drizzle with oil and serve with bread."],
["اشوي الباذنجان لحد ما يطرى ويتدخن وقشّره.","اهرسه مع الطحينة والزبادي والليمون والتوم.","رش زيت وقدّمه مع عيش."],
["Rôtissez l'aubergine jusqu'à ce qu'elle soit fondante, pelez.","Écrasez avec tahini, yaourt, citron et ail.","Arrosez d'huile, servez avec du pain."]);
W("muhammara","Muhammara","محمرة","Mouhammara","lv","s","veg",20,{colpeppers:120,nuts:20,bread:.3,molasses:8,oil:12,spices:1,toast:1},
["Roast the red peppers and peel.","Blend with nuts, bread, molasses, oil and cumin.","Serve with bread."],
["اشوي الفلفل الأحمر وقشّره.","اضربه مع المكسرات والعيش والعسل الأسود والزيت والكمون.","قدّمه مع عيش."],
["Rôtissez et pelez les poivrons rouges.","Mixez avec noix, pain, mélasse, huile et cumin.","Servez avec du pain."]);
W("shakriyeh","Beef in yogurt sauce","شاكرية","Chakriyé","lv","ld","beef",100,{beef:170,yogurt:1.5,onions:40,flour:5,eggs:.2,rice:80},
["Boil the beef with onion until tender.","Cook yogurt with a little flour and egg, stirring, until it thickens.","Add the meat and broth and serve with rice."],
["اسلق اللحمة مع البصل لحد ما تطرى.","سوّي الزبادي مع شوية دقيق وبيض وانت بتقلّب لحد ما يتقل.","زوّد اللحمة والشوربة وقدّمها مع رز."],
["Cuisez le bœuf avec l'oignon jusqu'à ce qu'il soit tendre.","Cuisez le yaourt avec farine et œuf en remuant jusqu'à épaississement.","Ajoutez viande et bouillon, servez avec du riz."]);
W("fatteh-hummus","Chickpea fatteh","فتة حمص","Fatteh aux pois chiches","lv","bld","dairy",25,{chickpeas:60,bread:1,yogurt:1.5,tahini:15,garlic:3,nuts:10,butter:10},
["Toast pieces of bread.","Cover with warm chickpeas and their water.","Top with garlic-tahini yogurt, fried nuts and butter."],
["حمّص حتت العيش.","غطيها بالحمص الدافي وميته.","حط زبادي بالطحينة والتوم، ومكسرات محمرة وزبدة."],
["Grillez des morceaux de pain.","Couvrez de pois chiches chauds avec leur eau.","Nappez de yaourt ail-tahini, noix frites et beurre."]);
W("sfiha","Meat sfiha","صفيحة باللحمة","Sfiha à la viande","lv","ls","beef",60,{flour:70,yeast:.2,mince:80,tomatoes:50,onions:30,molasses:5,spices:2},
["Make a dough and roll small rounds.","Top with mince mixed with tomato, onion and spices.","Pinch into squares and bake 12 minutes."],
["اعمل عجينة وافردها دواير صغيرة.","حط عليها المفروم مخلوط بالطماطم والبصل والتوابل.","اقفلها مربعات واخبزها 12 دقيقة."],
["Préparez une pâte et abaissez de petits disques.","Garnissez de viande, tomate, oignon et épices.","Pincez en carrés et enfournez 12 minutes."]);
W("freekeh-chicken","Chicken with bulgur pilaf","فراخ ببرغل بيلاف","Poulet au pilaf de boulgour","lv","ld","chicken",60,{chicken:230,bulgur:80,onions:40,nuts:10,butter:10,spices:3},
["Boil the chicken with spices to make a broth.","Cook bulgur and onion in butter, then add broth.","Serve with the chicken on top and toasted nuts."],
["اسلق الفراخ بالتوابل واعمل شوربة.","سوّي البرغل والبصل في الزبدة، وزوّد الشوربة.","قدّمه والفراخ فوقه مع مكسرات محمّصة."],
["Cuisez le poulet aux épices pour un bouillon.","Faites revenir boulgour et oignon au beurre, ajoutez le bouillon.","Servez avec le poulet et des noix grillées."]);
W("kafta-tray","Kafta tray with potatoes","صينية كفتة بالبطاطس","Kafta au four aux pommes de terre","lv","ld","beef",60,{mince:140,onions:30,herbs:.2,potatoes:180,tomatoes:120,spices:2,oil:10},
["Mix mince with onion, parsley and spices and spread in a tray.","Add sliced potatoes and tomatoes on top.","Add a little water and bake 45 minutes."],
["اخلط المفروم مع البصل والبقدونس والتوابل وافرده في صينية.","حط عليه بطاطس وطماطم شرايح.","زوّد شوية مية واخبزها 45 دقيقة."],
["Mélangez viande, oignon, persil et épices et étalez en plat.","Couvrez de pommes de terre et tomates en tranches.","Ajoutez un peu d'eau et enfournez 45 minutes."]);
W("sayadieh-lv","Lebanese fish with onion rice","صيادية لبناني","Sayadiyé libanaise","lv","ld","fish",60,{tilapia:350,rice:80,onions:100,oil:20,spices:3,nuts:8,lemons:10},
["Fry onions until dark and fry the fish.","Cook rice in water coloured by the onions with spices.","Serve the fish on the rice with nuts and lemon."],
["حمّر البصل لحد ما يغمق واقلي السمك.","سوّي الرز في مية متلونة بالبصل والتوابل.","قدّم السمك على الرز مع مكسرات وليمون."],
["Faites brunir les oignons et frire le poisson.","Cuisez le riz dans l'eau colorée par les oignons et les épices.","Servez le poisson sur le riz avec noix et citron."]);
W("labneh-plate","Labneh breakfast plate","طبق لبنة للفطار","Assiette de labné","lv","b","dairy",5,{yogurt:2,oil:10,herbs:.1,cucumber:50,tomatoes:50,bread:1},
["Strain yogurt overnight in a cloth to make labneh.","Spread on a plate with oil and mint.","Serve with cucumber, tomato and bread."],
["صفّي الزبادي من بالليل في قماشة عشان يبقى لبنة.","افردها في طبق بالزيت والنعناع.","قدّمها مع خيار وطماطم وعيش."],
["Égouttez le yaourt une nuit dans un linge.","Étalez avec huile et menthe.","Servez avec concombre, tomate et pain."]);
W("knafeh-lite","Cheese knafeh","كنافة بالجبنة","Knafeh au fromage","lv","s","dairy",40,{semolina:40,butter:15,mozzarella:40,cheese:20,sugar:20,nuts:5},
["Rub semolina with melted butter and press half into a tray.","Add a layer of mixed cheeses and cover with the rest.","Bake 20 minutes and pour over sugar syrup."],
["افرك السميد مع الزبدة السايحة وافرد نصه في صينية.","حط طبقة من خليط الجبن وغطيه بالباقي.","اخبزها 20 دقيقة وصب عليها شربات."],
["Mélangez semoule et beurre fondu, tassez la moitié.","Ajoutez les fromages et couvrez du reste.","Enfournez 20 minutes et arrosez de sirop."]);
W("lentil-soup-lv","Lebanese lentil and chard soup","شوربة عدس بالسلق","Soupe de lentilles aux blettes","lv","ld","veg",40,{lentils:70,spinach:100,potatoes:60,onions:40,garlic:4,lemons:20,oil:12},
["Boil brown lentils and potato.","Add spinach and fried onion and garlic.","Finish with plenty of lemon juice."],
["اسلق العدس بجبة والبطاطس.","زوّد السبانخ والبصل والتوم المحمرين.","زوّد عصير ليمون كتير."],
["Cuisez lentilles brunes et pomme de terre.","Ajoutez épinards, oignon et ail frits.","Finissez avec beaucoup de citron."]);
W("warak-enab","Stuffed cabbage rolls, Syrian style","محشي كرنب شامي","Feuilles de chou farcies à la syrienne","lv","ld","veg",80,{cabbage:200,rice:60,tomatoes:80,herbs:.2,lemons:15,garlic:5,oil:15,spices:2},
["Soften cabbage leaves in boiling water.","Roll them around rice mixed with tomato, herbs and spices.","Cook in water with garlic and lemon 45 minutes."],
["طرّي ورق الكرنب في مية بتغلي.","لفه حوالين رز مخلوط بالطماطم والخضرة والتوابل.","سوّيه في مية بالتوم والليمون 45 دقيقة."],
["Blanchissez les feuilles de chou.","Roulez-les autour de riz à la tomate, aux herbes et épices.","Cuisez dans l'eau à l'ail et au citron 45 minutes."]);

/* ---------- Gulf & Yemeni ---------- */
W("kabsa","Chicken kabsa","كبسة فراخ","Kabsa au poulet","gf","ld","chicken",70,{chicken:250,rice:90,tomatoes:80,onions:50,carrots:40,garlic:4,oil:15,spices:5,nuts:8},
["Fry onion and garlic, add chicken, tomatoes and kabsa spices.","Add water and cook 30 minutes; take out the chicken and brown it.","Cook rice and grated carrot in the broth and serve with the chicken and nuts."],
["شوّح البصل والتوم، وزوّد الفراخ والطماطم وبهارات الكبسة.","زوّد المية وسيبها 30 دقيقة؛ وطلّع الفراخ وحمّرها.","سوّي الرز والجزر المبشور في المرقة وقدّمه مع الفراخ والمكسرات."],
["Faites revenir oignon et ail, ajoutez poulet, tomates et épices kabsa.","Ajoutez l'eau 30 minutes ; sortez le poulet et dorez-le.","Cuisez riz et carotte râpée dans le bouillon, servez avec poulet et noix."]);
W("lamb-mandi","Lamb mandi","مندي ضاني","Mandi d'agneau","gf","ld","beef",120,{lamb:220,rice:90,onions:40,spices:5,oil:12,nuts:8},
["Rub lamb with mandi spices and roast covered 1½ hours.","Cook spiced rice with onion in the lamb juices.","Serve the lamb on the rice with fried nuts."],
["ادهن الضاني ببهارات المندي واشويه متغطي ساعة ونص.","سوّي الرز المتبّل بالبصل في عصارة الضاني.","قدّم الضاني على الرز مع مكسرات محمرة."],
["Frottez l'agneau d'épices mandi et rôtissez couvert 1 h 30.","Cuisez le riz épicé avec l'oignon dans le jus.","Servez l'agneau sur le riz avec des noix frites."]);
W("chicken-mandi","Chicken mandi","مندي فراخ","Mandi au poulet","gf","ld","chicken",90,{chicken:260,rice:90,onions:40,spices:5,oil:12,nuts:8,tomatoes:50},
["Rub chicken with mandi spices and roast.","Cook rice with onion and spices in chicken broth.","Serve together with a quick tomato chili salsa."],
["ادهن الفراخ ببهارات المندي واشويها.","سوّي الرز بالبصل والتوابل في شوربة الفراخ.","قدّمهم مع صلصة طماطم حراقة سريعة."],
["Frottez le poulet d'épices mandi et rôtissez.","Cuisez le riz à l'oignon et aux épices dans le bouillon.","Servez avec une salsa tomate-piment."]);
W("machboos-fish","Fish machboos","مچبوس سمك","Machboos de poisson","gf","ld","fish",60,{tilapia:350,rice:90,onions:50,tomatoes:80,spices:5,lemons:10,oil:15},
["Fry fish pieces with spices and set aside.","Cook onion, tomato and spices, add water and the rice.","Lay the fish on the rice and steam 15 minutes."],
["اقلي حتت السمك بالتوابل وشيلها على جنب.","سوّي البصل والطماطم والتوابل، وزوّد المية والرز.","حط السمك على الرز وسيبه على البخار 15 دقيقة."],
["Faites frire le poisson épicé et réservez.","Cuisez oignon, tomate et épices, ajoutez eau et riz.","Posez le poisson sur le riz et cuisez à l'étuvée 15 minutes."]);
W("harees","Harees","هريس","Harees","gf","ld","chicken",120,{bulgur:80,chicken:150,butter:10,spices:2},
["Simmer bulgur and chicken in water for 1½ hours.","Beat until smooth and thick.","Serve with melted butter and cinnamon."],
["سيب البرغل والفراخ يغلوا في المية ساعة ونص.","اضربهم لحد ما يبقوا ناعمين وتقال.","قدّمه مع زبدة سايحة وقرفة."],
["Mijotez boulgour et poulet 1 h 30.","Battez jusqu'à obtenir une texture lisse.","Servez avec beurre fondu et cannelle."]);
W("saloona","Gulf vegetable and chicken saloona","صالونة خضار بالفراخ","Saloona au poulet","gf","ld","chicken",50,{chicken:220,potatoes:100,zucchini:80,carrots:50,tomatoes:100,onions:40,spices:4,rice:70},
["Fry onion and spices and brown the chicken.","Add tomatoes, vegetables and water.","Simmer 35 minutes and serve with rice."],
["شوّح البصل والتوابل وحمّر الفراخ.","زوّد الطماطم والخضار والمية.","سيبها 35 دقيقة وقدّمها مع رز."],
["Faites revenir oignon et épices, dorez le poulet.","Ajoutez tomates, légumes et eau.","Mijotez 35 minutes, servez avec du riz."]);
W("shakshouka-yemen","Yemeni fahsa-style beef","لحمة على الطريقة اليمني","Bœuf façon fahsa yéménite","gf","ld","beef",90,{beef:150,potatoes:100,tomatoes:80,onions:40,garlic:4,spices:4,bread:1},
["Stew beef with onion and spices until tender.","Add potatoes and tomatoes and cook until thick.","Serve bubbling in a hot pot with bread."],
["سوّي اللحمة مع البصل والتوابل لحد ما تطرى.","زوّد البطاطس والطماطم لحد ما تتقل.","قدّمها بتفور في طاسة سخنة مع عيش."],
["Mijotez le bœuf avec oignon et épices.","Ajoutez pommes de terre et tomates jusqu'à épaississement.","Servez bouillonnant avec du pain."]);
W("luqaimat","Luqaimat honey dumplings","لقيمات","Louqaimat au miel","gf","s","veg",40,{flour:50,yeast:.15,sugar:8,oil:25,honey:15,spices:.3},
["Make a soft batter with flour, yeast, sugar and water and let it rise.","Drop small balls into hot oil and fry until golden.","Drizzle with honey or date syrup."],
["اعمل عجينة طرية بالدقيق والخميرة والسكر والمية وسيبها تخمر.","نزّل كور صغيرة في زيت سخن واقليها لحد ما تدهب.","رش عليها عسل أو دبس."],
["Préparez une pâte souple farine-levure-sucre-eau et laissez lever.","Faites frire de petites boules.","Arrosez de miel ou de sirop de dattes."]);
W("balaleet","Sweet vermicelli with omelette","بلاليط","Balaleet","gf","b","egg",20,{pasta:50,sugar:12,butter:8,eggs:2,spices:.3},
["Boil thin vermicelli and toss with sugar, butter and cardamom.","Make a thin omelette.","Serve the omelette on top of the sweet noodles."],
["اسلق الشعرية الرفيعة وقلّبها مع السكر والزبدة والحبهان.","اعمل أومليت رفيع.","قدّم الأومليت فوق الشعرية الحلوة."],
["Cuisez des vermicelles et mélangez sucre, beurre et cardamome.","Faites une omelette fine.","Servez l'omelette sur les vermicelles sucrés."]);
W("fahsa","Yemeni fahsa with minced lamb","فحسة يمني","Fahsa yéménite","gf","ld","beef",60,{lamb:120,potatoes:80,tomatoes:60,onions:30,garlic:4,spices:3,bread:1,herbs:.1},
["Cook shredded lamb with onion, garlic and spices.","Add potatoes and tomatoes and mash lightly.","Serve very hot in a stone pot with bread."],
["سوّي الضاني المقطع مع البصل والتوم والتوابل.","زوّد البطاطس والطماطم واهرسهم شوية.","قدّمها سخنة جدًا في حلة حجر مع عيش."],
["Cuisez l'agneau effiloché avec oignon, ail et épices.","Ajoutez pommes de terre et tomates, écrasez légèrement.","Servez très chaud avec du pain."]);

/* ---------- Iraqi ---------- */
W("masgouf","Iraqi grilled fish","سمك مسقوف","Masgouf","iq","ld","fish",45,{tilapia:450,tomatoes:80,onions:40,spices:3,lemons:15,bread:1},
["Split the fish open and season with turmeric and salt.","Grill or bake skin-side down 25 minutes.","Serve with tomato, onion, lemon and bread."],
["افتح السمكة وتبّلها بالكركم والملح.","اشويها أو اخبزها على جلدها 25 دقيقة.","قدّمها مع طماطم وبصل وليمون وعيش."],
["Ouvrez le poisson et assaisonnez de curcuma et sel.","Grillez ou cuisez peau dessous 25 minutes.","Servez avec tomate, oignon, citron et pain."]);
W("dolma-iq","Iraqi dolma","دولمة عراقي","Dolma irakienne","iq","ld","beef",90,{onions:120,colpeppers:80,eggplant:100,rice:60,mince:60,tomatoes:80,lemons:15,spices:3},
["Hollow out onions, peppers and small eggplants.","Fill with rice mixed with mince, tomato and spices.","Cook in a pot with water and lemon 50 minutes."],
["فضّي البصل والفلفل والباذنجان الصغير.","احشيهم بالرز مخلوط بالمفروم والطماطم والتوابل.","سوّيهم في حلة بالمية والليمون 50 دقيقة."],
["Évidez oignons, poivrons et petites aubergines.","Farcissez de riz, viande, tomate et épices.","Cuisez avec eau et citron 50 minutes."]);
W("tashreeb","Tashreeb bread soup","تشريب","Tashreeb","iq","ld","chicken",70,{chicken:220,onions:40,spices:3,lemons:10,bread:1.5,chickpeas:30},
["Simmer chicken and chickpeas with onion, spices and dried lime.","Tear bread into a deep plate.","Pour the broth over the bread and top with the chicken."],
["سيب الفراخ والحمص يغلوا مع البصل والتوابل واللومي.","قطّع العيش في طبق غويط.","صب الشوربة على العيش وحط الفراخ فوقه."],
["Mijotez poulet et pois chiches avec oignon, épices et citron séché.","Déchirez le pain dans une assiette creuse.","Versez le bouillon dessus et ajoutez le poulet."]);
W("quzi","Lamb quzi with rice","قوزي ضاني بالرز","Quzi d'agneau","iq","ld","beef",120,{lamb:200,rice:90,nuts:10,peas:40,spices:4,oil:12,onions:30},
["Roast spiced lamb slowly until very tender.","Cook rice with peas and spices.","Serve the lamb on the rice with fried nuts."],
["اشوي الضاني المتبّل على مهله لحد ما يطرى خالص.","سوّي الرز بالبسلة والتوابل.","قدّم الضاني على الرز مع مكسرات محمرة."],
["Rôtissez lentement l'agneau épicé.","Cuisez le riz aux petits pois et épices.","Servez l'agneau sur le riz avec des noix frites."]);
W("timman-bagilla","Iraqi dill and bean rice","تمن باجلا","Riz aux fèves et à l'aneth","iq","ld","veg",40,{rice:90,ful:40,herbs:.4,butter:10,eggs:1},
["Cook soaked broad beans until tender.","Cook the rice with the beans and plenty of dill.","Serve with a boiled egg."],
["سوّي الفول المنقوع لحد ما يطرى.","سوّي الرز مع الفول وشبت كتير.","قدّمه مع بيضة مسلوقة."],
["Cuisez les fèves trempées.","Cuisez le riz avec les fèves et beaucoup d'aneth.","Servez avec un œuf dur."]);
W("kubba-mosul","Rice kubba, Iraqi style","كبة حلب عراقي","Kubba de riz irakienne","iq","ld","beef",60,{rice:70,mince:100,onions:30,spices:3,oil:25,nuts:5},
["Cook rice until soft and knead it into a paste.","Shape around mince fried with onion and nuts.","Fry until golden."],
["سوّي الرز لحد ما يطرى واعجنه.","شكّله حوالين المفروم المشوّح بالبصل والمكسرات.","اقليه لحد ما يدهب."],
["Cuisez le riz et pétrissez-le en pâte.","Façonnez autour de la viande aux oignons et noix.","Faites frire jusqu'à ce que ce soit doré."]);

/* ---------- Persian ---------- */
W("ghormeh-sabzi","Ghormeh sabzi","قورمه سبزي","Ghormeh sabzi","ir","ld","beef",120,{beef:150,whitebeans:40,herbs:.8,spinach:80,onions:40,lemons:15,spices:3,rice:80},
["Fry lots of chopped herbs and spinach slowly in oil.","Add beef, onion, turmeric and soaked beans with water.","Cook 1½ hours, add lemon, and serve with rice."],
["شوّح خضرة كتير مفرومة والسبانخ على نار هادية.","زوّد اللحمة والبصل والكركم والفاصوليا المنقوعة والمية.","سيبها ساعة ونص، وزوّد الليمون، وقدّمها مع رز."],
["Faites revenir longuement herbes hachées et épinards.","Ajoutez bœuf, oignon, curcuma, haricots trempés et eau.","Cuisez 1 h 30, ajoutez le citron, servez avec du riz."]);
W("fesenjan","Chicken in walnut-pomegranate sauce","فسنجون فراخ","Fesenjan au poulet","ir","ld","chicken",80,{chicken:230,nuts:40,molasses:15,onions:40,sugar:5,rice:80},
["Toast and grind the nuts.","Cook them with onion, molasses and water 30 minutes.","Add the chicken and simmer 35 minutes; serve with rice."],
["حمّص المكسرات واطحنها.","سوّيها مع البصل والدبس والمية 30 دقيقة.","زوّد الفراخ وسيبها 35 دقيقة؛ وقدّمها مع رز."],
["Grillez et moulez les noix.","Cuisez-les avec oignon, mélasse et eau 30 minutes.","Ajoutez le poulet 35 minutes ; servez avec du riz."]);
W("tahdig","Crispy saffron rice","رز تهديك مقرمش","Tahdig","ir","ld","dairy",60,{rice:90,yogurt:.5,butter:15,spices:1},
["Boil the rice halfway.","Mix some rice with yogurt and press it into a hot buttered pot; add the rest.","Cover and cook on low 40 minutes until a golden crust forms, then turn out."],
["اسلق الرز لنصه.","اخلط جزء من الرز بالزبادي واكبسه في حلة سخنة مدهونة زبدة؛ وحط الباقي.","غطيها على نار هادية 40 دقيقة لحد ما تتكون قشرة دهبي واقلبها."],
["Précuisez le riz.","Mélangez une partie au yaourt, tassez au fond d'une cocotte beurrée, ajoutez le reste.","Couvrez à feu doux 40 minutes jusqu'à formation d'une croûte dorée, démoulez."]);
W("joojeh-kebab","Saffron chicken kebab","جوجه كباب","Joojeh kebab","ir","ld","chicken",45,{chickbreast:170,yogurt:.5,lemons:15,onions:30,spices:2,rice:80,tomatoes:60,butter:8},
["Marinate chicken in yogurt, lemon, grated onion and saffron.","Grill on skewers with tomatoes.","Serve with buttered rice."],
["تبّل الفراخ بالزبادي والليمون والبصل المبشور والزعفران.","اشويها على أسياخ مع الطماطم.","قدّمها مع رز بالزبدة."],
["Marinez le poulet dans yaourt, citron, oignon râpé et safran.","Grillez en brochettes avec des tomates.","Servez avec du riz au beurre."]);
W("koobideh","Koobideh kebab","كباب كوبيده","Kebab koubideh","ir","ld","beef",35,{mince:160,onions:40,spices:2,rice:80,tomatoes:60,butter:8},
["Mix mince with grated onion, salt and pepper and knead well.","Shape on skewers and grill.","Serve with buttered rice and grilled tomato."],
["اخلط المفروم مع البصل المبشور والملح والفلفل واعجنه كويس.","شكّله على أسياخ واشويه.","قدّمه مع رز بالزبدة وطماطم مشوية."],
["Mélangez la viande avec oignon râpé, sel et poivre, pétrissez.","Façonnez sur brochettes et grillez.","Servez avec riz au beurre et tomate grillée."]);
W("ash-reshteh","Herb, bean and noodle soup","آش رشته","Ash reshteh","ir","ld","veg",70,{whitebeans:30,chickpeas:20,lentils:20,noodles:40,herbs:.5,spinach:60,onions:60,yogurt:.5,oil:15},
["Cook the soaked beans, chickpeas and lentils until soft.","Add herbs, spinach and noodles and cook 15 minutes.","Top with fried onions and yogurt."],
["سوّي الفاصوليا والحمص والعدس المنقوعين لحد ما يطروا.","زوّد الخضرة والسبانخ والنودلز وسيبها 15 دقيقة.","زيّنها بالبصل المحمر والزبادي."],
["Cuisez haricots, pois chiches et lentilles trempés.","Ajoutez herbes, épinards et nouilles 15 minutes.","Garnissez d'oignons frits et de yaourt."]);
W("kuku-sabzi","Herb frittata","كوكو سبزي","Kuku sabzi","ir","bld","egg",30,{eggs:3,herbs:.6,nuts:8,oil:12,bread:1,yogurt:.5},
["Chop lots of fresh herbs finely.","Mix with eggs and chopped nuts.","Cook covered on low heat until set; serve with bread and yogurt."],
["افرم خضرة كتير ناعم.","اخلطها مع البيض والمكسرات المجروشة.","سوّيها متغطية على نار هادية لحد ما تتماسك؛ وقدّمها مع عيش وزبادي."],
["Hachez finement beaucoup d'herbes.","Mélangez aux œufs et aux noix concassées.","Cuisez à couvert à feu doux ; servez avec pain et yaourt."]);
W("khoresh-bademjan","Eggplant and beef stew","خورش بادنجان","Khoresh bademjan","ir","ld","beef",90,{beef:140,eggplant:180,tomatoes:120,onions:40,lemons:10,spices:3,oil:20,rice:80},
["Brown beef with onion and turmeric, add water and cook 45 minutes.","Fry eggplant slices and add with tomatoes.","Cook 25 minutes more and serve with rice."],
["حمّر اللحمة مع البصل والكركم، وزوّد المية وسيبها 45 دقيقة.","اقلي شرايح الباذنجان وزوّدها مع الطماطم.","سيبها 25 دقيقة كمان وقدّمها مع رز."],
["Dorez le bœuf avec oignon et curcuma, ajoutez l'eau 45 minutes.","Faites frire l'aubergine et ajoutez-la avec les tomates.","Cuisez encore 25 minutes, servez avec du riz."]);
W("adas-polo","Lentil rice with dates","عدس بولو بالتمر","Adas polo aux dattes","ir","ld","veg",50,{rice:80,lentils:40,dates:30,onions:50,butter:12,spices:2},
["Cook rice and lentils together until just done.","Fry onions and chopped dates with cinnamon in butter.","Serve the rice topped with the date mixture."],
["سوّي الرز والعدس مع بعض لحد ما يستووا.","شوّح البصل والبلح المقطع بالقرفة في الزبدة.","قدّم الرز وعليه خليط البلح."],
["Cuisez riz et lentilles ensemble.","Faites revenir oignons et dattes à la cannelle au beurre.","Servez le riz garni de ce mélange."]);
W("mast-o-khiar","Yogurt with cucumber and mint","ماست و خيار","Mast-o-khiar","ir","s","dairy",10,{yogurt:1.5,cucumber:80,herbs:.1,nuts:5},
["Dice the cucumber.","Mix with yogurt, dried mint and salt.","Top with a few chopped nuts."],
["قطّع الخيار مكعبات صغيرة.","اخلطه مع الزبادي والنعناع الناشف والملح.","زيّنه بشوية مكسرات."],
["Coupez le concombre en dés.","Mélangez au yaourt, à la menthe et au sel.","Parsemez de noix."]);
W("zereshk-polo","Chicken with barberry-style rice","زرشك بولو بالفراخ","Zereshk polo au poulet","ir","ld","chicken",60,{chicken:230,rice:90,onions:40,lemons:10,sugar:6,butter:12,spices:2,nuts:8},
["Cook chicken with onion, turmeric and a little water.","Cook buttered rice.","Top the rice with sweet-sour lemon onions and nuts and serve with the chicken."],
["سوّي الفراخ مع البصل والكركم وشوية مية.","سوّي رز بالزبدة.","زيّن الرز ببصل حلو وحامض بالليمون ومكسرات وقدّمه مع الفراخ."],
["Cuisez le poulet avec oignon, curcuma et un peu d'eau.","Préparez un riz au beurre.","Garnissez d'oignons aigres-doux au citron et de noix."]);

/* ---------- Moroccan ---------- */
W("chicken-tagine","Chicken tagine with lemon","طاجن فراخ بالليمون","Tajine de poulet au citron","ma","ld","chicken",70,{chicken:250,onions:60,lemons:25,garlic:4,ginger:4,spices:4,herbs:.2,oil:12,bread:1},
["Fry onion with garlic, ginger and spices.","Add chicken, lemon pieces and a little water.","Cover and cook slowly 50 minutes; serve with bread."],
["شوّح البصل مع التوم والجنزبيل والتوابل.","زوّد الفراخ وحتت الليمون وشوية مية.","غطيه وسيبه على نار هادية 50 دقيقة؛ وقدّمه مع عيش."],
["Faites revenir oignon, ail, gingembre et épices.","Ajoutez poulet, citron et un peu d'eau.","Couvrez et cuisez doucement 50 minutes ; servez avec du pain."]);
W("beef-tagine-prunes","Beef tagine with dates","طاجن لحمة بالتمر","Tajine de bœuf aux dattes","ma","ld","beef",120,{beef:170,dates:40,onions:50,honey:8,nuts:10,spices:4,oil:12,bread:1},
["Brown beef with onion and spices.","Add water and cook slowly 1½ hours.","Add dates and honey for the last 20 minutes and top with nuts."],
["حمّر اللحمة مع البصل والتوابل.","زوّد المية وسيبها على نار هادية ساعة ونص.","زوّد البلح والعسل في آخر 20 دقيقة وزيّنها بالمكسرات."],
["Dorez le bœuf avec oignon et épices.","Ajoutez l'eau et cuisez doucement 1 h 30.","Ajoutez dattes et miel les 20 dernières minutes, parsemez de noix."]);
W("couscous-veg","Seven-vegetable couscous","كسكسي بالخضار","Couscous aux sept légumes","ma","ld","veg",60,{couscous:90,carrots:60,zucchini:60,potatoes:60,cabbage:50,chickpeas:30,tomatoes:60,onions:40,butter:10,spices:3},
["Make a broth with onion, tomato, spices and chickpeas.","Add the vegetables and cook 30 minutes.","Steam the couscous with butter and serve with the vegetables and broth."],
["اعمل شوربة بالبصل والطماطم والتوابل والحمص.","زوّد الخضار وسيبها 30 دقيقة.","بخّر الكسكسي بالزبدة وقدّمه مع الخضار والمرقة."],
["Préparez un bouillon oignon-tomate-épices-pois chiches.","Ajoutez les légumes 30 minutes.","Faites gonfler la semoule au beurre, servez avec légumes et bouillon."]);
W("couscous-chicken","Chicken couscous","كسكسي بالفراخ","Couscous au poulet","ma","ld","chicken",60,{couscous:90,chicken:220,carrots:60,zucchini:60,onions:40,chickpeas:20,spices:3,butter:8},
["Cook chicken with onion and spices in water 30 minutes.","Add carrots, zucchini and chickpeas and cook 15 minutes.","Serve over buttered couscous."],
["سوّي الفراخ مع البصل والتوابل في المية 30 دقيقة.","زوّد الجزر والكوسة والحمص 15 دقيقة.","قدّمها على الكسكسي بالزبدة."],
["Cuisez le poulet avec oignon et épices 30 minutes.","Ajoutez carottes, courgettes et pois chiches 15 minutes.","Servez sur la semoule beurrée."]);
W("harira","Harira","حريرة","Harira","ma","ld","beef",60,{beef:70,lentils:30,chickpeas:30,tomatoes:120,onions:40,herbs:.3,flour:8,lemons:8,spices:3},
["Cook diced beef with onion, spices, lentils and chickpeas.","Add tomatoes and herbs and simmer 40 minutes.","Thicken with flour in water and serve with lemon."],
["سوّي مكعبات اللحمة مع البصل والتوابل والعدس والحمص.","زوّد الطماطم والخضرة وسيبها 40 دقيقة.","تقّلها بدقيق مدوّب وقدّمها مع ليمون."],
["Cuisez le bœuf en dés avec oignon, épices, lentilles et pois chiches.","Ajoutez tomates et herbes 40 minutes.","Liez à la farine délayée, servez avec du citron."]);
W("kefta-tagine","Kefta and egg tagine","طاجن كفتة بالبيض","Tajine de kefta aux œufs","ma","ld","beef",40,{mince:130,tomatoes:150,onions:30,eggs:1,herbs:.2,spices:3,bread:1},
["Roll small meatballs with herbs and spices.","Simmer them in a spicy tomato sauce 20 minutes.","Crack eggs on top, cover until set and serve with bread."],
["اعمل كور كفتة صغيرة بالخضرة والتوابل.","سيبها في صوص طماطم حراق 20 دقيقة.","اكسر البيض فوقها وغطيها لحد ما يتماسك وقدّمها مع عيش."],
["Formez des boulettes aux herbes et épices.","Mijotez dans une sauce tomate épicée 20 minutes.","Cassez des œufs dessus, couvrez, servez avec du pain."]);
W("bissara","Bissara fava soup","بصارة مغربي","Bissara","ma","bl","veg",60,{ful:80,garlic:5,oil:15,spices:2,bread:1},
["Simmer split fava beans with garlic until very soft.","Blend smooth.","Serve with olive oil, cumin and bread."],
["سيب الفول المدشوش يغلي مع التوم لحد ما يطرى خالص.","اضربه لحد ما ينعم.","قدّمه بزيت الزيتون والكمون والعيش."],
["Mijotez les fèves concassées avec l'ail.","Mixez finement.","Servez avec huile d'olive, cumin et pain."]);
W("zaalouk","Zaalouk","زعلوك","Zaalouk","ma","ds","veg",35,{eggplant:200,tomatoes:150,garlic:5,oil:15,herbs:.2,spices:2,bread:1},
["Roast or boil the eggplant and chop.","Cook with tomatoes, garlic and spices until thick.","Add herbs and serve with bread."],
["اشوي أو اسلق الباذنجان وقطّعه.","سوّيه مع الطماطم والتوم والتوابل لحد ما يتقل.","زوّد الخضرة وقدّمه مع عيش."],
["Rôtissez ou cuisez l'aubergine et hachez.","Cuisez avec tomates, ail et épices.","Ajoutez les herbes, servez avec du pain."]);
W("pastilla","Chicken pastilla","بسطيلة بالفراخ","Pastilla au poulet","ma","ld","chicken",80,{flour:50,chicken:180,eggs:1,onions:50,nuts:20,sugar:8,butter:15,spices:3},
["Cook chicken with onion and spices, then shred it and add beaten egg.","Layer thin dough with the chicken and sweetened nuts.","Bake 25 minutes and dust with sugar and cinnamon."],
["سوّي الفراخ مع البصل والتوابل، وقطّعها وزوّد البيض المخفوق.","رص عجين رفيع مع الفراخ والمكسرات المسكّرة.","اخبزها 25 دقيقة ورش سكر وقرفة."],
["Cuisez le poulet avec oignon et épices, effilochez et liez à l'œuf.","Superposez pâte fine, poulet et noix sucrées.","Enfournez 25 minutes, saupoudrez de sucre et cannelle."]);
W("msemen","Msemen flatbread with honey","مسمن بالعسل","Msemen au miel","ma","bs","veg",40,{flour:70,semolina:20,oil:15,butter:8,honey:15},
["Knead flour, semolina and water into a soft dough.","Stretch thin, fold into squares with oil, and cook on a pan.","Serve with honey and butter."],
["اعجن الدقيق والسميد والمية لحد ما تبقى عجينة طرية.","افردها رفيعة واطويها مربعات بالزيت وسوّيها على الطاسة.","قدّمها بالعسل والزبدة."],
["Pétrissez farine, semoule et eau.","Étirez finement, pliez en carrés à l'huile et cuisez à la poêle.","Servez avec miel et beurre."]);
W("moroccan-fish","Fish chermoula","سمك بالشرمولة","Poisson à la chermoula","ma","ld","fish",45,{tilapia:350,herbs:.3,garlic:5,lemons:15,spices:3,oil:15,potatoes:120,tomatoes:80},
["Blend herbs, garlic, lemon, oil and spices into chermoula.","Coat the fish and lay on potatoes and tomatoes.","Bake 30 minutes."],
["اضرب الخضرة والتوم والليمون والزيت والتوابل واعمل شرمولة.","ادهن بيها السمك وحطه على البطاطس والطماطم.","اخبزه 30 دقيقة."],
["Mixez herbes, ail, citron, huile et épices en chermoula.","Enrobez le poisson et posez-le sur pommes de terre et tomates.","Enfournez 30 minutes."]);
W("loubia","Moroccan white bean stew","لوبيا مغربي","Loubia","ma","ld","veg",60,{whitebeans:80,tomatoes:120,onions:40,garlic:4,oil:12,spices:3,bread:1},
["Cook soaked beans until soft.","Add tomatoes, onion, garlic, oil and spices.","Simmer 20 minutes and serve with bread."],
["سوّي الفاصوليا المنقوعة لحد ما تطرى.","زوّد الطماطم والبصل والتوم والزيت والتوابل.","سيبها 20 دقيقة وقدّمها مع عيش."],
["Cuisez les haricots trempés.","Ajoutez tomates, oignon, ail, huile et épices.","Mijotez 20 minutes, servez avec du pain."]);
W("rfissa","Rfissa chicken with lentils","رفيسة","Rfissa","ma","ld","chicken",80,{chicken:220,lentils:30,onions:60,flour:60,spices:4,oil:12},
["Cook chicken with onion, lentils and spices.","Make thin pan breads and shred them.","Pour the broth over the bread and top with chicken."],
["سوّي الفراخ مع البصل والعدس والتوابل.","اعمل أرغفة رفيعة على الطاسة وقطّعها.","صب المرقة على العيش وحط الفراخ فوقه."],
["Cuisez le poulet avec oignon, lentilles et épices.","Faites de fines galettes et déchirez-les.","Versez le bouillon et ajoutez le poulet."]);
W("moroccan-carrot-salad","Moroccan carrot salad","سلطة جزر مغربي","Salade de carottes marocaine","ma","ds","veg",20,{carrots:150,garlic:2,lemons:10,oil:10,herbs:.1,spices:1},
["Boil carrot slices until just soft.","Dress with garlic, lemon, oil and cumin.","Add herbs and serve cold."],
["اسلق شرايح الجزر لحد ما تطرى.","تبّلها بالتوم والليمون والزيت والكمون.","زوّد الخضرة وقدّمها ساقعة."],
["Cuisez les rondelles de carotte.","Assaisonnez d'ail, citron, huile et cumin.","Ajoutez les herbes, servez froid."]);
W("seffa","Sweet couscous with nuts","سفة كسكسي حلو","Seffa","ma","s","veg",25,{couscous:50,butter:10,sugar:10,nuts:15,spices:.5},
["Steam the couscous with butter.","Mix with sugar and cinnamon.","Shape a mound and decorate with nuts."],
["بخّر الكسكسي بالزبدة.","اخلطه بالسكر والقرفة.","شكّله هرم وزيّنه بالمكسرات."],
["Faites gonfler la semoule au beurre.","Mélangez sucre et cannelle.","Formez un dôme et décorez de noix."]);

/* ---------- Tunisian & Algerian ---------- */
W("shakshuka-tn","Tunisian shakshuka with peppers","شكشوكة تونسي بالفلفل","Chakchouka tunisienne","tn","bd","egg",25,{eggs:2,colpeppers:80,tomatoes:120,onions:30,hotpepper:5,oil:12,bread:1},
["Fry onion and lots of peppers until soft.","Add tomatoes and chili and cook until thick.","Break eggs into the sauce, cover until set and serve with bread."],
["شوّح البصل وفلفل كتير لحد ما يطروا.","زوّد الطماطم والفلفل الحامي لحد ما يتقلوا.","اكسر البيض في الصوص وغطيه لحد ما يتماسك وقدّمه مع عيش."],
["Faites revenir oignon et beaucoup de poivrons.","Ajoutez tomates et piment jusqu'à épaississement.","Cassez les œufs, couvrez et servez avec du pain."]);
W("lablabi","Lablabi chickpea soup","لبلابي","Lablabi","tn","bl","veg",40,{chickpeas:80,garlic:5,spices:3,bread:1,lemons:10,oil:12,eggs:1},
["Boil chickpeas with garlic and cumin.","Put torn bread in a bowl and pour over the soup.","Top with an egg, lemon, harissa and oil."],
["اسلق الحمص مع التوم والكمون.","حط عيش مقطع في طبق وصب عليه الشوربة.","حط بيضة وليمون وهريسة وزيت."],
["Cuisez les pois chiches avec ail et cumin.","Mettez du pain déchiré dans un bol et versez la soupe.","Ajoutez un œuf, citron, harissa et huile."]);
W("brik","Tuna and egg brik","بريك بالتونة والبيض","Brick au thon et à l'œuf","tn","ls","fish",20,{flour:30,tuna:.4,eggs:1,herbs:.1,oil:20,lemons:5},
["Lay a thin dough sheet and add tuna and herbs.","Break an egg in the middle and fold into a triangle.","Fry quickly until crisp and serve with lemon."],
["افرد رقاقة عجين رفيعة وحط تونة وخضرة.","اكسر بيضة في النص واطويها مثلث.","اقليها بسرعة لحد ما تقرمش وقدّمها مع ليمون."],
["Posez une feuille fine, ajoutez thon et herbes.","Cassez un œuf au centre et pliez en triangle.","Faites frire rapidement, servez avec du citron."]);
W("chorba-frik","Algerian chorba","شوربة جزائري","Chorba algérienne","tn","ld","beef",60,{beef:80,bulgur:30,chickpeas:20,tomatoes:100,onions:40,herbs:.3,spices:3},
["Cook diced beef with onion, tomato and spices.","Add chickpeas, cracked wheat and water.","Simmer 40 minutes and add herbs."],
["سوّي مكعبات اللحمة مع البصل والطماطم والتوابل.","زوّد الحمص والبرغل والمية.","سيبها 40 دقيقة وزوّد الخضرة."],
["Cuisez le bœuf en dés avec oignon, tomate et épices.","Ajoutez pois chiches, blé concassé et eau.","Mijotez 40 minutes et ajoutez les herbes."]);
W("chakhchoukha","Chicken with torn flatbread","شخشوخة","Chakhchoukha","tn","ld","chicken",70,{chicken:220,flour:70,chickpeas:20,tomatoes:80,onions:40,spices:4,oil:12},
["Cook chicken in a spicy tomato sauce with chickpeas.","Make thin pan breads and tear into pieces.","Soak the bread in the sauce and serve with the chicken."],
["سوّي الفراخ في صوص طماطم حراق بالحمص.","اعمل أرغفة رفيعة على الطاسة وقطّعها.","اغمر العيش في الصوص وقدّمه مع الفراخ."],
["Cuisez le poulet dans une sauce tomate épicée aux pois chiches.","Faites de fines galettes et déchirez-les.","Imbibez le pain de sauce et servez avec le poulet."]);
W("tunisian-couscous-fish","Tunisian fish couscous","كسكسي سمك تونسي","Couscous tunisien au poisson","tn","ld","fish",50,{couscous:90,tilapia:300,tomatoes:100,tompaste:.04,potatoes:60,colpeppers:40,spices:4,oil:12},
["Make a red, spicy tomato broth with potatoes and peppers.","Poach the fish in it 12 minutes.","Serve over couscous moistened with the broth."],
["اعمل مرقة طماطم حمرا حراقة بالبطاطس والفلفل.","سيب السمك فيها 12 دقيقة.","قدّمه على كسكسي مبلول بالمرقة."],
["Préparez un bouillon tomate épicé aux pommes de terre et poivrons.","Pochez-y le poisson 12 minutes.","Servez sur la semoule arrosée de bouillon."]);
W("mechouia","Grilled pepper salad","سلطة مشوية","Salade méchouia","tn","ds","veg",30,{colpeppers:120,tomatoes:100,onions:30,garlic:3,tuna:.25,eggs:.5,oil:12},
["Grill peppers, tomatoes and onion until charred, then peel.","Chop and mix with garlic, oil and salt.","Top with tuna and boiled egg."],
["اشوي الفلفل والطماطم والبصل لحد ما يتحمروا وقشّرهم.","قطّعهم واخلطهم مع التوم والزيت والملح.","حط عليهم تونة وبيض مسلوق."],
["Grillez poivrons, tomates et oignon, pelez.","Hachez et mélangez avec ail, huile et sel.","Garnissez de thon et d'œuf dur."]);
W("makroud","Semolina date cookies","مقروض بالتمر","Makrout aux dattes","tn","s","veg",60,{semolina:50,butter:12,dates:30,honey:12,oil:15},
["Mix semolina with melted butter and water into a dough.","Roll around a date paste and cut diamonds.","Fry or bake, then dip in honey."],
["اخلط السميد مع الزبدة السايحة والمية واعمل عجينة.","لفها حوالين عجوة واعملها معينات.","اقليها أو اخبزها واغمسها في العسل."],
["Mélangez semoule, beurre fondu et eau.","Roulez autour d'une pâte de dattes et coupez en losanges.","Faites frire ou cuire, trempez dans le miel."]);
/* ---------- Ethiopian ---------- */
W("doro-wat","Doro wat chicken stew","دورو وات فراخ","Doro wat","et","ld","chicken",80,{chicken:230,onions:120,eggs:1,butter:15,tompaste:.04,spices:5,garlic:4,ginger:4,flour:60},
["Cook lots of chopped onion slowly without oil until soft, then add butter and berbere spices.","Add chicken, tomato paste and water and simmer 45 minutes; add boiled eggs.","Serve with thin pan flatbread."],
["سوّي بصل كتير مفروم على نار هادية من غير زيت لحد ما يطرى، وزوّد الزبدة وبهارات البربري.","زوّد الفراخ والصلصة والمية وسيبها 45 دقيقة؛ وزوّد بيض مسلوق.","قدّمها مع عيش رفيع على الطاسة."],
["Faites fondre beaucoup d'oignon sans matière grasse, ajoutez beurre et berbéré.","Ajoutez poulet, concentré et eau, mijotez 45 minutes ; ajoutez des œufs durs.","Servez avec une galette fine."]);
W("misir-wat","Spiced red lentils","ميسير وات عدس حراق","Misir wat","et","ld","veg",40,{lentils:80,onions:60,tompaste:.04,garlic:4,ginger:4,oil:15,spices:4,flour:60},
["Cook onion, garlic and ginger with berbere spice.","Add lentils, tomato paste and water and simmer 25 minutes.","Serve with flatbread."],
["سوّي البصل والتوم والجنزبيل ببهارات البربري.","زوّد العدس والصلصة والمية وسيبها 25 دقيقة.","قدّمها مع عيش رفيع."],
["Faites revenir oignon, ail et gingembre au berbéré.","Ajoutez lentilles, concentré et eau, 25 minutes.","Servez avec une galette."]);
W("tibs","Beef tibs","تبس لحمة","Tibs de bœuf","et","ld","beef",25,{beef:160,onions:50,colpeppers:40,hotpepper:5,butter:10,spices:3,flour:60},
["Cut beef into small pieces.","Fry fast with onion, peppers, chili and spiced butter.","Serve with flatbread."],
["قطّع اللحمة حتت صغيرة.","قلّبها بسرعة مع البصل والفلفل والفلفل الحامي والزبدة المتبّلة.","قدّمها مع عيش رفيع."],
["Coupez le bœuf en petits morceaux.","Sautez rapidement avec oignon, poivrons, piment et beurre épicé.","Servez avec une galette."]);
W("gomen","Ethiopian greens with potatoes","خضرة إثيوبي بالبطاطس","Gomen aux pommes de terre","et","ld","veg",30,{spinach:180,cabbage:80,potatoes:100,onions:40,garlic:4,ginger:4,oil:12,flour:50},
["Fry onion, garlic and ginger.","Add greens, cabbage and potato with a little water.","Cook 20 minutes and serve with flatbread."],
["شوّح البصل والتوم والجنزبيل.","زوّد الخضرة والكرنب والبطاطس بشوية مية.","سيبها 20 دقيقة وقدّمها مع عيش رفيع."],
["Faites revenir oignon, ail et gingembre.","Ajoutez verdure, chou et pommes de terre avec un peu d'eau.","Cuisez 20 minutes, servez avec une galette."]);
W("shiro","Shiro chickpea stew","شيرو حمص","Shiro","et","ld","veg",30,{chickpeas:60,onions:50,tomatoes:60,garlic:4,oil:15,spices:3,flour:50},
["Grind dry chickpeas to a flour.","Cook onion, garlic and tomato, then whisk in the chickpea flour and water.","Simmer 15 minutes until smooth and serve with flatbread."],
["اطحن الحمص الناشف دقيق.","سوّي البصل والتوم والطماطم، وزوّد دقيق الحمص والمية وانت بتخفق.","سيبها 15 دقيقة لحد ما تنعم وقدّمها مع عيش رفيع."],
["Moulez les pois chiches secs en farine.","Cuisez oignon, ail et tomate, incorporez la farine et l'eau.","Mijotez 15 minutes, servez avec une galette."]);
W("ethiopian-cabbage","Atakilt cabbage and carrot","أتاكلت كرنب وجزر","Atakilt","et","ld","veg",30,{cabbage:150,carrots:80,potatoes:100,onions:40,oil:15,spices:2,ginger:3},
["Fry onion with turmeric and ginger.","Add carrot, potato and cabbage.","Cover and cook 20 minutes."],
["شوّح البصل مع الكركم والجنزبيل.","زوّد الجزر والبطاطس والكرنب.","غطيها وسيبها 20 دقيقة."],
["Faites revenir oignon, curcuma et gingembre.","Ajoutez carotte, pomme de terre et chou.","Couvrez et cuisez 20 minutes."]);

/* ---------- West African ---------- */
W("jollof-rice","Chicken jollof rice","رز جولوف بالفراخ","Riz jollof au poulet","wa","ld","chicken",60,{rice:90,chicken:200,tomatoes:150,tompaste:.06,colpeppers:50,onions:50,hotpepper:5,oil:15,spices:3},
["Blend tomatoes, peppers, onion and chili.","Fry the blend with tomato paste until reduced, then add rice and broth.","Cook covered 25 minutes and serve with fried chicken."],
["اضرب الطماطم والفلفل والبصل والفلفل الحامي.","شوّح الخليط مع الصلصة لحد ما يقل، وزوّد الرز والشوربة.","غطيه 25 دقيقة وقدّمه مع فراخ محمرة."],
["Mixez tomates, poivrons, oignon et piment.","Faites réduire avec le concentré, ajoutez riz et bouillon.","Cuisez couvert 25 minutes, servez avec du poulet frit."]);
W("peanut-stew","West African peanut stew","يخنة الفول السوداني","Mafé","wa","ld","chicken",50,{chicken:200,pbutter:30,tomatoes:100,sweetpot:100,onions:40,spinach:50,spices:3,rice:70},
["Brown chicken with onion.","Add tomatoes, sweet potato, peanut butter and water.","Simmer 30 minutes, add spinach and serve with rice."],
["حمّر الفراخ مع البصل.","زوّد الطماطم والبطاطا وزبدة الفول السوداني والمية.","سيبها 30 دقيقة، وزوّد السبانخ وقدّمها مع رز."],
["Dorez le poulet avec l'oignon.","Ajoutez tomates, patate douce, beurre de cacahuète et eau.","Mijotez 30 minutes, ajoutez les épinards, servez avec du riz."]);
W("suya","Suya spiced beef skewers","أسياخ سويا لحمة","Brochettes suya","wa","ds","beef",35,{beef:150,nuts:15,spices:4,onions:30,tomatoes:50},
["Grind nuts with chili, ginger and spices.","Coat thin beef strips and thread onto skewers.","Grill and serve with onion and tomato."],
["اطحن المكسرات مع الشطة والجنزبيل والتوابل.","غطّي بيها شرايح اللحمة الرفيعة واشبكها في أسياخ.","اشويها وقدّمها مع بصل وطماطم."],
["Moulez noix, piment, gingembre et épices.","Enrobez de fines lanières de bœuf et embrochez.","Grillez, servez avec oignon et tomate."]);
W("egusi-style","Spinach and fish stew","يخنة سبانخ بالسمك","Ragoût d'épinards au poisson","wa","ld","fish",40,{tilapia:300,spinach:200,tomatoes:100,onions:40,nuts:15,hotpepper:5,oil:15,rice:70},
["Fry onion, tomato and chili.","Add ground nuts, spinach and fish pieces.","Simmer 15 minutes and serve with rice."],
["شوّح البصل والطماطم والفلفل الحامي.","زوّد المكسرات المطحونة والسبانخ وحتت السمك.","سيبها 15 دقيقة وقدّمها مع رز."],
["Faites revenir oignon, tomate et piment.","Ajoutez noix moulues, épinards et poisson.","Mijotez 15 minutes, servez avec du riz."]);
W("akara","Bean fritters","أكارا أقراص فاصوليا","Akara","wa","bs","veg",40,{whitebeans:60,onions:20,hotpepper:4,oil:20},
["Soak beans, rub off the skins and blend to a thick paste.","Beat with onion, chili and salt until fluffy.","Fry spoonfuls until golden."],
["انقع الفاصوليا وقشّرها واضربها لحد ما تبقى معجون تقيل.","اخفقها مع البصل والفلفل الحامي والملح لحد ما تنفش.","اقلي معالق منها لحد ما تدهب."],
["Trempez les haricots, retirez les peaux et mixez en pâte épaisse.","Battez avec oignon, piment et sel.","Faites frire des cuillerées."]);
W("plantain-egg","Fried banana and egg breakfast","موز مقلي وبيض","Bananes frites et œufs","wa","b","egg",15,{bananas:150,eggs:2,tomatoes:50,onions:20,oil:15},
["Fry thick banana slices until caramelised.","Scramble eggs with tomato and onion.","Serve together."],
["اقلي شرايح موز تخينة لحد ما تتكرمل.","اخفق البيض مع الطماطم والبصل.","قدّمهم مع بعض."],
["Faites frire d'épaisses tranches de banane.","Brouillez les œufs avec tomate et oignon.","Servez ensemble."]);
W("yassa","Chicken yassa","فراخ ياسا","Poulet yassa","wa","ld","chicken",70,{chicken:230,onions:150,lemons:25,garlic:4,hotpepper:4,oil:15,rice:80},
["Marinate chicken in lemon, onion, garlic and chili.","Brown the chicken, then cook the onions slowly until soft.","Simmer everything 30 minutes and serve with rice."],
["تبّل الفراخ بالليمون والبصل والتوم والفلفل الحامي.","حمّر الفراخ، وبعدين سوّي البصل على نار هادية لحد ما يطرى.","سيب الكل 30 دقيقة وقدّمه مع رز."],
["Marinez le poulet dans citron, oignon, ail et piment.","Dorez le poulet, puis faites fondre les oignons.","Mijotez le tout 30 minutes, servez avec du riz."]);
W("thieboudienne","Fish and rice, Senegal style","تيبوديين سمك ورز","Thiéboudienne","wa","ld","fish",70,{tilapia:350,rice:90,tompaste:.06,cabbage:60,carrots:50,eggplant:50,onions:40,herbs:.2,oil:15},
["Stuff the fish with herbs and garlic and brown it.","Cook vegetables in a tomato broth, then take them out.","Cook the rice in the broth and serve with fish and vegetables."],
["احشي السمك بالخضرة والتوم وحمّره.","سوّي الخضار في مرقة طماطم وطلّعها.","سوّي الرز في المرقة وقدّمه مع السمك والخضار."],
["Farcissez le poisson d'herbes et d'ail, dorez-le.","Cuisez les légumes dans un bouillon tomate, retirez-les.","Cuisez le riz dans le bouillon, servez avec poisson et légumes."]);

/* ---------- East & South African ---------- */
W("pilau-ea","Swahili beef pilau","بيلاو لحمة سواحيلي","Pilau swahili au bœuf","ea","ld","beef",70,{beef:140,rice:90,onions:50,garlic:4,ginger:4,potatoes:60,spices:4,oil:15},
["Brown onions deeply, then add beef, garlic, ginger and pilau spices.","Add water and cook until the beef is tender.","Add rice and potatoes and cook covered 20 minutes."],
["حمّر البصل كويس، وزوّد اللحمة والتوم والجنزبيل وتوابل البيلاو.","زوّد المية وسيبها لحد ما اللحمة تطرى.","زوّد الرز والبطاطس وغطيها 20 دقيقة."],
["Faites bien dorer les oignons, ajoutez bœuf, ail, gingembre et épices.","Ajoutez l'eau jusqu'à ce que la viande soit tendre.","Ajoutez riz et pommes de terre, couvrez 20 minutes."]);
W("sukuma-ugali","Greens with cornmeal-style porridge","خضرة مع عصيدة","Sukuma et ugali","ea","ld","veg",30,{semolina:80,spinach:150,tomatoes:80,onions:30,oil:12},
["Stir semolina into boiling water until very thick.","Fry onion and tomato, add chopped greens and cook 8 minutes.","Serve the greens with the porridge."],
["قلّب السميد في مية بتغلي لحد ما يتقل جدًا.","شوّح البصل والطماطم، وزوّد الخضرة المفرومة 8 دقايق.","قدّم الخضرة مع العصيدة."],
["Versez la semoule dans l'eau bouillante jusqu'à très épais.","Faites revenir oignon et tomate, ajoutez la verdure 8 minutes.","Servez ensemble."]);
W("bobotie","Bobotie","بوبوتي","Bobotie","ea","ld","beef",60,{mince:140,bread:.3,milk:60,eggs:1,onions:40,apples:30,spices:3,rice:70},
["Fry onion with curry spices, add mince, soaked bread and grated apple.","Spread in a dish and pour over egg beaten with milk.","Bake 30 minutes and serve with rice."],
["شوّح البصل بتوابل الكاري، وزوّد المفروم والعيش المنقوع والتفاح المبشور.","افرده في صينية وصب عليه بيض مخفوق باللبن.","اخبزه 30 دقيقة وقدّمه مع رز."],
["Faites revenir l'oignon au curry, ajoutez viande, pain trempé et pomme râpée.","Étalez et versez l'œuf battu avec le lait.","Enfournez 30 minutes, servez avec du riz."]);
W("chakalaka","Chakalaka bean relish","تشاكالاكا","Chakalaka","ea","ld","veg",30,{whitebeans:50,carrots:60,colpeppers:50,tomatoes:100,onions:40,hotpepper:4,spices:3,oil:12,bread:1},
["Fry onion, peppers, grated carrot and chili with curry powder.","Add tomatoes and cooked beans.","Simmer 15 minutes and serve with bread."],
["شوّح البصل والفلفل والجزر المبشور والفلفل الحامي بالكاري.","زوّد الطماطم والفاصوليا المسلوقة.","سيبها 15 دقيقة وقدّمها مع عيش."],
["Faites revenir oignon, poivrons, carotte râpée et piment au curry.","Ajoutez tomates et haricots cuits.","Mijotez 15 minutes, servez avec du pain."]);
W("bunny-chow","Bunny chow curry bread","باني تشاو","Bunny chow","ea","ld","chicken",50,{chicken:200,potatoes:80,onions:40,tomatoes:80,spices:4,oil:12,toast:4},
["Make a chicken and potato curry.","Hollow out a block of bread.","Fill the bread with the curry."],
["اعمل كاري فراخ وبطاطس.","فضّي قطعة عيش كبيرة.","املى العيش بالكاري."],
["Préparez un curry de poulet et pommes de terre.","Évidez un morceau de pain de mie.","Remplissez-le de curry."]);
W("zanzibar-pizza","Zanzibar egg and mince pancake","بان كيك زنجبار باللحمة والبيض","Pizza de Zanzibar","ea","s","beef",25,{flour:40,mince:60,eggs:1,onions:20,tomatoes:30,mayo:5,oil:10},
["Stretch a thin dough sheet.","Fill with mince, egg, onion and tomato and fold into a square.","Fry on a hot pan until crisp."],
["افرد رقاقة عجين رفيعة.","احشيها بالمفروم والبيض والبصل والطماطم واطويها مربع.","حمّرها على طاسة سخنة لحد ما تقرمش."],
["Étirez une feuille de pâte fine.","Garnissez de viande, œuf, oignon et tomate et pliez en carré.","Faites dorer à la poêle."]);
W("mandazi","Mandazi coconut doughnuts","مندازي","Mandazi","ea","bs","veg",50,{flour:60,coconut:.1,sugar:10,yeast:.15,oil:20,spices:.3},
["Mix flour, sugar, cardamom, yeast and coconut milk into a soft dough.","Rest 30 minutes and cut into triangles.","Fry until puffed and golden."],
["اخلط الدقيق والسكر والحبهان والخميرة ولبن جوز الهند لحد ما تبقى عجينة طرية.","سيبها 30 دقيقة وقطّعها مثلثات.","اقليها لحد ما تنفش وتدهب."],
["Mélangez farine, sucre, cardamome, levure et lait de coco.","Laissez reposer 30 minutes et coupez en triangles.","Faites frire jusqu'à ce qu'ils gonflent."]);

/* ---------- Russian & Eastern European ---------- */
W("borscht","Beef borscht","بورشت باللحمة","Bortsch au bœuf","ru","ld","beef",90,{beef:100,beetroot:150,cabbage:80,potatoes:80,carrots:40,onions:40,tompaste:.03,vinegar:5,yogurt:.5},
["Simmer beef in water 45 minutes.","Add grated beetroot, carrot, onion, potatoes and cabbage.","Cook 25 minutes, add vinegar and serve with yogurt."],
["سيب اللحمة تغلي في المية 45 دقيقة.","زوّد البنجر والجزر المبشورين والبصل والبطاطس والكرنب.","سيبها 25 دقيقة، وزوّد الخل وقدّمها مع زبادي."],
["Mijotez le bœuf 45 minutes.","Ajoutez betterave et carotte râpées, oignon, pommes de terre et chou.","Cuisez 25 minutes, ajoutez le vinaigre, servez avec du yaourt."]);
W("beef-stroganoff","Beef stroganoff","بيف ستروجانوف","Bœuf Stroganoff","ru","ld","beef",30,{beef:150,mushrooms:80,onions:40,cream:50,butter:10,flour:5,rice:80},
["Fry thin beef strips quickly and set aside.","Cook onion and mushrooms in butter, add flour and cream.","Return the beef and serve with rice."],
["قلّب شرايح اللحمة الرفيعة بسرعة وشيلها على جنب.","سوّي البصل والمشروم في الزبدة، وزوّد الدقيق والكريمة.","رجّع اللحمة وقدّمها مع رز."],
["Saisissez de fines lanières de bœuf et réservez.","Cuisez oignon et champignons au beurre, ajoutez farine et crème.","Remettez le bœuf, servez avec du riz."]);
W("chicken-stroganoff","Chicken stroganoff","فراخ ستروجانوف","Stroganoff de poulet","ru","ld","chicken",30,{chickbreast:150,mushrooms:80,onions:40,cream:50,butter:10,pasta:90},
["Fry chicken strips until golden.","Add onion and mushrooms, then cream.","Simmer 5 minutes and serve with pasta."],
["حمّر شرايح الفراخ.","زوّد البصل والمشروم، وبعدين الكريمة.","سيبها 5 دقايق وقدّمها مع مكرونة."],
["Dorez des lanières de poulet.","Ajoutez oignon, champignons, puis la crème.","Mijotez 5 minutes, servez avec des pâtes."]);
W("pelmeni","Pelmeni dumplings","بلميني","Pelmeni","ru","ld","beef",70,{flour:80,mince:100,onions:20,eggs:.3,butter:8,yogurt:.5},
["Make a firm egg dough.","Fill small rounds with seasoned mince and onion and pinch closed.","Boil until they float; serve with butter and yogurt."],
["اعمل عجينة ناشفة بالبيض.","احشي دواير صغيرة بالمفروم المتبّل والبصل واقفلها.","اسلقها لحد ما تطفو؛ وقدّمها بالزبدة والزبادي."],
["Préparez une pâte ferme à l'œuf.","Garnissez de viande assaisonnée et d'oignon, fermez.","Pochez et servez avec beurre et yaourt."]);
W("syrniki","Cheese pancakes","سيرنيكي بان كيك الجبنة","Syrniki","ru","bs","dairy",25,{cheese:100,eggs:.5,flour:25,sugar:10,oil:10,honey:10},
["Mash soft white cheese with egg, sugar and flour.","Shape small thick patties.","Fry until golden and serve with honey."],
["اهرس الجبنة البيضا الطرية مع البيض والسكر والدقيق.","شكّلها أقراص صغيرة تخينة.","حمّرها وقدّمها بالعسل."],
["Écrasez le fromage frais avec œuf, sucre et farine.","Formez de petites galettes épaisses.","Dorez et servez avec du miel."]);
W("olivier","Olivier salad","سلطة أوليفييه","Salade Olivier","ru","ls","chicken",40,{potatoes:120,carrots:50,peas:40,eggs:1,chickbreast:60,cucumber:40,mayo:25},
["Boil potatoes, carrots, peas, egg and chicken.","Dice everything small with cucumber.","Mix with mayonnaise and chill."],
["اسلق البطاطس والجزر والبسلة والبيض والفراخ.","قطّع كل حاجة مكعبات صغيرة مع الخيار.","اخلطهم بالمايونيز ودخلها التلاجة."],
["Cuisez pommes de terre, carottes, petits pois, œuf et poulet.","Coupez tout en petits dés avec le concombre.","Mélangez à la mayonnaise et réfrigérez."]);
W("goulash","Hungarian beef goulash","جولاش مجري","Goulasch hongrois","ru","ld","beef",120,{beef:170,onions:80,colpeppers:50,potatoes:100,tompaste:.04,spices:4,oil:12,bread:1},
["Cook lots of onion in oil, add paprika and beef.","Add peppers, tomato paste and water and simmer 1 hour.","Add potatoes and cook 30 minutes; serve with bread."],
["سوّي بصل كتير في الزيت، وزوّد البابريكا واللحمة.","زوّد الفلفل والصلصة والمية وسيبها ساعة.","زوّد البطاطس 30 دقيقة؛ وقدّمها مع عيش."],
["Faites fondre beaucoup d'oignon, ajoutez paprika et bœuf.","Ajoutez poivrons, concentré et eau, mijotez 1 heure.","Ajoutez les pommes de terre 30 minutes ; servez avec du pain."]);
W("chicken-paprikash","Chicken paprikash","فراخ بابريكاش","Poulet paprikash","ru","ld","chicken",60,{chicken:230,onions:60,colpeppers:40,yogurt:1,flour:5,spices:4,pasta:80},
["Brown chicken, then cook onion and peppers with paprika.","Add water and simmer 35 minutes.","Stir in yogurt mixed with flour and serve with pasta."],
["حمّر الفراخ، وبعدين سوّي البصل والفلفل بالبابريكا.","زوّد المية وسيبها 35 دقيقة.","قلّب فيها زبادي مخلوط بدقيق وقدّمها مع مكرونة."],
["Dorez le poulet, puis cuisez oignon et poivrons au paprika.","Ajoutez l'eau, mijotez 35 minutes.","Liez avec yaourt et farine, servez avec des pâtes."]);
W("pierogi","Potato and cheese pierogi","بيروجي بطاطس وجبنة","Pierogi pommes de terre-fromage","ru","ld","dairy",70,{flour:80,potatoes:120,cheese:40,onions:40,butter:12},
["Mash potatoes with white cheese.","Fill rounds of dough, seal and boil until they float.","Fry in butter with onions."],
["اهرس البطاطس مع الجبنة البيضا.","احشي دواير العجين واقفلها واسلقها لحد ما تطفو.","حمّرها في الزبدة مع البصل."],
["Écrasez les pommes de terre avec le fromage blanc.","Garnissez des disques de pâte, fermez et pochez.","Faites dorer au beurre avec les oignons."]);
W("golubtsi","Cabbage rolls with mince","محشي كرنب باللحمة روسي","Golubtsy","ru","ld","beef",90,{cabbage:200,mince:100,rice:40,onions:30,tomatoes:120,yogurt:.5},
["Soften cabbage leaves in boiling water.","Roll them around mince mixed with rice and onion.","Simmer in tomato sauce 50 minutes; serve with yogurt."],
["طرّي ورق الكرنب في مية بتغلي.","لفه حوالين المفروم المخلوط بالرز والبصل.","سيبه في صوص طماطم 50 دقيقة؛ وقدّمه مع زبادي."],
["Blanchissez les feuilles de chou.","Roulez-les autour de viande, riz et oignon.","Mijotez dans la sauce tomate 50 minutes ; servez avec du yaourt."]);

/* ---------- German & Central European ---------- */
W("schnitzel","Chicken schnitzel with potato salad","شنيتزل فراخ مع سلطة بطاطس","Schnitzel de poulet et salade de pommes de terre","de","ld","chicken",40,{chickbreast:160,flour:15,eggs:.5,bread:.5,oil:25,potatoes:180,vinegar:10,onions:20,lemons:10},
["Flatten the chicken and coat in flour, egg and crumbs.","Fry until golden.","Serve with lemon and a warm potato salad dressed with vinegar and onion."],
["رقّق الفراخ وغطيها بالدقيق والبيض والعيش المطحون.","حمّرها في الزيت.","قدّمها مع ليمون وسلطة بطاطس دافية بالخل والبصل."],
["Aplatissez le poulet et panez-le.","Faites-le dorer.","Servez avec citron et salade tiède de pommes de terre au vinaigre."]);
W("beef-rouladen","Beef rouladen","رولاد لحمة ألماني","Paupiettes de bœuf","de","ld","beef",100,{beef:170,onions:40,carrots:40,flour:5,oil:10,potatoes:180},
["Flatten beef slices and roll around onion and carrot strips.","Brown, then simmer in water 1 hour.","Thicken the gravy and serve with potatoes."],
["رقّق شرايح اللحمة ولفها حوالين أصابع البصل والجزر.","حمّرها، وبعدين سيبها في المية ساعة.","تقّل الصوص وقدّمها مع بطاطس."],
["Aplatissez le bœuf, roulez autour d'oignon et de carotte.","Dorez puis mijotez 1 heure.","Liez la sauce, servez avec des pommes de terre."]);
W("kartoffelpuffer","Potato pancakes with apple sauce","فطاير بطاطس مع صوص التفاح","Galettes de pommes de terre et compote","de","bls","egg",30,{potatoes:200,eggs:1,flour:15,onions:20,oil:20,apples:100,sugar:5},
["Grate potatoes and onion and squeeze dry.","Mix with egg and flour and fry thin pancakes.","Serve with quick apple sauce."],
["ابشر البطاطس والبصل واعصرهم.","اخلطهم مع البيض والدقيق واقلي أقراص رفيعة.","قدّمها مع صوص تفاح سريع."],
["Râpez pommes de terre et oignon, essorez.","Mélangez œuf et farine, faites frire des galettes fines.","Servez avec une compote rapide."]);
W("spaetzle","Cheese spätzle","شبيتسله بالجبنة","Spätzle au fromage","de","ld","dairy",30,{flour:80,eggs:1,roumi:35,onions:50,butter:12},
["Beat flour, egg and water into a thick batter.","Press through a colander into boiling water and cook 2 minutes.","Layer with cheese and fried onions."],
["اخفق الدقيق والبيض والمية لحد ما تبقى عجينة تقيلة.","اعصرها من مصفاة في مية بتغلي دقيقتين.","رصها مع الجبنة والبصل المحمر."],
["Battez farine, œuf et eau en pâte épaisse.","Passez-la à travers une passoire dans l'eau bouillante 2 minutes.","Alternez avec fromage et oignons frits."]);
W("lentil-stew-de","German lentil stew","يخنة عدس ألماني","Potée de lentilles","de","ld","veg",45,{lentils:80,potatoes:100,carrots:50,onions:40,vinegar:8,oil:10},
["Cook brown lentils with diced vegetables.","Simmer 30 minutes.","Add a splash of vinegar before serving."],
["سوّي العدس بجبة مع الخضار المكعبات.","سيبها 30 دقيقة.","زوّد شوية خل قبل التقديم."],
["Cuisez les lentilles brunes avec les légumes en dés.","Mijotez 30 minutes.","Ajoutez un filet de vinaigre."]);
W("apple-strudel","Apple strudel","شترودل التفاح","Strudel aux pommes","de","s","veg",60,{flour:40,butter:15,apples:130,sugar:15,nuts:10,bread:.2,spices:.5},
["Stretch a thin dough and brush with butter.","Cover with apple, sugar, cinnamon, nuts and crumbs and roll up.","Bake 35 minutes."],
["افرد عجينة رفيعة وادهنها زبدة.","غطيها بالتفاح والسكر والقرفة والمكسرات والعيش المطحون ولفها.","اخبزها 35 دقيقة."],
["Étirez une pâte fine et beurrez-la.","Garnissez de pommes, sucre, cannelle, noix et chapelure, roulez.","Enfournez 35 minutes."]);
W("goulash-soup","Goulash soup","شوربة جولاش","Soupe goulasch","de","ld","beef",80,{beef:120,potatoes:100,onions:60,colpeppers:40,tompaste:.04,spices:4,bread:1},
["Brown beef and onion with paprika.","Add peppers, tomato paste, potatoes and water.","Simmer 1 hour and serve with bread."],
["حمّر اللحمة والبصل بالبابريكا.","زوّد الفلفل والصلصة والبطاطس والمية.","سيبها ساعة وقدّمها مع عيش."],
["Dorez bœuf et oignon au paprika.","Ajoutez poivrons, concentré, pommes de terre et eau.","Mijotez 1 heure, servez avec du pain."]);

/* ---------- Caribbean ---------- */
W("jerk-chicken","Jerk chicken with rice and beans","فراخ جيرك مع رز وفاصوليا","Poulet jerk, riz et haricots","cb","ld","chicken",70,{chicken:250,hotpepper:10,onions:30,garlic:4,ginger:4,soy:10,spices:4,rice:70,whitebeans:30,coconut:.1},
["Blend chili, onion, garlic, ginger, soy and allspice and rub into chicken.","Roast or grill 45 minutes.","Serve with rice cooked with beans and a little coconut milk."],
["اضرب الفلفل الحامي والبصل والتوم والجنزبيل والصويا والبهارات وادهن بيهم الفراخ.","اشويها 45 دقيقة.","قدّمها مع رز مستوي بالفاصوليا وشوية لبن جوز الهند."],
["Mixez piment, oignon, ail, gingembre, soja et piment de la Jamaïque, frottez le poulet.","Rôtissez 45 minutes.","Servez avec un riz aux haricots et au lait de coco."]);
W("curry-goat","Caribbean lamb curry","كاري ضاني كاريبي","Curry d'agneau caribéen","cb","ld","beef",110,{lamb:190,potatoes:100,onions:40,garlic:4,hotpepper:5,spices:5,oil:12,rice:80},
["Marinate lamb with curry powder, garlic and chili.","Brown, add water and cook slowly 1 hour.","Add potatoes for 30 minutes and serve with rice."],
["تبّل الضاني بالكاري والتوم والفلفل الحامي.","حمّره، وزوّد المية وسيبه على نار هادية ساعة.","زوّد البطاطس 30 دقيقة وقدّمه مع رز."],
["Marinez l'agneau au curry, ail et piment.","Dorez, ajoutez l'eau, cuisez doucement 1 heure.","Ajoutez les pommes de terre 30 minutes, servez avec du riz."]);
W("rice-peas","Coconut rice and beans","رز بجوز الهند والفاصوليا","Riz et pois au coco","cb","ld","veg",40,{rice:90,whitebeans:40,coconut:.2,onions:20,herbs:.1,spices:1},
["Cook soaked beans until soft.","Add rice, coconut milk, onion and thyme.","Cook covered 20 minutes."],
["سوّي الفاصوليا المنقوعة لحد ما تطرى.","زوّد الرز ولبن جوز الهند والبصل والزعتر.","غطيه 20 دقيقة."],
["Cuisez les haricots trempés.","Ajoutez riz, lait de coco, oignon et thym.","Cuisez couvert 20 minutes."]);
W("escovitch","Escovitch fried fish","سمك إسكوفيتش","Poisson escovitch","cb","ld","fish",35,{tilapia:400,flour:10,oil:25,onions:40,carrots:40,colpeppers:40,vinegar:25,spices:2,bread:1},
["Season and fry the fish until crisp.","Cook sliced onion, carrot and pepper in vinegar with spices.","Pour the hot pickle over the fish and serve with bread."],
["تبّل السمك واقليه لحد ما يقرمش.","سوّي البصل والجزر والفلفل الشرايح في الخل بالتوابل.","صب المخلل السخن على السمك وقدّمه مع عيش."],
["Assaisonnez et faites frire le poisson.","Cuisez oignon, carotte et poivron émincés dans le vinaigre épicé.","Versez sur le poisson, servez avec du pain."]);
W("caribbean-pumpkin-soup","Sweet potato and carrot soup","شوربة بطاطا وجزر","Soupe patate douce et carotte","cb","ld","veg",35,{sweetpot:150,carrots:80,onions:40,coconut:.15,ginger:4,spices:1},
["Cook onion and ginger, add sweet potato and carrot.","Cover with water and simmer 20 minutes.","Blend with coconut milk."],
["سوّي البصل والجنزبيل، وزوّد البطاطا والجزر.","غطيهم بالمية وسيبهم 20 دقيقة.","اضربهم مع لبن جوز الهند."],
["Faites revenir oignon et gingembre, ajoutez patate douce et carotte.","Couvrez d'eau et mijotez 20 minutes.","Mixez avec le lait de coco."]);
W("cuban-picadillo","Cuban picadillo","بيكاديو كوبي","Picadillo cubain","cb","ld","beef",35,{mince:130,potatoes:80,tomatoes:100,onions:30,colpeppers:30,dates:15,spices:2,rice:80},
["Brown mince with onion and peppers.","Add tomatoes, small potato cubes, chopped dates and spices.","Simmer 20 minutes and serve with rice."],
["حمّر المفروم مع البصل والفلفل.","زوّد الطماطم ومكعبات بطاطس صغيرة وبلح مقطع وتوابل.","سيبها 20 دقيقة وقدّمها مع رز."],
["Dorez la viande avec oignon et poivrons.","Ajoutez tomates, petits dés de pomme de terre, dattes et épices.","Mijotez 20 minutes, servez avec du riz."]);
W("arroz-con-pollo","Arroz con pollo","أروز كون بويو","Arroz con pollo","cb","ld","chicken",55,{chicken:230,rice:90,colpeppers:50,peas:40,tomatoes:80,onions:40,garlic:4,spices:3,oil:12},
["Brown chicken, then fry onion, garlic and peppers.","Add rice, tomatoes, spices and water.","Cook covered 25 minutes and add peas at the end."],
["حمّر الفراخ، وبعدين شوّح البصل والتوم والفلفل.","زوّد الرز والطماطم والتوابل والمية.","غطيه 25 دقيقة وزوّد البسلة في الآخر."],
["Dorez le poulet, puis oignon, ail et poivrons.","Ajoutez riz, tomates, épices et eau.","Couvrez 25 minutes, ajoutez les petits pois à la fin."]);

/* ---------- South American ---------- */
W("empanadas","Beef empanadas","إمبانادا باللحمة","Empanadas au bœuf","sa","ls","beef",60,{flour:80,butter:20,mince:100,onions:40,eggs:.5,spices:3},
["Make a buttery dough.","Fill rounds with mince cooked with onion, spices and chopped egg.","Fold, crimp and bake 25 minutes."],
["اعمل عجينة بالزبدة.","احشي الدواير بالمفروم المطبوخ بالبصل والتوابل والبيض المفروم.","اطويها واقفلها واخبزها 25 دقيقة."],
["Préparez une pâte au beurre.","Garnissez de viande cuite à l'oignon, épices et œuf haché.","Pliez, soudez et enfournez 25 minutes."]);
W("chimichurri-steak","Steak with chimichurri","ستيك بالشيميتشوري","Steak au chimichurri","sa","ld","beef",30,{beef:180,herbs:.4,garlic:5,vinegar:10,oil:20,hotpepper:3,potatoes:150},
["Chop herbs, garlic and chili and mix with vinegar and oil.","Grill the steak to your liking and rest 5 minutes.","Slice, spoon over the sauce and serve with potatoes."],
["افرم الخضرة والتوم والفلفل الحامي واخلطهم بالخل والزيت.","اشوي الستيك زي ما تحب وسيبه 5 دقايق.","قطّعه وصب عليه الصوص وقدّمه مع بطاطس."],
["Hachez herbes, ail et piment, mélangez avec vinaigre et huile.","Grillez le steak et laissez reposer 5 minutes.","Tranchez, nappez de sauce, servez avec des pommes de terre."]);
W("ceviche-cooked","Lime fish salad (cooked)","سلطة سمك بالليمون","Salade de poisson au citron vert","sa","ls","fish",25,{tilapia:300,lemons:30,onions:30,tomatoes:60,hotpepper:4,herbs:.2,corn:.2,sweetpot:80},
["Poach fish briefly and flake it.","Mix with lots of lime, onion, tomato, chili and coriander.","Serve cold with corn and sweet potato."],
["اسلق السمك شوية وفتّته.","اخلطه مع ليمون كتير وبصل وطماطم وفلفل حامي وكزبرة.","قدّمه ساقع مع ذرة وبطاطا."],
["Pochez brièvement le poisson et émiettez-le.","Mélangez avec beaucoup de citron vert, oignon, tomate, piment et coriandre.","Servez froid avec maïs et patate douce."]);
W("lomo-saltado","Lomo saltado","لومو سالتادو","Lomo saltado","sa","ld","beef",30,{beef:150,onions:50,tomatoes:80,soy:15,vinegar:5,potatoes:150,oil:20,rice:60},
["Stir-fry beef strips very hot.","Add onion, tomato wedges, soy and vinegar.","Toss with fries and serve with rice."],
["قلّب شرايح اللحمة على نار عالية جدًا.","زوّد البصل وحتت الطماطم والصويا والخل.","قلّبها مع بطاطس محمرة وقدّمها مع رز."],
["Saisissez le bœuf émincé à feu très vif.","Ajoutez oignon, tomates, soja et vinaigre.","Mélangez aux frites, servez avec du riz."]);
W("arepas","Arepas with cheese","أريباس بالجبنة","Arepas au fromage","sa","bl","dairy",30,{semolina:70,corn:.2,cheese:50,butter:8},
["Mix semolina with blended corn, water and salt into a dough.","Shape thick rounds and cook on a pan until crusty.","Split and fill with white cheese and butter."],
["اخلط السميد مع الذرة المضروبة والمية والملح واعمل عجينة.","شكّلها أقراص تخينة وسوّيها على الطاسة لحد ما تتحمر.","افتحها واحشيها بالجبنة البيضا والزبدة."],
["Mélangez semoule, maïs mixé, eau et sel.","Façonnez des galettes épaisses et cuisez à la poêle.","Ouvrez et garnissez de fromage et de beurre."]);
W("feijoada-beef","Bean and beef feijoada","فيجوادا بالفاصوليا واللحمة","Feijoada au bœuf","sa","ld","beef",120,{whitebeans:70,beef:120,onions:40,garlic:5,oranges:80,rice:70,cabbage:60},
["Soak beans and cook with beef, onion and garlic 1½ hours.","Mash a few beans to thicken.","Serve with rice, sautéed cabbage and orange slices."],
["انقع الفاصوليا وسوّيها مع اللحمة والبصل والتوم ساعة ونص.","اهرس شوية فاصوليا عشان تتقل.","قدّمها مع رز وكرنب مشوّح وشرايح برتقال."],
["Faites tremper les haricots et cuisez avec bœuf, oignon et ail 1 h 30.","Écrasez quelques haricots pour épaissir.","Servez avec riz, chou sauté et tranches d'orange."]);
W("brazilian-cheese-bread","Cheese bread rolls","عيش بالجبنة برازيلي","Pão de queijo","sa","bs","dairy",35,{flour:40,milk:40,oil:10,eggs:.5,roumi:30},
["Boil milk and oil and stir in the flour.","Beat in egg and grated cheese.","Roll small balls and bake 20 minutes."],
["غلّي اللبن والزيت وقلّب فيهم الدقيق.","زوّد البيض والجبنة المبشورة واخفق.","اعمل كور صغيرة واخبزها 20 دقيقة."],
["Faites bouillir lait et huile, incorporez la farine.","Ajoutez œuf et fromage râpé.","Formez des boules et enfournez 20 minutes."]);
W("aji-gallina","Creamy chicken in pepper sauce","فراخ بصوص الفلفل الكريمي","Ají de gallina","sa","ld","chicken",45,{chicken:180,bread:.5,milk:100,colpeppers:60,hotpepper:5,onions:40,nuts:10,roumi:15,rice:70},
["Boil and shred the chicken.","Blend fried onion and peppers with bread soaked in milk, nuts and cheese.","Warm the sauce with the chicken and serve with rice."],
["اسلق الفراخ وقطّعها.","اضرب البصل والفلفل المشوّحين مع العيش المنقوع في اللبن والمكسرات والجبنة.","سخّن الصوص مع الفراخ وقدّمها مع رز."],
["Pochez et effilochez le poulet.","Mixez oignon et poivrons revenus avec pain trempé au lait, noix et fromage.","Réchauffez la sauce avec le poulet, servez avec du riz."]);
W("chilean-pastel","Corn and beef bake","صينية ذرة ولحمة","Pastel de choclo","sa","ld","beef",60,{mince:110,onions:40,corn:.5,milk:50,butter:8,eggs:.5,dates:10,spices:2},
["Cook mince with onion and spices; add chopped egg and dates.","Blend corn with milk and butter into a thick cream.","Cover the meat with the corn and bake 30 minutes."],
["سوّي المفروم مع البصل والتوابل؛ وزوّد البيض المفروم والبلح.","اضرب الذرة مع اللبن والزبدة لحد ما تبقى كريمة تقيلة.","غطّي اللحمة بالذرة واخبزها 30 دقيقة."],
["Cuisez la viande avec oignon et épices, ajoutez œuf haché et dattes.","Mixez maïs, lait et beurre en crème épaisse.","Couvrez la viande et enfournez 30 minutes."]);
W("brigadeiros","Cocoa brigadeiros","بريجاديرو","Brigadeiros","sa","s","dairy",30,{milk:120,sugar:25,cocoa:6,butter:5},
["Cook milk, sugar, cocoa and butter, stirring, until very thick.","Let it cool.","Roll small balls in cocoa."],
["سوّي اللبن والسكر والكاكاو والزبدة وانت بتقلّب لحد ما يتقل جدًا.","سيبه يبرد.","اعمل كور صغيرة ولفها في الكاكاو."],
["Cuisez lait, sucre, cacao et beurre en remuant jusqu'à très épais.","Laissez refroidir.","Roulez de petites boules dans le cacao."]);
W("locro","Corn and squash stew","يخنة ذرة وقرع","Locro","sa","ld","beef",90,{beef:90,whitebeans:40,corn:.3,sweetpot:120,onions:40,spices:3},
["Simmer soaked beans and beef 1 hour.","Add sweet potato, corn, onion and paprika.","Cook until thick and creamy."],
["سيب الفاصوليا المنقوعة واللحمة يغلوا ساعة.","زوّد البطاطا والذرة والبصل والبابريكا.","سيبها لحد ما تتقل وتبقى كريمية."],
["Mijotez haricots trempés et bœuf 1 heure.","Ajoutez patate douce, maïs, oignon et paprika.","Cuisez jusqu'à ce que ce soit épais et crémeux."]);
W("quinoa-style-salad","Bulgur, bean and corn salad","سلطة برغل وفاصوليا وذرة","Salade boulgour, haricots et maïs","sa","ld","veg",25,{bulgur:60,whitebeans:40,corn:.2,tomatoes:80,colpeppers:40,herbs:.2,lemons:15,oil:12},
["Cook bulgur and the soaked beans.","Mix with corn, tomato, pepper and herbs.","Dress with lime and oil."],
["سوّي البرغل والفاصوليا المنقوعة.","اخلطهم مع الذرة والطماطم والفلفل والخضرة.","تبّلهم بالليمون والزيت."],
["Cuisez boulgour et haricots trempés.","Mélangez maïs, tomate, poivron et herbes.","Assaisonnez de citron vert et d'huile."]);

/* ---------- more French, Spanish, Turkish and Levantine ---------- */
W("chicken-fricassee","Chicken fricassée","فراخ فريكاسيه","Fricassée de poulet","fr","ld","chicken",50,{chicken:240,mushrooms:60,onions:40,cream:40,butter:10,flour:8,rice:70},
["Cook chicken gently in butter without browning.","Add flour, water, onion and mushrooms and simmer 30 minutes.","Finish with cream and serve with rice."],
["سوّي الفراخ على نار هادية في الزبدة من غير ما تحمّرها.","زوّد الدقيق والمية والبصل والمشروم وسيبها 30 دقيقة.","زوّد الكريمة وقدّمها مع رز."],
["Faites cuire doucement le poulet au beurre sans coloration.","Ajoutez farine, eau, oignon et champignons, mijotez 30 minutes.","Finissez à la crème, servez avec du riz."]);
W("croque-madame","Toast with cheese and fried egg","توست بالجبنة وبيضة مقلية","Croque-madame","fr","b","egg",20,{toast:2,roumi:30,eggs:1,butter:8,milk:20},
["Fill toast with cheese and brush the top with milk.","Bake until golden.","Top with a fried egg."],
["احشي التوست بالجبنة وادهن الوش لبن.","اخبزه لحد ما يحمر.","حط فوقه بيضة مقلية."],
["Garnissez le pain de fromage et badigeonnez de lait.","Faites dorer au four.","Couronnez d'un œuf au plat."]);
W("salade-lentilles-chevre","Lentil salad with cheese","سلطة عدس بالجبنة","Salade de lentilles au fromage","fr","ld","dairy",30,{lentils:60,cheese:40,tomatoes:60,onions:20,vinegar:8,oil:12,herbs:.1},
["Cook brown lentils until just soft.","Mix with tomato, onion, oil and vinegar.","Top with crumbled white cheese and herbs."],
["سوّي العدس بجبة لحد ما يطرى.","اخلطه مع الطماطم والبصل والزيت والخل.","حط فوقه جبنة بيضا مفتتة وخضرة."],
["Cuisez les lentilles brunes.","Mélangez avec tomate, oignon, huile et vinaigre.","Parsemez de fromage émietté et d'herbes."]);
W("pollo-ajillo","Garlic chicken, Spanish style","فراخ بالتوم إسباني","Poulet à l'ail","es","ld","chicken",45,{chicken:250,garlic:12,oil:15,lemons:10,herbs:.1,potatoes:150},
["Brown chicken pieces in oil.","Add lots of garlic cloves and a splash of water and lemon.","Cover and cook 30 minutes; serve with potatoes."],
["حمّر قطع الفراخ في الزيت.","زوّد فصوص توم كتير وشوية مية وليمون.","غطيها 30 دقيقة؛ وقدّمها مع بطاطس."],
["Dorez le poulet à l'huile.","Ajoutez beaucoup d'ail, un peu d'eau et de citron.","Couvrez 30 minutes, servez avec des pommes de terre."]);
W("spanish-lentils","Spanish lentil stew","يخنة عدس إسباني","Lentejas à l'espagnole","es","ld","veg",45,{lentils:80,potatoes:80,carrots:40,colpeppers:30,onions:40,tomatoes:60,spices:2,oil:12},
["Fry onion, pepper and tomato with paprika.","Add lentils, potato, carrot and water.","Simmer 35 minutes."],
["شوّح البصل والفلفل والطماطم بالبابريكا.","زوّد العدس والبطاطس والجزر والمية.","سيبها 35 دقيقة."],
["Faites revenir oignon, poivron et tomate au paprika.","Ajoutez lentilles, pomme de terre, carotte et eau.","Mijotez 35 minutes."]);
W("flan","Caramel flan","فلان بالكراميل","Flan au caramel","es","s","egg",60,{eggs:1,milk:150,sugar:25},
["Melt sugar into caramel and pour into a dish.","Whisk eggs, milk and sugar and pour over.","Bake in a water bath 40 minutes and chill."],
["سيّح السكر كراميل وصبه في طاجن.","اخفق البيض واللبن والسكر وصبهم فوقه.","اخبزه في حمام مية 40 دقيقة ودخله التلاجة."],
["Faites un caramel et versez-le dans un moule.","Fouettez œufs, lait et sucre et versez dessus.","Cuisez au bain-marie 40 minutes et réfrigérez."]);
W("turkish-white-beans","Turkish white beans in tomato","فاصوليا بيضا تركي","Kuru fasulye","tr","ld","veg",70,{whitebeans:80,tompaste:.05,onions:40,butter:10,spices:2,rice:70},
["Cook soaked beans until soft.","Fry onion with tomato paste and butter, add the beans and water.","Simmer 20 minutes and serve with rice."],
["سوّي الفاصوليا المنقوعة لحد ما تطرى.","شوّح البصل مع الصلصة والزبدة، وزوّد الفاصوليا والمية.","سيبها 20 دقيقة وقدّمها مع رز."],
["Cuisez les haricots trempés.","Faites revenir oignon, concentré et beurre, ajoutez haricots et eau.","Mijotez 20 minutes, servez avec du riz."]);
W("cilbir","Turkish eggs on garlic yogurt","بيض تركي على زبادي بالتوم","Çılbır","tr","b","egg",15,{eggs:2,yogurt:1.5,garlic:2,butter:10,spices:1,bread:1},
["Mix yogurt with crushed garlic.","Poach the eggs and lay them on the yogurt.","Pour over butter melted with paprika and serve with bread."],
["اخلط الزبادي بالتوم المهروس.","اسلق البيض مسلوق بوشيه وحطه على الزبادي.","صب زبدة سايحة بالبابريكا وقدّمه مع عيش."],
["Mélangez le yaourt à l'ail écrasé.","Pochez les œufs et posez-les dessus.","Arrosez de beurre au paprika, servez avec du pain."]);
W("ezogelin","Ezogelin lentil and bulgur soup","شوربة عدس وبرغل تركي","Soupe Ezogelin","tr","ld","veg",40,{lentils:60,bulgur:20,rice:10,onions:40,tompaste:.03,butter:10,herbs:.1,spices:2},
["Cook onion in butter with tomato paste.","Add lentils, bulgur, rice and water and simmer 30 minutes.","Finish with mint and chili butter."],
["سوّي البصل في الزبدة مع الصلصة.","زوّد العدس والبرغل والرز والمية وسيبها 30 دقيقة.","زيّنها بالنعناع وزبدة بالشطة."],
["Faites revenir l'oignon au beurre avec le concentré.","Ajoutez lentilles, boulgour, riz et eau, 30 minutes.","Finissez à la menthe et au beurre pimenté."]);
W("batata-harra","Spicy potatoes (batata harra)","بطاطا حرة","Batata harra","lv","ds","veg",30,{potatoes:220,garlic:6,hotpepper:6,herbs:.2,lemons:10,oil:20},
["Cube and fry or roast the potatoes until crisp.","Fry garlic, chili and coriander in oil.","Toss the potatoes in it with lemon."],
["قطّع البطاطس مكعبات واقليها أو اشويها لحد ما تقرمش.","شوّح التوم والفلفل الحامي والكزبرة في الزيت.","قلّب البطاطس فيهم مع الليمون."],
["Coupez et faites frire ou rôtir les pommes de terre.","Faites revenir ail, piment et coriandre dans l'huile.","Mélangez avec les pommes de terre et le citron."]);
W("fatayer-spinach","Spinach fatayer","فطاير سبانخ","Fatayer aux épinards","lv","s","veg",50,{flour:70,yeast:.2,spinach:120,onions:30,lemons:10,spices:2,oil:15},
["Make a dough and let it rise.","Fill rounds with spinach, onion, lemon and sumac and fold into triangles.","Bake 15 minutes."],
["اعمل عجينة وسيبها تخمر.","احشي الدواير بالسبانخ والبصل والليمون والسماق واقفلها مثلثات.","اخبزها 15 دقيقة."],
["Préparez une pâte et laissez lever.","Garnissez d'épinards, oignon, citron et sumac, pliez en triangles.","Enfournez 15 minutes."]);
W("djaj-freekeh","Lemon garlic chicken with potatoes","فراخ بالليمون والتوم مع بطاطس","Poulet citron-ail et pommes de terre","lv","ld","chicken",60,{chicken:250,potatoes:180,lemons:20,garlic:8,oil:15,spices:2},
["Rub chicken with lemon, garlic, oil and spices.","Roast with potato wedges 50 minutes.","Spoon the lemon juices over before serving."],
["ادهن الفراخ بالليمون والتوم والزيت والتوابل.","اشويها مع البطاطس المقطعة 50 دقيقة.","صب عليها عصارة الليمون قبل التقديم."],
["Frottez le poulet de citron, ail, huile et épices.","Rôtissez avec des quartiers de pommes de terre 50 minutes.","Arrosez de jus citronné avant de servir."]);
W("shish-barak","Dumplings in yogurt sauce","شيش برك","Chich barak","lv","ld","beef",80,{flour:60,mince:70,onions:20,yogurt:1.5,eggs:.2,garlic:3,herbs:.1,butter:8},
["Fill small dough rounds with spiced mince and bake 10 minutes.","Cook yogurt with egg, stirring, until it thickens.","Add the dumplings and finish with garlic-mint butter."],
["احشي دواير عجين صغيرة بالمفروم المتبّل واخبزها 10 دقايق.","سوّي الزبادي مع البيض وانت بتقلّب لحد ما يتقل.","زوّد الحتت وزيّنها بزبدة بالتوم والنعناع."],
["Garnissez de petits disques de viande épicée, enfournez 10 minutes.","Cuisez le yaourt avec l'œuf en remuant jusqu'à épaississement.","Ajoutez les raviolis et le beurre ail-menthe."]);
W("muhallabia-rose","Rose milk pudding","مهلبية بماء الورد","Mouhallabié à la rose","lv","s","dairy",20,{milk:180,rice:15,sugar:18,nuts:6},
["Cook milk with ground rice and sugar until thick.","Add a few drops of rose water.","Pour into cups, chill and top with nuts."],
["سوّي اللبن مع الرز المطحون والسكر لحد ما يتقل.","زوّد نقط ماء ورد.","صبها في كاسات ودخلها التلاجة وزيّنها بالمكسرات."],
["Cuisez lait, riz moulu et sucre jusqu'à épaississement.","Ajoutez quelques gouttes d'eau de rose.","Versez en verrines, réfrigérez et parsemez de noix."]);
/* ---------- Jordanian ---------- */
CUISINES.jo = ["Jordanian", "أردني", "Jordanienne"];
if (typeof AR !== "undefined") AR.Jordanian = "أردني";
if (typeof FR !== "undefined") FR.Jordanian = "Jordanienne";
W("mansaf","Mansaf","منسف","Mansaf","jo","ld","beef",150,{lamb:220,yogurt:2,rice:90,bread:.5,butter:15,nuts:12,spices:3},
["Simmer the lamb in water with spices until very tender, about 1½ hours.","Whisk yogurt (or dried jameed soaked and blended) into some broth and cook the lamb in it 20 minutes, stirring.","Lay bread and buttery rice on a big tray, add the lamb, pour over the yogurt sauce and top with fried nuts."],
["سيب الضاني يغلي في المية بالتوابل لحد ما يطرى خالص، حوالي ساعة ونص.","اخفق الزبادي (أو الجميد المنقوع والمضروب) مع شوية مرقة وسوّي فيه الضاني 20 دقيقة وانت بتقلّب.","افرد العيش والرز بالزبدة في صينية كبيرة، وحط الضاني، وصب صوص الجميد وزيّنه بالمكسرات المحمرة."],
["Mijotez l'agneau avec les épices jusqu'à ce qu'il soit très tendre, environ 1 h 30.","Fouettez le yaourt (ou le jameed trempé et mixé) avec du bouillon et cuisez-y l'agneau 20 minutes en remuant.","Disposez pain et riz au beurre sur un grand plat, ajoutez l'agneau, nappez de sauce et parsemez de noix frites."]);
W("chicken-mansaf","Chicken mansaf","منسف فراخ","Mansaf au poulet","jo","ld","chicken",90,{chicken:250,yogurt:2,rice:90,bread:.5,butter:12,nuts:10,spices:3},
["Boil the chicken with spices and keep the broth.","Cook the yogurt with some broth, stirring all the time, then add the chicken for 15 minutes.","Serve on bread and rice with the yogurt sauce and fried nuts."],
["اسلق الفراخ بالتوابل واحتفظ بالشوربة.","سوّي الزبادي مع شوية شوربة وانت بتقلّب على طول، وزوّد الفراخ 15 دقيقة.","قدّمها على العيش والرز مع صوص الزبادي والمكسرات المحمرة."],
["Pochez le poulet aux épices et gardez le bouillon.","Cuisez le yaourt avec du bouillon en remuant sans cesse, ajoutez le poulet 15 minutes.","Servez sur pain et riz avec la sauce et les noix frites."]);
W("zarb","Zarb Bedouin roast","زرب","Zarb bédouin","jo","ld","beef",150,{lamb:200,chicken:120,potatoes:150,carrots:60,onions:60,spices:5,oil:15,rice:70},
["Rub lamb and chicken with zarb spices and oil.","Layer with potatoes, carrots and onions in a deep covered pot.","Cook slowly in the oven 2 hours and serve with rice."],
["ادهن الضاني والفراخ ببهارات الزرب والزيت.","رصهم مع البطاطس والجزر والبصل في حلة غويطة متغطية.","اشويها في الفرن على مهلها ساعتين وقدّمها مع رز."],
["Frottez agneau et poulet d'épices zarb et d'huile.","Superposez avec pommes de terre, carottes et oignons dans une cocotte couverte.","Cuisez doucement au four 2 heures, servez avec du riz."]);
W("galayet-bandora","Galayet bandora","قلاية بندورة","Galayet bandora","jo","bld","veg",20,{tomatoes:250,garlic:5,hotpepper:5,oil:20,bread:1},
["Fry garlic and chili in plenty of olive oil.","Add chopped tomatoes and cook until soft and saucy, about 12 minutes.","Season with salt and serve hot with bread."],
["شوّح التوم والفلفل الحامي في زيت زيتون كتير.","زوّد الطماطم المقطعة وسيبها لحد ما تطرى وتعمل صوص، حوالي 12 دقيقة.","تبّلها بالملح وقدّمها سخنة مع عيش."],
["Faites revenir ail et piment dans beaucoup d'huile d'olive.","Ajoutez les tomates et cuisez environ 12 minutes jusqu'à obtenir une sauce.","Salez et servez chaud avec du pain."]);
W("galayet-meat","Galayet bandora with lamb","قلاية بندورة باللحمة","Galayet bandora à l'agneau","jo","ld","beef",30,{lamb:110,tomatoes:220,onions:30,garlic:4,hotpepper:4,oil:12,bread:1},
["Fry small cubes of lamb with onion until browned.","Add garlic, chili and chopped tomatoes.","Cook 15 minutes until thick and serve with bread."],
["حمّر مكعبات ضاني صغيرة مع البصل.","زوّد التوم والفلفل الحامي والطماطم المقطعة.","سيبها 15 دقيقة لحد ما تتقل وقدّمها مع عيش."],
["Dorez de petits cubes d'agneau avec l'oignon.","Ajoutez ail, piment et tomates hachées.","Cuisez 15 minutes et servez avec du pain."]);
W("rashouf","Rashouf lentil and bulgur soup","رشوف","Rashouf","jo","ld","dairy",50,{lentils:50,bulgur:30,yogurt:1,onions:50,garlic:3,oil:12,spices:1},
["Cook lentils and bulgur in water until soft.","Stir in yogurt (or jameed) off the boil.","Top with onions fried with garlic."],
["سوّي العدس والبرغل في المية لحد ما يطروا.","قلّب فيهم الزبادي (أو الجميد) بعيد عن الغليان.","زيّنها بالبصل المحمر بالتوم."],
["Cuisez lentilles et boulgour jusqu'à tendreté.","Incorporez le yaourt (ou le jameed) hors ébullition.","Garnissez d'oignons frits à l'ail."]);
W("maftoul","Maftoul with chicken and chickpeas","مفتول بالفراخ والحمص","Maftoul au poulet","jo","ld","chicken",70,{couscous:90,chicken:200,chickpeas:30,onions:80,spices:4,butter:10},
["Boil chicken with onions, chickpeas and spices.","Steam the large couscous with butter and some broth.","Serve the maftoul with chicken, onions and chickpeas and a bowl of broth."],
["اسلق الفراخ مع البصل والحمص والتوابل.","بخّر المفتول بالزبدة وشوية مرقة.","قدّم المفتول مع الفراخ والبصل والحمص وطبق مرقة."],
["Cuisez le poulet avec oignons, pois chiches et épices.","Faites gonfler le maftoul au beurre et au bouillon.","Servez avec poulet, oignons, pois chiches et un bol de bouillon."]);
W("shrak-zaatar","Shrak bread with za'atar and labneh","خبز شراك بالزعتر واللبنة","Pain shrak, zaatar et labné","jo","bs","dairy",30,{flour:80,yogurt:1,oil:15,spices:3,tomatoes:50},
["Knead flour, water and salt and stretch very thin.","Cook on a hot upturned pan for a minute each side.","Serve with za'atar in oil, labneh and tomato."],
["اعجن الدقيق والمية والملح وافرده رفيع جدًا.","سوّيه على طاسة مقلوبة سخنة دقيقة كل ناحية.","قدّمه مع زعتر بالزيت ولبنة وطماطم."],
["Pétrissez farine, eau et sel et étirez très finement.","Cuisez sur un dôme chaud une minute par face.","Servez avec zaatar à l'huile, labné et tomate."]);
W("jordanian-kubbeh-labanieh","Kubbeh in yogurt","كبة لبنية","Kebbé labanieh","jo","ld","beef",90,{bulgur:50,mince:110,onions:40,yogurt:1.5,eggs:.2,nuts:6,herbs:.1,spices:2,oil:10},
["Shape kubbeh shells from bulgur and mince and fill with fried mince and nuts.","Cook yogurt with a little egg, stirring, until it thickens.","Simmer the kubbeh in the yogurt 15 minutes and finish with mint."],
["شكّل أقراص كبة من البرغل والمفروم واحشيها بمفروم محمر ومكسرات.","سوّي الزبادي مع شوية بيض وانت بتقلّب لحد ما يتقل.","سيب الكبة في الزبادي 15 دقيقة وزيّنها بالنعناع."],
["Façonnez des coques de boulgour-viande, farcissez de viande frite et noix.","Cuisez le yaourt avec un peu d'œuf en remuant.","Mijotez les kebbé 15 minutes dans le yaourt, finissez à la menthe."]);
W("knafeh-nabulsieh","Jordanian knafeh nabulsieh","كنافة نابلسية","Knafeh nabulsieh","jo","s","dairy",40,{semolina:30,flour:15,butter:15,cheese:50,mozzarella:20,sugar:20},
["Rub semolina and flour with butter and press into a tray.","Cover with sliced white and stretchy cheese.","Bake 20 minutes, turn out and pour over warm syrup."],
["افرك السميد والدقيق بالزبدة واكبسهم في صينية.","غطيهم بشرايح جبنة بيضا وجبنة مطاطية.","اخبزها 20 دقيقة واقلبها وصب عليها شربات دافي."],
["Mélangez semoule et farine au beurre et tassez dans un plat.","Couvrez de tranches de fromage blanc et filant.","Enfournez 20 minutes, démoulez et arrosez de sirop tiède."]);

/* ---------- the "Dishes from around the world" switch (recipes page, meal planner, diet planner) ---------- */
function worldToggle(box, onChange) {
  if (!box) return;
  const paint = () => {
    const fam = MZ.isFamily(), on = MZ.worldOn();
    box.innerHTML = `<label class="worldsw${on ? " on" : ""}"><input type="checkbox" ${on ? "checked" : ""}>
      <span class="ws-track" aria-hidden="true"><span></span></span>
      <span class="ws-text"><b>${esc(t("Dishes from around the world"))}</b><small>${esc(fam ? t("{n} more recipes from {c} cuisines. Egyptian dishes stay first.", {n: WORLD.length, c: Object.keys(CUISINES).length}) : t("{n} recipes from {c} cuisines, part of Family", {n: WORLD.length, c: Object.keys(CUISINES).length}))}</small></span>
      ${fam ? "" : `<span class="plusbadge fam">${esc(t("Family"))}</span>`}</label>`;
    box.querySelector("input").addEventListener("change", e => {
      if (!MZ.isFamily()) { e.target.checked = false; toast(t("Dishes from around the world are part of Family")); return Account.trial("family"); }
      store("world", e.target.checked); paint(); onChange && onChange(e.target.checked);
    });
  };
  paint(); MZ.onUser(() => { paint(); onChange && onChange(MZ.worldOn()); });
}
const cuisineName = r => r.world ? t(CUISINES[r.cuisine][0]) : t("Egyptian");
