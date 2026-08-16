import { article, bulletList, heading, imageBlock, para, quote } from "./content";
import type { Article } from "../types";

/**
 * Cambodia section — 12 stories.
 * All people named in quotes are fictional. Real institutions are
 * referenced only generically.
 */
export const cambodiaArticles: Article[] = [
  article({
    slug: "phnom-penh-riverside-promenade",
    title: [
      "Phnom Penh unveils plan for a three-kilometre riverside promenade",
      "ភ្នំពេញ ប្រកាសផែនការផ្លូវដើរថ្មីប្រវែងបីគីឡូម៉ែត្រ តាមមាត់ទន្លេ",
    ],
    excerpt: [
      "The capital's largest public-space project in a decade will stretch from the Night Market to the Chroy Changvar bridge, with shaded walkways, cycle lanes and space for vendors.",
      "គម្រោងទីធ្លាសាធារណៈធំបំផុតរបស់រាជធានីក្នុងមួយទសវត្សរ៍ នឹងលាតសន្ធឹងពីផ្សាររាត្រីរហូតដល់ស្ពានជ្រោយចង្វារ ជាមួយផ្លូវដើរមានម្លប់ ផ្លូវជិះកង់ និងកន្លែងសម្រាប់អាជីវករ។",
    ],
    category: "phnom-penh",
    author: "david-sok",
    imageSeed: "phnom-penh-riverside",
    imageAlt: [
      "The Phnom Penh riverside at dusk with the Tonle Sap and city skyline",
      "មាត់ទន្លេភ្នំពេញនៅពេលព្រលប់ ជាមួយទន្លេសាប និងផ្ទៃទីក្រុង",
    ],
    imageCaption: [
      "The promenade would run along the Tonle Sap riverfront between the Night Market and the bridge.",
      "ផ្លូវដើរថ្មីនឹងលាតសន្ធឹងតាមមាត់ទន្លេសាប ចន្លោះផ្សាររាត្រី និងស្ពាន។",
    ],
    publishedAt: "2026-08-15T21:42:00+07:00",
    updatedAt: "2026-08-15T22:10:00+07:00",
    tags: ["city", "mekong", "youth"],
    views: 84500,
    isFeatured: true,
    content: [
      para(
        "Phnom Penh city hall unveiled plans on Friday for a three-kilometre riverside promenade running from the Night Market to the Chroy Changvar bridge — the largest public-space project in the capital in a decade.",
        "រដ្ឋបាលរាជធានីភ្នំពេញ បានប្រកាសផែនការនៅថ្ងៃសុក្រ សម្រាប់ផ្លូវដើរថ្មីប្រវែងបីគីឡូម៉ែត្រតាមមាត់ទន្លេ ចាប់ពីផ្សាររាត្រីរហូតដល់ស្ពានជ្រោយចង្វារ — ដែលជាគម្រោងទីធ្លាសាធារណៈធំបំផុតក្នុងរាជធានីក្នុងរយៈពេលមួយទសវត្សរ៍។",
      ),
      para(
        "The design widens existing paths and adds shaded seating, dedicated cycle lanes, flood-resistant lighting and reserved space for vendors. Officials said construction is expected to begin in early 2027 and take about two years.",
        "ការរចនានេះ ពង្រីកផ្លូវដើរដែលមានស្រាប់ និងបន្ថែមកន្លែងអង្គុយមានម្លប់ ផ្លូវជិះកង់ផ្តាច់មុខ ភ្លើងបំភ្លឺធន់នឹងទឹកជំនន់ និងកន្លែងទុកសម្រាប់អាជីវករ។ មន្ត្រីបានបញ្ជាក់ថា ការសាងសង់គ្រោងនឹងចាប់ផ្តើមនៅដើមឆ្នាំ ២០២៧ ហើយចំណាយពេលប្រហែលពីរឆ្នាំ។",
      ),
      quote(
        "This will change how the city feels at sunset. Families will come, young people will come — the river belongs to everyone.",
        "គម្រោងនេះនឹងផ្លាស់ប្តូរអារម្មណ៍របស់ទីក្រុងនៅពេលថ្ងៃលិច។ គ្រួសារនឹងមក យុវជននឹងមក — ទន្លេជារបស់គ្រប់គ្នា។",
        "Long Sreymom, a vendor who has worked along the riverfront for 12 years",
        "អ្នកស្រី ឡុង ស្រីម៉ម អ្នកលក់ដូរតាមមាត់ទន្លេអស់រយៈពេល ១២ ឆ្នាំ",
      ),
      heading("A shift in how the city plans", "ការផ្លាស់ប្តូររបៀបរៀបចំផែនការទីក្រុង"),
      para(
        "Urban planners describe the project as part of a wider move to make Phnom Penh friendlier to pedestrians and cyclists. Two earlier pilot zones — one near Wat Phnom and one along the riverside south of the Royal Palace — saw foot traffic rise sharply after road widening was reversed.",
        "អ្នករៀបចំផែនការទីក្រុង ពិពណ៌នាគម្រោងនេះថាជាផ្នែកមួយនៃចលនាទូលំទូលាយ ដើម្បីធ្វើឱ្យភ្នំពេញកាន់តែងាយស្រួលសម្រាប់អ្នកថ្មើរជើង និងអ្នកជិះកង់។ តំបន់សាកល្បងពីរមុនៗ — មួយក្បែរវត្តភ្នំ និងមួយទៀតតាមមាត់ទន្លេខាងត្បូងព្រះបរមរាជវាំង — បានឃើញចរាចរណ៍ថ្មើរជើងកើនឡើងយ៉ាងខ្លាំង បន្ទាប់ពីការពង្រីកផ្លូវត្រូវបានលុបចោល។",
      ),
      imageBlock(
        "promenade-design-render",
        "Architectural render of the planned riverside walkway",
        "គំរូរចនាផ្លូវដើរតាមមាត់ទន្លេដែលបានគ្រោងទុក",
        "A city hall presentation showed shaded rest areas spaced every 300 metres.",
        "បទបង្ហាញរបស់រដ្ឋបាលរាជធានី បានបង្ហាញកន្លែងសម្រាកដែលមានម្លប់រៀងរាល់ ៣០០ ម៉ែត្រ។",
      ),
      para(
        "Residents will have 60 days to comment on the design before the city council takes a final vote. Community groups have asked for more trees and for electric shuttle stops along the route.",
        "អ្នករស់នៅនឹងមានរយៈពេល ៦០ ថ្ងៃ ដើម្បីផ្តល់យោបល់លើការរចនា មុនពេលក្រុមប្រឹក្សារាជធានីបោះឆ្នោតសម្រេចចុងក្រោយ។ ក្រុមសហគមន៍បានស្នើសុំឱ្យមានដើមឈើបន្ថែម និងចំណតរថយន្តអគ្គិសនីតាមបណ្តោយផ្លូវនេះ។",
      ),
    ],
  }),

  article({
    slug: "digital-economy-policy-2030",
    title: [
      "Cabinet approves National Digital Economy Policy 2030",
      "គណៈរដ្ឋមន្ត្រី អនុម័តគោលនយោបាយសេដ្ឋកិច្ចឌីជីថលជាតិ ២០៣០",
    ],
    excerpt: [
      "The policy sets targets for digital payments, broadband coverage and digital skills, with a goal of bringing one million new users onto digital financial services by 2030.",
      "គោលនយោបាយនេះ កំណត់គោលដៅលើការទូទាត់ឌីជីថល ការគ្របដណ្តប់អ៊ីនធឺណិត និងជំនាញឌីជីថល ដោយមានគោលដៅនាំអ្នកប្រើប្រាស់ថ្មីមួយលាននាក់ ចូលប្រើប្រាស់សេវាហិរញ្ញវត្ថុឌីជីថលនៅឆ្នាំ ២០៣០។",
    ],
    category: "politics",
    author: "maly-chann",
    imageSeed: "digital-economy-cabinet",
    imageAlt: [
      "Government officials at a cabinet meeting in Phnom Penh",
      "មន្ត្រីរាជរដ្ឋាភិបាលក្នុងកិច្ចប្រជុំគណៈរដ្ឋមន្ត្រីនៅភ្នំពេញ",
    ],
    publishedAt: "2026-08-15T20:15:00+07:00",
    updatedAt: "2026-08-15T21:05:00+07:00",
    tags: ["digital", "economy", "technology"],
    views: 98000,
    isFeatured: true,
    isBreaking: true,
    content: [
      para(
        "The Council of Ministers on Friday approved the National Digital Economy Policy 2030, a sweeping roadmap that ties together payments, connectivity, e-government and digital skills under a single set of targets.",
        "ទីស្តីការគណៈរដ្ឋមន្ត្រី នៅថ្ងៃសុក្រ បានអនុម័តគោលនយោបាយសេដ្ឋកិច្ចឌីជីថលជាតិ ២០៣០ ដែលជាផែនទីបង្ហាញផ្លូវដ៏ទូលំទូលាយ ប្រមូលផ្តុំការទូទាត់ ការតភ្ជាប់ រដ្ឋាភិបាលអេឡិចត្រូនិក និងជំនាញឌីជីថល ចូលទៅក្នុងគោលដៅតែមួយ។",
      ),
      para(
        "The policy's headline goal is to bring one million new users onto digital financial services and raise rural broadband coverage to 80 percent of villages within four years. It also tasks ministries with publishing more public services online.",
        "គោលដៅសំខាន់របស់គោលនយោបាយ គឺនាំអ្នកប្រើប្រាស់ថ្មីមួយលាននាក់ ចូលប្រើសេវាហិរញ្ញវត្ថុឌីជីថល និងលើកកម្ពស់ការគ្របដណ្តប់អ៊ីនធឺណិតតាមទីជនបទ ឱ្យបាន ៨០ ភាគរយនៃភូមិនានា ក្នុងរយៈពេលបួនឆ្នាំ។ គោលនយោបាយក៏កំណត់ភារកិច្ចដល់ក្រសួងនានា ឱ្យផ្សព្វផ្សាយសេវាសាធារណៈបន្ថែមទៀតតាមអ៊ីនធឺណិត។",
      ),
      heading("Three priorities for the next four years", "អាទិភាពចំនួនបីសម្រាប់រយៈពេលបួនឆ្នាំខាងមុខ"),
      bulletList(
        [
          "A national digital ID that works across banking, health and government services",
          "អត្តសញ្ញាណឌីជីថលជាតិ ដែលដំណើរការឆ្លងកាត់ធនាគារ សុខាភិបាល និងសេវារដ្ឋ",
        ],
        [
          "Incentives for telecom operators to expand towers in underserved provinces",
          "ការលើកទឹកចិត្តដល់ក្រុមហ៊ុនទូរគមនាគមន៍ ឱ្យពង្រីកប៉មបញ្ជូនសញ្ញានៅតាមខេត្តដែលខ្វះសេវា",
        ],
        [
          "A digital-skills curriculum for secondary schools, starting with 200 pilot schools",
          "កម្មវិធីសិក្សាជំនាញឌីជីថលសម្រាប់វិទ្យាល័យ ដោយចាប់ផ្តើមជាមួយសាលាសាកល្បងចំនួន ២០០",
        ],
      ),
      para(
        "A senior official said the roadmap would be reviewed annually with published progress metrics. Business groups broadly welcomed the plan, while urging consultation on data-protection rules that accompany the digital ID.",
        "មន្ត្រីជាន់ខ្ពស់មួយរូប បានបញ្ជាក់ថា ផែនទីបង្ហាញផ្លូវនេះ នឹងត្រូវពិនិត្យឡើងវិញរៀងរាល់ឆ្នាំ ជាមួយសូចនាករវឌ្ឍនភាពដែលបោះពុម្ពផ្សាយជាសាធារណៈ។ សមាគមធុរកិច្ចភាគច្រើនស្វាគមន៍ចំពោះផែនការនេះ ខណៈដែលស្នើឱ្យមានការពិគ្រោះយោបល់លើច្បាប់ការពារទិន្នន័យ ដែលភ្ជាប់ជាមួយអត្តសញ្ញាណឌីជីថល។",
      ),
    ],
  }),

  article({
    slug: "parliament-transparency-bill",
    title: [
      "Parliament opens public hearings on transparency bill",
      "សភា បើកសវនាការសាធារណៈលើសេចក្តីព្រាងច្បាប់ស្តីពីតម្លាភាព",
    ],
    excerpt: [
      "The draft law would require ministries to publish procurement contracts and spending data, a step civil society groups have sought for years.",
      "សេចក្តីព្រាងច្បាប់នេះ នឹងតម្រូវឱ្យក្រសួងនានាផ្សព្វផ្សាយកិច្ចសន្យាលទ្ធកម្ម និងទិន្នន័យចំណាយ ដែលជាជំហានដែលអង្គការសង្គមស៊ីវិលបានទាមទារអស់រយៈពេលជាច្រើនឆ្នាំ។",
    ],
    category: "politics",
    author: "maly-chann",
    imageSeed: "parliament-hearing",
    imageAlt: [
      "The National Assembly chamber during a session",
      "សាលប្រជុំរដ្ឋសភា អំឡុងពេលសម័យប្រជុំ",
    ],
    publishedAt: "2026-08-15T19:05:00+07:00",
    tags: ["politics", "economy"],
    views: 24100,
    content: [
      para(
        "The National Assembly began a series of public hearings this week on a draft transparency bill that would oblige ministries to publish procurement contracts and major spending data in an open format.",
        "រដ្ឋសភា បានចាប់ផ្តើមស៊េរីសវនាការសាធារណៈនៅសប្តាហ៍នេះ លើសេចក្តីព្រាងច្បាប់ស្តីពីតម្លាភាព ដែលនឹងតម្រូវឱ្យក្រសួងនានាផ្សព្វផ្សាយកិច្ចសន្យាលទ្ធកម្ម និងទិន្នន័យចំណាយសំខាន់ៗ ជាទម្រង់បើកចំហ។",
      ),
      para(
        "Under the draft, agencies would publish contract values above a set threshold within 45 days of signing, alongside annual procurement summaries. A coordination unit inside the Council of Ministers would verify compliance.",
        "ក្រោមសេចក្តីព្រាងនេះ ស្ថាប័ននានានឹងត្រូវផ្សព្វផ្សាយតម្លៃកិច្ចសន្យាលើសកម្រិតកំណត់ ក្នុងរយៈពេល ៤៥ ថ្ងៃ បន្ទាប់ពីចុះហត្ថលេខា រួមជាមួយសេចក្តីសង្ខេបលទ្ធកម្មប្រចាំឆ្នាំ។ អង្គភាពសម្របសម្រួលក្នុងទីស្តីការគណៈរដ្ឋមន្ត្រី នឹងផ្ទៀងផ្ទាត់ការអនុលោមភាព។",
      ),
      quote(
        "Transparency is not an end in itself — it is the trust that public money is used the way it was promised.",
        "តម្លាភាពមិនមែនជាគោលដៅចុងក្រោយនោះទេ — វាជាការជឿទុកចិត្តថា ប្រាក់សាធារណៈត្រូវបានប្រើប្រាស់តាមរបៀបដែលបានសន្យា។",
        "An NGO coalition representative at the first hearing",
        "តំណាងសម្ព័ន្ធអង្គការក្រៅរដ្ឋាភិបាល នៅក្នុងសវនាការលើកដំបូង",
      ),
      para(
        "Officials said the timeline for adoption remains open, with hearings continuing through September. Business chambers have asked for a lower threshold and a central registry to reduce reporting burden on small contractors.",
        "មន្ត្រីបានបញ្ជាក់ថា ពេលវេលាសម្រាប់ការអនុម័តនៅតែបើកចំហ ដោយសវនាការនឹងបន្តរហូតដល់ខែកញ្ញា។ សភាពាណិជ្ជកម្មបានស្នើឱ្យមានកម្រិតកំណត់ទាបជាង និងបញ្ជីកណ្តាល ដើម្បីកាត់បន្ថយបន្ទុករាយការណ៍លើក្រុមហ៊ុនម៉ៅការតូចៗ។",
      ),
    ],
  }),

  article({
    slug: "mekong-river-cleanup-youth",
    title: [
      "In photos: youth volunteers lead Mekong cleanup across Phnom Penh",
      "ក្នុងរូបភាព៖ យុវជនស្ម័គ្រចិត្តដឹកនាំការសម្អាតទន្លេមេគង្គទូទាំងភ្នំពេញ",
    ],
    excerpt: [
      "More than 800 volunteers collected plastic waste along 12 kilometres of riverbank in a single morning — part of a growing youth-led movement for cleaner waterways.",
      "អ្នកស្ម័គ្រចិត្តជាង ៨០០ នាក់ បានប្រមូលសំរាមផ្លាស្ទិកតាមដងទន្លេប្រវែង ១២ គីឡូម៉ែត្រ ក្នុងពេលព្រឹកតែមួយ — ដែលជាផ្នែកនៃចលនាយុវជនកំពុងរីកចម្រើន ដើម្បីស្ទឹងអូរស្អាត។",
    ],
    category: "society",
    author: "phirun-nop",
    imageSeed: "mekong-cleanup-youth",
    imageAlt: [
      "Volunteers in yellow shirts collecting plastic waste along the riverbank",
      "អ្នកស្ម័គ្រចិត្តស្លៀកអាវពណ៌លឿង កំពុងប្រមូលសំរាមផ្លាស្ទិកតាមមាត់ទន្លេ",
    ],
    imageCaption: [
      "Volunteers collected more than three tonnes of waste in a single morning.",
      "អ្នកស្ម័គ្រចិត្តបានប្រមូលសំរាមលើសពីបីតោន ក្នុងពេលព្រឹកតែមួយ។",
    ],
    publishedAt: "2026-08-14T09:20:00+07:00",
    tags: ["mekong", "environment", "youth"],
    views: 18200,
    type: "photo",
    photoCount: 10,
    content: [
      para(
        "On a humid Saturday morning, more than 800 volunteers fanned out along 12 kilometres of the Tonle Sap and Mekong riverbanks in Phnom Penh, hauling away plastic bags, bottles and tangled fishing line before the afternoon rains arrived.",
        "នៅព្រឹកថ្ងៃសៅរ៍ដ៏សើម អ្នកស្ម័គ្រចិត្តជាង ៨០០ នាក់ បានបំបែកជាក្រុមតាមច្រាំងទន្លេសាប និងទន្លេមេគង្គប្រវែង ១២ គីឡូម៉ែត្រក្នុងរាជធានីភ្នំពេញ ដោយដឹកយកថង់ផ្លាស្ទិក ដប និងខ្សែនេសាទដែលជាប់គ្នា ចេញ មុនពេលភ្លៀងរសៀលធ្លាក់មកដល់។",
      ),
      para(
        "The cleanup, organised by a student alliance from three Phnom Penh universities, filled 60 boats with more than three tonnes of waste. Organisers said the haul was a third smaller than last year's event — a sign, they argued, that awareness is finally translating into action.",
        "ការសម្អាតនេះ រៀបចំដោយសម្ព័ន្ធនិស្សិតមកពីសាកលវិទ្យាល័យចំនួនបីនៅភ្នំពេញ បានបំពេញទូកចំនួន ៦០ ជាមួយសំរាមលើសពីបីតោន។ អ្នករៀបចំបានបញ្ជាក់ថា បរិមាណសំរាមនេះតិចជាងព្រឹត្តិការណ៍កាលពីឆ្នាំមុនមួយភាគបី — ដែលជាសញ្ញាបញ្ជាក់ថា ការយល់ដឹងកំពុងក្លាយជាសកម្មភាពជាក់ស្តែង។",
      ),
      imageBlock(
        "cleanup-boat-sorting",
        "Volunteers sorting collected waste into boats",
        "អ្នកស្ម័គ្រចិត្តកំពុងតម្រៀបសំរាមដាក់លើទូក",
        "Waste was sorted on the spot so recyclables could be diverted.",
        "សំរាមត្រូវបានតម្រៀបនៅនឹងកន្លែង ដើម្បីអាចយកសម្ភារៈកែច្នៃទៅប្រើប្រាស់វិញ។",
      ),
      para(
        "The city has pledged to install more public bins and to work with the alliance on a monthly schedule. Volunteers say they plan to keep the pressure on: next month's target is the canals of the city's northern districts.",
        "រដ្ឋបាលរាជធានី បានសន្យាដំឡើងធុងសំរាមសាធារណៈបន្ថែម និងធ្វើការជាមួយសម្ព័ន្ធនេះលើកាលវិភាគប្រចាំខែ។ អ្នកស្ម័គ្រចិត្តបានបញ្ជាក់ថា ពួកគេគ្រោងបន្តសកម្មភាពនេះ៖ គោលដៅខែក្រោយ គឺប្រឡាយនៅក្នុងសង្កាត់ភាគខាងជើងនៃទីក្រុង។",
      ),
    ],
  }),

  article({
    slug: "siem-reap-tourism-rebound",
    title: [
      "Siem Reap tourism rebounds past pre-pandemic levels",
      "ទេសចរណ៍សៀមរាប វិលមករកកម្រិតមុនជំងឺរាតត្បាតវិញ",
    ],
    excerpt: [
      "Visitor numbers to Angkor Archaeological Park in the first half of the year surpassed the same period in 2019, buoyed by new flight routes and a wave of regional travellers.",
      "ចំនួនភ្ញៀវទេសចរទៅកាន់ឧទ្យានអង្គរក្នុងឆមាសទីមួយនៃឆ្នាំនេះ លើសពីរយៈពេលដូចគ្នាក្នុងឆ្នាំ ២០១៩ ដែលគាំទ្រដោយខ្សែហោះហើរថ្មីៗ និងរលកនៃអ្នកធ្វើដំណើរក្នុងតំបន់។",
    ],
    category: "provinces",
    author: "phirun-nop",
    imageSeed: "siem-reap-angkor-rebound",
    imageAlt: [
      "Tourists walking through the Angkor temple complex at sunrise",
      "ភ្ញៀវទេសចរដើរកាត់ប្រាសាទអង្គរនៅពេលថ្ងៃរះ",
    ],
    imageCaption: [
      "Angkor welcomed more visitors in the first half of 2026 than in any year since 2019.",
      "អង្គរបានទទួលភ្ញៀវទេសចរច្រើនជាងគេ ក្នុងឆមាសទីមួយនៃឆ្នាំ ២០២៦ បើធៀបនឹងឆ្នាំណាក៏ដោយ ចាប់តាំងពីឆ្នាំ ២០១៩។",
    ],
    publishedAt: "2026-08-12T10:05:00+07:00",
    updatedAt: "2026-08-13T11:10:00+07:00",
    tags: ["tourism", "angkor"],
    views: 77200,
    isFeatured: true,
    content: [
      para(
        "Siem Reap's tourism economy has finally climbed back above its pre-pandemic peak. Visitor numbers to Angkor Archaeological Park in the first half of 2026 surpassed the same period in 2019 for the first time, according to data released this week by the state tourism body.",
        "សេដ្ឋកិច្ចទេសចរណ៍សៀមរាប ទីបំផុតបានឡើងវិញលើសកម្រិតកំពូលមុនជំងឺរាតត្បាត។ ចំនួនភ្ញៀវទេសចរទៅកាន់ឧទ្យានអង្គរ ក្នុងឆមាសទីមួយនៃឆ្នាំ ២០២៦ បានលើសពីរយៈពេលដូចគ្នាក្នុងឆ្នាំ ២០១៩ ជាលើកដំបូង នេះបើយោងតាមទិន្នន័យដែលចេញផ្សាយក្នុងសប្តាហ៍នេះដោយស្ថាប័នទេសចរណ៍រដ្ឋ។",
      ),
      para(
        "The recovery is broad-based. Regional travellers from neighbouring countries now make up the largest share of arrivals, while long-haul visitors from Europe and North America are returning more slowly but steadily. Direct flights from several new cities have helped cut travel time sharply.",
        "ការងើបឡើងវិញនេះមានលក្ខណៈទូលំទូលាយ។ អ្នកធ្វើដំណើរក្នុងតំបន់ មកពីប្រទេសជិតខាង ឥឡូវនេះកាន់កាប់ចំណែកធំបំផុតនៃភ្ញៀវចូលមក ខណៈអ្នកធ្វើដំណើរពីចម្ងាយមកពីអឺរ៉ុប និងអាមេរិកខាងជើង កំពុងត្រលប់មកវិញយឺតៗ ប៉ុន្តែទៀងទាត់។ ជើងហោះហើរត្រង់ពីទីក្រុងថ្មីៗជាច្រើន បានជួយកាត់បន្ថយពេលវេលាធ្វើដំណើរយ៉ាងខ្លាំង។",
      ),
      heading("Small businesses feel the difference", "អាជីវកម្មខ្នាតតូចមានអារម្មណ៍ពីការប្រែប្រួល"),
      para(
        "Guesthouses along the river report occupancy above 80 percent for the first time in six years. Restaurant owners say the mix of visitors has changed: longer stays, more families, and a growing appetite for temple-to-table tours that end in local villages.",
        "ផ្ទះសំណាក់តាមមាត់ទន្លេ រាយការណ៍ថាអត្រាភ្ញៀវស្នាក់នៅលើសពី ៨០ ភាគរយ ជាលើកដំបូងក្នុងរយៈពេលប្រាំមួយឆ្នាំ។ ម្ចាស់ភោជនីយដ្ឋាននានាបានបញ្ជាក់ថា លក្ខណៈភ្ញៀវបានប្រែប្រួល៖ ស្នាក់នៅយូរជាង គ្រួសារច្រើនជាង និងចំណង់កាន់តែខ្លាំងចំពោះដំណើរកម្សាន្តពីប្រាសាទទៅតុអាហារ ដែលបញ្ចប់នៅភូមិក្នុងស្រុក។",
      ),
      imageBlock(
        "siem-reap-market",
        "A morning market in Siem Reap's old town",
        "ផ្សារពេលព្រឹកនៅក្រុងចាស់សៀមរាប",
        "Old-town markets are busier again as visitor numbers climb.",
        "ផ្សារក្រុងចាស់កំពុងមមាញឹកឡើងវិញ នៅពេលចំនួនភ្ញៀវកើនឡើង។",
      ),
      para(
        "Local authorities are planning for the pressure that comes with growth, including expanded water and waste services around the park. Conservation groups, meanwhile, caution that the priority must remain protecting the temples themselves.",
        "អាជ្ញាធរមូលដ្ឋានកំពុងរៀបចំផែនការសម្រាប់សម្ពាធដែលមកជាមួយកំណើន រួមទាំងការពង្រីកសេវាទឹក និងសំរាមជុំវិញឧទ្យាន។ ទន្ទឹមនឹងនេះ ក្រុមអភិរក្សបានរំលឹកថា អាទិភាពត្រូវតែនៅតែជាការការពារប្រាសាទខ្លួនឯង។",
      ),
    ],
  }),

  article({
    slug: "stem-provincial-high-schools",
    title: [
      "Cambodia expands STEM curriculum to provincial high schools",
      "កម្ពុជា ពង្រីកកម្មវិធីសិក្សា STEM ដល់វិទ្យាល័យតាមខេត្ត",
    ],
    excerpt: [
      "Two hundred schools in 15 provinces will introduce coding and applied science classes over the next two years, with teacher training starting this month.",
      "សាលាចំនួន ២០០ នៅក្នុងខេត្តចំនួន ១៥ នឹងណែនាំថ្នាក់សរសេរកូដ និងវិទ្យាសាស្ត្រអនុវត្តក្នុងរយៈពេលពីរឆ្នាំខាងមុខ ដោយការបណ្តុះបណ្តាលគ្រូនឹងចាប់ផ្តើមនៅខែនេះ។",
    ],
    category: "education",
    author: "phirun-nop",
    imageSeed: "stem-high-schools",
    imageAlt: [
      "Students working on a science project in a classroom",
      "សិស្សកំពុងធ្វើគម្រោងវិទ្យាសាស្ត្រក្នុងថ្នាក់រៀន",
    ],
    publishedAt: "2026-08-10T08:30:00+07:00",
    tags: ["education", "technology", "youth"],
    views: 31500,
    isEditorsPick: true,
    content: [
      para(
        "Two hundred high schools across 15 provinces will begin teaching coding, robotics and applied science over the next two academic years, the education ministry announced, in the largest expansion of STEM learning since the curriculum was piloted in Phnom Penh.",
        "វិទ្យាល័យចំនួន ២០០ នៅទូទាំងខេត្តចំនួន ១៥ នឹងចាប់ផ្តើមបង្រៀនការសរសេរកូដ មនុស្សយន្ត និងវិទ្យាសាស្ត្រអនុវត្ត ក្នុងឆ្នាំសិក្សាពីរខាងមុខ នេះបើយោងតាមការប្រកាសរបស់ក្រសួងអប់រំ ដែលជាការពង្រីកការសិក្សា STEM ធំបំផុត ចាប់តាំងពីកម្មវិធីសិក្សានេះត្រូវបានសាកល្បងនៅភ្នំពេញ។",
      ),
      para(
        "The rollout pairs digital lessons with hands-on kits: each participating school will receive a computer lab upgrade and a set of robotics kits funded jointly by the ministry and development partners. Teacher training begins this month, with 40 trainers per province.",
        "ការអនុវត្តនេះ ភ្ជាប់មេរៀនឌីជីថលជាមួយឧបករណ៍សិក្សាជាក់ស្តែង៖ សាលាចូលរួមនីមួយៗ នឹងទទួលបានការលើកកម្ពស់មន្ទីរពិសោធន៍កុំព្យូទ័រ និងឈុតឧបករណ៍មនុស្សយន្ត ដែលផ្តល់មូលនិធិរួមគ្នាដោយក្រសួង និងដៃគូអភិវឌ្ឍ។ ការបណ្តុះបណ្តាលគ្រូចាប់ផ្តើមនៅខែនេះ ដោយមានគ្រូបណ្តុះបណ្តាល ៤០ នាក់ក្នុងមួយខេត្ត។",
      ),
      quote(
        "We don't need every student to become an engineer. We need every student to understand how technology works well enough to question it.",
        "យើងមិនត្រូវការសិស្សគ្រប់រូបក្លាយជាវិស្វករទេ។ យើងត្រូវការសិស្សគ្រប់រូបយល់ពីរបៀបដែលបច្ចេកវិទ្យាដំណើរការ ឱ្យបានគ្រប់គ្រាន់ក្នុងការចោទសួរវា។",
        "A curriculum designer at the education ministry",
        "អ្នករចនាកម្មវិធីសិក្សានៅក្រសួងអប់រំ",
      ),
      para(
        "Education advocates welcomed the announcement but urged attention to internet reliability in rural classrooms, where connectivity remains patchy. The ministry said it is negotiating with telecom operators for discounted school data plans.",
        "ក្រុមតស៊ូមតិផ្នែកអប់រំបានស្វាគមន៍ចំពោះការប្រកាសនេះ ប៉ុន្តែបានជំរុញឱ្យយកចិត្តទុកដាក់លើភាពជឿជាក់នៃអ៊ីនធឺណិតក្នុងថ្នាក់រៀនតាមជនបទ ដែលការតភ្ជាប់នៅមានកម្រិត។ ក្រសួងបានបញ្ជាក់ថា កំពុងចរចាជាមួយក្រុមហ៊ុនទូរគមនាគមន៍ សម្រាប់គម្រោងទិន្នន័យបញ្ចុះតម្លៃសម្រាប់សាលារៀន។",
      ),
    ],
  }),

  article({
    slug: "mobile-health-clinics-ratanakiri",
    title: [
      "Mobile health clinics reach remote villages in Ratanakiri",
      "គ្លីនិកសុខាភិបាលចល័ត ទៅដល់ភូមិដាច់ស្រយាលនៅរតនគិរី",
    ],
    excerpt: [
      "A fleet of 14 medical trucks is bringing maternal care, vaccinations and chronic-disease screening to communities that are hours from the nearest hospital.",
      "រថយន្តពេទ្យចំនួន ១៤ គ្រឿង កំពុងនាំយកការថែទាំមាតា ការចាក់វ៉ាក់សាំង និងការពិនិត្យជំងឺរ៉ាំរ៉ៃ ទៅដល់សហគមន៍ដែលនៅឆ្ងាយរាប់ម៉ោងពីមន្ទីរពេទ្យដែលនៅជិតបំផុត។",
    ],
    category: "health",
    author: "phirun-nop",
    imageSeed: "mobile-health-rattanakiri",
    imageAlt: [
      "A mobile clinic truck parked in a hilltop village",
      "រថយន្តគ្លីនិកចល័តចតនៅក្នុងភូមិលើភ្នំមួយ",
    ],
    publishedAt: "2026-08-07T11:15:00+07:00",
    tags: ["health"],
    views: 20400,
    content: [
      para(
        "A fleet of 14 mobile health clinics is now reaching villages across Ratanakiri province, bringing maternal care, vaccinations and screening for diabetes and hypertension to communities that can be hours from the nearest hospital.",
        "ក្រុមគ្លីនិកសុខាភិបាលចល័តចំនួន ១៤ គ្រឿង ឥឡូវនេះកំពុងទៅដល់ភូមិនានាទូទាំងខេត្តរតនគិរី ដោយនាំយកការថែទាំមាតា ការចាក់វ៉ាក់សាំង និងការពិនិត្យរកជំងឺទឹកនោមផ្អែម និងសម្ពាធឈាមខ្ពស់ ទៅដល់សហគមន៍ដែលអាចនៅឆ្ងាយរាប់ម៉ោងពីមន្ទីរពេទ្យដែលនៅជិតបំផុត។",
      ),
      para(
        "Each truck carries a nurse, a midwife and a rotating physician, along with laboratory equipment that can return results before the team leaves. In the first six months, the programme registered nearly 9,000 consultations across 60 villages.",
        "រថយន្តនីមួយៗ ផ្ទុកគិលានុបដ្ឋាយិកាម្នាក់ ឆ្មបម្នាក់ និងវេជ្ជបណ្ឌិតវិលជុំម្នាក់ រួមជាមួយឧបករណ៍ពិនិត្យមន្ទីរពិសោធន៍ ដែលអាចផ្តល់លទ្ធផលមុនពេលក្រុមការងារចាកចេញ។ ក្នុងរយៈពេលប្រាំមួយខែដំបូង កម្មវិធីនេះបានកត់ត្រាការពិនិត្យជិត ៩,០០០ លើក នៅក្នុងភូមិចំនួន ៦០។",
      ),
      para(
        "Provincial health officials say the model is being studied for replication in two neighbouring provinces, where road access during the rainy season remains the biggest obstacle.",
        "មន្ត្រីសុខាភិបាលខេត្ត បានបញ្ជាក់ថា គំរូនេះកំពុងត្រូវបានសិក្សាសម្រាប់អនុវត្តបន្តនៅក្នុងខេត្តជិតខាងពីរ ដែលការចូលទៅដល់តាមផ្លូវអំឡុងរដូវវស្សានៅតែជាឧបសគ្គធំបំផុត។",
      ),
    ],
  }),

  article({
    slug: "tonle-sap-water-levels-decade-low",
    title: [
      "Tonle Sap water levels drop to a decade low, officials warn",
      "មន្ត្រីព្រមាន៖ កម្រិតទឹកបឹងទន្លេសាប ធ្លាក់ចុះទាបបំផុតក្នុងមួយទសវត្សរ៍",
    ],
    excerpt: [
      "The lake's surface area has shrunk by nearly a third, threatening fish migration and the livelihoods of the floating communities that depend on the Tonle Sap's annual pulse.",
      "ផ្ទៃបឹងបានរួមតូចជិតមួយភាគបី ដែលគំរាមកំហែងដល់ការធ្វើចំណាកស្រុករបស់ត្រី និងជីវភាពរបស់សហគមន៍ផ្ទះលើទឹក ដែលពឹងផ្អែកលើចង្វាក់ប្រចាំឆ្នាំរបស់បឹងទន្លេសាប។",
    ],
    category: "environment",
    author: "phirun-nop",
    imageSeed: "tonle-sap-low-water",
    imageAlt: [
      "A floating village on the Tonle Sap with exposed mudflats",
      "ភូមិផ្ទះលើទឹកនៅបឹងទន្លេសាប ជាមួយដីភក់ដែលលាតត្រដាង",
    ],
    imageCaption: [
      "Receding water has exposed large areas of lakebed around floating villages.",
      "ការស្រកចុះនៃទឹក បានធ្វើឱ្យផ្ទៃបាតបឹងលាតត្រដាងយ៉ាងធំ នៅជុំវិញភូមិផ្ទះលើទឹក។",
    ],
    publishedAt: "2026-08-15T15:48:00+07:00",
    updatedAt: "2026-08-15T17:20:00+07:00",
    tags: ["environment", "climate", "mekong"],
    views: 63300,
    isBreaking: true,
    content: [
      para(
        "Water levels on the Tonle Sap have fallen to their lowest point for this time of year in a decade, authorities warned on Saturday, after an unusually dry start to the rainy season across the Mekong basin.",
        "កម្រិតទឹកបឹងទន្លេសាប បានធ្លាក់ចុះដល់កម្រិតទាបបំផុតសម្រាប់ពេលវេលានៃឆ្នាំនេះ ក្នុងរយៈពេលមួយទសវត្សរ៍ អាជ្ញាធរបានព្រមានកាលពីថ្ងៃសៅរ៍ បន្ទាប់ពីការចាប់ផ្តើមរដូវវស្សាស្ងួតខុសពីធម្មតា នៅទូទាំងអាងទន្លេមេគង្គ។",
      ),
      para(
        "Satellite estimates show the lake's surface area has shrunk by nearly a third compared with the same period last year. The annual flood pulse — the reverse flow that fills the lake and drives one of the world's largest inland fisheries — has not developed as strongly as in past seasons.",
        "ការប៉ាន់ស្មានពីផ្កាយរណប បង្ហាញថាផ្ទៃបឹងបានរួមតូចជិតមួយភាគបី បើធៀបនឹងរយៈពេលដូចគ្នាកាលពីឆ្នាំមុន។ ចង្វាក់ទឹកជំនន់ប្រចាំឆ្នាំ — លំហូរត្រឡប់ដែលបំពេញបឹង និងជំរុញជលផលទឹកសាបដ៏ធំបំផុតមួយរបស់ពិភពលោក — មិនទាន់វិវឌ្ឍខ្លាំងដូចរដូវកាលមុនៗនៅឡើយទេ។",
      ),
      quote(
        "The floating villages are already feeling it. Fish catches are down, and families are moving their homes further out as the water recedes.",
        "ភូមិផ្ទះលើទឹកកំពុងមានអារម្មណ៍ពីផលប៉ះពាល់រួចហើយ។ ការចាប់ត្រីថយចុះ ហើយគ្រួសារកំពុងផ្លាស់ទីលំនៅរបស់ពួកគេចេញទៅឆ្ងាយ នៅពេលទឹកកំពុងស្រក។",
        "A commune chief in Kampong Khleang",
        "មេឃុំម្នាក់នៅកំពង់ឃ្លាំង",
      ),
      para(
        "Officials said contingency plans are being drawn up to support fishing communities, including early-warning systems and emergency rice distribution. Water-management authorities called for regional coordination, noting that the Tonle Sap's fate is tied to decisions made across the whole Mekong basin.",
        "មន្ត្រីបានបញ្ជាក់ថា ផែនការឆ្លើយតបកំពុងត្រូវបានរៀបចំ ដើម្បីគាំទ្រសហគមន៍នេសាទ រួមទាំងប្រព័ន្ធព្រមានជាមុន និងការចែកចាយស្រូវអង្ករសង្គ្រោះបន្ទាន់។ អាជ្ញាធរគ្រប់គ្រងទឹក បានអំពាវនាវឱ្យមានការសម្របសម្រួលក្នុងតំបន់ ដោយកត់សម្គាល់ថា ជោគវាសនារបស់បឹងទន្លេសាប ត្រូវបានចងភ្ជាប់ជាមួយការសម្រេចចិត្តនានានៅទូទាំងអាងទន្លេមេគង្គ។",
      ),
    ],
  }),

  article({
    slug: "local-elections-june-2027",
    title: [
      "Communal elections set for June 2027, election body confirms",
      "គណៈកម្មាធិការបោះឆ្នោត បញ្ជាក់កាលបរិច្ឆេទបោះឆ្នោតឃុំសង្កាត់ ខែមិថុនា ២០២៧",
    ],
    excerpt: [
      "The National Election Committee fixed the fifth mandate of commune councils for June 5, 2027, and said voter registration for first-time voters would begin this December.",
      "គណៈកម្មាធិការជាតិរៀបចំការបោះឆ្នោត បានកំណត់អាណត្តិទីប្រាំរបស់ក្រុមប្រឹក្សាឃុំសង្កាត់ សម្រាប់ថ្ងៃទី ៥ ខែមិថុនា ឆ្នាំ ២០២៧ ហើយបានបញ្ជាក់ថា ការចុះឈ្មោះអ្នកបោះឆ្នោតថ្មីនឹងចាប់ផ្តើមនៅខែធ្នូឆ្នាំនេះ។",
    ],
    category: "politics",
    author: "maly-chann",
    imageSeed: "communal-elections",
    imageAlt: [
      "Voters queuing at a polling station in Phnom Penh",
      "អ្នកបោះឆ្នោតកំពុងតម្រង់ជួរនៅកន្លែងបោះឆ្នោតក្នុងភ្នំពេញ",
    ],
    publishedAt: "2026-08-13T14:40:00+07:00",
    tags: ["politics"],
    views: 42100,
    content: [
      para(
        "The National Election Committee announced on Thursday that communal elections will be held on June 5, 2027, setting in motion the formal calendar for the fifth mandate of commune and sangkat councils.",
        "គណៈកម្មាធិការជាតិរៀបចំការបោះឆ្នោត បានប្រកាសកាលពីថ្ងៃព្រហស្បតិ៍ថា ការបោះឆ្នោតឃុំសង្កាត់ នឹងប្រព្រឹត្តទៅនៅថ្ងៃទី ៥ ខែមិថុនា ឆ្នាំ ២០២៧ ដោយដាក់ឱ្យដំណើរការនូវប្រតិទិនផ្លូវការសម្រាប់អាណត្តិទីប្រាំរបស់ក្រុមប្រឹក្សាឃុំសង្កាត់។",
      ),
      para(
        "Under the schedule, voter-list revision runs from December through March, with candidate registration in April. The committee said it will open registration for first-time voters, including those turning 18 before election day, earlier than in previous cycles.",
        "ក្រោមកាលវិភាគនេះ ការកែសម្រួលបញ្ជីឈ្មោះអ្នកបោះឆ្នោតនឹងដំណើរការពីខែធ្នូដល់ខែមីនា ដោយការចុះឈ្មោះបេក្ខជននៅខែមេសា។ គណៈកម្មាធិការបានបញ្ជាក់ថា នឹងបើកការចុះឈ្មោះសម្រាប់អ្នកបោះឆ្នោតថ្មី រួមទាំងអ្នកដែលឈានចូលអាយុ ១៨ ឆ្នាំមុនថ្ងៃបោះឆ្នោត ឱ្យលឿនជាងវដ្តមុនៗ។",
      ),
      para(
        "Civic groups asked for the voter registration drive to extend beyond district offices into markets and universities, noting that youth turnout has historically lagged behind older voters.",
        "ក្រុមសង្គមស៊ីវិលបានស្នើឱ្យយុទ្ធនាការចុះឈ្មោះអ្នកបោះឆ្នោត ពង្រីកលើសពីការិយាល័យស្រុក ចូលទៅក្នុងផ្សារ និងសាកលវិទ្យាល័យ ដោយកត់សម្គាល់ថា អត្រាអ្នកបោះឆ្នោតវ័យក្មេង ជាប្រវត្តិសាស្ត្រទាបជាងអ្នកបោះឆ្នោតវ័យចាស់។",
      ),
    ],
  }),

  article({
    slug: "new-bus-routes-phnom-penh",
    title: [
      "New public bus routes launch across Phnom Penh",
      "ខ្សែរថយន្តក្រុងថ្មី ចាប់ផ្តើមដំណើរការក្នុងរាជធានីភ្នំពេញ",
    ],
    excerpt: [
      "Five new routes connect the airport, the northern suburbs and the growing satellite city in the east, with fares held at the same level and dedicated lanes on two main corridors.",
      "ខ្សែរថយន្តក្រុងថ្មីចំនួនប្រាំ តភ្ជាប់អាកាសយានដ្ឋាន តំបន់ជាយក្រុងភាគខាងជើង និងទីក្រុងរណបដែលកំពុងរីកចម្រើននៅភាគខាងកើត ដោយរក្សាតម្លៃឈ្នួលដូចមុន និងផ្តល់គន្លងផ្តាច់មុខនៅលើផ្លូវសំខាន់ពីរ។",
    ],
    category: "phnom-penh",
    author: "phirun-nop",
    imageSeed: "bus-routes-phnom-penh",
    imageAlt: [
      "A yellow city bus at a bus stop in Phnom Penh",
      "រថយន្តក្រុងពណ៌លឿងនៅចំណតរថយន្តក្រុងក្នុងភ្នំពេញ",
    ],
    publishedAt: "2026-08-15T18:40:00+07:00",
    tags: ["city"],
    views: 15800,
    content: [
      para(
        "Five new public bus routes began operating across Phnom Penh on Saturday, connecting the international airport, the northern suburbs and the satellite city in the east with the city centre.",
        "ខ្សែរថយន្តក្រុងសាធារណៈថ្មីចំនួនប្រាំ បានចាប់ផ្តើមដំណើរការទូទាំងរាជធានីភ្នំពេញកាលពីថ្ងៃសៅរ៍ ដោយតភ្ជាប់អាកាសយានដ្ឋានអន្តរជាតិ តំបន់ជាយក្រុងភាគខាងជើង និងទីក្រុងរណបនៅភាគខាងកើត ជាមួយកណ្តាលទីក្រុង។",
      ),
      para(
        "The city transport authority said fares remain unchanged and that dedicated bus lanes have been introduced on two main corridors, with enforcement cameras to keep them clear during peak hours.",
        "អាជ្ញាធរដឹកជញ្ជូនរាជធានី បានបញ្ជាក់ថា តម្លៃឈ្នួលនៅមិនផ្លាស់ប្តូរទេ ហើយគន្លងរថយន្តក្រុងផ្តាច់មុខត្រូវបានដាក់ឱ្យប្រើប្រាស់នៅលើផ្លូវសំខាន់ពីរ ជាមួយកាមេរ៉ាត្រួតពិនិត្យ ដើម្បីរក្សាគន្លងឱ្យទំនេរអំឡុងពេលម៉ោងកំពូល។",
      ),
      para(
        "Commuters gave the new lines a cautious welcome on opening day, with some asking for more frequent evening service. The authority said headways would be reviewed after a three-month pilot period.",
        "អ្នកធ្វើដំណើរបានស្វាគមន៍យ៉ាងប្រុងប្រយ័ត្នចំពោះខ្សែរថយន្តក្រុងថ្មីនៅថ្ងៃបើកដំណើរការ ដោយអ្នកខ្លះស្នើឱ្យមានសេវាពេលល្ងាចញឹកញាប់ជាង។ អាជ្ញាធរបានបញ្ជាក់ថា ភាពញឹកញាប់នៃរថយន្តនឹងត្រូវពិនិត្យឡើងវិញ បន្ទាប់ពីរយៈពេលសាកល្បងបីខែ។",
      ),
    ],
  }),

  article({
    slug: "choul-chnam-thmey-record",
    title: [
      "Pagodas host record crowds for Choul Chnam Thmey celebrations",
      "វត្តអារាមនានា ទទួលហ្វូងមនុស្សកំណត់ត្រាថ្មី ក្នុងពិធីបុណ្យចូលឆ្នាំថ្មី",
    ],
    excerpt: [
      "This year's Khmer New Year drew the largest crowds in a generation, with traditional games, sand mounds and family reunions at pagodas across the country.",
      "ពិធីបុណ្យចូលឆ្នាំថ្មីខ្មែរឆ្នាំនេះ ទាក់ទាញហ្វូងមនុស្សច្រើនបំផុតក្នុងមួយជំនាន់ ជាមួយល្បែងប្រពៃណី ពំនូកខ្សាច់ និងការជួបជុំគ្រួសារនៅតាមវត្តអារាមទូទាំងប្រទេស។",
    ],
    category: "society",
    author: "maly-chann",
    imageSeed: "khmer-new-year-pagoda",
    imageAlt: [
      "Families playing traditional Khmer New Year games in a pagoda courtyard",
      "គ្រួសារកំពុងលេងល្បែងប្រពៃណីចូលឆ្នាំថ្មីក្នុងទីធ្លាវត្ត",
    ],
    publishedAt: "2026-08-11T17:00:00+07:00",
    tags: ["culture", "heritage"],
    views: 36900,
    content: [
      para(
        "Pagodas across Cambodia reported their largest Khmer New Year crowds in a generation this April, as families returned to the full three-day cycle of celebrations — from sand mounds and statue bathing to the traditional games that had faded in city life.",
        "វត្តអារាមនានាទូទាំងប្រទេសកម្ពុជា បានរាយការណ៍ថាទទួលហ្វូងមនុស្សចូលរួមពិធីបុណ្យចូលឆ្នាំថ្មីច្រើនបំផុតក្នុងមួយជំនាន់ នៅខែមេសាឆ្នាំនេះ នៅពេលគ្រួសារនានាបានវិលត្រឡប់មករកវដ្តបីថ្ងៃពេញនៃការប្រារព្ធពិធី — ចាប់ពីពំនូកខ្សាច់ និងការស្រោចទឹកព្រះពុទ្ធរូប រហូតដល់ល្បែងប្រពៃណីដែលបានរសាត់បាត់ពីជីវិតទីក្រុង។",
      ),
      para(
        "Community leaders credit a deliberate revival effort: youth groups organised game sessions — chhoung, bos angkunh and tug-of-war — at more than 400 pagodas, with prizes and loudspeakers drawing crowds of all ages.",
        "អ្នកដឹកនាំសហគមន៍ បានឲ្យកិត្តិយសចំពោះកិច្ចខិតខំធ្វើឱ្យរស់ឡើងវិញដោយចេតនា៖ ក្រុមយុវជនបានរៀបចំវគ្គលេងល្បែង — ឈូង បោះអង្គញ់ និងទាញព្រ័ត្រ — នៅវត្តជាង ៤០០ ដោយមានរង្វាន់ និងឧបករណ៍បំពងសំឡេង ទាក់ទាញហ្វូងមនុស្សគ្រប់វ័យ។",
      ),
      quote(
        "We saw grandparents teaching grandchildren how to throw the chhoung. That is the tradition coming home.",
        "យើងបានឃើញជីដូនជីតាបង្រៀនចៅៗពីរបៀបបោះឈូង។ នោះហើយជាប្រពៃណីកំពុងត្រឡប់មកផ្ទះវិញ។",
        "An organiser with a Phnom Penh youth association",
        "អ្នករៀបចំម្នាក់នៃសមាគមយុវជនភ្នំពេញ",
      ),
      para(
        "Tourism officials noted the celebrations also drew a growing number of international visitors curious to see the traditions up close, with several hotels in Siem Reap reporting full occupancy over the holiday period.",
        "មន្ត្រីទេសចរណ៍បានកត់សម្គាល់ថា ការប្រារព្ធពិធីនេះក៏ទាក់ទាញភ្ញៀវអន្តរជាតិកាន់តែច្រើន ដែលចង់ឃើញប្រពៃណីទាំងនេះដោយផ្ទាល់ ដោយសណ្ឋាគារមួយចំនួននៅសៀមរាប រាយការណ៍ថាមានភ្ញៀវស្នាក់នៅពេញក្នុងអំឡុងថ្ងៃឈប់សម្រាក។",
      ),
    ],
  }),

  article({
    slug: "dengue-cases-fall-sharply",
    title: [
      "Dengue cases fall sharply after nationwide prevention campaign",
      "ករណីជំងឺគ្រុនឈាម ធ្លាក់ចុះយ៉ាងខ្លាំង ក្រោយយុទ្ធនាការបង្ការទូទាំងប្រទេស",
    ],
    excerpt: [
      "Reported cases dropped by 40 percent compared with the same period last year, with officials crediting community clean-up drives and earlier diagnosis.",
      "ករណីរាយការណ៍បានធ្លាក់ចុះ ៤០ ភាគរយ បើធៀបនឹងរយៈពេលដូចគ្នាកាលពីឆ្នាំមុន ដោយមន្ត្រីបានឲ្យកិត្តិយសចំពោះយុទ្ធនាការសម្អាតសហគមន៍ និងការធ្វើរោគវិនិច្ឆ័យមុនពេលវេលា។",
    ],
    category: "health",
    author: "maly-chann",
    imageSeed: "dengue-prevention",
    imageAlt: [
      "Health workers inspecting water containers for mosquito larvae",
      "មន្ត្រីសុខាភិបាលកំពុងពិនិត្យធុងទឹករកដង្កូវមូស",
    ],
    publishedAt: "2026-08-05T09:45:00+07:00",
    tags: ["health"],
    views: 27900,
    content: [
      para(
        "Reported dengue cases in Cambodia fell by 40 percent in the first seven months of the year compared with the same period in 2025, the health ministry said, in the sharpest decline since record-keeping began.",
        "ករណីជំងឺគ្រុនឈាមដែលបានរាយការណ៍នៅកម្ពុជា បានធ្លាក់ចុះ ៤០ ភាគរយ ក្នុងរយៈពេលប្រាំពីរខែដំបូងនៃឆ្នាំនេះ បើធៀបនឹងរយៈពេលដូចគ្នាក្នុងឆ្នាំ ២០២៥ នេះបើយោងតាមក្រសួងសុខាភិបាល ដែលជាការធ្លាក់ចុះខ្លាំងបំផុតចាប់តាំងពីមានការកត់ត្រា។",
      ),
      para(
        "Officials attributed the decline to a combination of community clean-up drives targeting standing water, wider use of larvicide, and a public-awareness campaign that pushed families to seek treatment within the first two days of fever.",
        "មន្ត្រីបានសន្មតថាការធ្លាក់ចុះនេះ ដោយសារការរួមបញ្ចូលគ្នានៃយុទ្ធនាការសម្អាតសហគមន៍ ដែលកំណត់គោលដៅលើទឹកនៅទ្រឹង ការប្រើប្រាស់ថ្នាំកម្ចាត់ដង្កូវទឹកឱ្យទូលំទូលាយ និងយុទ្ធនាការផ្សព្វផ្សាយសាធារណៈ ដែលជំរុញឱ្យគ្រួសារនានាស្វែងរកការព្យាបាលក្នុងរយៈពេលពីរថ្ងៃដំបូងនៃគ្រុនក្តៅ។",
      ),
      para(
        "Health experts cautioned against complacency, noting that dengue follows multi-year cycles and that the rainy season is far from over. Hospitals said stocks of dengue test kits and fluids remain adequate for now.",
        "អ្នកជំនាញសុខាភិបាលបានព្រមានកុំឱ្យប្រព្រឹត្តដោយធ្វេសប្រហែស ដោយកត់សម្គាល់ថា ជំងឺគ្រុនឈាមធ្វើដំណើរតាមវដ្តច្រើនឆ្នាំ ហើយរដូវវស្សានៅមិនទាន់ចប់នៅឡើយទេ។ មន្ទីរពេទ្យនានាបានបញ្ជាក់ថា ស្តុកឧបករណ៍ធ្វើតេស្ត និងសារធាតុរាវនៅគ្រប់គ្រាន់សម្រាប់ពេលនេះ។",
      ),
    ],
  }),
];
