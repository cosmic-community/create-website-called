// app/causes/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CauseCard from '@/components/CauseCard'
import ProgressBar from '@/components/ProgressBar'
import RichText from '@/components/RichText'
import { getAccent } from '@/lib/accents'
import { getCause, getCauses, getSiteSettings } from '@/lib/content'
import { formatCurrency, getMetafieldValue, toNumber } from '@/lib/cosmic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const cause = await getCause(slug)
  if (!cause) {
    return { title: 'Cause not found' }
  }
  return {
    title: cause.title,
    description: getMetafieldValue(cause.metadata?.summary) || undefined,
  }
}

export default async function CausePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [cause, allCauses, settings] = await Promise.all([
    getCause(slug),
    getCauses(),
    getSiteSettings(),
  ])

  if (!cause) {
    notFound()
  }

  const index = Math.max(
    0,
    allCauses.findIndex((item) => item.id === cause.id)
  )
  const accent = getAccent(index)
  const meta = cause.metadata
  const summary = getMetafieldValue(meta?.summary)
  const description = getMetafieldValue(meta?.description)
  const category = getMetafieldValue(meta?.category)
  const goal = toNumber(meta?.fundraising_goal)
  const raised = toNumber(meta?.amount_raised)
  const donationLink = getMetafieldValue(meta?.donation_link)
  const contactEmail = getMetafieldValue(settings?.metadata?.contact_email)
  const donationNote = getMetafieldValue(settings?.metadata?.donation_note)
  const image = meta?.cause_image
  const donateHref = donationLink || (contactEmail ? `mailto:${contactEmail}` : '/causes')
  const isExternal = donationLink.startsWith('http')
  const others = allCauses.filter((item) => item.id !== cause.id).slice(0, 3)

  return (
    <>
      <meta
        name="cosmic-context"
        content={JSON.stringify({ object_id: cause.id, object_type: cause.type })}
      />

      <section className="mx-auto max-w-6xl px-6 py-12">
        <Link href="/causes" className="text-sm font-semibold text-brand-purple-dark hover:underline">
          ← Back to all causes
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-3">
          <article className="lg:col-span-2">
            {image && (
              <img
                src={`${image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
                alt={cause.title}
                width={800}
                height={450}
                className="h-64 w-full rounded-3xl object-cover shadow-lg md:h-96"
              />
            )}
            {category && (
              <span
                className={`mt-6 inline-block rounded-full px-4 py-1 text-sm font-semibold ${accent.badge}`}
              >
                {category}
              </span>
            )}
            <h1 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-5xl">
              {cause.title}
            </h1>
            {summary && <p className="mt-4 text-xl text-slate-600">{summary}</p>}
            {description && (
              <div className="mt-8 text-lg leading-relaxed text-slate-700">
                <RichText content={description} />
              </div>
            )}
          </article>

          <aside className="lg:col-span-1">
            <div className={`sticky top-24 rounded-3xl border-t-8 bg-white p-6 shadow-xl ${accent.border}`}>
              <h2 className="text-xl font-bold text-slate-900">Support this cause</h2>
              {goal > 0 && (
                <div className="mt-5">
                  <p className="text-3xl font-extrabold text-slate-900">
                    {formatCurrency(raised)}
                  </p>
                  <p className="text-sm text-slate-500">raised of {formatCurrency(goal)} goal</p>
                  <ProgressBar raised={raised} goal={goal} barClass={accent.bar} />
                </div>
              )}
              <a
                href={donateHref}
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`mt-6 block rounded-full px-6 py-3 text-center text-lg font-bold shadow transition ${accent.button}`}
              >
                Donate Now
              </a>
              {donationNote && <p className="mt-4 text-sm text-slate-500">{donationNote}</p>}
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-brand-blue-light/50">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-2xl font-extrabold text-brand-blue-dark md:text-3xl">
              More Causes You Can Support
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {others.map((other, i) => (
                <CauseCard key={other.id} cause={other} index={index + i + 1} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}