import type { Localized, Tag } from "../types";
import { registeredTag } from "./registry";

const L = (en: string, km: string): Localized => ({ en, km });

const raw: Array<[string, string]> = [
  ["Tourism", "ទេសចរណ៍"],
  ["Economy", "សេដ្ឋកិច្ច"],
  ["Digital", "ឌីជីថល"],
  ["AI", "បញ្ញាសិប្បនិម្មិត"],
  ["Finance", "ហិរញ្ញវត្ថុ"],
  ["Banking", "ធនាគារ"],
  ["Football", "បាល់ទាត់"],
  ["Basketball", "បាល់បោះ"],
  ["Education", "អប់រំ"],
  ["Health", "សុខាភិបាល"],
  ["Environment", "បរិស្ថាន"],
  ["Climate", "អាកាសធាតុ"],
  ["Culture", "វប្បធម៌"],
  ["Heritage", "បេតិកភណ្ឌ"],
  ["Music", "តន្ត្រី"],
  ["Film", "ភាពយន្ត"],
  ["Food", "ម្ហូប"],
  ["Travel", "ការធ្វើដំណើរ"],
  ["Wellness", "សុខភាពល្អ"],
  ["Youth", "យុវជន"],
  ["Angkor", "អង្គរ"],
  ["Mekong", "មេគង្គ"],
  ["ASEAN", "អាស៊ាន"],
  ["Startups", "ស្តារតាប់"],
  ["Rice", "ស្រូវអង្ករ"],
  ["Garments", "កាត់ដេរ"],
  ["Politics", "នយោបាយ"],
  ["Society", "សង្គម"],
  ["Technology", "បច្ចេកវិទ្យា"],
  ["City", "ទីក្រុង"],
  ["Sport", "កីឡា"],
  ["Agriculture", "កសិកម្ម"],
  ["Fisheries", "នេសាទ"],
  ["Hydropower", "វារីអគ្គិសនី"],
  ["Internet", "អ៊ីនធឺណិត"],
  ["Mobile", "ទូរស័ព្ទ"],
  ["Fintech", "ហិរញ្ញវត្ថុឌីជីថល"],
  ["Trade", "ពាណិជ្ជកម្ម"],
  ["Investment", "ការវិនិយោគ"],
  ["Transport", "ការដឹកជញ្ជូន"],
  ["Real Estate", "អចលនទ្រព្យ"],
  ["Khmer Food", "ម្ហូបខ្មែរ"],
  ["Fashion", "ម៉ូដ"],
  ["Photography", "ការថតរូប"],
  ["Women", "ស្ត្រី"],
  ["Disaster", "គ្រោះមហន្តរាយ"],
  ["Inflation", "អតិផរណា"],
  ["Energy", "ថាមពល"],
  ["Sustainable", "និរន្តរភាព"],
  ["Volunteers", "ស្ម័គ្រចិត្ត"],
];

export const tags: Tag[] = raw.map(([en, km]) => ({
  slug: en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  name: L(en, km),
}));

export const tagBySlug = new Map(tags.map((t) => [t.slug, t]));

export function getTag(slug: string): Tag | undefined {
  return registeredTag(slug) ?? tagBySlug.get(slug);
}
