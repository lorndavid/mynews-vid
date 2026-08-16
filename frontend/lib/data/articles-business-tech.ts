import { article, heading, para, quote } from "./content";
import type { Article } from "../types";

/** Business section — 7 stories. */
export const businessArticles: Article[] = [
  article({
    slug: "garment-exports-grow-8-percent",
    title: [
      "Cambodia's garment exports grow 8% in the first half",
      "ការនាំចេញសម្លៀកបំពាក់កម្ពុជា កើនឡើង ៨% ក្នុងឆមាសទីមួយ",
    ],
    excerpt: [
      "Factory shipments reached their highest half-year level since 2019, driven by diversified orders from new buyers in Asia and the Middle East.",
      "ការដឹកជញ្ជូនពីរោងចក្រ ឈានដល់កម្រិតខ្ពស់បំផុតក្នុងឆមាសមួយ ចាប់តាំងពីឆ្នាំ ២០១៩ ដែលជំរុញដោយការបញ្ជាទិញចម្រុះពីអ្នកទិញថ្មីៗនៅអាស៊ី និងមជ្ឈិមបូព៌ា។",
    ],
    category: "economy",
    author: "rithy-vong",
    imageSeed: "garment-factory-exports",
    imageAlt: [
      "Workers sewing garments inside a bright factory floor",
      "កម្មករកំពុងដេរសម្លៀកបំពាក់នៅក្នុងរោងចក្រភ្លឺច្បាស់",
    ],
    publishedAt: "2026-08-14T08:15:00+07:00",
    updatedAt: "2026-08-15T08:40:00+07:00",
    tags: ["economy", "garments"],
    views: 68900,
    isFeatured: true,
    content: [
      para(
        "Cambodia's garment, footwear and travel-goods exports rose 8 percent in the first half of 2026, the strongest half-year performance since 2019, according to customs data released this week.",
        "ការនាំចេញសម្លៀកបំពាក់ ស្បែកជើង និងសម្ភារៈធ្វើដំណើររបស់កម្ពុជា បានកើនឡើង ៨ ភាគរយ ក្នុងឆមាសទីមួយនៃឆ្នាំ ២០២៦ ដែលជាលទ្ធផលខ្លាំងបំផុតក្នុងឆមាសមួយ ចាប់តាំងពីឆ្នាំ ២០១៩ នេះបើយោងតាមទិន្នន័យគយដែលបានចេញផ្សាយក្នុងសប្តាហ៍នេះ។",
      ),
      para(
        "Industry analysts say the growth reflects both a recovery in global demand and a deliberate diversification of buyers. Orders from Asian and Middle Eastern markets grew faster than traditional Western markets, reducing the sector's historic dependence on a small number of destinations.",
        "អ្នកវិភាគឧស្សាហកម្ម បានបញ្ជាក់ថា កំណើននេះឆ្លុះបញ្ចាំងទាំងការងើបឡើងវិញនៃតម្រូវការសកល និងការធ្វើពិពិធកម្មអ្នកទិញដោយចេតនា។ ការបញ្ជាទិញពីទីផ្សារអាស៊ី និងមជ្ឈិមបូព៌ា កើនឡើងលឿនជាងទីផ្សារលោកខាងលិចបែបប្រពៃណី ដែលកាត់បន្ថយការពឹងផ្អែកជាប្រវត្តិសាស្ត្ររបស់វិស័យនេះ លើទិសដៅមួយចំនួនតូច។",
      ),
      heading("Wages and productivity in focus", "ប្រាក់ឈ្នួល និងផលិតភាពក្នុងការផ្តោតអារម្មណ៍"),
      para(
        "Factory owners say the bigger test is productivity. With minimum wages rising steadily, mills are investing in automation and worker training to keep unit costs competitive against regional rivals.",
        "ម្ចាស់រោងចក្របានបញ្ជាក់ថា ការសាកល្បងធំជាងគឺផលិតភាព។ ជាមួយនឹងប្រាក់ឈ្នួលអប្បបរមាកើនឡើងជាលំដាប់ រោងចក្រកំពុងវិនិយោគលើស្វ័យប្រវត្តិកម្ម និងការបណ្តុះបណ្តាលកម្មករ ដើម្បីរក្សាថ្លៃដើមឯកតាឱ្យមានការប្រកួតប្រជែងជាមួយគូប្រជែងក្នុងតំបន់។",
      ),
      quote(
        "The orders are coming back. The question is whether we can fill them faster and better than our neighbours.",
        "ការបញ្ជាទិញកំពុងត្រឡប់មកវិញ។ សំណួរគឺថាតើយើងអាចបំពេញវាបានលឿន និងល្អជាងប្រទេសជិតខាងឬទេ។",
        "A factory general manager in Kandal province",
        "អ្នកគ្រប់គ្រងទូទៅរោងចក្រមួយនៅខេត្តកណ្តាល",
      ),
      para(
        "Labour unions welcomed the volume growth but repeated calls for higher minimum wages and better enforcement of working-hour rules, saying the sector's future depends on worker confidence as much as on orders.",
        "សហជីពកម្មករ បានស្វាគមន៍ចំពោះកំណើនបរិមាណ ប៉ុន្តែបានធ្វើម្តងទៀតនូវការអំពាវនាវឱ្យដំឡើងប្រាក់ឈ្នួលអប្បបរមាខ្ពស់ជាង និងការអនុវត្តច្បាប់ស្តីពីម៉ោងធ្វើការឱ្យបានល្អប្រសើរ ដោយបញ្ជាក់ថា អនាគតរបស់វិស័យនេះពឹងផ្អែកលើទំនុកចិត្តរបស់កម្មករ ដូចគ្នានឹងការបញ្ជាទិញដែរ។",
      ),
    ],
  }),

  article({
    slug: "phnom-penh-fintech-record-funding",
    title: [
      "Video: Phnom Penh fintech startups draw record venture funding",
      "វីដេអូ៖ ស្តារតាប់ហិរញ្ញវត្ថុភ្នំពេញ ទាក់ទាញការវិនិយោគកំណត់ត្រាថ្មី",
    ],
    excerpt: [
      "Cambodian fintech raised more in the first half of 2026 than in any full year before, as investors bet on a young, mobile-first market.",
      "វិស័យហិរញ្ញវត្ថុបច្ចេកវិទ្យាកម្ពុជា បានរៃអង្គាសប្រាក់បានច្រើនជាងឆ្នាំពេញណាមួយមុន ក្នុងឆមាសទីមួយនៃឆ្នាំ ២០២៦ នៅពេលវិនិយោគិការភ្នាល់លើទីផ្សារវ័យក្មេង ដែលប្រើទូរស័ព្ទជាចម្បង។",
    ],
    category: "startups",
    author: "bora-tep",
    imageSeed: "fintech-funding-phnom-penh",
    imageAlt: [
      "Young developers working in a Phnom Penh startup office",
      "អ្នកអភិវឌ្ឍន៍វ័យក្មេងកំពុងធ្វើការនៅក្នុងការិយាល័យស្តារតាប់មួយនៅភ្នំពេញ",
    ],
    publishedAt: "2026-08-14T16:30:00+07:00",
    tags: ["startups", "finance", "digital"],
    views: 45300,
    type: "video",
    videoDuration: "05:42",
    content: [
      para(
        "Cambodian fintech companies raised more venture funding in the first half of 2026 than in any previous full year, according to a new industry report — a sign that global investors are taking the Kingdom's digital economy seriously.",
        "ក្រុមហ៊ុនបច្ចេកវិទ្យាហិរញ្ញវត្ថុកម្ពុជា បានរៃអង្គាសមូលនិធិវិនិយោគបានច្រើនជាងឆ្នាំពេញណាមួយមុន ក្នុងឆមាសទីមួយនៃឆ្នាំ ២០២៦ នេះបើយោងតាមរបាយការណ៍ឧស្សាហកម្មថ្មីមួយ — ដែលជាសញ្ញាបង្ហាញថា វិនិយោគិការពិភពលោកកំពុងយកចិត្តទុកដាក់លើសេដ្ឋកិច្ចឌីជីថលរបស់ព្រះរាជាណាចក្រ។",
      ),
      para(
        "The report counts 23 deals totalling $87 million, led by mobile payments, credit-scoring and remittance platforms. Local investors participated in nearly half of the rounds, a marked change from previous years when foreign funds dominated.",
        "របាយការណ៍នេះ រាប់កិច្ចព្រមព្រៀងចំនួន ២៣ ដែលមានទឹកប្រាក់សរុប ៨៧ លានដុល្លារ ដឹកនាំដោយការទូទាត់តាមទូរស័ព្ទ ការវាយតម្លៃឥណទាន និងវេទិកាផ្ញើប្រាក់។ វិនិយោគិកាក្នុងស្រុកបានចូលរួមក្នុងជិតពាក់កណ្តាលនៃជុំវិនិយោគ ដែលជាការផ្លាស់ប្តូរគួរឱ្យកត់សម្គាល់ បើធៀបនឹងឆ្នាំមុនៗ ដែលមូលនិធិបរទេសគ្របដណ្តប់។",
      ),
      para(
        "Founders say the pitch has changed. Instead of promising to copy regional models, startups now show local traction: Khmer-language interfaces, integration with the national QR payment standard and distribution through traditional market networks.",
        "ស្ថាបនិកនានាបានបញ្ជាក់ថា រឿងដែលបង្ហាញដល់វិនិយោគិការបានផ្លាស់ប្តូរ។ ជំនួសឱ្យការសន្យាចម្លងគំរូក្នុងតំបន់ ស្តារតាប់ឥឡូវនេះបង្ហាញពីការទាក់ទាញក្នុងស្រុក៖ ចំណុចប្រទាក់ភាសាខ្មែរ ការរួមបញ្ចូលជាមួយស្តង់ដារទូទាត់ QR ជាតិ និងការចែកចាយតាមបណ្តាញផ្សារបែបប្រពៃណី។",
      ),
      para(
        "Analysts caution that funding rounds are only the first test. The next few years will show whether the region's newest fintech hub can convert capital into products Cambodians use every day.",
        "អ្នកវិភាគបានព្រមានថា ជុំវិនិយោគគ្រាន់តែជាការសាកល្បងដំបូងប៉ុណ្ណោះ។ ប៉ុន្មានឆ្នាំខាងមុខ នឹងបង្ហាញថាតើមជ្ឈមណ្ឌលហិរញ្ញវត្ថុបច្ចេកវិទ្យាថ្មីបំផុតរបស់តំបន់ អាចបំប្លែងដើមទុនទៅជាផលិតផលដែលប្រជាជនកម្ពុជាប្រើប្រាស់រាល់ថ្ងៃបានឬទេ។",
      ),
    ],
  }),

  article({
    slug: "digital-riel-border-pilot",
    title: [
      "Central bank pilots digital riel payments at border markets",
      "ធនាគារជាតិ សាកល្បងប្រព័ន្ធទូទាត់រៀលឌីជីថល នៅផ្សារព្រំដែន",
    ],
    excerpt: [
      "A three-month pilot will test cross-border riel settlement at two border towns, with the aim of making the riel a practical choice for everyday trade.",
      "ការសាកល្បងរយៈពេលបីខែ នឹងធ្វើតេស្តការទូទាត់រៀលឆ្លងដែន នៅទីប្រជុំជនព្រំដែនពីរ ក្នុងគោលបំណងធ្វើឱ្យរៀលក្លាយជាជម្រើសជាក់ស្តែងសម្រាប់ពាណិជ្ជកម្មប្រចាំថ្ងៃ។",
    ],
    category: "banking",
    author: "rithy-vong",
    imageSeed: "digital-riel-border",
    imageAlt: [
      "Shoppers at a border market using QR payment codes",
      "អ្នកដើរទិញឥវ៉ាន់នៅផ្សារព្រំដែនកំពុងប្រើកូដ QR សម្រាប់ទូទាត់",
    ],
    publishedAt: "2026-08-15T16:22:00+07:00",
    tags: ["banking", "digital"],
    views: 28700,
    content: [
      para(
        "The National Bank of Cambodia launched a three-month pilot on Friday to test digital riel settlement at border markets in two provinces, allowing merchants to accept riel payments from customers using linked mobile wallets.",
        "ធនាគារជាតិនៃកម្ពុជា បានដាក់ដំណើរការការសាកល្បងរយៈពេលបីខែកាលពីថ្ងៃសុក្រ ដើម្បីធ្វើតេស្តការទូទាត់រៀលឌីជីថល នៅផ្សារព្រំដែនក្នុងខេត្តចំនួនពីរ ដោយអនុញ្ញាតឱ្យអាជីវករទទួលការទូទាត់ជារៀលពីអតិថិជន តាមរយៈកាបូបទូរស័ព្ទដែលភ្ជាប់គ្នា។",
      ),
      para(
        "The pilot builds on the national QR standard and adds a settlement layer designed for cross-border trade, including automatic conversion for neighbouring currencies at transparent rates.",
        "ការសាកល្បងនេះ កសាងលើស្តង់ដារ QR ជាតិ និងបន្ថែមស្រទាប់ទូទាត់ដែលត្រូវបានរចនាសម្រាប់ពាណិជ្ជកម្មឆ្លងដែន រួមទាំងការបំប្លែងរូបិយប័ណ្ណដោយស្វ័យប្រវត្តិសម្រាប់រូបិយប័ណ្ណជិតខាង តាមអត្រាច្បាស់លាស់។",
      ),
      para(
        "Merchants in the pilot towns said they welcomed the option to settle in riel, though many expect to keep cash as backup during the test period. The central bank said results will be published before any nationwide expansion.",
        "អាជីវករនៅទីប្រជុំជនសាកល្បង បានបញ្ជាក់ថាពួកគេស្វាគមន៍ចំពោះជម្រើសទូទាត់ជារៀល ទោះបីជាមនុស្សជាច្រើនរំពឹងរក្សាសាច់ប្រាក់ជាការបម្រុងក្នុងអំឡុងពេលសាកល្បងក៏ដោយ។ ធនាគារជាតិបានបញ្ជាក់ថា លទ្ធផលនឹងត្រូវបោះពុម្ពផ្សាយ មុនពេលមានការពង្រីកទូទាំងប្រទេស។",
      ),
    ],
  }),

  article({
    slug: "rice-exports-eu-climb",
    title: [
      "Rice exports to EU markets climb after tariff adjustments",
      "ការនាំចេញស្រូវអង្ករទៅសហភាពអឺរ៉ុប កើនឡើងក្រោយការកែសម្រួលពន្ធ",
    ],
    excerpt: [
      "Shipments of premium jasmine rice to Europe rose by a quarter in the first half of the year, as mills shift toward higher-margin varieties.",
      "ការដឹកជញ្ជូនស្រូវអង្ករម្ល៉េះក្រអូបកម្រិតខ្ពស់ទៅអឺរ៉ុប បានកើនឡើងមួយភាគបួនក្នុងឆមាសទីមួយនៃឆ្នាំនេះ នៅពេលរោងម៉ាស៊ីនកិនស្រូវកំពុងងាកទៅរកពូជដែលមានប្រាក់ចំណេញខ្ពស់។",
    ],
    category: "markets",
    author: "rithy-vong",
    imageSeed: "rice-exports-eu",
    imageAlt: [
      "Workers loading sacks of milled rice at a warehouse",
      "កម្មករកំពុងផ្ទុកបាវអង្ករកិនរួចនៅឃ្លាំងមួយ",
    ],
    publishedAt: "2026-08-09T10:20:00+07:00",
    tags: ["rice", "economy"],
    views: 33400,
    content: [
      para(
        "Cambodian rice exports to European Union markets rose by roughly a quarter in the first half of 2026, according to industry data, as mills shifted production toward premium jasmine varieties in response to adjusted tariff arrangements.",
        "ការនាំចេញស្រូវអង្ករកម្ពុជាទៅកាន់ទីផ្សារសហភាពអឺរ៉ុប បានកើនឡើងប្រហែលមួយភាគបួនក្នុងឆមាសទីមួយនៃឆ្នាំ ២០២៦ នេះបើយោងតាមទិន្នន័យឧស្សាហកម្ម នៅពេលរោងម៉ាស៊ីនកិនស្រូវកំពុងបង្វែរការផលិតទៅរកពូជម្ល៉េះក្រអូបកម្រិតខ្ពស់ ឆ្លើយតបនឹងការរៀបចំពន្ធដែលបានកែសម្រួល។",
      ),
      para(
        "Exporters say the shift has improved average unit prices, offsetting lower shipment volumes of standard rice. Farmer groups reported stronger farm-gate prices for jasmine paddy, with demand from mills steady through the harvest.",
        "អ្នកនាំចេញបានបញ្ជាក់ថា ការបង្វែរនេះបានធ្វើឱ្យតម្លៃឯកតាជាមធ្យមប្រសើរឡើង ដោយទូទាត់សងបរិមាណដឹកជញ្ជូនទាបជាងនៃអង្ករស្តង់ដារ។ ក្រុមកសិករបានរាយការណ៍ពីតម្លៃស្រូវម្ល៉េះក្រអូបនៅច្រកលក់ខ្លាំងជាង ជាមួយតម្រូវការពីរោងម៉ាស៊ីនថេរពេញមួយរដូវប្រមូលផល។",
      ),
      para(
        "The sector's next challenge is logistics: exporters want cheaper container rates and faster port clearance to compete with regional suppliers on delivery time, not just price.",
        "បញ្ហាប្រឈមបន្ទាប់របស់វិស័យនេះគឺភស្តុភារ៖ អ្នកនាំចេញចង់បានអត្រាកុងតឺន័រថោកជាង និងការដោះស្រាយនៅកំពង់ផែលឿនជាង ដើម្បីប្រកួតប្រជែងជាមួយអ្នកផ្គត់ផ្គង់ក្នុងតំបន់ លើពេលវេលាដឹកជញ្ជូន មិនមែនត្រឹមតែតម្លៃនោះទេ។",
      ),
    ],
  }),

  article({
    slug: "local-coffee-chain-mekong-expansion",
    title: [
      "Local coffee chain expands across the Mekong region",
      "ខ្សែច្រវាក់កាហ្វេក្នុងស្រុក ពង្រីកអាជីវកម្មទូទាំងតំបន់មេគង្គ",
    ],
    excerpt: [
      "A Cambodian-founded roastery chain will open its first stores in Laos and Vietnam this year, exporting a Phnom Penh coffee-house culture built on local beans.",
      "ខ្សែច្រវាក់ហាងកាហ្វេអាំងដែលបង្កើតឡើងដោយជនជាតិខ្មែរ នឹងបើកហាងដំបូងរបស់ខ្លួននៅឡាវ និងវៀតណាមនៅឆ្នាំនេះ ដោយនាំចេញវប្បធម៌ហាងកាហ្វេភ្នំពេញ ដែលកសាងលើសណ្តែកកាហ្វេក្នុងស្រុក។",
    ],
    category: "companies",
    author: "rithy-vong",
    imageSeed: "coffee-chain-mekong",
    imageAlt: [
      "A barista pouring latte art at a modern coffee shop",
      "អ្នកធ្វើកាហ្វេកំពុងចាក់សិល្បៈឡាតេនៅហាងកាហ្វេទំនើបមួយ",
    ],
    publishedAt: "2026-08-08T13:10:00+07:00",
    tags: ["food", "economy"],
    views: 19600,
    content: [
      para(
        "A Cambodian-founded coffee chain is taking its Phnom Penh formula across borders, announcing this week that it will open its first stores in Laos and Vietnam before the end of the year.",
        "ខ្សែច្រវាក់កាហ្វេដែលបង្កើតឡើងដោយជនជាតិខ្មែរ កំពុងនាំយករូបមន្តភ្នំពេញរបស់ខ្លួនឆ្លងព្រំដែន ដោយប្រកាសក្នុងសប្តាហ៍នេះថា នឹងបើកហាងដំបូងរបស់ខ្លួននៅឡាវ និងវៀតណាម មុនដំណាច់ឆ្នាំនេះ។",
      ),
      para(
        "The chain, which started as a single roastery near Phnom Penh's central market, now operates 40 stores across Cambodia. Its model pairs affordable pricing with beans sourced from Mondulkiri and Ratanakiri highlands.",
        "ខ្សែច្រវាក់នេះ ដែលបានចាប់ផ្តើមជាហាងអាំងកាហ្វេតែមួយក្បែរផ្សារធំភ្នំពេញ ឥឡូវនេះដំណើរការហាងចំនួន ៤០ នៅទូទាំងប្រទេសកម្ពុជា។ គំរូរបស់វា ផ្សំតម្លៃសមរម្យជាមួយសណ្តែកកាហ្វេដែលផ្គត់ផ្គង់ពីតំបន់ខ្ពង់រាបមណ្ឌលគិរី និងរតនគិរី។",
      ),
      para(
        "Founders said the regional push is a test of whether Cambodian consumer brands can travel. Early feedback from franchise partners in Vientiane and Ho Chi Minh City, they said, has been encouraging.",
        "ស្ថាបនិកបានបញ្ជាក់ថា ការពង្រីកទៅតំបន់នេះ គឺជាការសាកល្បងថាតើម៉ាកអ្នកប្រើប្រាស់កម្ពុជាអាចធ្វើដំណើរទៅបរទេសបានឬទេ។ ការឆ្លើយតបដំបូងពីដៃគូសិទ្ធិផ្តាច់មុខនៅវៀនចៀន និងទីក្រុងហូជីមិញ គឺមានភាពលើកទឹកចិត្ត នេះបើយោងតាមពួកគេ។",
      ),
    ],
  }),

  article({
    slug: "microfinance-responsible-lending-rules",
    title: [
      "Microfinance sector adopts new responsible-lending rules",
      "វិស័យមីក្រូហិរញ្ញវត្ថុ អនុម័តច្បាប់ឥណទានប្រកបដោយទំនួលខុសត្រូវ",
    ],
    excerpt: [
      "Lenders will cap repayment burdens and require clearer contract disclosure, in a self-regulatory push designed to restore borrower trust.",
      "អ្នកផ្តល់ឥណទាននឹងកំណត់បន្ទុកសងបំណុល និងតម្រូវឱ្យមានការបង្ហាញកិច្ចសន្យាឱ្យកាន់តែច្បាស់លាស់ ក្នុងការជំរុញដោយការគ្រប់គ្រងខ្លួនឯង ដែលរចនាឡើងដើម្បីស្តារទំនុកចិត្តអ្នកខ្ចីឡើងវិញ។",
    ],
    category: "finance",
    author: "rithy-vong",
    imageSeed: "microfinance-rules",
    imageAlt: [
      "A loan officer meeting with a borrower at a market stall",
      "មន្ត្រីឥណទានកំពុងជួបជាមួយអ្នកខ្ចីនៅតូបផ្សារមួយ",
    ],
    publishedAt: "2026-08-04T09:00:00+07:00",
    tags: ["finance", "banking"],
    views: 22100,
    content: [
      para(
        "Cambodia's microfinance institutions adopted a new set of responsible-lending rules this week, capping the share of income that can be committed to repayments and requiring plain-language contract summaries for borrowers.",
        "ស្ថាប័នមីក្រូហិរញ្ញវត្ថុរបស់កម្ពុជា បានអនុម័តច្បាប់ឥណទានប្រកបដោយទំនួលខុសត្រូវឈុតថ្មីក្នុងសប្តាហ៍នេះ ដោយកំណត់ចំណែកនៃប្រាក់ចំណូលដែលអាចប្រើសម្រាប់សងបំណុល និងតម្រូវឱ្យមានសេចក្តីសង្ខេបកិច្ចសន្យាជាភាសាងាយយល់សម្រាប់អ្នកខ្ចី។",
      ),
      para(
        "The rules, agreed by the industry association and to be phased in over 18 months, also require lenders to verify household income independently rather than relying on borrower declarations.",
        "ច្បាប់ទាំងនេះ ដែលបានឯកភាពដោយសមាគមឧស្សាហកម្ម ហើយនឹងត្រូវអនុវត្តជាដំណាក់កាលក្នុងរយៈពេល ១៨ ខែ ក៏តម្រូវឱ្យអ្នកផ្តល់ឥណទានផ្ទៀងផ្ទាត់ប្រាក់ចំណូលគ្រួសារដោយឯករាជ្យ ជំនួសឱ្យការពឹងផ្អែកលើការប្រកាសរបស់អ្នកខ្ចីតែម្នាក់ឯង។",
      ),
      para(
        "Consumer groups called the move overdue but workable, and urged the regulator to back it with supervision. Industry leaders acknowledged the sector's reputation was at stake and said the rules were a floor, not a ceiling.",
        "ក្រុមអ្នកប្រើប្រាស់បានហៅវិធានការនេះថាយឺតពេល ប៉ុន្តែអាចដំណើរការបាន ហើយបានជំរុញឱ្យអាជ្ញាធរនិយតកម្មគាំទ្រវាជាមួយការត្រួតពិនិត្យ។ អ្នកដឹកនាំឧស្សាហកម្មបានទទួលស្គាល់ថា កេរ្តិ៍ឈ្មោះរបស់វិស័យនេះកំពុងរងការគំរាមកំហែង ហើយបានបញ្ជាក់ថាច្បាប់ទាំងនេះជាកម្រិតអប្បបរមា មិនមែនជាកម្រិតកំណត់នោះទេ។",
      ),
    ],
  }),

  article({
    slug: "asean-trade-forum-phnom-penh",
    title: [
      "Cambodia hosts ASEAN trade forum as regional ties deepen",
      "កម្ពុជា រៀបចំវេទិកាពាណិជ្ជកម្មអាស៊ាន ខណៈទំនាក់ទំនងក្នុងតំបន់កាន់តែស៊ីជម្រៅ",
    ],
    excerpt: [
      "More than 600 delegates gathered in Phnom Penh to discuss supply chains, green trade and the region's digital corridor.",
      "ប្រតិភូជាង ៦០០ នាក់ បានប្រមូលផ្តុំនៅភ្នំពេញ ដើម្បីពិភាក្សាអំពីខ្សែសង្វាក់ផ្គត់ផ្គង់ ពាណិជ្ជកម្មបៃតង និងច្រករបៀងឌីជីថលរបស់តំបន់។",
    ],
    category: "economy",
    author: "rithy-vong",
    imageSeed: "asean-trade-forum",
    imageAlt: [
      "Delegates in a conference hall with ASEAN flags",
      "ប្រតិភូក្នុងសាលសន្និសីទដែលមានទង់ជាតិអាស៊ាន",
    ],
    publishedAt: "2026-08-06T11:30:00+07:00",
    tags: ["asean", "economy"],
    views: 17200,
    content: [
      para(
        "More than 600 business and government delegates gathered in Phnom Penh this week for the annual ASEAN Trade Forum, the largest regional business meeting hosted by Cambodia in years.",
        "ប្រតិភូធុរកិច្ច និងរដ្ឋាភិបាលជាង ៦០០ នាក់ បានប្រមូលផ្តុំនៅភ្នំពេញក្នុងសប្តាហ៍នេះ សម្រាប់វេទិកាពាណិជ្ជកម្មអាស៊ានប្រចាំឆ្នាំ ដែលជាកិច្ចប្រជុំធុរកិច្ចក្នុងតំបន់ធំបំផុតដែលកម្ពុជាធ្លាប់រៀបចំក្នុងរយៈពេលជាច្រើនឆ្នាំ។",
      ),
      para(
        "This year's agenda centred on three themes: rebuilding resilient supply chains, expanding green-trade certification, and advancing the region's digital corridor — a framework for interoperable payments and data flows across ASEAN.",
        "របៀបវារៈឆ្នាំនេះ ផ្តោតលើប្រធានបទចំនួនបី៖ ការកសាងខ្សែសង្វាក់ផ្គត់ផ្គង់ដែលធន់ ការពង្រីកការបញ្ជាក់ពាណិជ្ជកម្មបៃតង និងការជំរុញច្រករបៀងឌីជីថលរបស់តំបន់ — ក្របខ័ណ្ឌសម្រាប់ការទូទាត់ និងលំហូរទិន្នន័យដែលអាចដំណើរការគ្នាបានទូទាំងអាស៊ាន។",
      ),
      para(
        "Local firms used the forum to pitch Cambodian products — from cashews and pepper to software services — to regional buyers. Organisers said memorandums of understanding signed on the sidelines could be worth hundreds of millions of dollars in trade over three years.",
        "ក្រុមហ៊ុនក្នុងស្រុកបានប្រើប្រាស់វេទិកានេះ ដើម្បីណែនាំផលិតផលកម្ពុជា — ពីស្វាយចន្ទី និងម្រេច រហូតដល់សេវាកម្មសូហ្វវែរ — ដល់អ្នកទិញក្នុងតំបន់។ អ្នករៀបចំបានបញ្ជាក់ថា អនុស្សរណៈយោគយល់គ្នាដែលបានចុះនៅរឹមវេទិកា អាចមានតម្លៃរាប់រយលានដុល្លារនៃពាណិជ្ជកម្មក្នុងរយៈពេលបីឆ្នាំ។",
      ),
    ],
  }),
];

/** Technology section — 6 stories. */
export const technologyArticles: Article[] = [
  article({
    slug: "national-ai-strategy-launched",
    title: [
      "Cambodia launches national AI strategy with university partners",
      "កម្ពុជា បើកដំណើរការយុទ្ធសាស្ត្រ AI ជាតិ ជាមួយដៃគូសាកលវិទ្យាល័យ",
    ],
    excerpt: [
      "The strategy pairs ethics guidelines with a $20 million research fund, aiming to make Cambodia a builder — not just a user — of AI tools.",
      "យុទ្ធសាស្ត្រនេះ ផ្សំគោលការណ៍ណែនាំសីលធម៌ជាមួយមូលនិធិស្រាវជ្រាវ ២០ លានដុល្លារ ក្នុងគោលបំណងធ្វើឱ្យកម្ពុជាក្លាយជាអ្នកបង្កើត — មិនមែនត្រឹមតែអ្នកប្រើប្រាស់ — ឧបករណ៍ AI នោះទេ។",
    ],
    category: "ai",
    author: "sreypov-kim",
    imageSeed: "ai-strategy-cambodia",
    imageAlt: [
      "Researchers working with AI models on screens in a university lab",
      "អ្នកស្រាវជ្រាវកំពុងធ្វើការជាមួយម៉ូដែល AI លើអេក្រង់ក្នុងមន្ទីរពិសោធន៍សាកលវិទ្យាល័យ",
    ],
    publishedAt: "2026-08-14T10:45:00+07:00",
    updatedAt: "2026-08-15T09:30:00+07:00",
    tags: ["ai", "education", "technology"],
    views: 59100,
    isFeatured: true,
    content: [
      para(
        "The government launched a national artificial intelligence strategy on Friday, pairing a $20 million research fund with ethics guidelines, and positioning universities as the engine of the country's AI ambitions.",
        "រាជរដ្ឋាភិបាល បានបើកដំណើរការយុទ្ធសាស្ត្របញ្ញាសិប្បនិម្មិតជាតិកាលពីថ្ងៃសុក្រ ដោយផ្សំមូលនិធិស្រាវជ្រាវ ២០ លានដុល្លារ ជាមួយគោលការណ៍ណែនាំសីលធម៌ និងដាក់សាកលវិទ្យាល័យជាម៉ាស៊ីនជំរុញមហិច្ឆតា AI របស់ប្រទេស។",
      ),
      para(
        "The strategy identifies six priority areas, led by Khmer-language AI — speech recognition, translation and content tools that work for the country's 17 million speakers — along with agriculture, health, education and public services.",
        "យុទ្ធសាស្ត្រនេះ កំណត់វិស័យអាទិភាពចំនួនប្រាំមួយ ដែលដឹកនាំដោយ AI ភាសាខ្មែរ — ការស្គាល់សំឡេង ការបកប្រែ និងឧបករណ៍ខ្លឹមសារ ដែលដំណើរការសម្រាប់អ្នកនិយាយភាសាខ្មែរជាង ១៧ លាននាក់ — រួមជាមួយកសិកម្ម សុខាភិបាល ការអប់រំ និងសេវាសាធារណៈ។",
      ),
      heading("Research first, products second", "ស្រាវជ្រាវជាមុន ផលិតផលបន្ទាប់"),
      para(
        "University partners will run the flagship research programme, with grants open to faculty and graduate students. Industry participants will join through a matching-fund scheme designed to push promising models toward real products.",
        "ដៃគូសាកលវិទ្យាល័យនឹងដំណើរការកម្មវិធីស្រាវជ្រាវសំខាន់ ដោយមូលនិធិបើកសម្រាប់សាស្ត្រាចារ្យ និងនិស្សិតក្រោយឧត្តមសិក្សា។ អ្នកចូលរួមឧស្សាហកម្មនឹងចូលរួមតាមរយៈគម្រោងមូលនិធិផ្គូផ្គង ដែលរចនាឡើងដើម្បីជំរុញម៉ូដែលដែលមានសក្តានុពលឱ្យក្លាយជាផលិតផលពិតប្រាកដ។",
      ),
      quote(
        "AI built by someone else will always serve someone else's language and priorities first. We are building our own.",
        "AI ដែលបង្កើតដោយអ្នកដទៃ តែងតែបម្រើភាសា និងអាទិភាពរបស់អ្នកដទៃមុនគេ។ យើងកំពុងកសាងរបស់យើងផ្ទាល់។",
        "A lead researcher at a Phnom Penh university",
        "អ្នកស្រាវជ្រាវឈានមុខម្នាក់នៃសាកលវិទ្យាល័យក្នុងភ្នំពេញ",
      ),
      para(
        "Civil society groups said the strategy's transparency provisions — including public registries of government AI deployments — will matter as much as the fund. The first grant cycle opens in January.",
        "ក្រុមសង្គមស៊ីវិលបានបញ្ជាក់ថា បទប្បញ្ញត្តិតម្លាភាពរបស់យុទ្ធសាស្ត្រ — រួមទាំងបញ្ជីផ្សព្វផ្សាយជាសាធារណៈនៃការដាក់ឱ្យប្រើ AI របស់រដ្ឋាភិបាល — នឹងសំខាន់ដូចមូលនិធិដែរ។ វដ្តមូលនិធិដំបូងនឹងបើកនៅខែមករា។",
      ),
    ],
  }),

  article({
    slug: "khmer-ai-speech-recognition",
    title: [
      "Khmer-language AI models pass milestone in speech recognition",
      "ម៉ូដែល AI ភាសាខ្មែរ ឆ្លងផុតព្រឹត្តិការណ៍សំខាន់ក្នុងការស្គាល់សំឡេង",
    ],
    excerpt: [
      "A coalition of local researchers reports word-error rates below 10 percent for broadcast Khmer, a threshold that makes voice interfaces practical for the first time.",
      "ក្រុមអ្នកស្រាវជ្រាវក្នុងស្រុករាយការណ៍ថា អត្រាកំហុសពាក្យទាបជាង ១០ ភាគរយ សម្រាប់ភាសាខ្មែរក្នុងការផ្សាយ ដែលជាកម្រិតធ្វើឱ្យចំណុចប្រទាក់សំឡេងអាចប្រើជាក់ស្តែងបានជាលើកដំបូង។",
    ],
    category: "ai",
    author: "sreypov-kim",
    imageSeed: "khmer-ai-speech",
    imageAlt: [
      "A screen showing Khmer speech-to-text output with waveforms",
      "អេក្រង់បង្ហាញអត្ថបទពីសំឡេងភាសាខ្មែរ ជាមួយរលកសំឡេង",
    ],
    publishedAt: "2026-08-15T15:10:00+07:00",
    tags: ["ai", "technology"],
    views: 41100,
    isEditorsPick: true,
    content: [
      para(
        "A coalition of Cambodian researchers and engineers has pushed Khmer speech recognition past a practical milestone, reporting word-error rates below 10 percent on broadcast audio — the level at which voice interfaces become usable in the real world.",
        "ក្រុមអ្នកស្រាវជ្រាវ និងវិស្វករកម្ពុជា បានរុញការស្គាល់សំឡេងភាសាខ្មែរឆ្លងផុតព្រឹត្តិការណ៍ជាក់ស្តែងមួយ ដោយរាយការណ៍អត្រាកំហុសពាក្យទាបជាង ១០ ភាគរយ លើសំឡេងផ្សាយ — ជាកម្រិតដែលចំណុចប្រទាក់សំឡេងអាចប្រើបានក្នុងពិភពពិត។",
      ),
      para(
        "The breakthrough rests on an unusual asset: a large, openly licensed corpus of Khmer broadcast audio assembled with the help of public broadcasters, then cleaned and transcribed by volunteers across the country.",
        "របកគំហើញនេះ ពឹងផ្អែកលើទ្រព្យសម្បត្តិមិនធម្មតាមួយ៖ បណ្តុំសំឡេងផ្សាយភាសាខ្មែរធំមួយ ដែលមានអាជ្ញាប័ណ្ណបើកចំហ ប្រមូលផ្តុំដោយជំនួយពីអ្នកផ្សាយសាធារណៈ បន្ទាប់មកសម្អាត និងសរសេរអត្ថបទដោយអ្នកស្ម័គ្រចិត្តនៅទូទាំងប្រទេស។",
      ),
      para(
        "The models are being integrated into a dictation tool aimed at court reporters, journalists and students, with a consumer voice assistant planned next year. The team says it will publish the corpus openly to accelerate research everywhere.",
        "ម៉ូដែលទាំងនេះ កំពុងត្រូវបានបញ្ចូលទៅក្នុងឧបករណ៍សរសេរតាមអាន ដែលកំណត់គោលដៅអ្នកកត់ត្រាសវនាការ អ្នកសារព័ត៌មាន និងនិស្សិត ដោយគ្រោងធ្វើជំនួយការសំឡេងសម្រាប់អ្នកប្រើប្រាស់នៅឆ្នាំក្រោយ។ ក្រុមការងារបានបញ្ជាក់ថា នឹងបោះពុម្ពផ្សាយបណ្តុំទិន្នន័យជាសាធារណៈ ដើម្បីពន្លឿនការស្រាវជ្រាវនៅគ្រប់ទីកន្លែង។",
      ),
    ],
  }),

  article({
    slug: "smartphone-local-assembly",
    title: [
      "Smartphone prices ease as local assembly ramps up",
      "តម្លៃស្មាតហ្វូន ធូរស្រាលនៅពេលការផ្គុំក្នុងស្រុកកើនឡើង",
    ],
    excerpt: [
      "Two plants now assemble budget phones for the domestic market, and import duties on components have been cut, shaving 10–15% off entry-level prices.",
      "រោងចក្រពីរបច្ចុប្បន្នកំពុងផ្គុំទូរស័ព្ទតម្លៃសមរម្យសម្រាប់ទីផ្សារក្នុងស្រុក ហើយពន្ធនាំចូលលើគ្រឿងបន្លាស់ត្រូវបានកាត់បន្ថយ ដែលធ្វើឱ្យតម្លៃកម្រិតចូលថោកជាង ១០–១៥ ភាគរយ។",
    ],
    category: "gadgets",
    author: "sreypov-kim",
    imageSeed: "smartphone-assembly",
    imageAlt: [
      "Workers assembling smartphones on a production line",
      "កម្មករកំពុងផ្គុំស្មាតហ្វូននៅលើខ្សែផលិតកម្ម",
    ],
    publishedAt: "2026-08-15T17:00:00+07:00",
    tags: ["technology", "digital"],
    views: 19800,
    content: [
      para(
        "Entry-level smartphone prices in Cambodia have fallen by 10 to 15 percent over the past year, as two local assembly plants ramp up production and the government cuts import duties on components.",
        "តម្លៃស្មាតហ្វូនកម្រិតចូលនៅកម្ពុជា បានធ្លាក់ចុះពី ១០ ទៅ ១៥ ភាគរយ ក្នុងរយៈពេលមួយឆ្នាំកន្លងមក នៅពេលរោងចក្រផ្គុំក្នុងស្រុកពីរកំពុងបង្កើនការផលិត ហើយរដ្ឋាភិបាលកាត់បន្ថយពន្ធនាំចូលលើគ្រឿងបន្លាស់។",
      ),
      para(
        "Retailers say the change is real but uneven: the deepest discounts are on models priced under $150, while mid-range phones have barely moved. Analysts estimate the local plants now cover roughly a fifth of the budget segment.",
        "អ្នកលក់រាយបានបញ្ជាក់ថា ការផ្លាស់ប្តូរនេះពិតប្រាកដ ប៉ុន្តែមិនស្មើគ្នា៖ ការបញ្ចុះតម្លៃជ្រៅបំផុតគឺលើម៉ូដែលដែលមានតម្លៃក្រោម ១៥០ ដុល្លារ ខណៈទូរស័ព្ទកម្រិតកណ្តាលស្ទើរតែមិនប្រែប្រួល។ អ្នកវិភាគប៉ាន់ស្មានថា រោងចក្រក្នុងស្រុកបច្ចុប្បន្នគ្របដណ្តប់ប្រហែលមួយភាគប្រាំនៃផ្នែកទីផ្សារតម្លៃសមរម្យ។",
      ),
      para(
        "The broader goal, officials say, is a domestic supply chain that can eventually export. Industry observers note that assembly is only the first step — batteries, displays and chips remain imported for now.",
        "គោលដៅទូលំទូលាយជាងនេះ បើយោងតាមមន្ត្រី គឺខ្សែសង្វាក់ផ្គត់ផ្គង់ក្នុងស្រុកដែលទីបំផុតអាចនាំចេញបាន។ អ្នកសង្កេតការណ៍ឧស្សាហកម្មបានកត់សម្គាល់ថា ការផ្គុំគ្រាន់តែជាជំហានដំបូងប៉ុណ្ណោះ — អាគុយ អេក្រង់ និងបន្ទះសៀគ្វី នៅតែនាំចូលសម្រាប់ពេលនេះ។",
      ),
    ],
  }),

  article({
    slug: "ecommerce-khmer-new-year-record",
    title: [
      "E-commerce platforms report record Khmer New Year sales",
      "វេទិកាពាណិជ្ជកម្មអេឡិចត្រូនិក រាយការណ៍ការលក់កំណត់ត្រាថ្មីនៅឆ្នាំថ្មី",
    ],
    excerpt: [
      "Online orders over the holiday week grew 65 percent year on year, with groceries and gifts leading a shopping pattern that has shifted decisively to mobile.",
      "ការបញ្ជាទិញតាមអ៊ីនធឺណិតក្នុងសប្តាហ៍ឈប់សម្រាក បានកើនឡើង ៦៥ ភាគរយបើធៀបនឹងឆ្នាំមុន ដោយគ្រឿងទេស និងអំណោយដឹកនាំទម្រង់នៃការទិញទំនិញ ដែលបានប្តូរទៅទូរស័ព្ទយ៉ាងដាច់ខាត។",
    ],
    category: "digital",
    author: "sreypov-kim",
    imageSeed: "ecommerce-khmer-new-year",
    imageAlt: [
      "A delivery rider with packages in front of a Phnom Penh shop",
      "អ្នករត់ដឹកជញ្ជូនដែលមានកញ្ចប់ទំនិញនៅមុខហាងមួយក្នុងភ្នំពេញ",
    ],
    publishedAt: "2026-08-14T14:05:00+07:00",
    tags: ["digital", "economy"],
    views: 52300,
    content: [
      para(
        "E-commerce platforms in Cambodia reported their strongest Khmer New Year sales on record this year, with online orders during the holiday week up 65 percent compared with the same period last year.",
        "វេទិកាពាណិជ្ជកម្មអេឡិចត្រូនិកនៅកម្ពុជា បានរាយការណ៍ពីការលក់ដ៏ខ្លាំងក្លាបំផុតក្នុងពិធីបុណ្យចូលឆ្នាំថ្មីឆ្នាំនេះ ដោយការបញ្ជាទិញតាមអ៊ីនធឺណិតក្នុងសប្តាហ៍ឈប់សម្រាក កើនឡើង ៦៥ ភាគរយ បើធៀបនឹងរយៈពេលដូចគ្នាកាលពីឆ្នាំមុន។",
      ),
      para(
        "Groceries and gifts led the surge, as families ordered ahead for family gatherings and temple visits. Platforms said delivery capacity was the main constraint, with hundreds of riders hired for the peak week.",
        "គ្រឿងទេស និងអំណោយ ដឹកនាំការកើនឡើងនេះ នៅពេលគ្រួសារនានាបញ្ជាទិញជាមុនសម្រាប់ការជួបជុំ និងការទៅវត្ត។ វេទិកាបានបញ្ជាក់ថា សមត្ថភាពដឹកជញ្ជូនគឺជាឧបសគ្គចម្បង ដោយបានជួលអ្នករត់ដឹកជញ្ជូនរាប់រយនាក់សម្រាប់សប្តាហ៍កំពូលនេះ។",
      ),
      para(
        "Analysts see the numbers as confirmation that e-commerce has crossed into the mainstream. The next battleground, they say, is rural delivery — where costs remain high and trust is still being built.",
        "អ្នកវិភាគបានចាត់ទុកតួលេខទាំងនេះថា ជាការបញ្ជាក់ថាពាណិជ្ជកម្មអេឡិចត្រូនិកបានឈានចូលដល់ទស្សនិកជនមេស្ទ្រីម។ សមរភូមិបន្ទាប់ យោងតាមពួកគេ គឺការដឹកជញ្ជូនតាមជនបទ — ដែលថ្លៃដើមនៅខ្ពស់ ហើយទំនុកចិត្តកំពុងត្រូវបានកសាង។",
      ),
    ],
  }),

  article({
    slug: "cybercrime-reports-double",
    title: [
      "Cybercrime reports double; officials urge digital caution",
      "របាយការណ៍ឧក្រិដ្ឋកម្មតាមអ៊ីនធឺណិត កើនឡើងទ្វេដង; មន្ត្រីជំរុញឱ្យប្រុងប្រយ័ត្នលើឌីជីថល",
    ],
    excerpt: [
      "Investment scams and phishing topped the list of complaints filed in the first half of the year, as the police cyber unit expands into the provinces.",
      "ការបោកប្រាស់វិនិយោគ និងការឆបោកលួចព័ត៌មាន (phishing) ជាប់ចំណាត់ថ្នាក់កំពូលនៃពាក្យបណ្តឹងដែលបានដាក់ក្នុងឆមាសទីមួយនៃឆ្នាំនេះ ខណៈអង្គភាពសន្តិសុខស៊ីប៊ែររបស់ប៉ូលិសកំពុងពង្រីកទៅតាមខេត្ត។",
    ],
    category: "cybersecurity",
    author: "sreypov-kim",
    imageSeed: "cybercrime-reports",
    imageAlt: [
      "A person using a laptop with a padlock symbol on screen",
      "មនុស្សម្នាក់កំពុងប្រើកុំព្យូទ័រយួរដៃដែលមាននិមិត្តសញ្ញាសោនៅលើអេក្រង់",
    ],
    publishedAt: "2026-08-15T18:02:00+07:00",
    tags: ["digital", "technology"],
    views: 34800,
    content: [
      para(
        "Reported cybercrime in Cambodia more than doubled in the first half of 2026, according to police data, with investment scams and phishing leading the complaints — a warning sign as digital payments expand.",
        "ឧក្រិដ្ឋកម្មតាមអ៊ីនធឺណិតដែលបានរាយការណ៍នៅកម្ពុជា បានកើនឡើងច្រើនជាងទ្វេដងក្នុងឆមាសទីមួយនៃឆ្នាំ ២០២៦ នេះបើយោងតាមទិន្នន័យប៉ូលិស ដោយការបោកប្រាស់វិនិយោគ និងការឆបោកលួចព័ត៌មានដឹកនាំពាក្យបណ្តឹង — ដែលជាសញ្ញាព្រមាន នៅពេលការទូទាត់ឌីជីថលកំពុងពង្រីក។",
      ),
      para(
        "The police cybercrime unit, which now has teams in 12 provinces, said most reported losses came from social-media investment schemes promising unrealistic returns. It urged users to verify licensed platforms and to never share one-time passwords.",
        "អង្គភាពសន្តិសុខស៊ីប៊ែររបស់ប៉ូលិស ដែលបច្ចុប្បន្នមានក្រុមការងារនៅក្នុងខេត្តចំនួន ១២ បានបញ្ជាក់ថា ការខាតបង់ភាគច្រើនដែលបានរាយការណ៍ កើតចេញពីគម្រោងវិនិយោគតាមប្រព័ន្ធផ្សព្វផ្សាយសង្គម ដែលសន្យាផ្តល់ប្រាក់ចំណេញមិនប្រាកដនិយម។ វាបានជំរុញឱ្យអ្នកប្រើប្រាស់ផ្ទៀងផ្ទាត់វេទិកាដែលមានអាជ្ញាប័ណ្ណ ហើយកុំចែករំលែកលេខកូដសម្ងាត់ម្តងៗ។",
      ),
      para(
        "Banks and telecom operators are piloting a shared fraud-alert system that flags suspicious transfers in real time. Consumer groups want faster reimbursement procedures, saying victims currently face long recovery processes.",
        "ធនាគារ និងក្រុមហ៊ុនទូរគមនាគមន៍ កំពុងសាកល្បងប្រព័ន្ធជូនដំណឹងការបោកប្រាស់រួមគ្នា ដែលបង្ហាញសញ្ញាលើការផ្ទេរប្រាក់គួរឱ្យសង្ស័យតាមពេលវេលាជាក់ស្តែង។ ក្រុមអ្នកប្រើប្រាស់ចង់បាននីតិវិធីសងប្រាក់វិញលឿនជាង ដោយបញ្ជាក់ថា ជនរងគ្រោះបច្ចុប្បន្នជួបដំណើរការស្តារឡើងវិញដ៏យូរ។",
      ),
    ],
  }),

  article({
    slug: "phnom-penh-coders-contest",
    title: [
      "Phnom Penh software engineers top regional coding contest",
      "វិស្វករសូហ្វវែរភ្នំពេញ ឈ្នះការប្រកួតសរសេរកូដក្នុងតំបន់",
    ],
    excerpt: [
      "A team of five Cambodian engineers took first place at the Mekong Developer Challenge, beating 120 teams from five countries.",
      "ក្រុមវិស្វករកម្ពុជាចំនួនប្រាំនាក់ បានជាប់ចំណាត់ថ្នាក់លេខមួយក្នុងការប្រកួតប្រជែងអ្នកអភិវឌ្ឍន៍មេគង្គ ដោយផ្តួលក្រុមចំនួន ១២០ មកពីប្រាំប្រទេស។",
    ],
    category: "software",
    author: "sreypov-kim",
    imageSeed: "coders-contest",
    imageAlt: [
      "A team of engineers celebrating with a trophy at a tech event",
      "ក្រុមវិស្វករកំពុងអបអរសាទរជាមួយពានរង្វាន់ក្នុងព្រឹត្តិការណ៍បច្ចេកវិទ្យាមួយ",
    ],
    publishedAt: "2026-08-03T09:30:00+07:00",
    tags: ["technology", "education"],
    views: 26300,
    content: [
      para(
        "A team of five Cambodian software engineers won first place at the Mekong Developer Challenge this weekend, edging out 120 teams from five countries with a flood-early-warning application built in 48 hours.",
        "ក្រុមវិស្វករសូហ្វវែរកម្ពុជាចំនួនប្រាំនាក់ បានឈ្នះចំណាត់ថ្នាក់លេខមួយក្នុងការប្រកួតប្រជែងអ្នកអភិវឌ្ឍន៍មេគង្គក្នុងចុងសប្តាហ៍នេះ ដោយផ្តួលក្រុមចំនួន ១២០ មកពីប្រាំប្រទេស ជាមួយកម្មវិធីព្រមានទឹកជំនន់ជាមុន ដែលបង្កើតក្នុងរយៈពេល ៤៨ ម៉ោង។",
      ),
      para(
        "The winning app combined satellite water-level data with SMS alerts in Khmer, designed for communities with patchy internet. Judges praised its simplicity — a farmer needs only a phone number to receive warnings.",
        "កម្មវិធីឈ្នះរង្វាន់នេះ ផ្សំទិន្នន័យកម្រិតទឹកពីផ្កាយរណប ជាមួយការជូនដំណឹងតាមសារ SMS ជាភាសាខ្មែរ ដែលរចនាសម្រាប់សហគមន៍ដែលមានអ៊ីនធឺណិតមិនទៀងទាត់។ គណៈវិនិច្ឆ័យបានសរសើរភាពសាមញ្ញរបស់វា — កសិករគ្រាន់តែត្រូវការលេខទូរស័ព្ទមួយ ដើម្បីទទួលការព្រមាន។",
      ),
      para(
        "Organisers said the win signals a maturing local developer scene. The team plans to open-source the code and pilot the app with a provincial disaster-management committee before the next rainy season.",
        "អ្នករៀបចំបានបញ្ជាក់ថា ជ័យជម្នះនេះជាសញ្ញានៃឆាកអ្នកអភិវឌ្ឍន៍ក្នុងស្រុកកាន់តែចាស់ទុំ។ ក្រុមការងារគ្រោងបើកប្រភពកូដ និងសាកល្បងកម្មវិធីនេះជាមួយគណៈកម្មការគ្រប់គ្រងគ្រោះមហន្តរាយថ្នាក់ខេត្ត មុនរដូវវស្សាខាងមុខ។",
      ),
    ],
  }),
];
