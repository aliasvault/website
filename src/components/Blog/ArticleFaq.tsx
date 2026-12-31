import { getTranslations } from 'next-intl/server'
import Divider from '@/components/Common/Divider'
import FAQAccordion from '@/components/FAQ/FAQAccordion'
import RichText from '@/components/Lexical/RichText'
import type { ArticleFaqItem } from '@/lib/article-faq'
import { headingId } from '@/lib/lexical'

/** FAQ section below a blog post. Renders nothing without questions. */
export default async function ArticleFaq({ faq, locale }: { faq: ArticleFaqItem[]; locale: string }) {
  if (!faq.length) return null
  const t = await getTranslations({ locale })

  return (
    <div>
      <Divider className="mb-12 mt-14" />
      <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">{t('help.faqHeading')}</h2>
      <FAQAccordion
        embedded
        fullWidth
        items={faq.map((item, i) => ({
          id: i,
          slug: headingId(item.question),
          question: item.question,
          answer: <RichText data={item.answer} className="faq-answer" />,
        }))}
      />
    </div>
  )
}
