import type { Metadata } from "next";
import { StaticPage, localize } from "@/components/static-page";
import { resolveLocale } from "@/lib/locale";
import { staticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(
    localize("Advertise", "ផ្សាយពាណិជ្ជកម្ម", locale),
    localize("Reach Cambodia's engaged readers.", "ទៅដល់អ្នកអានដែលមានការចូលរួមរបស់កម្ពុជា។", locale),
    `/${locale}/advertise`,
    locale,
  );
}

export default async function AdvertisePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  return (
    <StaticPage
      title={localize("Advertise with Sovann", "ផ្សាយពាណិជ្ជកម្មជាមួយ សូវ៉ាន់", locale)}
      lede={localize(
        "We keep advertising clearly separate from journalism — it's a rule, not a request. Within that rule, we offer flexible formats for every budget.",
        "យើងរក្សាការផ្សាយពាណិជ្ជកម្មឱ្យដាច់ដោយឡែកពីការងារសារព័ត៌មាន — នេះជាច្បាប់ មិនមែនជាការស្នើសុំទេ។ ក្នុងច្បាប់នេះ យើងផ្តល់ទម្រង់បត់បែនសម្រាប់គ្រប់ថវិកា។",
        locale,
)}
      sections={[
        {
          heading: localize("Our formats", "ទម្រង់របស់យើង", locale),
          list: [
            localize("Leaderboard & banner ads — labelled placements across the site", "ផ្ទាំងពាណិជ្ជកម្មលីដបូត និងបដា — កន្លែងដាក់ដែលមានស្លាកសញ្ញាទូទាំងគេហទំព័រ", locale),
            localize("In-content placements — one ad per article, clearly framed", "កន្លែងក្នុងខ្លឹមសារ — ពាណិជ្ជកម្មមួយកន្លែងក្នុងមួយអត្ថបទ មានស៊ុមច្បាស់លាស់", locale),
            localize("Sidebar & mobile units — responsive, unobtrusive", "អង្គភាពចំហៀង និងទូរស័ព្ទ — ឆ្លើយតប និងមិនរំខាន", locale),
            localize("Sponsored stories — written to our standards, always labelled", "រឿងរ៉ាវឧបត្ថម្ភ — សរសេរតាមស្តង់ដាររបស់យើង តែងតែមានស្លាកសញ្ញា", locale),
            localize("Sponsored sections — a branded area on the homepage", "ផ្នែកឧបត្ថម្ភ — តំបន់ម៉ាកយីហោនៅលើទំព័រដើម", locale),
          ],
        },
        {
          heading: localize("Our commitment to readers", "ការប្តេជ្ញាចិត្តរបស់យើងចំពោះអ្នកអាន", locale),
          body: localize(
            "Every advertisement is visually distinct from editorial content. Sponsored articles carry a visible 'Sponsored' label and are never written to look like news. We do not accept advertising that is deceptive, or that promotes harmful products.",
            "រាល់ការផ្សាយពាណិជ្ជកម្ម មានរូបរាងខុសពីខ្លឹមសារវិចារណកថា។ អត្ថបទឧបត្ថម្ភមានស្លាក «ឧបត្ថម្ភ» ដែលមើលឃើញច្បាស់ ហើយមិនដែលត្រូវបានសរសេរឱ្យមើលទៅដូចព័ត៌មានឡើយ។ យើងមិនទទួលយកការផ្សាយពាណិជ្ជកម្មដែលបោកបញ្ឆោត ឬផ្សព្វផ្សាយផលិតផលដែលបង្កគ្រោះថ្នាក់នោះទេ។",
          locale,
          ),
        },
        {
          heading: localize("Get in touch", "ទំនាក់ទំនង", locale),
          body: localize(
            "Advertising & partnerships: sales@sovann.example",
            "ការផ្សាយពាណិជ្ជកម្ម និងភាពជាដៃគូ៖ sales@sovann.example",
          locale,
          ),
        },
      ]}
      locale={locale}
    />
  );
}
