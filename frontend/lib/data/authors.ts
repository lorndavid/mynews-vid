import type { Author, Localized } from "../types";
import { registeredAuthor } from "./registry";

const L = (en: string, km: string): Localized => ({ en, km });

export const authors: Author[] = [
  {
    slug: "david-sok",
    name: "David Sok",
    nameKhmer: "សុខ ដេវីដ",
    role: L("Editor-in-Chief", "និពន្ធនាយក"),
    bio: L(
      "David leads the Sovann newsroom with two decades in Cambodian journalism. He writes on policy, media and the digital transition of the Kingdom.",
      "ដេវីដ ដឹកនាំក្រុមកាសែត សូវ៉ាន់ ជាមួយបទពិសោធន៍ពីរទសវត្សរ៍ក្នុងវិស័យសារព័ត៌មានកម្ពុជា។ លោកសរសេរអំពីគោលនយោបាយ ប្រព័ន្ធផ្សព្វផ្សាយ និងការផ្លាស់ប្តូរឌីជីថលរបស់ព្រះរាជាណាចក្រ។",
    ),
    avatarSeed: "david-sok",
    social: { facebook: "#", telegram: "#", x: "#", email: "david@sovann.example" },
    joinedAt: "2014-03-01",
  },
  {
    slug: "maly-chann",
    name: "Maly Chann",
    nameKhmer: "ចាន់ ម៉ាលី",
    role: L("Senior Reporter, Cambodia Desk", "អ្នកយកព័ត៌មានជាន់ខ្ពស់ ផ្នែកកម្ពុជា"),
    bio: L(
      "Maly covers politics and governance, following legislation from the National Assembly to the provinces.",
      "ម៉ាលី គ្របដណ្តប់ផ្នែកនយោបាយ និងការគ្រប់គ្រងរដ្ឋ តាមដានច្បាប់ពីរដ្ឋសភារហូតដល់តាមខេត្ត។",
    ),
    avatarSeed: "maly-chann",
    social: { facebook: "#", telegram: "#", x: "#" },
    joinedAt: "2016-06-15",
  },
  {
    slug: "rithy-vong",
    name: "Rithy Vong",
    nameKhmer: "វង្ស រិទ្ធី",
    role: L("Business & Economy Editor", "និពន្ធនាយកផ្នែកធុរកិច្ច និងសេដ្ឋកិច្ច"),
    bio: L(
      "Rithy reports on trade, investment and the companies shaping Cambodia's economy.",
      "រិទ្ធី រាយការណ៍អំពីពាណិជ្ជកម្ម ការវិនិយោគ និងក្រុមហ៊ុននានាដែលកំពុងកសាងសេដ្ឋកិច្ចកម្ពុជា។",
    ),
    avatarSeed: "rithy-vong",
    social: { x: "#", telegram: "#", email: "rithy@sovann.example" },
    joinedAt: "2015-01-10",
  },
  {
    slug: "sreypov-kim",
    name: "Sreypov Kim",
    nameKhmer: "គីម ស្រីពៅ",
    role: L("Technology Reporter", "អ្នកយកព័ត៌មានផ្នែកបច្ចេកវិទ្យា"),
    bio: L(
      "Sreypov writes about AI, startups and how technology changes daily life in Cambodia.",
      "ស្រីពៅ សរសេរអំពីបញ្ញាសិប្បនិម្មិត ស្តារតាប់ និងរបៀបដែលបច្ចេកវិទ្យាផ្លាស់ប្តូរជីវិតប្រចាំថ្ងៃនៅកម្ពុជា។",
    ),
    avatarSeed: "sreypov-kim",
    social: { x: "#", telegram: "#" },
    joinedAt: "2019-02-20",
  },
  {
    slug: "dara-meas",
    name: "Dara Meas",
    nameKhmer: "មាស ដារ៉ា",
    role: L("Sports Editor", "និពន្ធនាយកផ្នែកកីឡា"),
    bio: L(
      "Dara has covered Cambodian football for over a decade, from provincial leagues to the national team.",
      "ដារ៉ា គ្របដណ្តប់កីឡាបាល់ទាត់កម្ពុជាអស់រយៈពេលជាងមួយទសវត្សរ៍ ពីលីកខេត្តរហូតដល់ក្រុមជម្រើសជាតិ។",
    ),
    avatarSeed: "dara-meas",
    social: { facebook: "#", x: "#" },
    joinedAt: "2013-08-01",
  },
  {
    slug: "chanbopha-soeung",
    name: "Chanbopha Soeung",
    nameKhmer: "សឿង ច័ន្ទបុប្ផា",
    role: L("Entertainment & Culture Writer", "អ្នកនិពន្ធផ្នែកកម្សាន្ត និងវប្បធម៌"),
    bio: L(
      "Chanbopha covers music, film and the artists keeping Khmer culture alive.",
      "ច័ន្ទបុប្ផា គ្របដណ្តប់តន្ត្រី ភាពយន្ត និងសិល្បករដែលបន្តរក្សាវប្បធម៌ខ្មែរឱ្យនៅរស់។",
    ),
    avatarSeed: "chanbopha-soeung",
    social: { facebook: "#", telegram: "#" },
    joinedAt: "2018-05-05",
  },
  {
    slug: "vicheka-ly",
    name: "Vicheka Ly",
    nameKhmer: "លី វិចេកា",
    role: L("Lifestyle & Travel Writer", "អ្នកនិពន្ធផ្នែកជីវិត និងការធ្វើដំណើរ"),
    bio: L(
      "Vicheka explores food, travel and the everyday textures of Cambodian life.",
      "វិចេកា ស្វែងយល់ពីម្ហូប ការធ្វើដំណើរ និងទិដ្ឋភាពប្រចាំថ្ងៃនៃជីវិតកម្ពុជា។",
    ),
    avatarSeed: "vicheka-ly",
    social: { telegram: "#", x: "#" },
    joinedAt: "2020-09-12",
  },
  {
    slug: "sovannara-heng",
    name: "Sovannara Heng",
    nameKhmer: "ហេង សុវណ្ណារ៉ា",
    role: L("World Desk Reporter", "អ្នកយកព័ត៌មានផ្នែកពិភពលោក"),
    bio: L(
      "Sovannara tracks regional and global developments, from ASEAN halls to the Mekong basin.",
      "សុវណ្ណារ៉ា តាមដានព្រឹត្តិការណ៍ក្នុងតំបន់ និងពិភពលោក ពីវេទិកាអាស៊ាន រហូតដល់អាងទន្លេមេគង្គ។",
    ),
    avatarSeed: "sovannara-heng",
    social: { x: "#" },
    joinedAt: "2017-11-03",
  },
  {
    slug: "kunthea-ros",
    name: "Kunthea Ros",
    nameKhmer: "រស់ គន្ធា",
    role: L("Opinion Columnist", "អ្នកសរសេរអត្ថបទយោបល់"),
    bio: L(
      "Kunthea writes commentary on society, environment and the future of Cambodia.",
      "គន្ធា សរសេរអត្ថាធិប្បាយអំពីសង្គម បរិស្ថាន និងអនាគតរបស់កម្ពុជា។",
    ),
    avatarSeed: "kunthea-ros",
    social: { facebook: "#", telegram: "#" },
    joinedAt: "2016-04-18",
  },
  {
    slug: "phirun-nop",
    name: "Phirun Nop",
    nameKhmer: "ណុប ភីរុណ",
    role: L("Investigative Reporter", "អ្នកយកព័ត៌មានស៊ើបអង្កេត"),
    bio: L(
      "Phirun goes deep on the stories that matter — communities, water, education and the provinces.",
      "ភីរុណ ស្វែងយល់ស៊ីជម្រៅលើរឿងរ៉ាវសំខាន់ៗ — សហគមន៍ ទឹក ការអប់រំ និងតាមខេត្ត។",
    ),
    avatarSeed: "phirun-nop",
    social: { telegram: "#", email: "phirun@sovann.example" },
    joinedAt: "2018-01-22",
  },
  {
    slug: "sokha-yen",
    name: "Sokha Yen",
    nameKhmer: "យ៉េន សុខា",
    role: L("Photojournalist", "អ្នកយករូបថតសារព័ត៌មាន"),
    bio: L(
      "Sokha photographs Cambodia's people and places, one frame at a time.",
      "សុខា ថតរូបប្រជាជន និងទីកន្លែងនានារបស់កម្ពុជា រូបមួយសន្លឹកម្តងៗ។",
    ),
    avatarSeed: "sokha-yen",
    social: { facebook: "#" },
    joinedAt: "2019-07-30",
  },
  {
    slug: "bora-tep",
    name: "Bora Tep",
    nameKhmer: "តេប បូរ៉ា",
    role: L("Multimedia Editor", "និពន្ធនាយកផ្នែកពហុមេឌៀ"),
    bio: L(
      "Bora produces video and interactive storytelling for the Sovann newsroom.",
      "បូរ៉ា ផលិតវីដេអូ និងរឿងរ៉ាវអន្តរកម្មសម្រាប់ក្រុមកាសែត សូវ៉ាន់។",
    ),
    avatarSeed: "bora-tep",
    social: { x: "#", telegram: "#" },
    joinedAt: "2021-03-08",
  },
  {
    slug: "kimheng-oun",
    name: "Kimheng Oun",
    nameKhmer: "អ៊ុន គឹមហេង",
    role: L("Video Journalist", "អ្នកយកព័ត៌មានវីដេអូ"),
    bio: L(
      "Kimheng films and edits short documentaries on city life, transport and the stories moving Cambodia forward.",
      "គឹមហេង ថត និងកែសម្រួលភាពយន្តឯកសារខ្លីៗ អំពីជីវិតទីក្រុង ការដឹកជញ្ជូន និងរឿងរ៉ាវដែលជំរុញកម្ពុជាឱ្យឆ្ពោះទៅមុខ។",
    ),
    avatarSeed: "kimheng-oun",
    social: { x: "#", telegram: "#" },
    joinedAt: "2022-06-14",
  },
  {
    slug: "sreyleak-nou",
    name: "Sreyleak Nou",
    nameKhmer: "នូ ស្រីលាក់",
    role: L("Health & Science Reporter", "អ្នកយកព័ត៌មានផ្នែកសុខាភិបាល និងវិទ្យាសាស្ត្រ"),
    bio: L(
      "Sreyleak covers public health, climate science and the researchers working to protect Cambodia's communities.",
      "ស្រីលាក់ គ្របដណ្តប់សុខភាពសាធារណៈ វិទ្យាសាស្ត្រអាកាសធាតុ និងអ្នកស្រាវជ្រាវដែលខិតខំការពារសហគមន៍កម្ពុជា។",
    ),
    avatarSeed: "sreyleak-nou",
    social: { x: "#" },
    joinedAt: "2021-11-02",
  },
  {
    slug: "piseth-kim",
    name: "Piseth Kim",
    nameKhmer: "គីម ពិសិដ្ឋ",
    role: L("Data & Business Reporter", "អ្នកយកព័ត៌មានទិន្នន័យ និងធុរកិច្ច"),
    bio: L(
      "Piseth turns spreadsheets into stories — tracking trade, prices and the numbers behind Cambodia's economy.",
      "ពិសិដ្ឋ បំប្លែងតារាងទិន្នន័យទៅជារឿងរ៉ាវ — តាមដានពាណិជ្ជកម្ម តម្លៃ និងតួលេខនៅពីក្រោយសេដ្ឋកិច្ចកម្ពុជា។",
    ),
    avatarSeed: "piseth-kim",
    social: { telegram: "#", email: "piseth@sovann.example" },
    joinedAt: "2020-01-19",
  },
];

export const authorBySlug = new Map(authors.map((a) => [a.slug, a]));

export function getAuthor(slug: string): Author | undefined {
  return registeredAuthor(slug) ?? authorBySlug.get(slug);
}
