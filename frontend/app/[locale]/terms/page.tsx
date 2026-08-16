import type { Metadata } from "next";
import { StaticPage, localize } from "@/components/static-page";
import { resolveLocale } from "@/lib/locale";
import { staticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(
    localize("Terms of Use", "លក្ខខណ្ឌប្រើប្រាស់", locale),
    localize("The rules for using sovann.example.", "ច្បាប់សម្រាប់ប្រើប្រាស់ sovann.example។", locale),
    `/${locale}/terms`,
    locale,
  );
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  return (
    <StaticPage
      title={localize("Terms of Use", "លក្ខខណ្ឌប្រើប្រាស់", locale)}
      lede={localize(
        "Short version: read us, share us, quote us with attribution — and don't misuse the site.",
        "កំណែខ្លី៖ អានយើង ចែករំលែកយើង ដកស្រង់យើងដោយបញ្ជាក់ប្រភព — ហើយកុំប្រើប្រាស់គេហទំព័រខុសគោលបំណង។",
        locale,
)}
      sections={[
        {
          heading: localize("Content", "ខ្លឹមសារ", locale),
          body: localize(
            "All text, photographs and graphics published by Sovann are protected by copyright. You may share links freely and quote short excerpts with attribution. Commercial republication requires written permission.",
            "អត្ថបទ រូបថត និងក្រាហ្វិកទាំងអស់ដែលផ្សាយដោយ សូវ៉ាន់ ត្រូវបានការពារដោយច្បាប់រក្សាសិទ្ធិ។ អ្នកអាចចែករំលែកតំណដោយសេរី និងដកស្រង់សម្រង់ខ្លីៗដោយបញ្ជាក់ប្រភព។ ការបោះពុម្ពផ្សាយឡើងវិញក្នុងគោលបំណងពាណិជ្ជកម្ម ត្រូវការការអនុញ្ញាតជាលាយលក្ខណ៍អក្សរ។",
          locale,
          ),
        },
        {
          heading: localize("Acceptable use", "ការប្រើប្រាស់ដែលអាចទទួលយកបាន", locale),
          body: localize(
            "Do not attempt to disrupt the site, scrape it at unreasonable rates, or use it to distribute harmful or unlawful content.",
            "កុំព្យាយាមរំខានដល់គេហទំព័រ ចាប់យកទិន្នន័យក្នុងអត្រាមិនសមរម្យ ឬប្រើប្រាស់វាដើម្បីចែកចាយខ្លឹមសារបង្កគ្រោះថ្នាក់ ឬខុសច្បាប់។",
          locale,
          ),
        },
        {
          heading: localize("No warranty", "គ្មានការធានា", locale),
          body: localize(
            "The site is provided 'as is'. We work hard to be accurate, but we do not guarantee that every article is error-free, and we are not liable for decisions made based on our reporting.",
            "គេហទំព័រត្រូវបានផ្តល់ជូន «ដូចដែលវាគឺ»។ យើងខំប្រឹងដើម្បីភាពត្រឹមត្រូវ ប៉ុន្តែយើងមិនធានាថារាល់អត្ថបទគ្មានកំហុសទេ ហើយយើងមិនទទួលខុសត្រូវចំពោះការសម្រេចចិត្តដែលធ្វើឡើងដោយផ្អែកលើការរាយការណ៍របស់យើងឡើយ។",
          locale,
          ),
        },
        {
          heading: localize("Changes", "ការផ្លាស់ប្តូរ", locale),
          body: localize(
            "We may update these terms; significant changes will be announced on this page.",
            "យើងអាចធ្វើបច្ចុប្បន្នភាពលក្ខខណ្ឌទាំងនេះ; ការផ្លាស់ប្តូរសំខាន់ៗនឹងត្រូវបានប្រកាសនៅលើទំព័រនេះ។",
          locale,
          ),
        },
      ]}
      locale={locale}
    />
  );
}
