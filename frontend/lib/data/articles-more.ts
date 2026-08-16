import { article, bulletList, heading, imageBlock, para, quote } from "./content";
import type { Article } from "../types";

/** Sports — 5 stories. */
export const sportsArticles: Article[] = [
  article({
    slug: "u23-squad-named-aff-qualifiers",
    title: [
      "Cambodia U-23 squad named for AFF Championship qualifiers",
      "ក្រុមជម្រើស U-23 កម្ពុជា ប្រកាសបញ្ជីកីឡាករសម្រាប់វគ្គជម្រុះ AFF",
    ],
    excerpt: [
      "Coach names a 26-man squad blending youth from the domestic league with three Europe-based prospects, ahead of next month's qualifiers.",
      "គ្រូបង្វឹកប្រកាសបញ្ជីកីឡាករ ២៦ នាក់ ដែលលាយបញ្ចូលយុវជនពីលីកក្នុងស្រុក ជាមួយកីឡាករមានសក្តានុពលបីនាក់ដែលលេងនៅអឺរ៉ុប មុនវគ្គជម្រុះខែក្រោយ។",
    ],
    category: "football",
    author: "dara-meas",
    imageSeed: "u23-squad-announcement",
    imageAlt: [
      "Young footballers in Cambodia national team jerseys during training",
      "កីឡាករវ័យក្មេងក្នុងអាវក្រុមជម្រើសជាតិកម្ពុជា អំឡុងពេលហ្វឹកហាត់",
    ],
    publishedAt: "2026-08-14T12:00:00+07:00",
    updatedAt: "2026-08-14T18:15:00+07:00",
    tags: ["football"],
    views: 64500,
    isFeatured: true,
    content: [
      para(
        "The Cambodia U-23 coach named a 26-man squad on Friday for next month's AFF Championship qualifiers, mixing the best of the domestic league with three prospects plying their trade in European academies.",
        "គ្រូបង្វឹកក្រុមជម្រើស U-23 កម្ពុជា បានប្រកាសបញ្ជីកីឡាករ ២៦ នាក់កាលពីថ្ងៃសុក្រ សម្រាប់វគ្គជម្រុះពានរង្វាន់ AFF ខែក្រោយ ដោយលាយបញ្ចូលកីឡាករល្អបំផុតនៃលីកក្នុងស្រុក ជាមួយកីឡាករមានសក្តានុពលបីនាក់ ដែលកំពុងហ្វឹកហាត់នៅសាលាបណ្តុះកីឡាករអឺរ៉ុប។",
      ),
      para(
        "The squad's average age is 20.4, among the youngest Cambodia has fielded for a competitive tournament. Ten players are making their debut at this level, including two goalkeepers promoted from the U-20 side.",
        "អាយុជាមធ្យមរបស់ក្រុមគឺ ២០.៤ ឆ្នាំ ដែលជាក្រុមក្មេងជាងគេមួយដែលកម្ពុជាធ្លាប់បញ្ជូនទៅការប្រកួតប្រជែង។ កីឡាករចំនួន ១០ នាក់ កំពុងបង្ហាញខ្លួនលើកដំបូងនៅកម្រិតនេះ រួមទាំងអ្នកចាំទីពីរនាក់ដែលត្រូវបានដំឡើងពីក្រុម U-20។",
      ),
      quote(
        "We are building for two tournaments at once. This squad is the future of the senior national team, and we will not be afraid to use them.",
        "យើងកំពុងកសាងសម្រាប់ការប្រកួតពីរក្នុងពេលតែមួយ។ ក្រុមនេះគឺជាអនាគតនៃក្រុមជម្រើសជាតិថ្នាក់ដំបូង ហើយយើងនឹងមិនខ្លាចក្នុងការប្រើប្រាស់ពួកគេឡើយ។",
        "The national U-23 head coach",
        "គ្រូបង្វឹកប្រធានក្រុមជម្រើស U-23 ជាតិ",
      ),
      para(
        "Cambodia opens its qualifying campaign on home soil, with the federation confirming matches in Phnom Penh. Fans will hope the young side can repeat the run that captured the region's attention two years ago.",
        "កម្ពុជា នឹងបើកយុទ្ធនាការវគ្គជម្រុះនៅលើទឹកដីខ្លួន ដោយសហព័ន្ធបានបញ្ជាក់ថាការប្រកួតនឹងធ្វើនៅភ្នំពេញ។ អ្នកគាំទ្រសង្ឃឹមថា ក្រុមវ័យក្មេងនេះអាចធ្វើម្តងទៀតនូវដំណើរដែលបានទាក់ទាញការចាប់អារម្មណ៍របស់តំបន់កាលពីពីរឆ្នាំមុន។",
      ),
    ],
  }),

  article({
    slug: "phnom-penh-derby-stoppage-time-draw",
    title: [
      "Phnom Penh derby ends in dramatic stoppage-time draw",
      "ការប្រកួតដឺប៊ីភ្នំពេញ បញ្ចប់ស្មើគ្នាយ៉ាងរំភើបក្នុងពេលបន្ថែម",
    ],
    excerpt: [
      "A 94th-minute equaliser rescued a point for the league leaders in front of a record crowd at the national stadium.",
      "ការស៊ុតបញ្ចូលទីស្មើក្នុងនាទីទី ៩៤ បានជួយសង្គ្រោះមួយពិន្ទុសម្រាប់ក្រុមនាំមុខលីក នៅមុខហ្វូងអ្នកទស្សនាកំណត់ត្រាថ្មីនៅពហុកីឡដ្ឋានជាតិ។",
    ],
    category: "football",
    author: "dara-meas",
    imageSeed: "phnom-penh-derby",
    imageAlt: [
      "Football players celebrating in front of a packed stadium at night",
      "កីឡាករកំពុងអបអរសាទរនៅមុខកីឡដ្ឋានពេញទៅដោយទស្សនិកជននៅពេលយប់",
    ],
    publishedAt: "2026-08-15T17:31:00+07:00",
    tags: ["football"],
    views: 48900,
    content: [
      para(
        "The Phnom Penh derby delivered the drama its 40,000-strong crowd came for on Friday night, ending 2–2 after the league leaders struck a 94th-minute equaliser to preserve their unbeaten record.",
        "ការប្រកួតដឺប៊ីភ្នំពេញ បានផ្តល់នូវភាពរំភើបដែលហ្វូងទស្សនិកជន ៤០,០០០ នាក់បានរង់ចាំកាលពីយប់ថ្ងៃសុក្រ ដោយបញ្ចប់ស្មើ ២–២ បន្ទាប់ពីក្រុមនាំមុខលីកស៊ុតបញ្ចូលទីស្មើក្នុងនាទីទី ៩៤ ដើម្បីរក្សាកំណត់ត្រាមិនចាញ់របស់ខ្លួន។",
      ),
      para(
        "The visitors had led twice through quick counter-attacks, but the home side's relentless pressure finally told deep into stoppage time, sparking wild celebrations and a pitch invasion that briefly delayed the restart.",
        "ក្រុមភ្ញៀវបាននាំមុខពីរដងតាមរយៈការវាយបកលឿន ប៉ុន្តែសម្ពាធឥតឈប់ឈររបស់ក្រុមម្ចាស់ផ្ទះ ទីបំផុតបានទទួលលទ្ធផលនៅវេលាបន្ថែមម៉ោង ដោយបង្កឱ្យមានការអបអរយ៉ាងព្រៃផ្សៃ និងការឈ្លានពានទីលានដែលធ្វើឱ្យការបន្តការប្រកួតត្រូវពន្យារពេលមួយរយៈ។",
      ),
      para(
        "The draw tightens the title race, with the top three now separated by four points. The two sides meet again in the cup semifinal next month.",
        "លទ្ធផលស្មើនេះ ធ្វើឱ្យការប្រជែងពានរង្វាន់កាន់តែតឹងតែង ដោយក្រុមកំពូលទាំងបីបច្ចុប្បន្នមានគម្លាតត្រឹមបួនពិន្ទុ។ ក្រុមទាំងពីរនឹងជួបគ្នាម្តងទៀត ក្នុងវគ្គពាក់កណ្តាលផ្តាច់ព្រ័ត្រពានរង្វាន់ក្របខ័ណ្ឌ ខែក្រោយ។",
      ),
    ],
  }),

  article({
    slug: "basketball-league-eight-teams",
    title: [
      "Cambodian basketball league expands to eight teams",
      "លីកបាល់បោះកម្ពុជា ពង្រីកដល់ប្រាំបីក្រុម",
    ],
    excerpt: [
      "The new season adds two provincial franchises and a home-grown development draft, signalling basketball's quiet rise in Cambodia.",
      "រដូវកាលថ្មីបន្ថែមក្រុមសិទ្ធិផ្តាច់មុខខេត្តចំនួនពីរ និងការជ្រើសរើសអ្នកលេងអភិវឌ្ឍក្នុងស្រុក ដែលជាសញ្ញានៃការកើនឡើងយ៉ាងស្ងាត់ស្ងៀមរបស់បាល់បោះនៅកម្ពុជា។",
    ],
    category: "basketball",
    author: "dara-meas",
    imageSeed: "basketball-league",
    imageAlt: [
      "Basketball players jumping for a rebound under arena lights",
      "កីឡាករបាល់បោះកំពុងលោតទាញបាល់ក្រោមភ្លើងសាលកីឡា",
    ],
    publishedAt: "2026-08-12T15:20:00+07:00",
    tags: ["basketball"],
    views: 21200,
    isEditorsPick: true,
    content: [
      para(
        "Cambodia's professional basketball league will expand from six to eight teams next season, adding franchises in two provinces and introducing a development draft reserved for home-grown players.",
        "លីកបាល់បោះអាជីពរបស់កម្ពុជា នឹងពង្រីកពីប្រាំមួយទៅប្រាំបីក្រុមនៅរដូវកាលក្រោយ ដោយបន្ថែមក្រុមសិទ្ធិផ្តាច់មុខនៅខេត្តពីរ និងណែនាំការជ្រើសរើសអ្នកលេងអភិវឌ្ឍ ដែលបម្រុងសម្រាប់កីឡាករក្នុងស្រុក។",
      ),
      para(
        "League officials said average attendance grew 30 percent last season, driven by school programmes and mobile-first streaming. The development draft will require each franchise to carry at least two Cambodian players under 22 on its roster.",
        "មន្ត្រីលីកបានបញ្ជាក់ថា ចំនួនទស្សនិកជនជាមធ្យមបានកើនឡើង ៣០ ភាគរយកាលពីរដូវកាលមុន ដែលជំរុញដោយកម្មវិធីសាលារៀន និងការផ្សាយបន្តផ្ទាល់តាមទូរស័ព្ទ។ ការជ្រើសរើសអ្នកលេងអភិវឌ្ឍ នឹងតម្រូវឱ្យក្រុមនីមួយៗដាក់កីឡាករកម្ពុជាអាយុក្រោម ២២ ឆ្នាំ យ៉ាងតិចពីរនាក់ក្នុងបញ្ជីក្រុម។",
      ),
      para(
        "The expansion is part of a longer play: the national federation wants a stronger domestic base ahead of regional qualifiers, where Cambodia has historically leaned on naturalised talent.",
        "ការពង្រីកនេះ គឺជាផ្នែកនៃយុទ្ធសាស្ត្រវែងឆ្ងាយ៖ សហព័ន្ធជាតិចង់បានមូលដ្ឋានក្នុងស្រុករឹងមាំជាង មុនការជម្រុះតំបន់ ដែលកម្ពុជាធ្លាប់ពឹងផ្អែកលើកីឡាករដែលបានសញ្ជាតិ។",
      ),
    ],
  }),

  article({
    slug: "sepak-takraw-gold-regional-games",
    title: [
      "Sepak takraw team wins gold at regional games",
      "ក្រុមបាល់ទាត់សំណាញ់ ឈ្នះមេដាយមាសក្នុងការប្រកួតក្នុងតំបន់",
    ],
    excerpt: [
      "Cambodia's regu team beat the defending champions in a three-set final, capping a campaign that also brought silver in the doubles.",
      "ក្រុមរេហ្គូរបស់កម្ពុជា បានផ្តួលក្រុមជើងឯកការពារតំណែងក្នុងវគ្គផ្តាច់ព្រ័ត្របីសិត ដោយបញ្ចប់យុទ្ធនាការដែលក៏នាំមកនូវមេដាយប្រាក់ក្នុងប្រភេទគូផងដែរ។",
    ],
    category: "cambodian-sports",
    author: "dara-meas",
    imageSeed: "sepak-takraw-gold",
    imageAlt: [
      "Sepak takraw players celebrating after a winning point",
      "កីឡាករបាល់ទាត់សំណាញ់កំពុងអបអរក្រោយឈ្នះពិន្ទុ",
    ],
    publishedAt: "2026-08-08T18:45:00+07:00",
    tags: ["sport", "culture"],
    views: 30400,
    content: [
      para(
        "Cambodia's sepak takraw regu team claimed gold at the regional games on Saturday, defeating the defending champions in a tense three-set final watched by a roaring home crowd.",
        "ក្រុមបាល់ទាត់សំណាញ់រេហ្គូរបស់កម្ពុជា បានដណ្តើមបានមេដាយមាសក្នុងការប្រកួតក្នុងតំបន់កាលពីថ្ងៃសៅរ៍ ដោយផ្តួលក្រុមជើងឯកការពារតំណែងក្នុងវគ្គផ្តាច់ព្រ័ត្របីសិតដ៏តានតឹង នៅមុខទស្សនិកជនក្នុងស្រុកដែលស្រែកគាំទ្រយ៉ាងខ្លាំង។",
      ),
      para(
        "The final set swung repeatedly before Cambodia closed it out 21–19, sending players and coaches into a tearful huddle. The team's run also produced silver in the doubles event earlier in the week.",
        "សិតចុងក្រោយបានប្រែប្រួលម្តងហើយម្តងទៀត មុនពេលកម្ពុជាបិទបញ្ចប់ដោយពិន្ទុ ២១–១៩ ធ្វើឱ្យកីឡាករ និងគ្រូបង្វឹកឱបគ្នាទាំងទឹកភ្នែក។ ដំណើររបស់ក្រុមក៏បានផលិតមេដាយប្រាក់ក្នុងប្រភេទគូ នៅដើមសប្តាហ៍ផងដែរ។",
      ),
      para(
        "Federation officials said the result should boost funding for the sport, which is deeply woven into village life across Cambodia. National team camps will now focus on the world championships next year.",
        "មន្ត្រីសហព័ន្ធបានបញ្ជាក់ថា លទ្ធផលនេះគួរជំរុញមូលនិធិសម្រាប់កីឡានេះ ដែលត្រូវបានត្បាញយ៉ាងស៊ីជម្រៅក្នុងជីវិតភូមិទូទាំងកម្ពុជា។ ជំរុំក្រុមជម្រើសជាតិនឹងផ្តោតលើការប្រកួតជើងឯកពិភពលោកនៅឆ្នាំក្រោយ។",
      ),
    ],
  }),

  article({
    slug: "afc-southeast-asia-slots",
    title: [
      "AFC expands Asian Cup slots for Southeast Asia",
      "សហព័ន្ធបាល់ទាត់អាស៊ី ពង្រីកសម្រាប់អាស៊ីអាគ្នេយ៍ក្នុងពានរង្វាន់អាស៊ី",
    ],
    excerpt: [
      "The confederation will award Southeast Asia an additional guaranteed place at the next Asian Cup, widening the path for Cambodia's senior team.",
      "សហព័ន្ធនឹងផ្តល់ឱ្យអាស៊ីអាគ្នេយ៍នូវកន្លែងធានាបន្ថែមមួយនៅក្នុងពានរង្វាន់អាស៊ីលើកក្រោយ ដែលពង្រីកផ្លូវសម្រាប់ក្រុមជម្រើសជាតិថ្នាក់ដំបូងរបស់កម្ពុជា។",
    ],
    category: "international-sports",
    author: "dara-meas",
    imageSeed: "afc-slots",
    imageAlt: [
      "Football officials shaking hands at a regional federation meeting",
      "មន្ត្រីបាល់ទាត់កំពុងចាប់ដៃគ្នាក្នុងកិច្ចប្រជុំសហព័ន្ធតំបន់",
    ],
    publishedAt: "2026-08-02T10:00:00+07:00",
    tags: ["football"],
    views: 14600,
    content: [
      para(
        "The Asian Football Confederation has approved an expansion of the Asian Cup that awards Southeast Asia an additional guaranteed berth, effectively widening the qualification path for Cambodia's senior national team.",
        "សហព័ន្ធបាល់ទាត់អាស៊ី បានអនុម័តការពង្រីកពានរង្វាន់អាស៊ី ដែលផ្តល់ឱ្យអាស៊ីអាគ្នេយ៍នូវកន្លែងធានាបន្ថែមមួយ ដែលពិតជាពង្រីកផ្លូវជម្រុះសម្រាប់ក្រុមជម្រើសជាតិថ្នាក់ដំបូងរបស់កម្ពុជា។",
      ),
      para(
        "Under the revised format, the region's guaranteed slots rise from four to five, with an additional playoff route for a sixth. Analysts say the change recognises the region's rising competitiveness and attendances.",
        "ក្រោមទម្រង់ដែលបានកែសម្រួល កន្លែងធានារបស់តំបន់កើនឡើងពីបួនទៅប្រាំ ជាមួយផ្លូវប្រកួតជម្រុះបន្ថែមសម្រាប់កន្លែងទីប្រាំមួយ។ អ្នកវិភាគបានបញ្ជាក់ថា ការផ្លាស់ប្តូរនេះទទួលស្គាល់ពីការកើនឡើងនៃការប្រកួតប្រជែង និងចំនួនទស្សនិកជនរបស់តំបន់។",
      ),
      para(
        "The Cambodian federation welcomed the decision as a realistic opportunity, while cautioning that qualification still depends on a deep squad. Qualifiers begin later this year.",
        "សហព័ន្ធកម្ពុជា បានស្វាគមន៍ចំពោះការសម្រេចនេះថាជាឱកាសជាក់ស្តែង ខណៈព្រមានថាការឡើងពាននៅតែអាស្រ័យលើក្រុមដែលមានជម្រៅ។ វគ្គជម្រុះនឹងចាប់ផ្តើមនៅចុងឆ្នាំនេះ។",
      ),
    ],
  }),
];

/** Entertainment — 4 stories. */
export const entertainmentArticles: Article[] = [
  article({
    slug: "khmer-pop-duo-tops-streaming-charts",
    title: [
      "Video: Khmer pop duo tops regional streaming charts",
      "វីដេអូ៖ តារាចម្រៀងប៉ុបខ្មែរ ជាប់ចំណាត់ថ្នាក់កំពូលក្នុងតំបន់",
    ],
    excerpt: [
      "A Phnom Penh duo's single crossed 50 million streams in three weeks, riding a sound that fuses Khmer folk melodies with modern production.",
      "បទចម្រៀងរបស់តារាចម្រៀងមួយគូនៅភ្នំពេញ បានឆ្លងផុត ៥០ លានដងនៃការស្តាប់ក្នុងរយៈពេលបីសប្តាហ៍ ដោយជិះលើសំឡេងដែលលាយបញ្ចូលភ្លេងប្រជាប្រិយខ្មែរជាមួយការផលិតទំនើប។",
    ],
    category: "music",
    author: "chanbopha-soeung",
    imageSeed: "khmer-pop-duo",
    imageAlt: [
      "Two singers performing on stage with warm lights",
      "អ្នកចម្រៀងពីរនាក់កំពុងសម្តែងលើឆាកជាមួយពន្លឺកក់ក្តៅ",
    ],
    publishedAt: "2026-08-14T18:20:00+07:00",
    tags: ["music", "culture"],
    views: 55600,
    type: "video",
    videoDuration: "04:18",
    isFeatured: true,
    content: [
      para(
        "A Phnom Penh pop duo has become the fastest-rising act in the region, with their latest single crossing 50 million streams in three weeks and topping charts in five countries.",
        "តារាចម្រៀងប៉ុបមួយគូនៅភ្នំពេញ បានក្លាយជាសិល្បករដែលមានការកើនឡើងលឿនបំផុតក្នុងតំបន់ ដោយបទចម្រៀងថ្មីបំផុតរបស់ពួកគេឆ្លងផុត ៥០ លានដងនៃការស្តាប់ក្នុងរយៈពេលបីសប្តាហ៍ និងជាប់ចំណាត់ថ្នាក់កំពូលក្នុងប្រាំប្រទេស។",
      ),
      para(
        "The sound is deliberately hybrid: plucked roneat-inspired riffs and Khmer vocal ornamentation over modern pop production, with lyrics that move between Khmer and English. Producers say the duo's tight social-media game has been just as important as the music.",
        "សំឡេងនេះមានលក្ខណៈចម្រុះដោយចេតនា៖ ចង្វាក់ដែលបំផុសពីសំឡេងរនាត និងការតុបតែងសំឡេងបែបខ្មែរ លើការផលិតប៉ុបទំនើប ជាមួយទំនុកច្រៀងដែលផ្លាស់ប្តូររវាងភាសាខ្មែរ និងអង់គ្លេស។ អ្នកផលិតបានបញ្ជាក់ថា ការលេងប្រព័ន្ធផ្សព្វផ្សាយសង្គមយ៉ាងស្ទាត់ជំនាញរបស់គូនេះ សំខាន់ដូចតន្ត្រីខ្លួនឯងដែរ។",
      ),
      para(
        "Industry observers say the breakout could open doors for more Khmer-language artists on regional playlists, which have long been dominated by Thai and Vietnamese acts.",
        "អ្នកសង្កេតការណ៍ឧស្សាហកម្មបានបញ្ជាក់ថា ការទម្លាយនេះអាចបើកទ្វារសម្រាប់សិល្បករភាសាខ្មែរបន្ថែមទៀត នៅលើបញ្ជីចាក់ក្នុងតំបន់ ដែលអស់រយៈពេលយូរត្រូវបានគ្របដណ្តប់ដោយសិល្បករថៃ និងវៀតណាម។",
      ),
    ],
  }),

  article({
    slug: "phnom-penh-film-festival-returns",
    title: [
      "Phnom Penh film festival returns with regional lineup",
      "មហោស្រពភាពយន្តភ្នំពេញ ត្រឡប់មកវិញជាមួយកម្មវិធីតំបន់",
    ],
    excerpt: [
      "The festival's 12th edition screens 80 films across 10 days, with a new section devoted to Southeast Asian documentaries.",
      "មហោស្រពលើកទី ១២ បញ្ចាំងភាពយន្តចំនួន ៨០ ក្នុងរយៈពេល ១០ ថ្ងៃ ជាមួយផ្នែកថ្មីដែលឧទ្ទិសដល់ភាពយន្តឯកសារអាស៊ីអាគ្នេយ៍។",
    ],
    category: "movies",
    author: "chanbopha-soeung",
    imageSeed: "film-festival-phnom-penh",
    imageAlt: [
      "A cinema marquee at night with festival banners",
      "ផ្ទាំងប៉ាណូរោងកុននៅពេលយប់ជាមួយបដាមហោស្រព",
    ],
    publishedAt: "2026-08-09T16:10:00+07:00",
    tags: ["film", "culture"],
    views: 23300,
    content: [
      para(
        "The Phnom Penh International Film Festival returns for its 12th edition next month, screening 80 films from 22 countries across 10 days, with a new competitive section devoted to Southeast Asian documentaries.",
        "មហោស្រពភាពយន្តអន្តរជាតិភ្នំពេញ នឹងត្រឡប់មកវិញសម្រាប់លើកទី ១២ នៅខែក្រោយ ដោយបញ្ចាំងភាពយន្តចំនួន ៨០ ពីប្រទេសចំនួន ២២ ក្នុងរយៈពេល ១០ ថ្ងៃ ជាមួយផ្នែកប្រកួតប្រជែងថ្មី ដែលឧទ្ទិសដល់ភាពយន្តឯកសារអាស៊ីអាគ្នេយ៍។",
      ),
      para(
        "Organisers say Cambodian entries are the strongest in years, led by two features shot in the provinces and a documentary tracing the revival of pre-war cinema music. Free open-air screenings will return to the riverfront on weekends.",
        "អ្នករៀបចំបានបញ្ជាក់ថា ស្នាដៃកម្ពុជាគឺខ្លាំងបំផុតក្នុងរយៈពេលប៉ុន្មានឆ្នាំនេះ ដឹកនាំដោយភាពយន្តពីររឿងដែលថតនៅតាមខេត្ត និងភាពយន្តឯកសារមួយដែលតាមដានការរស់ឡើងវិញនៃតន្ត្រីភាពយន្តសម័យមុនសង្គ្រាម។ ការបញ្ចាំងក្រៅផ្ទះដោយឥតគិតថ្លៃ នឹងត្រឡប់មកមាត់ទន្លេវិញនៅចុងសប្តាហ៍។",
      ),
      para(
        "The festival remains a volunteer-driven affair, but organisers are pushing for a permanent film institute. A panel on Cambodian film history will open the programme.",
        "មហោស្រពនេះនៅតែជាកិច្ចការដឹកនាំដោយអ្នកស្ម័គ្រចិត្ត ប៉ុន្តែអ្នករៀបចំកំពុងជំរុញឱ្យមានវិទ្យាស្ថានភាពយន្តអចិន្ត្រៃយ៍។ វេទិកាពិភាក្សាអំពីប្រវត្តិភាពយន្តកម្ពុជា នឹងបើកកម្មវិធីនេះ។",
      ),
    ],
  }),

  article({
    slug: "cambodian-actress-lead-role-regional-series",
    title: [
      "Cambodian actress lands lead role in regional series",
      "តារាសម្តែងខ្មែរ ឈ្នះតួឯកក្នុងរឿងភាគតំបន់",
    ],
    excerpt: [
      "The Phnom Penh-born actress will headline a 12-episode drama shot across three countries, in a rare lead role for a Khmer performer in a regional production.",
      "តារាសម្តែងកើតនៅភ្នំពេញរូបនេះ នឹងដើរតួឯកក្នុងរឿងភាគ ១២ ភាគ ដែលថតឆ្លងកាត់បីប្រទេស ក្នុងតួនាទីសំខាន់ដ៏កម្រសម្រាប់អ្នកសម្តែងខ្មែរក្នុងផលិតកម្មតំបន់។",
    ],
    category: "celebrities",
    author: "chanbopha-soeung",
    imageSeed: "actress-lead-role",
    imageAlt: [
      "An actress on set with a director and camera crew",
      "តារាសម្តែងនៅលើកន្លែងថតជាមួយអ្នកដឹកនាំ និងក្រុមកាមេរ៉ា",
    ],
    publishedAt: "2026-08-12T19:30:00+07:00",
    tags: ["film"],
    views: 38700,
    content: [
      para(
        "A Phnom Penh-born actress has been cast as the lead in a 12-episode drama produced across three Southeast Asian countries — a rare top billing for a Khmer performer in a regional production.",
        "តារាសម្តែងកើតនៅភ្នំពេញម្នាក់ ត្រូវបានជ្រើសរើសឱ្យដើរតួឯកក្នុងរឿងភាគ ១២ ភាគ ដែលផលិតឆ្លងកាត់ប្រទេសអាស៊ីអាគ្នេយ៍ចំនួនបី — ជាតួនាទីកំពូលដ៏កម្រសម្រាប់អ្នកសម្តែងខ្មែរក្នុងផលិតកម្មតំបន់។",
      ),
      para(
        "The series follows a young journalist navigating cross-border stories, with filming scheduled in Phnom Penh, Bangkok and Ho Chi Minh City. Producers said the actress was chosen after a regional search that drew more than 800 applicants.",
        "រឿងភាគនេះ តាមដានអ្នកសារព័ត៌មានវ័យក្មេងម្នាក់ដែលឆ្លងកាត់រឿងរ៉ាវឆ្លងដែន ដោយការថតគ្រោងនៅភ្នំពេញ បាងកក និងទីក្រុងហូជីមិញ។ អ្នកផលិតបានបញ្ជាក់ថា តារាសម្តែងរូបនេះត្រូវបានជ្រើសរើស បន្ទាប់ពីការស្វែងរកក្នុងតំបន់ ដែលទាក់ទាញអ្នកដាក់ពាក្យជាង ៨០០ នាក់។",
      ),
      para(
        "Her casting has been celebrated at home as a sign of growing regional demand for Cambodian talent. The series premieres on a regional streaming platform early next year.",
        "ការជ្រើសរើសរបស់នាង ត្រូវបានអបអរនៅក្នុងស្រុកថាជាសញ្ញានៃតម្រូវការតំបន់កំពុងកើនឡើងសម្រាប់ទេពកោសល្យកម្ពុជា។ រឿងភាគនេះ នឹងចាក់បញ្ចាំងលើកដំបូងនៅលើវេទិកាផ្សាយតំបន់ នៅដើមឆ្នាំក្រោយ។",
      ),
    ],
  }),

  article({
    slug: "apsara-dancers-new-generation",
    title: [
      "Photo story: Apsara dancers perform for a new generation at temple courtyards",
      "រឿងរូបភាព៖ អ្នករាំអប្សរា សម្តែងជូនយុវជនជំនាន់ថ្មី នៅទីធ្លាប្រាសាទ",
    ],
    excerpt: [
      "A young troupe is bringing the ancient court dance out of the stage and into temple courtyards, where it began — and a new audience is listening.",
      "ក្រុមសិល្បករវ័យក្មេងមួយ កំពុងនាំរបាំបុរាណរាជវាំងចេញពីឆាក ចូលទៅកាន់ទីធ្លាប្រាសាទ ដែលជាកន្លែងដើមរបស់វា — ហើយទស្សនិកជនថ្មីកំពុងស្តាប់។",
    ],
    category: "culture",
    author: "sokha-yen",
    imageSeed: "apsara-new-generation",
    imageAlt: [
      "Apsara dancers performing in a temple courtyard at golden hour",
      "អ្នករាំអប្សរាកំពុងសម្តែងក្នុងទីធ្លាប្រាសាទនៅពេលពន្លឺមាស",
    ],
    imageCaption: [
      "The troupe performs at dawn, when temple courtyards are quiet and cool.",
      "ក្រុមសិល្បករសម្តែងនៅពេលព្រលឹម នៅពេលទីធ្លាប្រាសាទស្ងាត់ និងត្រជាក់។",
    ],
    publishedAt: "2026-08-06T09:00:00+07:00",
    tags: ["culture", "heritage", "angkor"],
    views: 29800,
    type: "photo",
    photoCount: 12,
    isEditorsPick: true,
    content: [
      para(
        "At dawn, before the tour buses arrive, a dozen young dancers gather in the courtyard of an Angkor temple, golden light spilling across the stone. The troupe performs the classical apsara dance where it was born — not on a stage, but on the earth itself.",
        "នៅពេលព្រលឹម មុនរថយន្តទេសចរណ៍មកដល់ អ្នករាំវ័យក្មេងរាប់សិបនាក់ ប្រមូលផ្តុំគ្នាក្នុងទីធ្លាប្រាសាទអង្គរ ដោយពន្លឺពណ៌មាសរាយសាយពេញថ្ម។ ក្រុមនេះ សម្តែងរបាំអប្សរាបុរាណនៅកន្លែងដែលវាកើត — មិនមែនលើឆាកទេ តែនៅលើផែនដីខ្លួនឯង។",
      ),
      para(
        "The performances are free and short — twenty minutes at sunrise, twenty more at dusk. Families on holiday, monks and curious passers-by stop to watch. Many have never seen the dance outside a television screen.",
        "ការសម្តែងគឺឥតគិតថ្លៃ និងខ្លី — ម្ភៃនាទីនៅពេលថ្ងៃរះ និងម្ភៃនាទីទៀតនៅពេលព្រលប់។ គ្រួសារដែលមកលេងកម្សាន្ត ព្រះសង្ឃ និងអ្នកធ្វើដំណើរឆ្លងកាត់ ឈប់មើល។ មនុស្សជាច្រើន មិនដែលឃើញរបាំនេះក្រៅពីអេក្រង់ទូរទស្សន៍ទេ។",
      ),
      imageBlock(
        "apsara-courtyard-2",
        "Dancers in classical costume practicing hand gestures",
        "អ្នករាំក្នុងសម្លៀកបំពាក់បុរាណកំពុងហាត់កាយវិការដៃ",
        "The troupe rehearses the precise hand gestures the dance is known for.",
        "ក្រុមសិល្បករហាត់កាយវិការដៃដ៏ច្បាស់លាស់ ដែលរបាំនេះល្បីល្បាញ។",
      ),
      para(
        "The troupe's founders say the goal is simple: to make the dance feel like it belongs to the present. They teach young apprentices for free, and every performance ends with an invitation — to learn, to watch, to remember.",
        "ស្ថាបនិកក្រុមបានបញ្ជាក់ថា គោលដៅគឺសាមញ្ញ៖ ធ្វើឱ្យរបាំនេះមានអារម្មណ៍ថាជារបស់បច្ចុប្បន្ន។ ពួកគេបង្រៀនសិស្សវ័យក្មេងដោយឥតគិតថ្លៃ ហើយរាល់ការសម្តែងបញ្ចប់ដោយការអញ្ជើញ — ឱ្យរៀន ឱ្យមើល ឱ្យចងចាំ។",
      ),
    ],
  }),
];

/** Lifestyle — 4 stories. */
export const lifestyleArticles: Article[] = [
  article({
    slug: "phnom-penh-street-food-spotlight",
    title: [
      "Video: Phnom Penh's street food scene earns international spotlight",
      "វីដេអូ៖ ម្ហូបតាមផ្លូវភ្នំពេញ ទទួលបានការចាប់អារម្មណ៍អន្តរជាតិ",
    ],
    excerpt: [
      "A new documentary series follows three vendors from the capital's night markets, as food tourists discover kuy teav, num pang and grilled fish with prahok dip.",
      "រឿងភាគឯកសារថ្មីមួយ តាមដានអ្នកលក់អាហារបីនាក់ពីផ្សាររាត្រីរបស់រាជធានី នៅពេលភ្ញៀវទេសចរអាហារកំពុងស្គាល់គុយទាវ នំប៉័ង និងត្រីអាំងជាមួយទឹកប្រហុក។",
    ],
    category: "food",
    author: "vicheka-ly",
    imageSeed: "street-food-phnom-penh",
    imageAlt: [
      "A night market stall with steaming bowls and hanging lights",
      "តូបផ្សាររាត្រីដែលមានចានអាហារហុយចំហាយ និងភ្លើងព្យួរ",
    ],
    imageCaption: [
      "Night-market stalls have become a destination for food travellers.",
      "តូបផ្សាររាត្រី បានក្លាយជាគោលដៅសម្រាប់អ្នកធ្វើដំណើរអាហារ។",
    ],
    publishedAt: "2026-08-14T11:30:00+07:00",
    tags: ["food", "city"],
    views: 47100,
    type: "video",
    videoDuration: "06:05",
    isFeatured: true,
    content: [
      para(
        "Phnom Penh's street-food culture is having a moment. A documentary series airing on a regional network this month follows three vendors from the capital's night markets, introducing kuy teav, num pang and grilled fish with prahok dip to a wider audience.",
        "វប្បធម៌ម្ហូបតាមផ្លូវរបស់ភ្នំពេញ កំពុងមានពេលវេលាដ៏ភ្លឺស្វាង។ រឿងភាគឯកសារដែលផ្សាយលើបណ្តាញតំបន់ក្នុងខែនេះ តាមដានអ្នកលក់អាហារបីនាក់ពីផ្សាររាត្រីរបស់រាជធានី ដោយណែនាំគុយទាវ នំប៉័ង និងត្រីអាំងជាមួយទឹកប្រហុក ដល់ទស្សនិកជនកាន់តែទូលំទូលាយ។",
      ),
      para(
        "Food guides now list the capital among the region's top street-food cities, and tour operators report a surge in food-focused walking tours. The vendors profiled in the series say business has grown steadily since the episodes began airing.",
        "មគ្គុទ្ទេសក៍អាហារឥឡូវនេះ រាប់បញ្ចូលរាជធានីក្នុងចំណោមទីក្រុងម្ហូបតាមផ្លូវកំពូលរបស់តំបន់ ហើយក្រុមហ៊ុនទេសចរណ៍រាយការណ៍ពីការកើនឡើងនៃដំណើរកម្សាន្តដើរដែលផ្តោតលើអាហារ។ អ្នកលក់ដែលបង្ហាញក្នុងរឿងភាគ បានបញ្ជាក់ថាអាជីវកម្មកំពុងកើនឡើងជាលំដាប់ ចាប់តាំងពីភាគនីមួយៗបានចាប់ផ្តើមចាក់ផ្សាយ។",
      ),
      para(
        "Chefs and food writers hope the attention brings more than visitors. They want the next generation of Cambodians to see street food as a craft worth learning — and a business worth building.",
        "ចុងភៅ និងអ្នកនិពន្ធអាហារ សង្ឃឹមថាការចាប់អារម្មណ៍នេះនាំមកនូវច្រើនជាងភ្ញៀវទេសចរ។ ពួកគេចង់ឱ្យយុវជនជំនាន់ក្រោយរបស់កម្ពុជា មើលឃើញម្ហូបតាមផ្លូវថាជាសិប្បកម្មដែលសក្តិសមនឹងរៀន — និងអាជីវកម្មដែលសក្តិសមនឹងកសាង។",
      ),
    ],
  }),

  article({
    slug: "mekong-cycling-kratie",
    title: [
      "Cycling trails open along the Mekong through Kratie",
      "ផ្លូវជិះកង់តាមដងទន្លេមេគង្គ បើកដំណើរការនៅខេត្តក្រចេះ",
    ],
    excerpt: [
      "A 120-kilometre trail network links riverside villages, dolphin-watching points and forest paths, designed for slow travel.",
      "បណ្តាញផ្លូវជិះកង់ប្រវែង ១២០ គីឡូម៉ែត្រ តភ្ជាប់ភូមិតាមមាត់ទន្លេ ចំណុចមើលសត្វផ្សោត និងផ្លូវព្រៃ ដែលរចនាសម្រាប់ការធ្វើដំណើរយឺតៗ។",
    ],
    category: "travel",
    author: "vicheka-ly",
    imageSeed: "mekong-cycling-kratie",
    imageAlt: [
      "Cyclists riding along a riverside dirt trail at sunset",
      "អ្នកជិះកង់កំពុងជិះតាមផ្លូវដីមាត់ទន្លេនៅពេលថ្ងៃលិច",
    ],
    publishedAt: "2026-08-12T09:45:00+07:00",
    tags: ["travel", "mekong"],
    views: 18500,
    content: [
      para(
        "A 120-kilometre network of cycling trails opened this month along the Mekong through Kratie province, linking riverside villages, dolphin-watching points and forest paths in one of Cambodia's most scenic stretches of river.",
        "បណ្តាញផ្លូវជិះកង់ប្រវែង ១២០ គីឡូម៉ែត្រ បានបើកដំណើរការក្នុងខែនេះ តាមដងទន្លេមេគង្គកាត់ខេត្តក្រចេះ ដោយតភ្ជាប់ភូមិតាមមាត់ទន្លេ ចំណុចមើលសត្វផ្សោត និងផ្លូវព្រៃ នៅក្នុងផ្នែកដ៏ស្រស់ស្អាតបំផុតមួយនៃទន្លេកម្ពុជា។",
      ),
      para(
        "The trail system is marked with distance and rest-point signs, and a dozen village guesthouses have signed up as support stops offering water, repairs and homestay beds. Local guides are being trained for multi-day trips.",
        "ប្រព័ន្ធផ្លូវនេះ ត្រូវបានដាក់ស្លាកសញ្ញាចម្ងាយ និងកន្លែងសម្រាក ហើយផ្ទះសំណាក់ភូមិចំនួនរាប់សិបកន្លែង បានចុះឈ្មោះជាចំណតគាំទ្រ ដែលផ្តល់ទឹក ការជួសជុល និងកន្លែងស្នាក់នៅផ្ទះសំណាក់។ មគ្គុទ្ទេសក៍ក្នុងស្រុកកំពុងត្រូវបានបណ្តុះបណ្តាលសម្រាប់ដំណើរកម្សាន្តច្រើនថ្ងៃ។",
      ),
      para(
        "Travellers praise the route's pace — flat, shaded and slow enough to stop for coffee at a village stall. Conservation groups back the project, noting that cycle tourism spreads income more evenly than large resorts.",
        "អ្នកធ្វើដំណើរបានសរសើរល្បឿននៃផ្លូវនេះ — រាបស្មើ មានម្លប់ និងយឺតល្មមអាចឈប់ផឹកកាហ្វេនៅតូបភូមិ។ ក្រុមអភិរក្សគាំទ្រគម្រោងនេះ ដោយកត់សម្គាល់ថា ទេសចរណ៍ជិះកង់ចែកចាយប្រាក់ចំណូលឱ្យស្មើគ្នាជាងរមណីយដ្ឋានធំៗ។",
      ),
    ],
  }),

  article({
    slug: "traditional-khmer-massage-standard",
    title: [
      "Traditional Khmer massage clinics certified under new standard",
      "គ្លីនិកម៉ាស្សាខ្មែរបុរាណ ទទួលការទទួលស្គាល់តាមស្តង់ដារថ្មី",
    ],
    excerpt: [
      "A voluntary certification scheme aims to separate authentic practitioners from imitators, while preserving techniques passed down for generations.",
      "គម្រោងវិញ្ញាបនបត្រស្ម័គ្រចិត្តមួយ មានគោលបំណងបែងចែកអ្នកប្រតិបត្តិពិតប្រាកដពីអ្នកត្រាប់តាម ខណៈរក្សាបច្ចេកទេសដែលបន្តពីមួយជំនាន់ទៅមួយជំនាន់។",
    ],
    category: "wellness",
    author: "vicheka-ly",
    imageSeed: "khmer-massage-standard",
    imageAlt: [
      "A massage therapist working at a traditional clinic",
      "អ្នកព្យាបាលម៉ាស្សាកំពុងធ្វើការនៅគ្លីនិកបុរាណមួយ",
    ],
    publishedAt: "2026-08-09T10:15:00+07:00",
    tags: ["wellness", "culture"],
    views: 15200,
    content: [
      para(
        "Traditional Khmer massage is getting a quality mark. A voluntary certification scheme launched this month sets training and hygiene standards for clinics, aiming to protect both practitioners and the techniques themselves.",
        "ម៉ាស្សាខ្មែរបុរាណ កំពុងទទួលបានសញ្ញាគុណភាព។ គម្រោងវិញ្ញាបនបត្រស្ម័គ្រចិត្តដែលបានដាក់ដំណើរការក្នុងខែនេះ កំណត់ស្តង់ដារបណ្តុះបណ្តាល និងអនាម័យសម្រាប់គ្លីនិក ក្នុងគោលបំណងការពារទាំងអ្នកប្រតិបត្តិ និងបច្ចេកទេសខ្លួនឯង។",
      ),
      para(
        "Certified clinics will display a recognisable mark and commit to published price lists, proper consent procedures and ongoing training. The scheme was developed with the help of master practitioners from Battambang and Siem Reap.",
        "គ្លីនិកដែលទទួលវិញ្ញាបនបត្រ នឹងបង្ហាញសញ្ញាសម្គាល់ដែលស្គាល់បាន ហើយប្តេជ្ញាចិត្តលើតារាងតម្លៃដែលបោះពុម្ពផ្សាយ នីតិវិធីយល់ព្រមត្រឹមត្រូវ និងការបណ្តុះបណ្តាលបន្ត។ គម្រោងនេះ ត្រូវបានបង្កើតឡើងដោយមានជំនួយពីអ្នកជំនាញថ្នាក់គ្រូ មកពីបាត់ដំបង និងសៀមរាប។",
      ),
      para(
        "Advocates say the mark helps travellers choose authentic practitioners over copycat spas — and helps young Khmer see the practice as a skilled profession, not a cheap service.",
        "អ្នកតស៊ូមតិបានបញ្ជាក់ថា សញ្ញានេះជួយអ្នកធ្វើដំណើរជ្រើសរើសអ្នកប្រតិបត្តិពិតប្រាកដ ជំនួសស្ប៉ាដែលត្រាប់តាម — ហើយជួយយុវជនខ្មែរមើលឃើញការអនុវត្តនេះថាជាវិជ្ជាជីវៈដែលមានជំនាញ មិនមែនជាសេវាថោកនោះទេ។",
      ),
    ],
  }),

  article({
    slug: "urban-families-shared-cooking",
    title: [
      "Urban families return to shared cooking traditions",
      "គ្រួសារទីក្រុង វិលត្រឡប់ទៅរកប្រពៃណីចម្អិនជាមួយគ្នា",
    ],
    excerpt: [
      "Weekend cooking sessions are making a quiet comeback in Phnom Penh households, as families rediscover the ritual of the communal kitchen.",
      "វគ្គចម្អិនអាហារនៅចុងសប្តាហ៍ កំពុងត្រឡប់មកវិញយ៉ាងស្ងាត់ស្ងៀមនៅក្នុងគ្រួសារភ្នំពេញ នៅពេលគ្រួសារនានាកំពុងស្វែងរកឡើងវិញនូវពិធីសាសនានៃផ្ទះបាយរួមគ្នា។",
    ],
    category: "family",
    author: "vicheka-ly",
    imageSeed: "family-cooking-together",
    imageAlt: [
      "A family cooking together in a bright home kitchen",
      "គ្រួសារមួយកំពុងចម្អិនអាហារជាមួយគ្នាក្នុងផ្ទះបាយភ្លឺស្វាង",
    ],
    publishedAt: "2026-08-05T16:00:00+07:00",
    tags: ["food", "society"],
    views: 12800,
    content: [
      para(
        "In kitchens across Phnom Penh, a quiet ritual is returning: the weekend cooking session, where three generations chop, stir and argue over recipes that travel through families like heirlooms.",
        "នៅក្នុងផ្ទះបាយនានាទូទាំងភ្នំពេញ ពិធីសាសនាមួយកំពុងត្រឡប់មកវិញយ៉ាងស្ងាត់ស្ងៀម៖ វគ្គចម្អិនអាហារនៅចុងសប្តាហ៍ ដែលបីជំនាន់កាប់ កូរ និងជជែកគ្នាអំពីរូបមន្ត ដែលធ្វើដំណើរឆ្លងកាត់គ្រួសារដូចកេរដំណែល។",
      ),
      para(
        "Home-economics educators and community kitchens say interest in traditional dishes — samlor korkor, fish amok, chha kroeung — has grown among young urban families who grew up on delivery apps.",
        "អ្នកអប់រំសេដ្ឋកិច្ចគ្រួសារ និងផ្ទះបាយសហគមន៍ បានបញ្ជាក់ថាការចាប់អារម្មណ៍លើមុខម្ហូបប្រពៃណី — សម្លរកកូរ អាម៉ុកត្រី ឆាគ្រឿង — បានកើនឡើងក្នុងចំណោមគ្រួសារទីក្រុងវ័យក្មេង ដែលធំឡើងជាមួយកម្មវិធីបញ្ជាទិញអាហារតាមទូរស័ព្ទ។",
      ),
      para(
        "Cooking together, psychologists say, is about more than food — it is time spent unhurried, a space where stories get told. The children rolling the kroeung today may be the ones keeping the recipe alive tomorrow.",
        "ការចម្អិនជាមួយគ្នា បើតាមអ្នកចិត្តសាស្ត្រ គឺលើសពីអាហារទៅទៀត — វាជាពេលវេលាដែលចំណាយដោយមិនប្រញាប់ ជាកន្លែងដែលរឿងរ៉ាវត្រូវបានគេនិយាយ។ ក្មេងៗដែលកំពុងកិនគ្រឿងនៅថ្ងៃនេះ អាចជាអ្នករក្សារូបមន្តឱ្យនៅរស់នៅថ្ងៃស្អែក។",
      ),
    ],
  }),
];

/** World — 3 stories. */
export const worldArticles: Article[] = [
  article({
    slug: "asean-digital-payments-integration",
    title: [
      "ASEAN leaders commit to regional digital payments integration",
      "មេដឹកនាំអាស៊ាន ប្តេជ្ញារួមបញ្ចូលប្រព័ន្ធទូទាត់ឌីជីថលក្នុងតំបន់",
    ],
    excerpt: [
      "Ten member states agreed to link national payment systems by 2028, a move that would let travellers and businesses pay across borders with local currencies.",
      "រដ្ឋជាសមាជិកទាំងដប់ បានឯកភាពភ្ជាប់ប្រព័ន្ធទូទាត់ជាតិនៅឆ្នាំ ២០២៨ ដែលជាជំហានអនុញ្ញាតឱ្យអ្នកធ្វើដំណើរ និងអាជីវកម្មអាចទូទាត់ឆ្លងដែនដោយប្រើរូបិយប័ណ្ណក្នុងស្រុក។",
    ],
    category: "world",
    author: "sovannara-heng",
    imageSeed: "asean-payments",
    imageAlt: [
      "Leaders seated at a round table with national flags",
      "មេដឹកនាំអង្គុយនៅតុមូលជាមួយទង់ជាតិនានា",
    ],
    publishedAt: "2026-08-10T13:00:00+07:00",
    tags: ["asean", "digital"],
    views: 21700,
    isFeatured: true,
    content: [
      para(
        "Southeast Asian leaders agreed this week to link their national digital payment systems by 2028, pledging to let citizens and businesses pay across borders using local currencies — without the cost and friction of dollar conversions.",
        "មេដឹកនាំអាស៊ីអាគ្នេយ៍ បានឯកភាពក្នុងសប្តាហ៍នេះ ដើម្បីភ្ជាប់ប្រព័ន្ធទូទាត់ឌីជីថលជាតិរបស់ពួកគេនៅឆ្នាំ ២០២៨ ដោយសន្យាឱ្យប្រជាពលរដ្ឋ និងអាជីវកម្មអាចទូទាត់ឆ្លងដែនដោយប្រើរូបិយប័ណ្ណក្នុងស្រុក — ដោយគ្មានថ្លៃដើម និងការលំបាកនៃការបំប្លែងដុល្លារ។",
      ),
      para(
        "The commitment, contained in a joint statement after the annual summit, builds on bilateral QR-payment links already running between several member states, including Cambodia's cross-border arrangements with its neighbours.",
        "ការប្តេជ្ញាចិត្តនេះ ដែលមាននៅក្នុងសេចក្តីថ្លែងការណ៍រួមបន្ទាប់ពីកិច្ចប្រជុំកំពូលប្រចាំឆ្នាំ កសាងលើទំនាក់ទំនងការទូទាត់ QR ទ្វេភាគីដែលកំពុងដំណើរការរួចហើយ រវាងរដ្ឋជាសមាជិកជាច្រើន រួមទាំងការរៀបចំឆ្លងដែនរបស់កម្ពុជាជាមួយប្រទេសជិតខាង។",
      ),
      para(
        "Analysts called the timeline ambitious but credible, noting that technical standards are the easy part — the harder work lies in aligning fraud rules, dispute resolution and data protection across ten very different systems.",
        "អ្នកវិភាគបានហៅកាលវិភាគនេះថាមានមហិច្ឆតា ប៉ុន្តែអាចជឿទុកចិត្តបាន ដោយកត់សម្គាល់ថាស្តង់ដារបច្ចេកទេសគឺជាផ្នែកងាយស្រួល — ការងារពិបាកជាងគឺការតម្រឹមច្បាប់ប្រឆាំងការក្លែងបន្លំ ការដោះស្រាយវិវាទ និងការការពារទិន្នន័យ នៅទូទាំងប្រព័ន្ធផ្សេងៗគ្នាទាំងដប់។",
      ),
    ],
  }),

  article({
    slug: "mekong-drought-talks-six-nations",
    title: [
      "Mekong drought talks bring together six nations",
      "ការពិភាក្សាគ្រោះរាំងស្ងួតមេគង្គ ប្រមូលផ្តុំប្រទេសទាំងប្រាំមួយ",
    ],
    excerpt: [
      "River-basin ministers met in an emergency session to coordinate reservoir releases and share real-time data as dry-season flows hit record lows.",
      "រដ្ឋមន្ត្រីអាងទន្លេ បានជួបប្រជុំវិសាមញ្ញ ដើម្បីសម្របសម្រួលការបញ្ចេញទឹកពីអាងស្តុកទឹក និងចែករំលែកទិន្នន័យតាមពេលវេលាជាក់ស្តែង នៅពេលលំហូររដូវប្រាំងធ្លាក់ដល់កម្រិតទាបកំណត់ត្រា។",
    ],
    category: "world",
    author: "sovannara-heng",
    imageSeed: "mekong-drought-talks",
    imageAlt: [
      "Diplomats at a conference table with river basin maps",
      "អ្នកការទូតនៅតុសន្និសីទជាមួយផែនទីអាងទន្លេ",
    ],
    publishedAt: "2026-08-13T09:30:00+07:00",
    tags: ["climate", "mekong"],
    views: 25300,
    content: [
      para(
        "Ministers from the six Mekong basin countries met in an emergency session this week to coordinate reservoir releases and share real-time river data, as dry-season flows along the lower Mekong fell to record lows.",
        "រដ្ឋមន្ត្រីមកពីប្រទេសទាំងប្រាំមួយក្នុងអាងទន្លេមេគង្គ បានជួបប្រជុំវិសាមញ្ញក្នុងសប្តាហ៍នេះ ដើម្បីសម្របសម្រួលការបញ្ចេញទឹកពីអាងស្តុកទឹក និងចែករំលែកទិន្នន័យទន្លេតាមពេលវេលាជាក់ស្តែង នៅពេលលំហូររដូវប្រាំងនៅតាមមេគង្គក្រោម ធ្លាក់ដល់កម្រិតទាបកំណត់ត្រា។",
      ),
      para(
        "Cambodian delegates pressed for a binding early-warning protocol, arguing that downstream communities — including the floating villages of the Tonle Sap — bear the first and heaviest costs of upstream decisions.",
        "ប្រតិភូកម្ពុជា បានជំរុញឱ្យមានពិធីសារព្រមានជាមុនដែលមានកាតព្វកិច្ច ដោយអះអាងថា សហគមន៍នៅផ្នែកខាងក្រោម — រួមទាំងភូមិផ្ទះលើទឹកនៃបឹងទន្លេសាប — ទទួលបន្ទុកដំបូង និងធ្ងន់ធ្ងរបំផុតពីការសម្រេចចិត្តនៅផ្នែកខាងលើ។",
      ),
      para(
        "The meeting produced a joint statement committing to shared drought data and a review of release schedules, but stopped short of binding targets. Environmental groups called the outcome a step, not a solution.",
        "កិច្ចប្រជុំនេះ បានបង្កើតសេចក្តីថ្លែងការណ៍រួម ដែលប្តេជ្ញាចែករំលែកទិន្នន័យគ្រោះរាំងស្ងួត និងពិនិត្យឡើងវិញនូវកាលវិភាគបញ្ចេញទឹក ប៉ុន្តែមិនបានឈានដល់គោលដៅចងភ្ជាប់ទេ។ ក្រុមបរិស្ថានបានហៅលទ្ធផលនេះថាជាជំហានមួយ មិនមែនជាដំណោះស្រាយទេ។",
      ),
    ],
  }),

  article({
    slug: "global-rice-prices-ease",
    title: [
      "Global rice prices ease as harvests improve across Asia",
      "តម្លៃស្រូវអង្ករពិភពលោក ធូរស្រាលនៅពេលការប្រមូលផលប្រសើរឡើងនៅទូទាំងអាស៊ី",
    ],
    excerpt: [
      "Benchmark export prices have fallen for three straight months, easing food costs in importing nations while squeezing Cambodian farmers' margins.",
      "តម្លៃនាំចេញស្តង់ដារបានធ្លាក់ចុះរយៈពេលបីខែជាប់គ្នា ដែលធ្វើឱ្យថ្លៃអាហារធូរស្រាលនៅក្នុងប្រទេសនាំចូល ខណៈបង្ហាប់ប្រាក់ចំណេញរបស់កសិករកម្ពុជា។",
    ],
    category: "world",
    author: "sovannara-heng",
    imageSeed: "global-rice-prices",
    imageAlt: [
      "A farmer inspecting a rice field at harvest time",
      "កសិករកំពុងពិនិត្យស្រែនៅរដូវប្រមូលផល",
    ],
    publishedAt: "2026-08-07T10:40:00+07:00",
    tags: ["rice", "economy"],
    views: 16900,
    content: [
      para(
        "Benchmark rice export prices have fallen for three consecutive months, according to global market data released this week, as improved harvests across Asia rebuilt supplies that had tightened during last year's weather-driven squeeze.",
        "តម្លៃនាំចេញស្រូវអង្ករស្តង់ដារ បានធ្លាក់ចុះរយៈពេលបីខែជាប់គ្នា នេះបើយោងតាមទិន្នន័យទីផ្សារពិភពលោកដែលបានចេញផ្សាយក្នុងសប្តាហ៍នេះ នៅពេលការប្រមូលផលប្រសើរឡើងនៅទូទាំងអាស៊ី បានកសាងឡើងវិញនូវការផ្គត់ផ្គង់ដែលតឹងតែងក្នុងអំឡុងពេលសម្ពាធអាកាសធាតុកាលពីឆ្នាំមុន។",
      ),
      para(
        "For importing nations across Africa and Asia, the decline is welcome relief for household food budgets. For exporting countries like Cambodia, it narrows the margins farmers earn on each tonne of paddy.",
        "សម្រាប់ប្រទេសនាំចូលនៅទ្វីបអាហ្វ្រិក និងអាស៊ី ការធ្លាក់ចុះនេះគឺជាការធូរស្រាលដែលស្វាគមន៍សម្រាប់ថវិកាអាហាររបស់គ្រួសារ។ សម្រាប់ប្រទេសនាំចេញដូចជាកម្ពុជា វាបង្រួមប្រាក់ចំណេញដែលកសិករទទួលបានលើស្រូវមួយតោនៗ។",
      ),
      para(
        "Cambodian exporters say the sector's defence is quality and timing — shipping premium jasmine during the region's seasonal gaps — and they are urging farmers to store paddy rather than sell into the current dip.",
        "អ្នកនាំចេញកម្ពុជា បានបញ្ជាក់ថាការការពាររបស់វិស័យនេះគឺគុណភាព និងពេលវេលា — ការដឹកជញ្ជូនម្ល៉េះក្រអូបកម្រិតខ្ពស់ក្នុងអំឡុងចន្លោះរដូវរបស់តំបន់ — ហើយពួកគេកំពុងជំរុញឱ្យកសិករស្តុកទុកស្រូវ ជាជាងលក់ក្នុងពេលតម្លៃធ្លាក់ចុះបច្ចុប្បន្ន។",
      ),
    ],
  }),
];

/** Opinion — 3 stories. */
export const opinionArticles: Article[] = [
  article({
    slug: "opinion-digital-future-everyone",
    title: [
      "Opinion: Cambodia's digital future needs everyone on board",
      "យោបល់៖ អនាគតឌីជីថលរបស់កម្ពុជា ត្រូវការការចូលរួមពីគ្រប់គ្នា",
    ],
    excerpt: [
      "The National Digital Economy Policy is ambitious. Its success will be measured not in policy documents, but in whether a farmer in Prey Veng can open a bank account on her phone.",
      "គោលនយោបាយសេដ្ឋកិច្ចឌីជីថលជាតិ មានមហិច្ឆតា។ ភាពជោគជ័យរបស់វា នឹងត្រូវវាស់មិនមែនលើឯកសារគោលនយោបាយទេ តែលើថាតើកសិករនៅព្រៃវែងអាចបើកគណនីធនាគារលើទូរស័ព្ទរបស់នាងបានឬអត់។",
    ],
    category: "opinion",
    author: "kunthea-ros",
    imageSeed: "opinion-digital-future",
    imageAlt: [
      "A woman using a smartphone in a rural market setting",
      "ស្ត្រីម្នាក់កំពុងប្រើស្មាតហ្វូននៅក្នុងបរិយាកាសផ្សារជនបទ",
    ],
    publishedAt: "2026-08-12T08:00:00+07:00",
    tags: ["digital", "technology"],
    views: 31800,
    type: "opinion",
    isEditorsPick: true,
    content: [
      para(
        "The government's new digital economy policy is genuinely ambitious — a rare document that names real targets: a million new digital financial users, broadband in eight of every ten villages, public services online. Reading it, you could almost believe the future has been scheduled.",
        "គោលនយោបាយសេដ្ឋកិច្ចឌីជីថលថ្មីរបស់រដ្ឋាភិបាល ពិតជាមានមហិច្ឆតា — ជាឯកសារកម្រមួយដែលដាក់ឈ្មោះគោលដៅពិតប្រាកដ៖ អ្នកប្រើប្រាស់ហិរញ្ញវត្ថុឌីជីថលថ្មីមួយលាននាក់ អ៊ីនធឺណិតគ្របដណ្តប់ប្រាំបីក្នុងចំណោមភូមិដប់ សេវាសាធារណៈតាមអ៊ីនធឺណិត។ អានវា អ្នកស្ទើរតែអាចជឿថាអនាគតត្រូវបានកំណត់ពេលរួចហើយ។",
      ),
      para(
        "But policies do not get adopted at signing ceremonies. They get adopted at the market stall where a vendor tries her first QR payment, at the classroom where a teacher logs in for the first time, at the health centre where a nurse files a digital record. The paper is a promise; the provinces are the proof.",
        "ប៉ុន្តែ គោលនយោបាយមិនត្រូវបានទទួលយកនៅក្នុងពិធីចុះហត្ថលេខាទេ។ វាត្រូវបានទទួលយកនៅតូបផ្សារ ដែលអ្នកលក់សាកល្បងការទូទាត់ QR លើកដំបូង នៅថ្នាក់រៀន ដែលគ្រូចូលប្រើប្រព័ន្ធលើកដំបូង នៅមណ្ឌលសុខភាព ដែលគិលានុបដ្ឋាយិកាកត់ត្រាទិន្នន័យឌីជីថល។ ក្រដាសគឺជាការសន្យា; ខេត្តគឺជាភស្តុតាង។",
      ),
      heading("The risk of a two-speed Cambodia", "ហានិភ័យនៃកម្ពុជាល្បឿនពីរ"),
      para(
        "My worry is not that the targets are unreachable — it is that they are reached unevenly. Digital services that work brilliantly in Phnom Penh often stumble in the provinces, where electricity flickers and connectivity is patchy. If we are not careful, the digital economy will deepen the very divides it promises to close.",
        "កង្វល់របស់ខ្ញុំ មិនមែនថាគោលដៅទាំងនេះឈានដល់មិនបានទេ — គឺថាវាត្រូវបានឈានដល់ដោយមិនស្មើគ្នា។ សេវាឌីជីថលដែលដំណើរការយ៉ាងអស្ចារ្យនៅភ្នំពេញ ច្រើនតែជំពប់ដួលនៅតាមខេត្ត ដែលអគ្គិសនីរអាក់រអួល ហើយការតភ្ជាប់មិនទៀងទាត់។ ប្រសិនបើយើងមិនប្រុងប្រយ័ត្ន សេដ្ឋកិច្ចឌីជីថលនឹងធ្វើឱ្យគម្លាតដែលវាសន្យាថានឹងបិទកាន់តែជ្រៅទៅៗ។",
      ),
      para(
        "The good news is that the ingredients exist: a young population, fierce competition in telecoms, and a payments ecosystem that already reaches deep. What is missing is the habit of designing for the last mile first. Build the farmer's experience before the minister's dashboard, and the policy will take care of itself.",
        "ដំណឹងល្អគឺថា ធាតុផ្សំមានស្រាប់៖ ប្រជាជនវ័យក្មេង ការប្រកួតប្រជែងខ្លាំងក្នុងវិស័យទូរគមនាគមន៍ និងប្រព័ន្ធអេកូឡូស៊ីនៃការទូទាត់ដែលឈានទៅដល់ជ្រៅរួចទៅហើយ។ អ្វីដែលខ្វះគឺទម្លាប់នៃការរចនាសម្រាប់ម៉ាយចុងក្រោយជាមុន។ ចូរកសាងបទពិសោធន៍របស់កសិករ មុនផ្ទាំងគ្រប់គ្រងរបស់រដ្ឋមន្ត្រី នោះគោលនយោបាយនឹងថែរក្សាខ្លួនឯង។",
      ),
    ],
  }),

  article({
    slug: "opinion-tonle-sap-patience",
    title: [
      "Opinion: What the Tonle Sap teaches us about patience",
      "យោបល់៖ អ្វីដែលបឹងទន្លេសាប បង្រៀនយើងអំពីការអត់ធ្មត់",
    ],
    excerpt: [
      "The great lake is low again, and the news is full of warnings. But the Tonle Sap has always worked on a rhythm longer than our news cycles — and so must our responses.",
      "បឹងធំកំពុងស្រកទឹកម្តងទៀត ហើយព័ត៌មានពេញទៅដោយការព្រមាន។ ប៉ុន្តែ បឹងទន្លេសាបតែងតែដំណើរការលើចង្វាក់ដែលវែងជាងវដ្តព័ត៌មានរបស់យើង — ហើយការឆ្លើយតបរបស់យើងក៏ត្រូវតែដូច្នោះដែរ។",
    ],
    category: "opinion",
    author: "kunthea-ros",
    imageSeed: "opinion-tonle-sap",
    imageAlt: [
      "A quiet view across the Tonle Sap at dawn",
      "ទិដ្ឋភាពស្ងប់ស្ងាត់ឆ្លងកាត់បឹងទន្លេសាបនៅពេលព្រលឹម",
    ],
    publishedAt: "2026-08-08T08:30:00+07:00",
    tags: ["environment", "mekong"],
    views: 24500,
    type: "opinion",
    content: [
      para(
        "Every few years, the Tonle Sap makes the same kind of news: the water is low, the fish are scarce, the floating villages are worried. And every few years, we react as if the lake were a machine that has broken — when in truth it is a living system that has always breathed in decades.",
        "រៀងរាល់ប៉ុន្មានឆ្នាំម្តង បឹងទន្លេសាបធ្វើឱ្យព័ត៌មានប្រភេទដូចគ្នា៖ ទឹកស្រក ត្រីខ្វះ ភូមិផ្ទះលើទឹកព្រួយបារម្ភ។ ហើយរៀងរាល់ប៉ុន្មានឆ្នាំម្តង យើងប្រតិកម្មដូចជាបឹងនេះជាម៉ាស៊ីនដែលខូច — ខណៈការពិតវាជាប្រព័ន្ធរស់នៅ ដែលតែងតែដកដង្ហើមតាមទសវត្សរ៍។",
      ),
      para(
        "Patience is not the same as acceptance. To live with a great lake is to plan for its moods — to build homes that can move, economies that can flex, and warnings that travel faster than the water falls. The communities on its shores understand this instinctively; they have been practising it for generations.",
        "ការអត់ធ្មត់ មិនមែនដូចគ្នានឹងការទទួលយកនោះទេ។ ការរស់នៅជាមួយបឹងធំមួយ គឺការរៀបចំផែនការសម្រាប់អារម្មណ៍របស់វា — ការកសាងផ្ទះដែលអាចផ្លាស់ប្តូរបាន សេដ្ឋកិច្ចដែលអាចបត់បែនបាន និងការព្រមានដែលធ្វើដំណើរលឿនជាងការធ្លាក់ចុះនៃទឹក។ សហគមន៍នៅលើច្រាំងរបស់វា យល់ពីរឿងនេះដោយសភាវគតិ; ពួកគេបានអនុវត្តវាអស់ជាច្រើនជំនាន់មកហើយ។",
      ),
      para(
        "The warning signs this season deserve more than headlines; they deserve systems. But let us also hold onto what the lake teaches on its best days: that water returns, that life persists, and that the deepest solutions are the ones that outlast a single news cycle.",
        "សញ្ញាព្រមានក្នុងរដូវកាលនេះ សមនឹងទទួលបានច្រើនជាងចំណងជើងព័ត៌មាន; ពួកវាសមនឹងទទួលបានប្រព័ន្ធ។ ប៉ុន្តែ សូមឱ្យយើងក៏ចាប់យកនូវអ្វីដែលបឹងបង្រៀននៅថ្ងៃដ៏ល្អបំផុតរបស់វាផងដែរ៖ ថាទឹកត្រឡប់មកវិញ ថាជីវិតបន្តកើតមាន ហើយថាដំណោះស្រាយដ៏ជ្រៅបំផុត គឺជាដំណោះស្រាយដែលរស់នៅយូរជាងវដ្តព័ត៌មានតែមួយ។",
      ),
    ],
  }),

  article({
    slug: "opinion-invest-in-journalism",
    title: [
      "Opinion: Invest in journalism, invest in democracy",
      "យោបល់៖ វិនិយោគលើសារព័ត៌មាន គឺវិនិយោគលើលទ្ធិប្រជាធិបតេយ្យ",
    ],
    excerpt: [
      "A healthy society needs newsrooms that can afford to be wrong sometimes — and to correct themselves quickly. That costs money. It is worth it.",
      "សង្គមដែលមានសុខភាពល្អ ត្រូវការការិយាល័យព័ត៌មានដែលអាចមានលទ្ធភាពធ្វើខុសម្តងម្កាល — ហើយកែខ្លួនយ៉ាងឆាប់រហ័ស។ នោះត្រូវចំណាយប្រាក់។ វាមានតម្លៃ។",
    ],
    category: "opinion",
    author: "david-sok",
    imageSeed: "opinion-journalism",
    imageAlt: [
      "A journalist taking notes in a busy newsroom",
      "អ្នកសារព័ត៌មានម្នាក់កំពុងកត់ត្រាក្នុងការិយាល័យព័ត៌មានដ៏មមាញឹក",
    ],
    publishedAt: "2026-08-03T08:00:00+07:00",
    tags: ["society"],
    views: 27900,
    type: "opinion",
    isEditorsPick: true,
    content: [
      para(
        "There is a question every newsroom in Cambodia has been asked, usually by a well-meaning investor or a frustrated reader: why does journalism cost so much? The honest answer is that it costs what trust costs — and trust, unlike a viral post, cannot be manufactured cheaply.",
        "មានសំណួរមួយ ដែលការិយាល័យព័ត៌មានគ្រប់កន្លែងនៅកម្ពុជាធ្លាប់ត្រូវបានសួរ ជាធម្មតាដោយវិនិយោគិកាដែលមានចេតនាល្អ ឬអ្នកអានដែលខកចិត្ត៖ ហេតុអ្វីបានជាសារព័ត៌មានចំណាយថ្លៃម្ល៉េះ? ចម្លើយដ៏ស្មោះត្រង់គឺថា វាចំណាយថ្លៃដូចគ្នានឹងតម្លៃនៃការជឿទុកចិត្ត — ហើយការជឿទុកចិត្ត មិនដូចអត្ថបទវីរ៉ាល់ទេ មិនអាចផលិតដោយថោកបានឡើយ។",
      ),
      para(
        "Journalism is the only industry whose core product is accountability. A reporter's salary pays for the time to check a second source. An editor's salary pays for the courage to say no to a headline that is not ready. These are not costs; they are the entire point.",
        "សារព័ត៌មាន គឺជាឧស្សាហកម្មតែមួយគត់ ដែលផលិតផលស្នូលរបស់វាគឺគណនេយ្យភាព។ ប្រាក់ខែរបស់អ្នកសារព័ត៌មាន ចំណាយសម្រាប់ពេលវេលាដើម្បីផ្ទៀងផ្ទាត់ប្រភពទីពីរ។ ប្រាក់ខែរបស់និពន្ធនាយក ចំណាយសម្រាប់ភាពក្លាហានក្នុងការបដិសេធចំណងជើងដែលមិនទាន់រួចរាល់។ ទាំងនេះមិនមែនជាការចំណាយទេ; វាគឺជាចំណុចសំខាន់ទាំងស្រុង។",
      ),
      para(
        "Democracies do not fail because citizens disagree. They fail when citizens cannot tell the difference between information and noise. That distinction is built, article by article, by institutions that are funded well enough to be independent and humble enough to admit mistakes. Supporting journalism is not charity. It is infrastructure.",
        "លទ្ធិប្រជាធិបតេយ្យ មិនបរាជ័យដោយសារប្រជាពលរដ្ឋយល់ខុសគ្នាទេ។ វាបរាជ័យ នៅពេលប្រជាពលរដ្ឋមិនអាចបែងចែកភាពខុសគ្នារវាងព័ត៌មាន និងសំឡេងរំខាន។ ការបែងចែកនោះ ត្រូវបានកសាង អត្ថបទមួយៗ ដោយស្ថាប័ននានាដែលត្រូវបានផ្តល់មូលនិធិគ្រប់គ្រាន់ដើម្បីមានឯករាជ្យ និងសុភាពគ្រប់គ្រាន់ដើម្បីទទួលស្គាល់កំហុស។ ការគាំទ្រសារព័ត៌មាន មិនមែនជាការបរិច្ចាគទេ។ វាជាហេដ្ឋារចនាសម្ព័ន្ធ។",
      ),
    ],
  }),
];

/** Sponsored — 2 stories. Clearly labelled commercial content. */
export const sponsoredArticles: Article[] = [
  article({
    slug: "digital-banking-everyday-life-cambodia",
    title: [
      "How digital banking is reshaping daily life in Cambodia",
      "របៀបដែលធនាគារឌីជីថល កំពុងផ្លាស់ប្តូរជីវិតប្រចាំថ្ងៃនៅកម្ពុជា",
    ],
    excerpt: [
      "From market vendors to tuk-tuk drivers, mobile payments have become the default. A look at how one bank is helping Cambodians bank on their own terms.",
      "ពីអ្នកលក់ផ្សារ រហូតដល់អ្នកបើករថយន្តទុកទុក ការទូទាត់តាមទូរស័ព្ទបានក្លាយជារឿងលំនាំដើម។ ទស្សនៈមួយចំពោះរបៀបដែលធនាគារមួយកំពុងជួយប្រជាជនកម្ពុជាធ្វើធនាគារតាមរបៀបផ្ទាល់ខ្លួនរបស់ពួកគេ។",
    ],
    category: "banking",
    author: "rithy-vong",
    imageSeed: "digital-banking-sponsor",
    imageAlt: [
      "A customer using a banking app on a smartphone at a market",
      "អតិថិជនកំពុងប្រើកម្មវិធីធនាគារលើស្មាតហ្វូននៅផ្សារមួយ",
    ],
    publishedAt: "2026-08-14T07:30:00+07:00",
    tags: ["banking", "digital"],
    views: 43100,
    type: "sponsored",
    sponsoredBy: "mekong-trust-bank",
    isFeatured: true,
    content: [
      para(
        "Five years ago, paying for vegetables at a Phnom Penh market meant cash, coins and careful counting. Today, the same transaction takes seconds — a QR code, a scan, a chime. Digital banking has stopped being a novelty in Cambodia and become the default.",
        "កាលពីប្រាំឆ្នាំមុន ការទូទាត់បន្លែនៅផ្សារភ្នំពេញ មានន័យថាសាច់ប្រាក់ កាក់ និងការរាប់យ៉ាងប្រុងប្រយ័ត្ន។ សព្វថ្ងៃនេះ ប្រតិបត្តិការដូចគ្នាចំណាយពេលត្រឹមវិនាទី — កូដ QR ការស្កេន សំឡេងរោទិ៍។ ធនាគារឌីជីថល បានឈប់ធ្វើជារឿងថ្មីនៅកម្ពុជា ហើយក្លាយជារឿងលំនាំដើម។",
      ),
      para(
        "The change has been most visible in the informal economy. Vendors who once ended each day counting notes now close their stalls with a digital balance and a record of every sale. For small-business owners, that record is a quiet revolution: a history they can show a lender.",
        "ការផ្លាស់ប្តូរនេះ បានលេចធ្លោជាងគេនៅក្នុងសេដ្ឋកិច្ចក្រៅប្រព័ន្ធ។ អ្នកលក់ដែលធ្លាប់បញ្ចប់ថ្ងៃដោយការរាប់ក្រដាសប្រាក់ ឥឡូវនេះបិទតូបជាមួយសមតុល្យឌីជីថល និងកំណត់ត្រារាល់ការលក់។ សម្រាប់ម្ចាស់អាជីវកម្មខ្នាតតូច កំណត់ត្រានោះគឺជាបដិវត្តន៍ស្ងាត់ស្ងៀមមួយ៖ ប្រវត្តិដែលពួកគេអាចបង្ហាញអ្នកផ្តល់ឥណទាន។",
      ),
      heading("Banking on your own terms", "ធ្វើធនាគារតាមរបៀបផ្ទាល់ខ្លួន"),
      para(
        "Mekong Trust Bank has built its digital offering around this reality — an app and agent network designed for the way Cambodians actually earn and spend. Features like instant peer transfers, bill payments and micro-savings accounts are built to work on modest smartphones and patchy connections.",
        "ធនាគារ មេគង្គ ទ្រីស្ត បានកសាងការផ្តល់ជូនឌីជីថលរបស់ខ្លួន ជុំវិញការពិតនេះ — កម្មវិធី និងបណ្តាញភ្នាក់ងារ ដែលរចនាសម្រាប់របៀបដែលប្រជាជនកម្ពុជាពិតជារកចំណូល និងចំណាយ។ មុខងារដូចជាការផ្ទេរប្រាក់ភ្លាមៗរវាងបុគ្គល ការទូទាត់វិក្កយបត្រ និងគណនីសន្សំខ្នាតតូច ត្រូវបានបង្កើតឡើងដើម្បីដំណើរការលើស្មាតហ្វូនសមរម្យ និងការតភ្ជាប់មិនទៀងទាត់។",
      ),
      para(
        "The result, the bank says, is a service measured by the number of people it includes — not the number of branches it opens. As Cambodia's digital economy policy takes shape, financial inclusion is no longer a slogan. It is a business model, and it runs on a smartphone.",
        "លទ្ធផល បើតាមធនាគារ គឺជាសេវាដែលវាស់វែងដោយចំនួនមនុស្សដែលវារួមបញ្ចូល — មិនមែនចំនួនសាខាដែលវាបើកនោះទេ។ នៅពេលគោលនយោបាយសេដ្ឋកិច្ចឌីជីថលរបស់កម្ពុជាកំពុងលេចចេញជារូបរាង ការរួមបញ្ចូលហិរញ្ញវត្ថុលែងជាពាក្យស្លោកទៀតហើយ។ វាជាគំរូអាជីវកម្ម ហើយវាដំណើរការលើស្មាតហ្វូន។",
      ),
    ],
  }),

  article({
    slug: "explore-cambodia-by-air-this-season",
    title: [
      "Five reasons to explore Cambodia by air this season",
      "ហេតុផលប្រាំយ៉ាង ដើម្បីធ្វើដំណើរកម្សាន្តកម្ពុជាតាមផ្លូវអាកាសក្នុងរដូវកាលនេះ",
    ],
    excerpt: [
      "From Siem Reap's temples to Koh Rong's beaches, new domestic routes are making the Kingdom's highlights a short flight apart.",
      "ពីប្រាសាទសៀមរាប រហូតដល់ឆ្នេរកោះរ៉ុង ខ្សែហោះហើរក្នុងស្រុកថ្មីៗ កំពុងធ្វើឱ្យទីកន្លែងលេចធ្លោរបស់ព្រះរាជាណាចក្រ នៅចម្ងាយហោះហើរដ៏ខ្លី។",
    ],
    category: "travel",
    author: "vicheka-ly",
    imageSeed: "explore-cambodia-air",
    imageAlt: [
      "An aircraft flying over green Cambodian countryside",
      "យន្តហោះកំពុងហោះហើរពីលើទេសភាពបៃតងរបស់កម្ពុជា",
    ],
    publishedAt: "2026-08-11T07:00:00+07:00",
    tags: ["travel", "tourism"],
    views: 24900,
    type: "sponsored",
    sponsoredBy: "khmer-sky-airways",
    content: [
      para(
        "Cambodia packs a remarkable amount of wonder into a small country — but getting between its highlights used to eat up whole days of a holiday. That is changing. New domestic routes are pulling the Kingdom's corners closer together.",
        "កម្ពុជា ផ្ទុកនូវភាពអស្ចារ្យយ៉ាងច្រើននៅក្នុងប្រទេសតូចមួយ — ប៉ុន្តែការធ្វើដំណើររវាងទីកន្លែងលេចធ្លោរបស់វា ធ្លាប់ស៊ីពេលពេញមួយថ្ងៃនៃវិស្សមកាល។ នោះកំពុងផ្លាស់ប្តូរ។ ខ្សែហោះហើរក្នុងស្រុកថ្មីៗ កំពុងទាញជ្រុងទាំងឡាយរបស់ព្រះរាជាណាចក្រឱ្យនៅជិតគ្នាជាងមុន។",
      ),
      heading("The short list", "បញ្ជីខ្លី"),
      bulletList(
        [
          "Angkor at dawn — reach Siem Reap from Phnom Penh in under an hour",
          "អង្គរនៅពេលព្រលឹម — ទៅដល់សៀមរាបពីភ្នំពេញក្នុងរយៈពេលក្រោមមួយម៉ោង",
        ],
        [
          "Koh Rong's beaches — fly to Sihanoukville, then a short boat ride",
          "ឆ្នេរកោះរ៉ុង — ហោះទៅព្រះសីហនុ បន្ទាប់មកជិះទូករយៈពេលខ្លី",
        ],
        [
          "Battambang's riverside charm and bamboo railway",
          "ភាពទាក់ទាញមាត់ទន្លេបាត់ដំបង និងរថភ្លើងឫស្សី",
        ],
        [
          "Mondulkiri's rolling hills and waterfalls",
          "ភ្នំរំកិល និងទឹកធ្លាក់នៃមណ្ឌលគិរី",
        ],
        [
          "Kratie's Irrawaddy dolphins — best reached on a weekend hop",
          "ផ្សោតទន្លេក្រចេះ — ងាយស្រួលទៅដល់នៅចុងសប្តាហ៍",
        ],
      ),
      para(
        "Khmer Sky Airways now links the Kingdom's key cities with daily flights, and early-morning and evening schedules are designed to hand travellers back their days. For families, the time saved is often the difference between one highlight and three.",
        "អាកាសចរណ៍ ខ្មែរ ស្កាយ ឥឡូវនេះតភ្ជាប់ទីក្រុងសំខាន់ៗរបស់ព្រះរាជាណាចក្រជាមួយជើងហោះហើរប្រចាំថ្ងៃ ហើយកាលវិភាគពេលព្រឹកព្រលឹម និងពេលល្ងាច ត្រូវបានរចនាដើម្បីប្រគល់ពេលវេលារបស់ពួកគេត្រឡប់ទៅអ្នកធ្វើដំណើរវិញ។ សម្រាប់គ្រួសារ ពេលវេលាដែលសន្សំបាន ច្រើនតែជាភាពខុសគ្នារវាងទីកន្លែងលេចធ្លោមួយ និងបី។",
      ),
    ],
  }),
];
