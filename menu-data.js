/* ==========================================================================
   טועמיה – נתוני התפריט
   --------------------------------------------------------------------------
   כאן מעדכנים מנות ומחירים. כל שורה = מנה אחת.
   - menu:    "food" (האוכל) / "salads" (סלטים) / "extras" (תוספות)
   - section: בתפריט האוכל בלבד – "parve" / "meat" / "fish"
   - img:     נתיב לתמונה. null = אין עדיין תמונה (יוצג הלוגו במקומה).
   - price:   מחיר בשקלים. null = עדיין אין מחיר (לא מוצג באתר).
              סוגים: quarter / half / liter (רבע / חצי / ליטר),
                     each (ליחידה), portion (למנה), three (3 יחידות),
                     small / large (קטן / גדול), single (מחיר אחד בלי כמות).
              דוגמאות: price: { quarter: 18, half: 28, liter: 50 }
                       price: { each: 20 }   price: { small: 12, large: 20 }
   ========================================================================== */
window.TOAMEYA_MENU = [
  { id: "salmon-salted", menu: "food", section: "parve", he: "סלמון בעשבי תיבול", en: "Herb Salmon", img: "menu-salmon-salted.jpg", price: { each: 30 } },
  { id: "salmon-peppers", menu: "food", section: "parve", he: "סלמון עם פלפלים חריף מתוק", en: "Salmon with Sweet & Spicy Peppers", img: null, price: { each: 30 } },
  { id: "moroccan-fish", menu: "food", section: "parve", he: "מושט מרוקאי", en: "Moroccan St. Peter's Fish", img: "menu-moroccan-fish.jpg", price: { each: 25 } },
  { id: "potato-blintzes", menu: "food", section: "parve", he: "בלינצ'ס תפוחי אדמה", en: "Potato Blintzes", img: "menu-potato-blintzes.jpg", price: { portion: 15 } },
  { id: "veg-tortilla", menu: "food", section: "parve", he: "טורטיה עם ירקות מאודים", en: "Tortilla with Steamed Vegetables", img: "menu-veg-tortilla.jpg", price: { each: 15 } },
  { id: "stuffed-peppers", menu: "food", section: "parve", he: "פלפלים ממולאים", en: "Stuffed Peppers", img: "menu-stuffed-peppers.jpg", price: { each: 20 } },
  { id: "ovenight", menu: "food", section: "parve", he: "קוגל אוברנייט", en: "Overnight Kugel (slow-baked potato kugel)", img: "menu-ovenight.jpg", price: { quarter: null, half: 28, liter: 45 } },
  { id: "cholent-parve", menu: "food", section: "parve", he: "צ'ולנט פרווה (צמחוני)", en: "Parve Cholent (vegetarian)", img: null, price: { quarter: 15, half: 25, liter: 45 } },
  { id: "schnitzel", menu: "food", section: "meat", he: "שניצל הבית", en: "House Schnitzel", img: "menu-schnitzel.jpg", price: { each: 20 } },
  { id: "quarter-chicken", menu: "food", section: "meat", he: "רבע עוף", en: "Quarter Chicken", img: "menu-quarter-chicken.jpg", price: { each: 30 } },
  { id: "cholent", menu: "food", section: "meat", he: "צ'ולנט", en: "Cholent (slow-cooked Shabbat stew)", img: "menu-cholent.jpg", price: { quarter: 25, half: 40, liter: 75 } },
  { id: "yapchuk", menu: "food", section: "meat", he: "יאפצ'ק", en: "Yapchuk (overnight potato kugel with meat)", img: "menu-yapchuk.jpg", price: { quarter: 25, half: 40, liter: 75 } },
  { id: "schnitzel-sandwich", menu: "food", section: "meat", he: "כריך שניצל", en: "Schnitzel Sandwich", img: "menu-schnitzel-sandwich.jpg", price: { each: 40 } },
  { id: "salmon-mayo", menu: "food", section: "fish", he: "סלמון במיונז ובצל", en: "Salmon in Mayo & Onion", img: "menu-salmon-mayo.jpg", price: { single: 30 } },
  { id: "tuna-trump", menu: "food", section: "fish", he: "טונה טראמפ", en: "Tuna \"Trump\" (house tuna salad)", img: "menu-tuna-trump.jpg", price: { single: 30 } },
  { id: "herring-classic", menu: "food", section: "fish", he: "הרינג קלאסי", en: "Classic Herring", img: "menu-herring-classic.jpg", price: { single: 18 } },
  { id: "herring-hot", menu: "food", section: "fish", he: "הרינג קלאסי פלפל חריף", en: "Classic Herring, Hot Pepper", img: "menu-herring-hot.jpg", price: { single: 18 } },
  { id: "herring-mustard", menu: "food", section: "fish", he: "הרינג במיונז וחרדל", en: "Herring in Mayo & Mustard", img: "menu-herring-mustard.jpg", price: { single: 25 } },
  { id: "herring-scottish", menu: "food", section: "fish", he: "הרינג עם פלפלים פיקנטי", en: "Herring with Spicy Peppers", img: "menu-herring-scottish.jpg", price: { single: 25 } },
  { id: "schmaltz", menu: "food", section: "fish", he: "שמאלץ הרינג קלאסי", en: "Classic Schmaltz Herring", img: "menu-schmaltz.jpg", price: { single: 30 } },
  { id: "schmaltz-hot", menu: "food", section: "fish", he: "שמאלץ הרינג פלפל חריף", en: "Schmaltz Herring, Hot Pepper", img: "menu-schmaltz-hot.jpg", price: { single: 30 } },
  { id: "gefilte", menu: "food", section: "fish", he: "געפילטע פיש", en: "Gefilte Fish", img: "menu-gefilte.jpg", price: { three: 30 } },
  { id: "carp-head", menu: "food", section: "fish", he: "ראש דג (קרפיון)", en: "Carp Head", img: "menu-carp-head.jpg", price: { each: 20 } },
  { id: "carp-stuffed", menu: "food", section: "fish", he: "פרוסת קרפיון ממולא", en: "Stuffed Carp Slice", img: null, price: { each: 30 } },
  { id: "hummus", menu: "salads", section: null, he: "חומוס", en: "Hummus", img: "menu-hummus.jpg", price: { single: 16 } },
  { id: "tahini", menu: "salads", section: null, he: "טחינה", en: "Tahini", img: "menu-tahini.jpg", price: { single: 16 } },
  { id: "matbucha", menu: "salads", section: null, he: "מטבוחה", en: "Matbucha (cooked tomato & pepper salad)", img: "menu-matbucha.jpg", price: { single: 16 } },
  { id: "pickled-veg", menu: "salads", section: null, he: "ירקות בתחמיץ", en: "Pickled Vegetables", img: "menu-pickled-veg.jpg", price: { large: 25 } },
  { id: "pickles-vinegar", menu: "salads", section: null, he: "מלפפונים בחומץ", en: "Cucumbers in Vinegar", img: "menu-pickles-vinegar.jpg", price: { single: 16 } },
  { id: "olives-mayo", menu: "salads", section: null, he: "זיתים במיונז", en: "Olives in Mayo", img: "menu-olives-mayo.jpg", price: { single: 16 } },
  { id: "carrot-spicy", menu: "salads", section: null, he: "סלט גזר חריף", en: "Spicy Carrot Salad", img: "menu-carrot-spicy.jpg", price: { single: 16 } },
  { id: "cabbage-carrot", menu: "salads", section: null, he: "סלט כרוב וגזר", en: "Cabbage & Carrot Salad", img: "menu-cabbage-carrot.jpg", price: { single: 16 } },
  { id: "dill-salad", menu: "salads", section: null, he: "סלט שמיר", en: "Dill Salad", img: "menu-dill-salad.jpg", price: { single: 16 } },
  { id: "potato-salad", menu: "salads", section: null, he: "סלט תפוחי אדמה", en: "Potato Salad", img: "menu-potato-salad.jpg", price: { single: 16 } },
  { id: "corn-salad", menu: "salads", section: null, he: "סלט תירס", en: "Corn Salad", img: "menu-corn-salad.jpg", price: { single: 16 } },
  { id: "egg-salad", menu: "salads", section: null, he: "סלט ביצים", en: "Egg Salad", img: "menu-egg-salad.jpg", price: { single: 16 } },
  { id: "orange-tomato", menu: "salads", section: null, he: "סלט עגבניות כתום", en: "Tomato Salad (orange style)", img: "menu-orange-tomato.jpg", price: { single: 16 } },
  { id: "garlic-confit", menu: "salads", section: null, he: "קונפי שום ושרי חריף", en: "Spicy Garlic & Cherry Tomato Confit", img: "menu-garlic-confit.jpg", price: { single: 16 } },
  { id: "eggplant-liver", menu: "salads", section: null, he: "חציל בטעם כבד", en: "Eggplant \"Mock Liver\"", img: "menu-eggplant-liver.jpg", price: { single: 16 } },
  { id: "zucchini-liver", menu: "salads", section: null, he: "קישוא בטעם כבד", en: "Zucchini \"Mock Liver\"", img: null, price: { single: 16 } },
  { id: "eggplant-creamy", menu: "salads", section: null, he: "חציל מוקרם", en: "Creamy Eggplant", img: "menu-eggplant-creamy.jpg", price: { single: 16 } },
  { id: "eggplant-tomato", menu: "salads", section: null, he: "חציל ברסק עגבניות", en: "Eggplant in Tomato Sauce", img: "menu-eggplant-tomato.jpg", price: { single: 16 } },
  { id: "eggplant-batata", menu: "salads", section: null, he: "חציל בטטה", en: "Eggplant & Sweet Potato", img: "menu-eggplant-batata.jpg", price: { single: 16 } },
  { id: "eggplant-mayo", menu: "salads", section: null, he: "חציל במיונז", en: "Eggplant in Mayo", img: "menu-eggplant-mayo.jpg", price: { single: 16 } },
  { id: "eggplant-peppers", menu: "salads", section: null, he: "חציל עם פלפלים פיקנטי", en: "Spicy Eggplant with Peppers", img: "menu-eggplant-peppers.jpg", price: { single: 16 } },
  { id: "chrain", menu: "salads", section: null, he: "חריין", en: "Chrain (beet & horseradish)", img: "menu-chrain.jpg", price: { single: 16 } },
  { id: "liver-chopped", menu: "salads", section: null, he: "כבד קצוץ", en: "Chopped Liver", img: "menu-liver-chopped.jpg", price: { single: 37 } },
  { id: "liver-half", menu: "salads", section: null, he: "כבד חצי חצי", en: "Half & Half (chopped liver & chrain)", img: "menu-liver-half.jpg", price: { single: 37 } },
  { id: "gala", menu: "salads", section: null, he: "גאלע – רגל קרושה", en: "Gala / P'tcha (calf's foot jelly)", img: "menu-gala.jpg", price: { single: 27 } },
  { id: "arbes", menu: "salads", section: null, he: "ארבעס", en: "Arbes (boiled chickpeas)", img: "menu-arbes.jpg", price: { small: 12, large: 20 } },
  { id: "compote", menu: "salads", section: null, he: "ליפתן", en: "Compote (stewed fruit)", img: null, price: { quarter: 15, half: 30 } },
  { id: "fries", menu: "food", section: "extras", he: "צ'יפס", en: "Fries", img: "menu-fries.jpg", price: { quarter: 10, half: 20, liter: 30 } },
  { id: "roast-potatoes", menu: "food", section: "extras", he: "תפוחי אדמה אפויים", en: "Roasted Potatoes", img: "menu-roast-potatoes.jpg", price: { quarter: 10, half: 20, liter: 30 } },
  { id: "mashed", menu: "food", section: "extras", he: "פירה", en: "Mashed Potatoes", img: "menu-mashed.jpg", price: { quarter: 10, half: 20, liter: 30 } },
  { id: "rice", menu: "food", section: "extras", he: "אורז לבן", en: "White Rice", img: "menu-rice.jpg", price: { quarter: 10, half: 20, liter: 30 } },
  { id: "green-beans", menu: "food", section: "extras", he: "שעועית ירוקה בשומשום", en: "Green Beans with Sesame", img: "menu-green-beans.jpg", price: { quarter: 10, half: 20, liter: 30 } },
  { id: "veg-rice", menu: "food", section: "extras", he: "אורז עם ירקות", en: "Rice with Vegetables", img: "menu-veg-rice.jpg", price: { quarter: 10, half: 20, liter: 30 } },
  { id: "challah", menu: "food", section: "extras", he: "חלות ולחמניות", en: "Challah & Rolls", img: "menu-challah.jpg", price: { quarter: null, half: null, liter: null } },
];
