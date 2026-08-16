import type { Metadata } from "next";
import { StaticPage, localize } from "@/components/static-page";
import { resolveLocale } from "@/lib/locale";
import { staticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(
    localize("Editorial Policy", "គោលការណ៍វិចារណកថា", locale),
    localize("The standards our newsroom reports by.", "ស្តង់ដារដែលការិយាល័យព័ត៌មានយើងរាយការណ៍ដោយផ្អែកលើ។", locale),
    `/${locale}/editorial-policy`,
    locale,
  );
}

export default async function EditorialPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  return (
    <StaticPage
      title={localize("Editorial Policy", "គោលការណ៍វិចារណកថា", locale)}
      lede={localize(
        "These are the standards every Sovann story is held to. They exist so readers can trust what they read — and hold us to it.",
        "ទាំងនេះគឺជាស្តង់ដារដែលរឿងរ៉ាវទាំងអស់របស់ សូវ៉ាន់ ត្រូវបានទទួលខុសត្រូវ។ ពួកវាមានដើម្បីឱ្យអ្នកអានអាចជឿជាក់លើអ្វីដែលពួកគេអាន — ហើយទាមទារយើងឱ្យធ្វើតាម។",
        locale,
)}
      sections={[
        {
          heading: localize("Accuracy first", "ភាពត្រឹមត្រូវជាមុន", locale),
          body: localize(
            "We verify before we publish, name our sources where we can, and correct promptly and transparently when we get something wrong. Corrections are noted on the article itself.",
            "យើងផ្ទៀងផ្ទាត់មុនពេលផ្សាយ ដាក់ឈ្មោះប្រភពតាមលទ្ធភាព ហើយកែតម្រូវឱ្យបានឆាប់ និងតម្លាភាព នៅពេលយើងធ្វើខុស។ ការកែតម្រូវត្រូវបានកត់សម្គាល់លើអត្ថបទខ្លួនឯង។",
          locale,
          ),
        },
        {
          heading: localize("News, opinion, and advertising are separate", "ព័ត៌មាន យោបល់ និងការផ្សាយពាណិជ្ជកម្ម គឺដាច់ដោយឡែក", locale),
          body: localize(
            "Reported news does not contain advocacy. Opinion pieces are clearly labelled as opinion. Sponsored content is always marked 'Sponsored' and never presented as editorial.",
            "ព័ត៌មានផ្សាយត្រង់មិនមានការតស៊ូមតិទេ។ អត្ថបទយោបល់ត្រូវបានដាក់ស្លាកយ៉ាងច្បាស់ថាជាយោបល់។ ខ្លឹមសារឧបត្ថម្ភតែងតែត្រូវបានសម្គាល់ថា «ឧបត្ថម្ភ» ហើយមិនដែលបង្ហាញថាជាអត្ថបទរបស់ក្រុមនិពន្ធឡើយ។",
          locale,
          ),
        },
        {
          heading: localize("Sources and fairness", "ប្រភព និងយុត្តិធម៌", locale),
          body: localize(
            "We seek comment from those we write about, and we report their responses even when they are critical of us. Anonymous sourcing is used only when the information is vital and the source is genuinely at risk.",
            "យើងស្វែងរកមតិពីអ្នកដែលយើងសរសេរអំពី ហើយរាយការណ៍ការឆ្លើយតបរបស់ពួកគេ ទោះបីជាវារិះគន់យើងក៏ដោយ។ ការប្រើប្រភពអនាមិក ធ្វើឡើងតែនៅពេលព័ត៌មានសំខាន់ ហើយប្រភពពិតជាប្រឈមនឹងហានិភ័យ។",
          locale,
          ),
        },
        {
          heading: localize("Corrections policy", "គោលការណ៍កែតម្រូវ", locale),
          body: localize(
            "Significant errors are corrected with a note explaining what changed and why. To request a correction: corrections@sovann.example.",
            "កំហុសសំខាន់ៗត្រូវបានកែតម្រូវជាមួយកំណត់ចំណាំពន្យល់ពីអ្វីដែលបានផ្លាស់ប្តូរ និងមូលហេតុ។ ដើម្បីស្នើការកែតម្រូវ៖ corrections@sovann.example។",
          locale,
          ),
        },
        {
          heading: localize("Conflicts of interest", "ទំនាស់ផលប្រយោជន៍", locale),
          body: localize(
            "Journalists do not cover subjects in which they have a personal financial interest, and gifts or favours that could influence coverage are declined.",
            "អ្នកសារព័ត៌មានមិនគ្របដណ្តប់ប្រធានបទដែលពួកគេមានផលប្រយោជន៍ហិរញ្ញវត្ថុផ្ទាល់ខ្លួនទេ ហើយអំណោយ ឬការពេញចិត្តដែលអាចមានឥទ្ធិពលលើការគ្របដណ្តប់ ត្រូវបានបដិសេធ។",
          locale,
          ),
        },
      ]}
      locale={locale}
    />
  );
}
