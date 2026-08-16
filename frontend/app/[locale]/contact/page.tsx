import type { Metadata } from "next";
import { StaticPage, localize } from "@/components/static-page";
import { resolveLocale } from "@/lib/locale";
import { staticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(
    localize("Contact", "ទំនាក់ទំនង", locale),
    localize("Reach the Sovann newsroom.", "ទាក់ទងការិយាល័យព័ត៌មាន សូវ៉ាន់។", locale),
    `/${locale}/contact`,
    locale,
  );
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  return (
    <StaticPage
      title={localize("Contact Us", "ទំនាក់ទំនងយើង", locale)}
      lede={localize(
        "We want to hear from you — tips, questions, corrections, or feedback on our coverage.",
        "យើងចង់ស្តាប់ពីអ្នក — ព័ត៌មានជំនួយ សំណួរ ការកែតម្រូវ ឬមតិកែលម្អលើការគ្របដណ្តប់របស់យើង។",
        locale,
)}
      sections={[
        {
          heading: localize("Newsroom", "ការិយាល័យព័ត៌មាន", locale),
          body: localize(
            "For tips and story ideas: newsroom@sovann.example · For corrections: corrections@sovann.example",
            "សម្រាប់ព័ត៌មានជំនួយ និងគំនិតរឿង៖ newsroom@sovann.example · សម្រាប់ការកែតម្រូវ៖ corrections@sovann.example",
          locale,
          ),
        },
        {
          heading: localize("Advertising & partnerships", "ផ្សាយពាណិជ្ជកម្ម និងភាពជាដៃគូ", locale),
          body: localize(
            "For advertising and partnerships: sales@sovann.example — or see our advertising page.",
            "សម្រាប់ការផ្សាយពាណិជ្ជកម្ម និងភាពជាដៃគូ៖ sales@sovann.example — ឬមើលទំព័រផ្សាយពាណិជ្ជកម្មរបស់យើង។",
          locale,
          ),
        },
        {
          heading: localize("Office", "ការិយាល័យ", locale),
          body: localize(
            "Sovann Media, #123 Street 240, Phnom Penh, Cambodia.",
            "សូវ៉ាន់ មេឌៀ, ផ្ទះលេខ ១២៣ ផ្លូវ ២៤០ ភ្នំពេញ កម្ពុជា។",
          locale,
          ),
        },
        {
          heading: localize("Source protection", "ការការពារប្រភព", locale),
          body: localize(
            "We protect confidential sources. If you need to reach us securely, mention 'confidential' in the subject line and we will arrange a secure channel.",
            "យើងការពារប្រភពសម្ងាត់។ ប្រសិនបើអ្នកត្រូវការទាក់ទងយើងដោយសុវត្ថិភាព សូមសរសេរពាក្យ «confidential» ក្នុងប្រធានបទ ហើយយើងនឹងរៀបចំបណ្តាញសុវត្ថិភាព។",
          locale,
          ),
        },
      ]}
      locale={locale}
    />
  );
}
