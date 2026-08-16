import type { Metadata } from "next";
import { StaticPage, localize } from "@/components/static-page";
import { resolveLocale } from "@/lib/locale";
import { staticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(
    localize("Privacy Policy", "គោលការណ៍ឯកជនភាព", locale),
    localize("How Sovann handles your data.", "របៀបដែល សូវ៉ាន់ គ្រប់គ្រងទិន្នន័យរបស់អ្នក។", locale),
    `/${locale}/privacy`,
    locale,
  );
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  return (
    <StaticPage
      title={localize("Privacy Policy", "គោលការណ៍ឯកជនភាព", locale)}
      lede={localize(
        "We collect as little as possible, and we are clear about what we do with it.",
        "យើងប្រមូលទិន្នន័យតិចបំផុតតាមដែលអាចធ្វើបាន ហើយយើងច្បាស់លាស់អំពីអ្វីដែលយើងធ្វើជាមួយវា។",
        locale,
)}
      sections={[
        {
          heading: localize("What we collect", "អ្វីដែលយើងប្រមូល", locale),
          body: localize(
            "Today, this site stores only your preferences on your own device — the language you choose and your saved-articles list (in local storage), plus your color theme. Nothing is sent to a server.",
            "សព្វថ្ងៃនេះ គេហទំព័រនេះរក្សាទុកតែចំណូលចិត្តរបស់អ្នកនៅលើឧបករណ៍របស់អ្នកផ្ទាល់ — ភាសាដែលអ្នកជ្រើសរើស និងបញ្ជីអត្ថបទដែលបានរក្សាទុក (ក្នុង local storage) ព្រមទាំងរបៀបពណ៌របស់អ្នក។ គ្មានអ្វីត្រូវបានផ្ញើទៅម៉ាស៊ីនមេទេ។",
          locale,
          ),
        },
        {
          heading: localize("Future analytics & subscriptions", "ការវិភាគ និងការជាវនាពេលអនាគត", locale),
          body: localize(
            "When analytics, newsletters or accounts are introduced, this policy will be updated in plain language before launch. Newsletter emails will be used only to send the newsletter, with an easy unsubscribe.",
            "នៅពេលដាក់ឱ្យដំណើរការការវិភាគ ព្រឹត្តិបត្រ ឬគណនី គោលការណ៍នេះនឹងត្រូវបានធ្វើបច្ចុប្បន្នភាពជាភាសាច្បាស់លាស់ មុនពេលចាប់ផ្តើម។ អ៊ីមែលព្រឹត្តិបត្រ នឹងត្រូវប្រើសម្រាប់ផ្ញើព្រឹត្តិបត្រតែប៉ុណ្ណោះ ជាមួយការឈប់ជាវងាយស្រួល។",
          locale,
          ),
        },
        {
          heading: localize("Cookies", "ខូគី", locale),
          body: localize(
            "We use a cookie only to remember your language preference. No third-party advertising cookies are set on this demo build.",
            "យើងប្រើខូគីតែដើម្បីចងចាំចំណូលចិត្តភាសារបស់អ្នកប៉ុណ្ណោះ។ គ្មានខូគីផ្សាយពាណិជ្ជកម្មពីភាគីទីបីត្រូវបានកំណត់លើកំណែសាកល្បងនេះទេ។",
          locale,
          ),
        },
        {
          heading: localize("Your rights", "សិទ្ធិរបស់អ្នក", locale),
          body: localize(
            "You can clear your saved list and preferences at any time through your browser. For any privacy question: privacy@sovann.example.",
            "អ្នកអាចសម្អាតបញ្ជីរក្សាទុក និងចំណូលចិត្តរបស់អ្នកនៅពេលណាក៏បាន តាមរយៈកម្មវិធីរុករករបស់អ្នក។ សម្រាប់សំណួរឯកជនភាពណាមួយ៖ privacy@sovann.example។",
          locale,
          ),
        },
      ]}
      locale={locale}
    />
  );
}
