import type { Metadata } from "next";
import { StaticPage, localize } from "@/components/static-page";
import { resolveLocale } from "@/lib/locale";
import { staticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(
    localize("About Us", "អំពីយើង", locale),
    localize("Who operates Sovann and what we stand for.", "អ្នកដែលដំណើរការ សូវ៉ាន់ និងអ្វីដែលយើងតំណាង។", locale),    `/${locale}/about`,
    locale,
  );
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  return (
    <StaticPage
      title={localize("About Sovann", "អំពី សូវ៉ាន់", locale)}
      lede={localize(
        "Sovann is an independent Cambodian digital news magazine — a modern newsroom for a modern Kingdom.",
        "សូវ៉ាន់ ជាទស្សនាវដ្តីព័ត៌មានឌីជីថលកម្ពុជាឯករាជ្យ — ជាការិយាល័យព័ត៌មានទំនើបសម្រាប់ព្រះរាជាណាចក្រទំនើប។",
        locale,
)}
      sections={[
        {
          heading: localize("Who we are", "យើងជានរណា", locale),
          body: localize(
            "Founded in Phnom Penh, Sovann publishes in Khmer and English, covering Cambodia, business, technology, sports, entertainment, lifestyle and the world — with the care of a magazine and the speed of a daily.",
            "សូវ៉ាន់ ត្រូវបានបង្កើតឡើងនៅភ្នំពេញ បោះពុម្ពផ្សាយជាភាសាខ្មែរ និងអង់គ្លេស គ្របដណ្តប់កម្ពុជា ធុរកិច្ច បច្ចេកវិទ្យា កីឡា កម្សាន្ត ជីវិតប្រចាំថ្ងៃ និងពិភពលោក — ដោយមានការថែទាំដូចទស្សនាវដ្តី និងល្បឿនដូចកាសែតប្រចាំថ្ងៃ។",
          locale,
          ),
        },
        {
          heading: localize("What we believe", "អ្វីដែលយើងជឿ", locale),
          body: localize(
            "We believe accurate information is infrastructure. We report with care, correct openly, and clearly separate news from opinion — and both from advertising.",
            "យើងជឿថាព័ត៌មានត្រឹមត្រូវគឺជាហេដ្ឋារចនាសម្ព័ន្ធ។ យើងរាយការណ៍ដោយយកចិត្តទុកដាក់ កែតម្រូវដោយបើកចំហ ហើយបំបែកយ៉ាងច្បាស់រវាងព័ត៌មាន និងយោបល់ — និងទាំងពីរនេះពីការផ្សាយពាណិជ្ជកម្ម។",
          locale,
          ),
        },
        {
          heading: localize("Our readers", "អ្នកអានរបស់យើង", locale),
          body: localize(
            "Our audience is Cambodia — in the capital and in the provinces, at home and abroad. We write for the person who wants to understand their country, not just scroll past it.",
            "ទស្សនិកជនរបស់យើងគឺកម្ពុជា — នៅរាជធានី និងតាមខេត្ត នៅក្នុងស្រុក និងក្រៅប្រទេស។ យើងសរសេរសម្រាប់អ្នកដែលចង់យល់ពីប្រទេសរបស់ខ្លួន មិនមែនត្រឹមតែរំលងកាត់វានោះទេ។",
          locale,
          ),
        },
        {
          heading: localize("Contact the newsroom", "ទំនាក់ទំនងការិយាល័យព័ត៌មាន", locale),
          body: localize(
            "Tips, questions and corrections: newsroom@sovann.example. We read everything, even when we can't reply to all of it.",
            "ព័ត៌មានជំនួយ សំណួរ និងការកែតម្រូវ៖ newsroom@sovann.example។ យើងអានរាល់សារ ទោះបីជាយើងមិនអាចឆ្លើយតបបានទាំងអស់ក៏ដោយ។",
          locale,
          ),
        },
      ]}
      locale={locale}
    />
  );
}
