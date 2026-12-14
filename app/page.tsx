import Link from 'next/link'
import CauseCard from '@/components/CauseCard'
import RichText from '@/components/RichText'
import { getCauses, getHomePage, getSiteSettings } from '@/lib/content'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Cause } from '@/types'

export default async function Home() {
  const [home, causes, settings] = await Promise.all([
    getHomePage(),
    getCauses(),
    getSiteSettings(),
  ])

  if (!home) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-4xl font-extrabold text-brand-green-dark">Welcome to Vote 4 Kids</h1>
        <p className="mt-4 text-slate-600">
          Home page content has not been published yet. Check back soon!
        </p>
        <Link
          href="/causes"
          className="mt-8 inline-block rounded-full bg-brand-green px-8 py-3 font-semibold text-white hover:bg-brand-green-dark"
        >
          View Our Causes
        </Link>
      </section>
    )
  }

  const meta = home.metadata
  const headline = getMetafieldValue(meta?.headline) || 'Vote 4 Kids'
  const subheadline = getMetafieldValue(meta?.subheadline)
  const mission = getMetafieldValue(meta?.mission_statement)
  const founderName = getMetafieldValue(meta?.founder_name) || 'Our Founder'
  const founderMessage = getMetafieldValue(meta?.founder_message)
  const heroImage = meta?.hero_image
  const founderPhoto = meta?.founder_photo
  const donationNote = getMetafieldValue(settings?.metadata?.donation_note)

  const connected: Cause[] = (meta?.featured_causes ?? []).filter(
    (cause): cause is Cause => Boolean(cause && typeof cause === 'object' && cause.slug)
  )
  const featuredCauses: Cause[] = connected.length > 0 ? connected : causes.slice(0, 3)

  return (
    <>
      <meta
        name="cosmic-context"
        content={JSON.stringify({ object_id: home.id, object_type: home.type })}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-green-light via-white to-brand-purple-light">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-brand-yellow-light px-4 py-1 text-sm font-semibold text-brand-yellow-dark">
              💛 Every vote counts
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              {headline}
            </h1>
            {subheadline && (
              <p className="mt-5 text-lg text-slate-600 md:text-xl">{subheadline}</p>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/causes"
                className="rounded-full bg-brand-green px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-brand-green-dark"
              >
                Donate to a Cause
              </Link>
              <a
                href="#founder"
                className="rounded-full border-2 border-brand-purple px-8 py-3 font-semibold text-brand-purple transition hover:bg-brand-purple hover:text-white"
              >
                Meet Our Founder
              </a>
            </div>
          </div>
          {heroImage && (
            <div className="relative">
              <div className="absolute -inset-3 rotate-2 rounded-3xl bg-brand-yellow/40" />
              <img
                src={`${heroImage.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                alt={headline}
                width={600}
                height={450}
                className="relative h-80 w-full rounded-3xl object-cover shadow-xl md:h-[26rem]"
              />
            </div>
          )}
        </div>
      </section>

      {/* Mission */}
      {mission && (
        <section className="bg-brand-green">
          <div className="mx-auto max-w-4xl px-6 py-14 text-center">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-yellow">
              Our Mission
            </h2>
            <p className="mt-4 text-2xl font-semibold leading-relaxed text-white md:text-3xl">
              {mission}
            </p>
          </div>
        </section>
      )}

      {/* Founder message */}
      {founderMessage && (
        <section id="founder" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-5">
            {founderPhoto && (
              <div className="md:col-span-2">
                <img
                  src={`${founderPhoto.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                  alt={founderName}
                  width={400}
                  height={400}
                  className="mx-auto h-72 w-72 rounded-full border-8 border-brand-purple-light object-cover shadow-xl md:h-80 md:w-80"
                />
              </div>
            )}
            <div className={founderPhoto ? 'md:col-span-3' : 'md:col-span-5'}>
              <h2 className="text-3xl font-extrabold text-brand-purple-dark md:text-4xl">
                A Message from {founderName}
              </h2>
              <div className="mt-6 rounded-2xl border-l-8 border-brand-purple bg-brand-purple-light/60 p-6 text-lg leading-relaxed text-slate-700">
                <RichText content={founderMessage} />
              </div>
              <p className="mt-4 font-semibold text-brand-purple-dark">— {founderName}, Founder</p>
            </div>
          </div>
        </section>
      )}

      {/* Featured causes */}
      {featuredCauses.length > 0 && (
        <section className="bg-brand-blue-light/50">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-brand-blue-dark md:text-4xl">
                  Featured Causes
                </h2>
                <p className="mt-2 text-slate-600">
                  Choose a cause close to your heart and make a difference today.
                </p>
              </div>
              <Link href="/causes" className="font-semibold text-brand-blue-dark hover:underline">
                See all causes →
              </Link>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredCauses.map((cause, index) => (
                <CauseCard key={cause.id} cause={cause} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Donation call to action */}
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900">Ready to make a difference?</h2>
        {donationNote && <p className="mt-4 text-lg text-slate-600">{donationNote}</p>}
        <Link
          href="/causes"
          className="mt-8 inline-block rounded-full bg-brand-yellow px-10 py-4 text-lg font-bold text-slate-900 shadow-lg transition hover:bg-brand-yellow-dark hover:text-white"
        >
          Give Today
        </Link>
      </section>
    </>
  )
}