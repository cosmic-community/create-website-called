import Link from 'next/link'
import ProgressBar from '@/components/ProgressBar'
import { getAccent } from '@/lib/accents'
import { formatCurrency, getMetafieldValue, toNumber } from '@/lib/cosmic'
import type { Cause } from '@/types'

interface CauseCardProps {
  cause: Cause
  index?: number
}

export default function CauseCard({ cause, index = 0 }: CauseCardProps) {
  const accent = getAccent(index)
  const image = cause.metadata?.cause_image
  const category = getMetafieldValue(cause.metadata?.category)
  const summary = getMetafieldValue(cause.metadata?.summary)
  const goal = toNumber(cause.metadata?.fundraising_goal)
  const raised = toNumber(cause.metadata?.amount_raised)

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/causes/${cause.slug}`} className="block">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={cause.title}
            width={400}
            height={250}
            className="h-52 w-full object-cover"
          />
        ) : (
          <div className={`flex h-52 w-full items-center justify-center text-5xl ${accent.badge}`}>
            💚
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        {category && (
          <span
            className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${accent.badge}`}
          >
            {category}
          </span>
        )}
        <h3 className="mt-3 text-xl font-bold text-slate-900">
          <Link href={`/causes/${cause.slug}`} className="hover:underline">
            {cause.title}
          </Link>
        </h3>
        {summary && <p className="mt-2 flex-1 text-sm text-slate-600">{summary}</p>}
        {goal > 0 && (
          <div className="mt-4">
            <ProgressBar raised={raised} goal={goal} barClass={accent.bar} />
            <p className="mt-2 text-xs text-slate-500">
              {formatCurrency(raised)} raised of {formatCurrency(goal)}
            </p>
          </div>
        )}
        <Link
          href={`/causes/${cause.slug}`}
          className={`mt-5 rounded-full px-5 py-2.5 text-center text-sm font-bold transition ${accent.button}`}
        >
          Learn More &amp; Donate
        </Link>
      </div>
    </article>
  )
}