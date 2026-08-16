import type { Category, Localized } from "../types";
import { registeredCategory } from "./registry";

const L = (en: string, km: string): Localized => ({ en, km });

/**
 * Category tree. Top-level sections have `order`; subcategories reference
 * their parent by slug. Mirrors the future CMS taxonomy.
 */
export const categories: Category[] = [
  {
    slug: "cambodia",
    name: L("Cambodia", "កម្ពុជា"),
    description: L(
      "News from across the Kingdom — the capital, the provinces, politics and society.",
      "ព័ត៌មានទូទាំងព្រះរាជាណាចក្រ — រាជធានី ខេត្ត នយោបាយ និងសង្គម។",
    ),
    order: 1,
    layout: "lead-list",
  },
  {
    slug: "phnom-penh",
    name: L("Phnom Penh", "ភ្នំពេញ"),
    description: L("City life, development and people in the capital.", "ជីវិតទីក្រុង ការអភិវឌ្ឍ និងប្រជាជននៅរាជធានី។"),
    parent: "cambodia",
    order: 1,
  },
  {
    slug: "provinces",
    name: L("Provinces", "ខេត្ត-ក្រុង"),
    description: L("Stories from provinces across Cambodia.", "រឿងរ៉ាវពីខេត្តនានាទូទាំងកម្ពុជា។"),
    parent: "cambodia",
    order: 2,
  },
  {
    slug: "politics",
    name: L("Politics", "នយោបាយ"),
    description: L("Policy, parliament and governance.", "គោលនយោបាយ សភា និងការគ្រប់គ្រងរដ្ឋ។"),
    parent: "cambodia",
    order: 3,
  },
  {
    slug: "society",
    name: L("Society", "សង្គម"),
    description: L("People, communities and everyday life.", "ប្រជាជន សហគមន៍ និងជីវិតប្រចាំថ្ងៃ។"),
    parent: "cambodia",
    order: 4,
  },
  {
    slug: "education",
    name: L("Education", "អប់រំ"),
    description: L("Schools, universities and learning.", "សាលារៀន សាកលវិទ្យាល័យ និងការសិក្សារៀនសូត្រ។"),
    parent: "cambodia",
    order: 5,
  },
  {
    slug: "health",
    name: L("Health", "សុខាភិបាល"),
    description: L("Hospitals, public health and well-being.", "មន្ទីរពេទ្យ សុខភាពសាធារណៈ និងសុខុមាលភាព។"),
    parent: "cambodia",
    order: 6,
  },
  {
    slug: "environment",
    name: L("Environment", "បរិស្ថាន"),
    description: L("Nature, water and climate in Cambodia.", "ធម្មជាតិ ទឹក និងអាកាសធាតុនៅកម្ពុជា។"),
    parent: "cambodia",
    order: 7,
  },
  {
    slug: "business",
    name: L("Business", "ធុរកិច្ច"),
    description: L(
      "Economy, finance, banking, markets and the companies shaping Cambodia.",
      "សេដ្ឋកិច្ច ហិរញ្ញវត្ថុ ធនាគារ ទីផ្សារ និងក្រុមហ៊ុននានាដែលកំពុងកសាងកម្ពុជា។",
    ),
    order: 2,
    layout: "headline-grid",
  },
  {
    slug: "economy",
    name: L("Economy", "សេដ្ឋកិច្ច"),
    description: L("Macro trends, trade and growth.", "និន្នាការសេដ្ឋកិច្ច ពាណិជ្ជកម្ម និងកំណើន។"),
    parent: "business",
    order: 1,
  },
  {
    slug: "finance",
    name: L("Finance", "ហិរញ្ញវត្ថុ"),
    description: L("Markets, capital and investment.", "ទីផ្សារ មូលធន និងការវិនិយោគ។"),
    parent: "business",
    order: 2,
  },
  {
    slug: "banking",
    name: L("Banking", "ធនាគារ"),
    description: L("Banks, digital payments and financial services.", "ធនាគារ ការទូទាត់ឌីជីថល និងសេវាហិរញ្ញវត្ថុ។"),
    parent: "business",
    order: 3,
  },
  {
    slug: "markets",
    name: L("Markets", "ទីផ្សារ"),
    description: L("Commodities, prices and market signals.", "ទំនិញ តម្លៃ និងសញ្ញានៃទីផ្សារ។"),
    parent: "business",
    order: 4,
  },
  {
    slug: "startups",
    name: L("Startups", "ស្តារតាប់"),
    description: L("New ventures and the entrepreneurs behind them.", "សហគ្រាសថ្មី និងសហគ្រិនដែលនៅពីក្រោយពួកគេ។"),
    parent: "business",
    order: 5,
  },
  {
    slug: "companies",
    name: L("Companies", "ក្រុមហ៊ុន"),
    description: L("Corporate news and industry moves.", "ព័ត៌មានក្រុមហ៊ុន និងចលនាឧស្សាហកម្ម។"),
    parent: "business",
    order: 6,
  },
  {
    slug: "technology",
    name: L("Technology", "បច្ចេកវិទ្យា"),
    description: L(
      "AI, digital life, gadgets and the tech scene in Cambodia.",
      "បញ្ញាសិប្បនិម្មិត ជីវិតឌីជីថល ឧបករណ៍ និងឆាកបច្ចេកវិទ្យានៅកម្ពុជា។",
    ),
    order: 3,
    layout: "rail",
  },
  {
    slug: "ai",
    name: L("AI", "បញ្ញាសិប្បនិម្មិត"),
    description: L("Artificial intelligence and machine learning.", "បញ្ញាសិប្បនិម្មិត និងការរៀនម៉ាស៊ីន។"),
    parent: "technology",
    order: 1,
  },
  {
    slug: "gadgets",
    name: L("Gadgets", "ឧបករណ៍ឌីជីថល"),
    description: L("Phones, devices and consumer tech.", "ទូរស័ព្ទ ឧបករណ៍ និងបច្ចេកវិទ្យាប្រើប្រាស់។"),
    parent: "technology",
    order: 2,
  },
  {
    slug: "digital",
    name: L("Digital", "ឌីជីថល"),
    description: L("E-commerce, platforms and the digital economy.", "ពាណិជ្ជកម្មអេឡិចត្រូនិក វេទិកា និងសេដ្ឋកិច្ចឌីជីថល។"),
    parent: "technology",
    order: 3,
  },
  {
    slug: "cybersecurity",
    name: L("Cybersecurity", "សន្តិសុខស៊ីប៊ែរ"),
    description: L("Online safety, fraud and data protection.", "សុវត្ថិភាពតាមអ៊ីនធឺណិត ការបោកប្រាស់ និងការការពារទិន្នន័យ។"),
    parent: "technology",
    order: 4,
  },
  {
    slug: "software",
    name: L("Software", "សូហ្វវែរ"),
    description: L("Apps, developers and engineering.", "កម្មវិធី អ្នកអភិវឌ្ឍ និងវិស្វកម្ម។"),
    parent: "technology",
    order: 5,
  },
  {
    slug: "sports",
    name: L("Sports", "កីឡា"),
    description: L(
      "Football, basketball and Cambodia's athletes on the world stage.",
      "បាល់ទាត់ បាល់បោះ និងអត្តពលិកកម្ពុជានៅលើឆាកអន្តរជាតិ។",
    ),
    order: 4,
    layout: "main-list",
  },
  {
    slug: "football",
    name: L("Football", "បាល់ទាត់"),
    description: L("National teams, league and club football.", "ក្រុមជម្រើសជាតិ លីក និងបាល់ទាត់ក្លឹប។"),
    parent: "sports",
    order: 1,
  },
  {
    slug: "basketball",
    name: L("Basketball", "បាល់បោះ"),
    description: L("Hoops news from Cambodia and beyond.", "ព័ត៌មានបាល់បោះក្នុងស្រុក និងអន្តរជាតិ។"),
    parent: "sports",
    order: 2,
  },
  {
    slug: "cambodian-sports",
    name: L("Cambodian Sports", "កីឡាជាតិ"),
    description: L("Sepak takraw, wrestling, boxing and more.", "បាល់ទាត់សំណាញ់ ចំបាប់ ប្រដាល់ និងកីឡាផ្សេងទៀត។"),
    parent: "sports",
    order: 3,
  },
  {
    slug: "international-sports",
    name: L("International Sports", "កីឡាអន្តរជាតិ"),
    description: L("Global competitions and regional rivalries.", "ការប្រកួតពិភពលោក និងការប្រជែងក្នុងតំបន់។"),
    parent: "sports",
    order: 4,
  },
  {
    slug: "entertainment",
    name: L("Entertainment", "កម្សាន្ត"),
    description: L(
      "Music, film, celebrities and Khmer culture.",
      "តន្ត្រី ភាពយន្ត តារាល្បី និងវប្បធម៌ខ្មែរ។",
    ),
    order: 5,
    layout: "split",
  },
  {
    slug: "music",
    name: L("Music", "តន្ត្រី"),
    description: L("Khmer and regional sounds.", "សំឡេងតន្ត្រីខ្មែរ និងក្នុងតំបន់។"),
    parent: "entertainment",
    order: 1,
  },
  {
    slug: "movies",
    name: L("Movies", "ភាពយន្ត"),
    description: L("Cinema, series and the festival circuit.", "ភាពយន្ត រឿងភាគ និងមហោស្រពភាពយន្ត។"),
    parent: "entertainment",
    order: 2,
  },
  {
    slug: "celebrities",
    name: L("Celebrities", "តារាល្បី"),
    description: L("Stars, interviews and the spotlight.", "តារា បទសម្ភាសន៍ និងពន្លឺនៃការចាប់អារម្មណ៍។"),
    parent: "entertainment",
    order: 3,
  },
  {
    slug: "culture",
    name: L("Culture", "វប្បធម៌"),
    description: L("Heritage, arts and tradition.", "បេតិកភណ្ឌ សិល្បៈ និងប្រពៃណី។"),
    parent: "entertainment",
    order: 4,
  },
  {
    slug: "lifestyle",
    name: L("Lifestyle", "ជីវិត"),
    description: L(
      "Food, travel, wellness and family life in Cambodia.",
      "ម្ហូប ការធ្វើដំណើរ សុខភាព និងជីវិតគ្រួសារនៅកម្ពុជា។",
    ),
    order: 6,
    layout: "compact-grid",
  },
  {
    slug: "food",
    name: L("Food", "អាហារ"),
    description: L("Restaurants, markets and Khmer cooking.", "ភោជនីយដ្ឋាន ផ្សារ និងការចម្អិនអាហារខ្មែរ។"),
    parent: "lifestyle",
    order: 1,
  },
  {
    slug: "travel",
    name: L("Travel", "ទេសចរណ៍"),
    description: L("Where to go and how to get there.", "កន្លែងទៅកម្សាន្ត និងរបៀបធ្វើដំណើរ។"),
    parent: "lifestyle",
    order: 2,
  },
  {
    slug: "fashion",
    name: L("Fashion", "ម៉ូដ"),
    description: L("Style, design and local makers.", "ម៉ូដ ការរចនា និងអ្នកផលិតក្នុងស្រុក។"),
    parent: "lifestyle",
    order: 3,
  },
  {
    slug: "wellness",
    name: L("Wellness", "សុខភាពល្អ"),
    description: L("Mind, body and everyday balance.", "ចិត្ត រាងកាយ និងតុល្យភាពប្រចាំថ្ងៃ។"),
    parent: "lifestyle",
    order: 4,
  },
  {
    slug: "family",
    name: L("Family", "គ្រួសារ"),
    description: L("Parenting, home and community.", "ការចិញ្ចឹមកូន ផ្ទះ និងសហគមន៍។"),
    parent: "lifestyle",
    order: 5,
  },
  {
    slug: "world",
    name: L("World", "ពិភពលោក"),
    description: L(
      "International news through a Cambodian lens.",
      "ព័ត៌មានអន្តរជាតិ តាមទស្សនៈរបស់កម្ពុជា។",
    ),
    order: 7,
    layout: "grid-3",
  },
  {
    slug: "opinion",
    name: L("Opinion", "យោបល់"),
    description: L(
      "Analysis and commentary from our columnists — clearly separate from reported news.",
      "ការវិភាគ និងអត្ថាធិប្បាយពីអ្នកសរសេរអត្ថបទយោបល់របស់យើង — ដាច់ដោយឡែកពីព័ត៌មានផ្សាយត្រង់។",
    ),
    order: 8,
    layout: "lead-list",
  },
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

/** Top-level sections in navigation order. */
export const topLevelCategories = categories.filter((c) => !c.parent);

/** Subcategories grouped by parent slug. */
export const subcategoriesByParent = categories.reduce<Record<string, Category[]>>((acc, c) => {
  if (c.parent) {
    (acc[c.parent] ??= []).push(c);
  }
  return acc;
}, {});

export function getCategory(slug: string): Category | undefined {
  return registeredCategory(slug) ?? categoryBySlug.get(slug);
}

/** Resolve a (possibly sub-)category to its top-level section. */
export function topLevelOf(category: Category): Category {
  return category.parent ? (categoryBySlug.get(category.parent) ?? category) : category;
}
