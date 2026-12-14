import type { Metadata } from 'next'
import CauseCard from '@/components/CauseCard'
import { getCauses } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Our Causes',
  description: 'Browse the causes supported by Vote 4 Kids and make a donation.',
}

export default async function CausesPage() {
  const causes = await getCauses()

  return (
    <>
      <section className="bg-gradient-to-r from-brand-green via-brand-purple to-brand-blue">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center text-white">
          <h1 className="text-4xl font-extrabold md:text-5xl">Our Causes</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Every cause below is making a real difference for kids and animals in need. Pick one
            and give today.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        {causes.length === 0 ? (
          <p className="text-center text-slate-600">
            No causes have been published yet. Please check back soon!
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {causes.map((cause, index) => (
              <CauseCard key={cause.id} cause={cause} index={index} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}