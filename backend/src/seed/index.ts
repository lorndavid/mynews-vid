import crypto from "node:crypto";
import sharp from "sharp";
import { Types } from "mongoose";
import { env } from "../config/env";
import { connectInfra, disconnectInfra, minio } from "../config/db";
import { Role, ROLE_DEFINITIONS } from "../models/role";
import { User, hashPassword } from "../models/user";
import { Category } from "../models/category";
import { Author } from "../models/author";
import { Tag } from "../models/tag";
import { Article } from "../models/article";
import { BreakingNews } from "../models/breaking-news";
import { Advertisement } from "../models/advertisement";
import { Sponsor } from "../models/sponsor";
import { SiteSetting, DEFAULT_SETTINGS } from "../models/site-setting";
import { Media } from "../models/media";
import { logger } from "../utils/logger";

const L = (en: string, km: string) => ({ en, km });
type Localized = { en: string; km: string };

/* ── Placeholder image generation (rasterized SVG → MinIO) ── */

const PALETTES = [
  ["#0f4c5c", "#e36414"],
  ["#1b3a4b", "#9c6644"],
  ["#2d6a4f", "#d4a373"],
  ["#3a0ca3", "#f72585"],
  ["#0b525b", "#ffb703"],
  ["#4a4e69", "#f2e9e4"],
  ["#006d77", "#ffddd2"],
  ["#355070", "#eaac8b"],
];

async function makePlaceholder(seed: string, w = 1200, h = 675): Promise<Buffer> {
  const idx = crypto.createHash("sha256").update(seed).digest()[0] % PALETTES.length;
  const [c1, c2] = PALETTES[idx]!;
  const letter = seed.slice(0, 1).toUpperCase() || "S";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <circle cx="${w * 0.82}" cy="${h * 0.2}" r="${w * 0.18}" fill="#ffffff" opacity="0.08"/>
    <circle cx="${w * 0.15}" cy="${h * 0.85}" r="${w * 0.22}" fill="#000000" opacity="0.06"/>
    <text x="${w / 2}" y="${h / 2 + h * 0.12}" font-family="sans-serif" font-size="${h * 0.4}" font-weight="700" fill="#ffffff" opacity="0.9" text-anchor="middle">${letter}</text>
    <text x="${w / 2}" y="${h * 0.88}" font-family="sans-serif" font-size="${h * 0.045}" fill="#ffffff" opacity="0.6" text-anchor="middle">SOVANN · សូវ៉ាន់</text>
  </svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

async function uploadPlaceholder(seed: string): Promise<Types.ObjectId | null> {
  try {
    const buffer = await makePlaceholder(seed);
    const key = `articles/${new Date().toISOString().slice(0, 7)}/${crypto.randomBytes(6).toString("hex")}.png`;
    await minio.putObject(env.MINIO_BUCKET, key, buffer, buffer.length, { "Content-Type": "image/png" });
    const meta = await sharp(buffer).metadata();
    const doc = await Media.create({
      alt: L(seed, seed),
      caption: L("", ""),
      credit: L("Sovann News", "សូវ៉ាន់ ព័ត៌មាន"),
      mimeType: "image/png",
      size: buffer.length,
      width: meta.width ?? 1200,
      height: meta.height ?? 675,
      aspectRatio: "16:9",
      bucket: env.MINIO_BUCKET,
      objectKey: key,
      url: `${env.MINIO_PUBLIC_URL}/${env.MINIO_BUCKET}/${key}`,
      variants: {},
      seed,
    });
    return doc._id;
  } catch (err) {
    logger.warn({ err: (err as Error).message }, "Placeholder upload skipped");
    return null;
  }
}

/* ── Data ── */

const CATEGORY_TREE: Array<{ slug: string; name: Localized; order: number; layout: string; children: Array<{ slug: string; name: Localized; order: number }> }> = [
  { slug: "cambodia", name: L("Cambodia", "កម្ពុជា"), order: 1, layout: "lead-list", children: [
    { slug: "phnom-penh", name: L("Phnom Penh", "ភ្នំពេញ"), order: 1 },
    { slug: "politics", name: L("Politics", "នយោបាយ"), order: 2 },
    { slug: "society", name: L("Society", "សង្គម"), order: 3 },
    { slug: "education", name: L("Education", "ការអប់រំ"), order: 4 },
    { slug: "health", name: L("Health", "សុខភាព"), order: 5 },
    { slug: "environment", name: L("Environment", "បរិស្ថាន"), order: 6 },
  ]},
  { slug: "business", name: L("Business", "ជំនួញ"), order: 2, layout: "headline-grid", children: [
    { slug: "economy", name: L("Economy", "សេដ្ឋកិច្ច"), order: 1 },
    { slug: "banking", name: L("Banking", "ធនាគារ"), order: 2 },
    { slug: "finance", name: L("Finance", "ហិរញ្ញវត្ថុ"), order: 3 },
    { slug: "startups", name: L("Startups", "ស្តាតធាប់"), order: 4 },
  ]},
  { slug: "technology", name: L("Technology", "បច្ចេកវិទ្យា"), order: 3, layout: "rail", children: [
    { slug: "ai", name: L("AI", "បញ្ញាសិប្បនិម្មិត"), order: 1 },
    { slug: "gadgets", name: L("Gadgets", "គ្រឿងអេឡិចត្រូនិក"), order: 2 },
    { slug: "digital", name: L("Digital", "ឌីជីថល"), order: 3 },
    { slug: "cybersecurity", name: L("Cybersecurity", "សន្តិសុខតាមអ៊ីនធឺណិត"), order: 4 },
  ]},
  { slug: "sports", name: L("Sports", "កីឡា"), order: 4, layout: "main-list", children: [
    { slug: "football", name: L("Football", "បាល់ទាត់"), order: 1 },
    { slug: "basketball", name: L("Basketball", "បាល់បោះ"), order: 2 },
  ]},
  { slug: "entertainment", name: L("Entertainment", "កម្សាន្ត"), order: 5, layout: "compact-grid", children: [
    { slug: "music", name: L("Music", "តន្ត្រី"), order: 1 },
    { slug: "movies", name: L("Movies", "ភាពយន្ត"), order: 2 },
    { slug: "culture", name: L("Culture", "វប្បធម៌"), order: 3 },
  ]},
  { slug: "lifestyle", name: L("Lifestyle", "របៀបរស់នៅ"), order: 6, layout: "compact-grid", children: [
    { slug: "food", name: L("Food", "ម្ហូបអាហារ"), order: 1 },
    { slug: "travel", name: L("Travel", "ទេសចរណ៍"), order: 2 },
    { slug: "wellness", name: L("Wellness", "សុខភាពល្អ"), order: 3 },
  ]},
  { slug: "world", name: L("World", "ពិភពលោក"), order: 7, layout: "grid-3", children: [] },
  { slug: "opinion", name: L("Opinion", "ទស្សនៈ"), order: 8, layout: "split", children: [] },
];

const AUTHORS: Array<{ slug: string; name: string; nameKhmer: string; role: Localized; bio: Localized; avatarSeed: string }> = [
  { slug: "david-sok", name: "David Sok", nameKhmer: "ដេវីដ សុខ", role: L("Senior Editor", "និពន្ធនាយករង"), bio: L("David covers politics and society in Phnom Penh.", "ដេវីដ គ្របដណ្ដប់ផ្នែកនយោបាយ និងសង្គមនៅភ្នំពេញ។"), avatarSeed: "DS" },
  { slug: "sreymom-chan", name: "Sreymom Chan", nameKhmer: "ស្រីមុំ ចាន់", role: L("Business Reporter", "អ្នកយកព័ត៌មានជំនួញ"), bio: L("Sreymom writes about the Cambodian economy and startups.", "ស្រីមុំ សរសេរអំពីសេដ្ឋកិច្ចកម្ពុជា និងស្តាតធាប់។"), avatarSeed: "SC" },
  { slug: "vannak-kim", name: "Vannak Kim", nameKhmer: "វណ្ណក គឹម", role: L("Technology Correspondent", "អ្នកយកព័ត៌មានបច្ចេកវិទ្យា"), bio: L("Vannak tracks AI, gadgets and the digital economy.", "វណ្ណក តាមដានបញ្ញាសិប្បនិម្មិត គ្រឿងអេឡិចត្រូនិក និងសេដ្ឋកិច្ចឌីជីថល។"), avatarSeed: "VK" },
  { slug: "piseth-heng", name: "Piseth Heng", nameKhmer: "ពីសេត ហេង", role: L("Sports Editor", "និពន្ធនាយកកីឡា"), bio: L("Piseth has covered Cambodian football for a decade.", "ពីសេត បានគ្របដណ្ដប់បាល់ទាត់កម្ពុជាអស់រយៈពេលមួយទសវត្សរ៍។"), avatarSeed: "PH" },
  { slug: "malis-tan", name: "Malis Tan", nameKhmer: "ម៉ាលីស តាន់", role: L("Culture Writer", "អ្នកនិពន្ធវប្បធម៌"), bio: L("Malis covers music, film and Khmer culture.", "ម៉ាលីស គ្របដណ្ដប់តន្ត្រី ភាពយន្ត និងវប្បធម៌ខ្មែរ។"), avatarSeed: "MT" },
  { slug: "boran-nou", name: "Boran Nou", nameKhmer: "បូរ៉ាន់ នូ", role: L("Opinion Columnist", "អ្នកសរសេរអត្ថបទទស្សនៈ"), bio: L("Boran writes weekly commentary on Cambodian public life.", "បូរ៉ាន់ សរសេរអត្ថបទប្រចាំសប្តាហ៍ស្ដីពីជីវិតសាធារណៈកម្ពុជា។"), avatarSeed: "BN" },
];

const TAGS: Array<{ slug: string; name: Localized }> = [
  { slug: "phnom-penh", name: L("Phnom Penh", "ភ្នំពេញ") },
  { slug: "economy", name: L("Economy", "សេដ្ឋកិច្ច") },
  { slug: "ai", name: L("Artificial Intelligence", "បញ្ញាសិប្បនិម្មិត") },
  { slug: "football", name: L("Football", "បាល់ទាត់") },
  { slug: "tourism", name: L("Tourism", "ទេសចរណ៍") },
  { slug: "environment", name: L("Environment", "បរិស្ថាន") },
  { slug: "education", name: L("Education", "ការអប់រំ") },
  { slug: "startups", name: L("Startups", "ស្តាតធាប់") },
  { slug: "digital", name: L("Digital", "ឌីជីថល") },
  { slug: "culture", name: L("Culture", "វប្បធម៌") },
  { slug: "health", name: L("Health", "សុខភាព") },
  { slug: "banking", name: L("Banking", "ធនាគារ") },
];

interface SeedArticle {
  slug: string;
  title: Localized;
  excerpt: Localized;
  type: string;
  category: string;
  subcategory?: string;
  author: string;
  tags: string[];
  featured: boolean;
  editorsPick?: boolean;
  breaking?: boolean;
  blocks: Array<{ type: string; text?: Localized; items?: Localized[]; attribution?: Localized }>;
}

const P = (en: string, km: string) => ({ type: "paragraph", text: L(en, km) });
const H = (en: string, km: string) => ({ type: "heading", text: L(en, km) });
const Q = (en: string, km: string, attribution?: Localized) => ({ type: "quote", text: L(en, km), attribution });
const UL = (items: Array<[string, string]>) => ({ type: "list", items: items.map(([en, km]) => L(en, km)) });

const ARTICLES: SeedArticle[] = [
  {
    slug: "phnom-penh-new-riverfront-park", title: L("Phnom Penh unveils riverside park as part of city beautification drive", "ភ្នំពេញ បើកសម្ពោធសួនច្បារមាត់ទន្លេថ្មី ក្នុងកិច្ចខិតខំធ្វើឱ្យទីក្រុងស្រស់ស្អាត"), excerpt: L("A new riverside park opened this week, adding green space along the Tonlé Sap.", "សួនច្បារមាត់ទន្លេថ្មីមួយត្រូវបានបើកកាលពីសប្តាហ៍នេះ បន្ថែមកន្លែងបៃតងតាមដងទន្លេសាប។"), type: "news", category: "cambodia", subcategory: "phnom-penh", author: "david-sok", tags: ["phnom-penh", "environment"], featured: true, editorsPick: true,
    blocks: [
      H("A greener riverfront", "មាត់ទន្លេដែលមានភាពបៃតងជាងមុន"),
      P("The city's newest public space stretches more than a kilometre along the Tonlé Sap, with shaded walkways, exercise stations and a children's playground.", "កន្លែងសាធារណៈថ្មីបំផុតរបស់ទីក្រុង លាតសន្ធឹងជាងមួយគីឡូម៉ែត្រតាមដងទន្លេសាប ដោយមានផ្លូវដើរមានម្លប់ ទីលានហាត់ប្រាណ និងសួនកុមារ។"),
      P("Officials said the park is part of a wider plan to improve public spaces before major international events hosted in the capital.", "មន្ត្រីបានឱ្យដឹងថា សួនច្បារនេះជាផ្នែកមួយនៃផែនការទូលំទូលាយដើម្បីកែលម្អកន្លែងសាធារណៈ មុនពេលព្រឹត្តិការណ៍អន្តរជាតិធំៗដែលរៀបចំនៅរដ្ឋធានី។"),
      Q("Residents have been asking for safe public spaces for years — this is a meaningful step.", "អ្នករស់នៅបានទាមទារកន្លែងសាធារណៈមានសុវត្ថិភាពអស់រយៈពេលជាច្រើនឆ្នាំ — នេះជាជំហានដ៏មានអត្ថន័យ។", L("A city planner", "អ្នករៀបចំផែនការទីក្រុងម្នាក់")),
      P("The park is open daily from 5am to 10pm, with free entry.", "សួនច្បារបើកជារៀងរាល់ថ្ងៃពីម៉ោង ៥ ព្រឹក ដល់ ១០ យប់ ដោយចូលទស្សនាដោយសេរី។"),
    ],
  },
  {
    slug: "khmer-banks-digital-payments-record", title: L("Khmer banks report record digital payment volumes in first half of the year", "ធនាគារខ្មែររាយការណ៍ពីបរិមាណការទូទាត់ឌីជីថលខ្ពស់បំផុតក្នុងឆមាសទីមួយនៃឆ្នាំ"), excerpt: L("Mobile payment transactions surged as more Cambodians bank from their phones.", "ប្រតិបត្តិការទូទាត់តាមទូរស័ព្ទកើនឡើងយ៉ាងខ្លាំង នៅពេលដែលជនជាតិខ្មែរកាន់តែច្រើនប្រើប្រាស់សេវាធនាគារតាមទូរស័ព្ទ។"), type: "news", category: "business", subcategory: "banking", author: "sreymom-chan", tags: ["banking", "digital", "economy"], featured: false,
    blocks: [
      P("Transaction volumes across Cambodian banks and microfinance institutions grew by nearly a third year on year, according to industry data.", "បរិមាណប្រតិបត្តិការនៅតាមធនាគារ និងគ្រឹះស្ថានមីក្រូហិរញ្ញវត្ថុនៅកម្ពុជា កើនឡើងជិតមួយភាគបីបើធៀបនឹងឆ្នាំមុន តាមទិន្នន័យឧស្សាហកម្ម។"),
      UL([["Instant transfers between mobile wallets are now the most common daily transaction.", "ការផ្ទេរប្រាក់ភ្លាមៗរវាងកាបូបទូរស័ព្ទ ឥឡូវជាប្រតិបត្តិការប្រចាំថ្ងៃទូទៅបំផុត។"], ["QR payments at small merchants continue to expand outside Phnom Penh.", "ការទូទាត់តាម QR នៅហាងតូចៗបន្តរីករាលដាលនៅក្រៅភ្នំពេញ។"]]),
      P("Analysts say the shift reflects growing trust in digital rails and cheap data plans.", "អ្នកវិភាគថា ការផ្លាស់ប្តូរនេះឆ្លុះបញ្ចាំងពីការជឿទុកចិត្តកាន់តែខ្លាំងលើប្រព័ន្ធឌីជីថល និងតម្លៃទិន្នន័យថោក។"),
    ],
  },
  {
    slug: "khmer-ai-startup-language-models", title: L("Phnom Penh startup trains Khmer language models for local businesses", "ស្តាតធាប់ភ្នំពេញ បណ្ដុះបណ្ដាលគំរូភាសាខ្មែរសម្រាប់អាជីវកម្មក្នុងស្រុក"), excerpt: L("A local team is building AI tools that understand Khmer, a language often ignored by global models.", "ក្រុមការងារក្នុងស្រុកមួយកំពុងបង្កើតឧបករណ៍បញ្ញាសិប្បនិម្មិតដែលយល់ភាសាខ្មែរ ដែលជាភាសាមួយដែលគំរូសកលតែងតែមើលរំលង។"), type: "news", category: "technology", subcategory: "ai", author: "vannak-kim", tags: ["ai", "startups", "digital"], featured: false,
    blocks: [
      P("The company says its models outperform generic tools on Khmer spelling, tone and cultural context.", "ក្រុមហ៊ុននេះថា គំរូរបស់ខ្លួនពូកែជាងឧបករណ៍ទូទៅលើការប្រកប សំនៀង និងបរិបទវប្បធម៌ខ្មែរ។"),
      P("The team compiled a Khmer corpus of several hundred million tokens with help from university volunteers.", "ក្រុមការងារបានប្រមូលផ្ដុំអត្ថបទខ្មែររាប់រយលាន token ដោយមានជំនួយពីអ្នកស្ម័គ្រចិត្តនៅសាកលវិទ្យាល័យ។"),
      Q("Khmer speakers deserve technology built for them, not merely translated at them.", "អ្នកនិយាយភាសាខ្មែរសមនឹងទទួលបានបច្ចេកវិទ្យាដែលបង្កើតឡើងសម្រាប់ពួកគេ មិនមែនគ្រាន់តែបកប្រែឱ្យពួកគេនោះទេ។", L("The founder", "ស្ថាបនិក")),
    ],
  },
  {
    slug: "cambodia-national-team-friendly-win", title: L("Cambodia national team wins friendly ahead of regional tournament", "ក្រុមជម្រើសជាតិកម្ពុជា ឈ្នះការប្រកួតមិត្តភាព មុនពេលពានរង្វាន់ក្នុងតំបន់"), excerpt: L("A late goal sealed a 2-1 victory as the squad fine-tunes its preparations.", "គ្រាប់បាល់ចុងក្រោយបានបិទបញ្ចប់ជ័យជម្នះ ២-១ ខណៈក្រុមកំពុងត្រៀមលក្ខណៈចុងក្រោយ។"), type: "news", category: "sports", subcategory: "football", author: "piseth-heng", tags: ["football"], featured: false,
    blocks: [
      P("The national side came from behind to beat a visiting regional club in front of a packed Morodok Techo stadium.", "ក្រុមជម្រើសជាតិបានត្រឡប់ពីក្រោយឈ្នះក្រុមក្លឹបក្នុងតំបន់ នៅចំពោះមុខអ្នកទស្សនាពេញកីឡដ្ឋានជាតិមរធាតេជោ។"),
      P("The coach rotated the squad heavily, giving minutes to four debutants.", "គ្រូបង្វឹកបានប្ដូរក្រុមច្រើន ដោយផ្ដល់ឱកាសឲ្យកីឡាករជម្រើសដំបូងចំនួនបួននាក់។"),
    ],
  },
  {
    slug: "phnom-penh-film-festival-returns", title: L("Phnom Penh film festival returns with a spotlight on Khmer cinema", "មហោស្រពភាពយន្តភ្នំពេញ ត្រឡប់មកវិញដោយផ្ដោតលើខ្សែភាពយន្តខ្មែរ"), excerpt: L("More than 80 films from 20 countries will screen over ten days.", "ភាពយន្តជាង ៨០ រឿងមកពី ២០ ប្រទេស នឹងត្រូវចាក់បញ្ចាំងក្នុងរយៈពេល ១០ ថ្ងៃ។"), type: "news", category: "entertainment", subcategory: "movies", author: "malis-tan", tags: ["culture"], featured: false,
    blocks: [
      P("Organisers say this year's edition will include restored classics from the 1960s golden era of Khmer cinema.", "អ្នករៀបចំថា ការបោះពុម្ពឆ្នាំនេះនឹងរួមបញ្ចូលភាពយន្តបុរាណដែលត្រូវបានស្ដារឡើងវិញពីសម័យកាលមាសនៃភាពយន្តខ្មែរក្នុងទសវត្សរ៍ឆ្នាំ ១៩៦០។"),
      P("Screenings will take place at venues across the capital, with free entry to daytime sessions.", "ការចាក់បញ្ចាំងនឹងប្រព្រឹត្តទៅនៅទីតាំងផ្សេងៗទូទាំងរដ្ឋធានី ដោយការចូលទស្សនាវគ្គពេលថ្ងៃដោយឥតគិតថ្លៃ។"),
    ],
  },
  {
    slug: "tonle-sap-ecotourism-villages", title: L("Ecotourism villages around Tonlé Sap draw a new wave of visitors", "ភូមិទេសចរណ៍ធម្មជាតិជុំវិញបឹងទន្លេសាប ទាក់ទាញភ្ញៀវទេសចររលកថ្មី"), excerpt: L("Community-run homestays offer a closer look at floating village life.", "ផ្ទះសំណាក់ដែលដំណើរការដោយសហគមន៍ ផ្ដល់ទិដ្ឋភាពជិតស្និទ្ធនៃជីវិតភូមិអណ្ដែតទឹក។"), type: "news", category: "lifestyle", subcategory: "travel", author: "sreymom-chan", tags: ["tourism", "environment"], featured: false, editorsPick: true,
    blocks: [
      P("Villages along the lake have begun offering guided boat tours and cooking classes, with revenue shared among residents.", "ភូមិនានាតាមបណ្ដោយបឹងបានចាប់ផ្ដើមផ្ដល់ដំណើរកម្សាន្តតាមទូក និងថ្នាក់ធ្វើម្ហូប ដោយចំណូលត្រូវបានចែករំលែកក្នុងចំណោមអ្នកភូមិ។"),
      P("Travel operators say bookings have doubled compared with the same period last year.", "ប្រតិបត្តិករទេសចរណ៍ថា ការកក់បានកើនឡើងទ្វេដងបើធៀបនឹងរយៈពេលដូចគ្នាកាលពីឆ្នាំមុន។"),
    ],
  },
  {
    slug: "why-khmer-cuisine-deserves-world-stage", title: L("Why Khmer cuisine deserves a bigger place on the world stage", "ហេតុអ្វីបានជាម្ហូបខ្មែរសមនឹងទទួលបានកន្លែងធំជាងនៅលើឆាកពិភពលោក"), excerpt: L("From prahok to kroeung, Cambodian cooking is rich, complex and still underrated.", "ពីប្រហុក ដល់គ្រឿង ម្ហូបខ្មែរសម្បូរបែប ស្មុគស្មាញ ហើយនៅតែត្រូវបានគេវាយតម្លៃទាប។"), type: "opinion", category: "opinion", author: "boran-nou", tags: ["culture", "food"], featured: false,
    blocks: [
      P("For too long, visitors have defaulted to the cuisines of our neighbours when describing Southeast Asian food.", "អស់រយៈពេលយូរមកហើយ ភ្ញៀវតែងតែពណ៌នាអំពីម្ហូបអាស៊ីអាគ្នេយ៍ ដោយសំដៅលើម្ហូបរបស់ប្រទេសជិតខាងយើង។"),
      P("Our kroeung pastes, fermented fish and palm sugar desserts deserve the same attention that other regional kitchens enjoy.", "គ្រឿងរបស់យើង ប្រហុក និងបង្អែមស្ករត្នោត សមនឹងទទួលបានការចាប់អារម្មណ៍ដូចផ្ទះបាយក្នុងតំបន់ដទៃទៀតដែរ។"),
      Q("Food is our soft power — the world just hasn't tasted enough of it yet.", "ម្ហូបអាហារគឺជាអំណាចទន់របស់យើង — ពិភពលោកគ្រាន់តែមិនទាន់បានភ្លក់គ្រប់គ្រាន់នៅឡើយទេ។", L("The author", "អ្នកនិពន្ធ")),
    ],
  },
  {
    slug: "sihanoukville-port-expansion-trade", title: L("Sihanoukville port expansion to double container capacity by 2027", "ការពង្រីកកំពង់ផែព្រះសីហនុ នឹងបង្កើនសមត្ថភាពកុងតឺន័រទ្វេដងត្រឹមឆ្នាំ ២០២៧"), excerpt: L("The deep-water upgrade aims to position Cambodia as a regional logistics hub.", "ការអាប់ដេតកំពង់ផែទឹកជ្រៅមានគោលបំណងធ្វើឱ្យកម្ពុជាក្លាយជាមជ្ឈមណ្ឌលភស្តុភារក្នុងតំបន់។"), type: "news", category: "business", subcategory: "economy", author: "sreymom-chan", tags: ["economy"], featured: false,
    blocks: [
      P("The first phase of the deep-water port project is on schedule, officials confirmed this week.", "មន្ត្រីបានបញ្ជាក់កាលពីសប្តាហ៍នេះថា ដំណាក់កាលទីមួយនៃគម្រោងកំពង់ផែទឹកជ្រៅកំពុងដំណើរការទៅតាមផែនការ។"),
      P("Exporters say the expansion will cut shipping times and open new direct routes to Europe and the Americas.", "អ្នកនាំចេញថា ការពង្រីកនេះនឹងកាត់បន្ថយពេលវេលាដឹកជញ្ជូន និងបើកផ្លូវផ្ទាល់ថ្មីទៅកាន់អឺរ៉ុប និងអាមេរិក។"),
    ],
  },
  {
    slug: "cambodia-digital-government-services", title: L("Cambodia's digital government services pass a million users", "សេវារដ្ឋាភិបាលឌីជីថលកម្ពុជា មានអ្នកប្រើប្រាស់លើសពីមួយលាននាក់"), excerpt: L("Public services from business registration to driving licences are moving online.", "សេវាសាធារណៈចាប់ពីការចុះបញ្ជីអាជីវកម្ម រហូតដល់ប័ណ្ណបើកបរ កំពុងផ្លាស់ទីមកអនឡាញ។"), type: "news", category: "technology", subcategory: "digital", author: "vannak-kim", tags: ["digital"], featured: false,
    blocks: [
      P("The milestone comes two years after the platform's launch, with adoption fastest among younger users.", "ព្រឹត្តិការណ៍នេះកើតឡើងពីរឆ្នាំបន្ទាប់ពីការបើកដំណើរការវេទិកា ដោយអ្នកប្រើប្រាស់វ័យក្មេងមានអត្រាទទួលយកខ្ពស់បំផុត។"),
      P("Officials said remaining paper-based services will be digitised in stages over the next year.", "មន្ត្រីថា សេវាផ្អែកលើក្រដាសដែលនៅសល់ នឹងត្រូវធ្វើឌីជីថលជាដំណាក់កាលក្នុងឆ្នាំខាងមុខ។"),
    ],
  },
  {
    slug: "basketball-cambodian-league-finals", title: L("Cambodian basketball league finals set for a deciding game", "វគ្គផ្ដាច់ព្រ័ត្រលីកបាល់បោះកម្ពុជា នឹងប្រកួតកាត់សេចក្ដី"), excerpt: L("The championship series is tied 2-2 after a dramatic overtime win.", "ស៊េរីពានរង្វាន់ស្មើ ២-២ បន្ទាប់ពីការឈ្នះដ៏រំភើបក្នុងវគ្គបន្ថែមម៉ោង។"), type: "news", category: "sports", subcategory: "basketball", author: "piseth-heng", tags: [], featured: false,
    blocks: [
      P("The deciding game will tip off this weekend at the National Olympic Stadium.", "ការប្រកួតកាត់សេចក្ដីនឹងចាប់ផ្ដើមនៅចុងសប្តាហ៍នេះ នៅកីឡដ្ឋានជាតិអូឡាំពិក។"),
      P("Ticket sales for the final have already set a league record.", "ការលក់សំបុត្រសម្រាប់វគ្គផ្ដាច់ព្រ័ត្រ បានបង្កើតកំណត់ត្រាថ្មីរបស់លីករួចហើយ។"),
    ],
  },
  {
    slug: "khmer-traditional-medicine-modern-research", title: L("Researchers study Khmer traditional medicine with modern methods", "អ្នកស្រាវជ្រាវសិក្សាឱសថបុរាណខ្មែរ ដោយប្រើវិធីសាស្ត្រទំនើប"), excerpt: L("A university team is documenting herbal remedies used across the provinces.", "ក្រុមសាកលវិទ្យាល័យមួយកំពុងចងក្រងឯកសារឱសថរុក្ខជាតិដែលប្រើនៅតាមបណ្ដាខេត្ត។"), type: "news", category: "cambodia", subcategory: "health", author: "david-sok", tags: ["health"], featured: false,
    blocks: [
      P("The project pairs ethnobotanists with village healers to catalogue plants before knowledge is lost.", "គម្រោងនេះភ្ជាប់អ្នកជំនាញរុក្ខជាតិជាមួយគ្រូបុរាណភូមិ ដើម្បីចុះបញ្ជីរុក្ខជាតិមុនពេលចំណេះដឹងត្រូវបាត់បង់។"),
      P("Researchers stressed the work is about preservation and safety, not replacing modern medicine.", "អ្នកស្រាវជ្រាវបានសង្កត់ធ្ងន់ថា ការងារនេះនិយាយអំពីការអភិរក្ស និងសុវត្ថិភាព មិនមែនការជំនួសឱសថទំនើបនោះទេ។"),
    ],
  },
  {
    slug: "investment-outlook-cambodia-2026", title: L("Investment outlook: what to watch in Cambodia's economy this year", "ទស្សនវិស័យវិនិយោគ៖ អ្វីដែលត្រូវតាមដានក្នុងសេដ្ឋកិច្ចកម្ពុជាឆ្នាំនេះ"), excerpt: L("From export diversification to tourism recovery, the year ahead has clear tailwinds and risks.", "ពីការធ្វើពិពិធកម្មការនាំចេញ រហូតដល់ការងើបឡើងវិញនៃវិស័យទេសចរណ៍ ឆ្នាំខាងមុខមានទាំងកត្តាអំណោយផល និងហានិភ័យច្បាស់លាស់។"), type: "news", category: "business", subcategory: "finance", author: "sreymom-chan", tags: ["economy", "banking"], featured: false, editorsPick: true,
    blocks: [
      H("The big picture", "រូបភាពធំ"),
      P("Economists point to resilient garment exports, a stronger riel, and steady foreign direct investment as the main pillars this year.", "អ្នកសេដ្ឋកិច្ចបង្ហាញពីការនាំចេញសម្លៀកបំពាក់ដែលធន់ រៀលកាន់តែរឹងមាំ និងការវិនិយោគផ្ទាល់ពីបរទេសដែលមានស្ថិរភាព ជាសសរស្ដម្ភសំខាន់ៗក្នុងឆ្នាំនេះ។"),
      P("Risks include slower global demand and climate pressures on agriculture.", "ហានិភ័យរួមមានតម្រូវការសកលយឺតជាងមុន និងសម្ពាធអាកាសធាតុលើវិស័យកសិកម្ម។"),
    ],
  },
  {
    slug: "siem-reap-airport-arrivals-surge", title: L("Siem Reap–Angkor arrivals surge as regional travel recovers", "ភ្ញៀវអន្តរជាតិមកសៀមរាប-អង្គរ កើនឡើងខ្លាំង នៅពេលការធ្វើដំណើរក្នុងតំបន់ងើបឡើងវិញ"), excerpt: L("Direct flights from more cities are returning to the new international airport.", "ជើងហោះហើរផ្ទាល់ពីទីក្រុងកាន់តែច្រើនកំពុងត្រឡប់មកកាន់អាកាសយានដ្ឋានអន្តរជាតិថ្មីវិញ។"), type: "video", category: "lifestyle", subcategory: "travel", author: "malis-tan", tags: ["tourism"], featured: false, breaking: false,
    blocks: [
      P("Arrivals through the new airport passed pre-pandemic levels for the first time this quarter.", "ចំនួនអ្នកដំណើរចូលតាមអាកាសយានដ្ឋានថ្មី បានលើសកម្រិតមុនជំងឺរាតត្បាតជាលើកដំបូងក្នុងត្រីមាសនេះ។"),
      P("Hotels in Siem Reap report occupancy above 80 percent for the first time in five years.", "សណ្ឋាគារនៅសៀមរាបរាយការណ៍ពីអត្រាបំពេញបន្ទប់លើសពី ៨០ ភាគរយ ជាលើកដំបូងក្នុងរយៈពេលប្រាំឆ្នាំ។"),
    ],
  },
  {
    slug: "photo-essay-tonle-sap-sunrise", title: L("Photo essay: dawn over the Tonlé Sap", "រូបភាព៖ ព្រឹកព្រលឹមលើបឹងទន្លេសាប"), excerpt: L("Twelve images capture a morning in the life of the lake's floating communities.", "រូបភាពចំនួន ១២ ចាប់យកពេលព្រឹកមួយក្នុងជីវិតរបស់សហគមន៍អណ្ដែតទឹកលើបឹង។"), type: "photo", category: "world", author: "malis-tan", tags: ["tourism", "environment"], featured: false, editorsPick: true,
    blocks: [
      P("From fishermen casting nets at first light to children boarding school boats, these are the quiet rituals of the lake.", "ពីអ្នកនេសាទបោះសំណាញ់ពេលព្រលឹម រហូតដល់កុមារឡើងទូកទៅសាលារៀន ទាំងនេះគឺជាទម្លាប់ស្ងប់ស្ងាត់របស់បឹង។"),
    ],
  },
  {
    slug: "khmer-fashion-designers-rising", title: L("A new generation of Khmer fashion designers finds its voice", "ជំនាន់ថ្មីនៃអ្នករចនាម៉ូដខ្មែរ កំពុងស្វែងរកសំឡេងរបស់ខ្លួន"), excerpt: L("Young designers are weaving tradition into streetwear for a global audience.", "អ្នករចនាវ័យក្មេងកំពុងត្បាញប្រពៃណីចូលក្នុងសម្លៀកបំពាក់តាមដងផ្លូវ សម្រាប់ទស្សនិកជនសកល។"), type: "news", category: "lifestyle", subcategory: "culture", author: "malis-tan", tags: ["culture"], featured: false,
    blocks: [
      P("Silk weavers in Takeo now supply a small but growing group of Phnom Penh labels.", "អ្នកតម្បាញសូត្រនៅតាកែវ ឥឡូវផ្គត់ផ្គង់ក្រុមស្លាកយីហោភ្នំពេញដែលកំពុងរីកចម្រើនប៉ុន្តែនៅតូច។"),
      P("Designers say the goal is collaboration, not appropriation — heritage as a living conversation.", "អ្នករចនាថា គោលដៅគឺកិច្ចសហការ មិនមែនការយកបេតិកភណ្ឌមកប្រើប្រាស់ដោយខុសន័យទេ — បេតិកភណ្ឌជាការសន្ទនារស់នៅ។"),
    ],
  },
  {
    slug: "sponsored-digital-banking-for-small-business", title: L("Digital banking tools that help small businesses grow", "ឧបករណ៍ធនាគារឌីជីថលដែលជួយអាជីវកម្មខ្នាតតូចរីកចម្រើន"), excerpt: L("How a new generation of financial tools simplifies payments, payroll and cash flow.", "របៀបដែលឧបករណ៍ហិរញ្ញវត្ថុជំនាន់ថ្មី ជួយសម្រួលការទូទាត់ ប្រាក់ខែ និងលំហូរសាច់ប្រាក់។"), type: "sponsored", category: "business", subcategory: "banking", author: "sreymom-chan", tags: ["banking", "digital"], featured: false,
    blocks: [
      P("Sponsored content: this article is produced in partnership with a financial technology provider.", "ខ្លឹមសារឧបត្ថម្ភ៖ អត្ថបទនេះផលិតដោយមានភាពជាដៃគូជាមួយអ្នកផ្ដល់សេវាបច្ចេកវិទ្យាហិរញ្ញវត្ថុ។"),
      P("Small business owners describe faster reconciliation and clearer reporting as the biggest wins.", "ម្ចាស់អាជីវកម្មខ្នាតតូចពណ៌នាថា ការផ្សះផ្សាគណនីលឿនជាងមុន និងរបាយការណ៍ច្បាស់លាស់ ជាអត្ថប្រយោជន៍ធំបំផុត។"),
    ],
  },
];

async function seed() {
  await connectInfra();
  logger.info("Seeding database…");

  // Roles
  for (const [name, def] of Object.entries(ROLE_DEFINITIONS)) {
    await Role.updateOne({ name }, { $set: { description: def.description, permissions: def.permissions } }, { upsert: true });
  }
  logger.info("Roles seeded");

  // Users
  const rolePerms = (role: string) => ROLE_DEFINITIONS[role]?.permissions ?? [];
  await User.updateOne(
    { email: env.SEED_ADMIN_EMAIL },
    { $setOnInsert: { name: "Site Administrator", passwordHash: await hashPassword(env.SEED_ADMIN_PASSWORD), role: "SUPER_ADMIN", permissions: rolePerms("SUPER_ADMIN"), emailVerified: true } },
    { upsert: true },
  );
  await User.updateOne({ email: "editor@example.local" }, { $setOnInsert: { name: "Demo Editor", passwordHash: await hashPassword("Editor123!"), role: "EDITOR", permissions: rolePerms("EDITOR"), emailVerified: true } }, { upsert: true });
  await User.updateOne({ email: "writer@example.local" }, { $setOnInsert: { name: "Demo Writer", passwordHash: await hashPassword("Writer123!"), role: "WRITER", permissions: rolePerms("WRITER"), emailVerified: true } }, { upsert: true });
  logger.info("Users seeded");

  // Categories
  const catIds = new Map<string, Types.ObjectId>();
  for (const top of CATEGORY_TREE) {
    const parent = await Category.findOneAndUpdate(
      { slug: top.slug },
      { $set: { name: top.name, order: top.order, layout: top.layout, status: "active", deletedAt: null, description: { en: `${top.name.en} — latest stories`, km: `${top.name.km} — រឿងថ្មីៗ` } } },
      { upsert: true, new: true },
    );
    catIds.set(top.slug, parent._id);
    for (const child of top.children) {
      const doc = await Category.findOneAndUpdate(
        { slug: child.slug },
        { $set: { name: child.name, order: child.order, parent: parent._id, status: "active", deletedAt: null } },
        { upsert: true, new: true },
      );
      catIds.set(child.slug, doc._id);
    }
  }
  logger.info("Categories seeded");

  // Authors
  const authorIds = new Map<string, Types.ObjectId>();
  for (const a of AUTHORS) {
    const doc = await Author.findOneAndUpdate({ slug: a.slug }, { $set: { ...a, status: "active", deletedAt: null } }, { upsert: true, new: true });
    authorIds.set(a.slug, doc._id);
  }
  logger.info("Authors seeded");

  // Tags
  const tagIds = new Map<string, Types.ObjectId>();
  for (const t of TAGS) {
    const doc = await Tag.findOneAndUpdate({ slug: t.slug }, { $set: { name: t.name, deletedAt: null } }, { upsert: true, new: true });
    tagIds.set(t.slug, doc._id);
  }
  logger.info("Tags seeded");

  // Sponsors
  const sponsor = await Sponsor.findOneAndUpdate(
    { slug: "bakong-bank" },
    { $set: { name: "Bakong Bank", nameKhmer: "ធនាគារបាគង", tagline: { en: "Digital banking for every Cambodian", km: "ធនាគារឌីជីថលសម្រាប់ជនជាតិខ្មែរគ្រប់រូប" }, website: "https://example.com", status: "active", deletedAt: null } },
    { upsert: true, new: true },
  );

  // Articles
  let published = 0;
  for (let i = 0; i < ARTICLES.length; i++) {
    const a = ARTICLES[i]!;
    const category = catIds.get(a.category)!;
    const subcategory = a.subcategory ? catIds.get(a.subcategory) ?? null : null;
    const author = authorIds.get(a.author);
    const tags = a.tags.map((t) => tagIds.get(t)).filter((t): t is Types.ObjectId => !!t);
    const image = await uploadPlaceholder(a.slug);
    const publishedAt = new Date(Date.now() - i * 7 * 3600_000);

    await Article.updateOne(
      { slug: a.slug },
      {
        $set: {
          title: a.title,
          subtitle: L("", ""),
          excerpt: a.excerpt,
          content: a.blocks as never,
          category,
          subcategory,
          author: author ?? null,
          tags,
          featuredImage: image,
          gallery: [],
          video: a.type === "video" ? { url: "https://example.com/video.mp4", duration: "04:32", thumbnailId: image } : undefined,
          type: a.type,
          status: "published",
          publishedAt,
          scheduledAt: null,
          flags: { featured: a.featured, editorsPick: a.editorsPick ?? false, breaking: a.breaking ?? false, trending: i < 5 },
          sponsoredBy: a.type === "sponsored" ? sponsor._id : null,
          readingTime: 3,
          stats: { views: Math.floor(Math.random() * 900) + 100, likes: 0, shares: 0, trendingScore: 0 },
          seo: { title: a.title, description: a.excerpt, canonical: "", robots: "index,follow" },
          deletedAt: null,
        },
        $setOnInsert: { createdBy: null, updatedBy: null },
      },
      { upsert: true },
    );
    published++;
  }
  logger.info({ articles: published }, "Articles seeded");

  // Breaking news
  await BreakingNews.deleteMany({});
  await BreakingNews.create({
    headline: L("Phnom Penh opens new riverside park this weekend", "ភ្នំពេញ បើកសួនច្បារមាត់ទន្លេថ្មីនៅចុងសប្តាហ៍នេះ"),
    article: await Article.findOne({ slug: "phnom-penh-new-riverfront-park" }).select("_id").lean().then((d) => d?._id ?? null),
    priority: 1,
    status: "active",
    startsAt: new Date(),
    endsAt: new Date(Date.now() + 3 * 24 * 3600_000),
  });
  logger.info("Breaking news seeded");

  // Advertisements
  await Advertisement.deleteMany({});
  const ads = [
    { name: "Bakong Bank — Leaderboard", sponsor: "Bakong Bank", placement: "leaderboard", priority: 1, status: "active" },
    { name: "Angkor Airways — Sidebar", sponsor: "Angkor Airways", placement: "sidebar", priority: 2, status: "active" },
    { name: "KhmerTel — Mobile banner", sponsor: "KhmerTel", placement: "mobile-banner", priority: 1, status: "active" },
    { name: "Mekong Motors — Homepage feature", sponsor: "Mekong Motors", placement: "homepage-feature", priority: 1, status: "active" },
    { name: "Tonlé Coffee — In-content", sponsor: "Tonlé Coffee", placement: "in-content", priority: 1, status: "active" },
  ];
  await Advertisement.insertMany(ads);
  logger.info("Advertisements seeded");

  // Site settings
  for (const [key, def] of Object.entries(DEFAULT_SETTINGS)) {
    await SiteSetting.updateOne({ key }, { $set: { value: def.value, group: def.group } }, { upsert: true });
  }
  logger.info("Settings seeded");

  await disconnectInfra();
  logger.info("Seed complete");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    logger.error({ err: err instanceof Error ? err.stack : err }, "Seed failed");
    process.exit(1);
  });
