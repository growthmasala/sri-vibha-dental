import Link from "next/link";
import CTABanner from "@/components/CTABanner";

export const metadata = {
  title: "Root Canal Treatment in Mahabubnagar",
  description:
    "Painless root canal treatment at Sri Vibha Dental Clinic, Mahabubnagar. Led by Dr. Raghu Vardhan. Single-visit options. Rated 5.0★. Call +91 63004 20769.",
  alternates: { canonical: "/root-canal" },
};

const process = [
  { step: 1, title: "Consultation & X-Ray", desc: "We examine the tooth, take a digital X-ray, and explain the treatment plan clearly before anything begins." },
  { step: 2, title: "Anaesthesia & Comfort", desc: "Local anaesthesia numbs the area completely so you feel zero pain during the procedure." },
  { step: 3, title: "Cleaning the Canals", desc: "Infected pulp tissue is carefully removed and the root canals are cleaned, shaped, and disinfected." },
  { step: 4, title: "Sealing & Restoration", desc: "The canals are sealed with a biocompatible material and the tooth is restored with a crown for full strength." },
];

const benefits = [
  "Preserves Natural Tooth",
  "Eliminates Infection & Pain",
  "Single-Visit Procedure",
  "Cost-Effective Long Term",
  "Modern Painless Technique",
  "Tooth Looks & Functions Normally",
];

const faqs = [
  { q: "Is root canal treatment painful?", a: "Not at all. With modern anaesthesia and techniques, the procedure is virtually painless. Most patients say it feels similar to getting a filling done." },
  { q: "How many appointments does it take?", a: "At Sri Vibha Dental Clinic, we offer single-visit root canal treatments for most cases. Complex cases may require two visits." },
  { q: "What happens after a root canal?", a: "You may feel mild soreness for a day or two, manageable with over-the-counter painkillers. A crown is placed within a week to protect the treated tooth." },
  { q: "How do I know if I need a root canal?", a: "Common signs include persistent toothache, sensitivity to hot or cold, darkening of the tooth, swelling in the gums, or pain while chewing. An X-ray confirms the diagnosis." },
  { q: "What if I leave an infected tooth untreated?", a: "The infection can spread to the jawbone, cause an abscess, and lead to tooth loss. Early treatment saves the tooth and prevents complications." },
];

const related = [
  { title: "Dental Implants", href: "/dental-implants", icon: "implantology" },
  { title: "Smile Designing", href: "/services", icon: "sentiment_very_satisfied" },
  { title: "General Dentistry", href: "/services", icon: "dentistry" },
];

export default function RootCanalPage() {
  return (
    <>
      {/* ── Banner ── */}
      <section className="bg-primary py-20 text-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <p className="text-blue-200 text-sm font-semibold mb-3 tracking-wider uppercase">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <span className="mx-2 opacity-50">/</span>
            Root Canal Treatment
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline leading-tight">
            Root Canal Treatment in Mahabubnagar
          </h1>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            Painless, single-visit root canal treatment to save your natural tooth — led by Dr.&nbsp;Raghu Vardhan.
          </p>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-surface py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface mb-6">
              Save Your Tooth. End the Pain.
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-4">
              A root canal removes the infected or inflamed pulp inside your tooth, cleans the canals, and seals them to prevent re-infection. It is one of the most common and successful dental procedures performed worldwide.
            </p>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              At Sri Vibha Dental Clinic, we use advanced rotary instruments and digital X-rays to make the process faster, safer, and completely painless. Most treatments are completed in a single visit.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {["5.0 Rated", "Single-Visit Options", "Rajendra Nagar"].map((badge) => (
                <span key={badge} className="bg-primary-light text-primary text-sm font-semibold px-4 py-2 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
            <Link
              href="tel:+916300420769"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary-dark transition-colors"
            >
              <span className="material-symbols-outlined">call</span>
              Book Your Appointment
            </Link>
          </div>
          <div className="bg-surface-container-low rounded-2xl aspect-[4/3] flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-30">image</span>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="bg-surface-container-lowest py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface text-center mb-4">
            How It Works
          </h2>
          <p className="text-on-surface-variant text-center max-w-2xl mx-auto mb-14">
            Our streamlined 4-step process ensures a comfortable and efficient experience.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary text-white text-xl font-bold flex items-center justify-center mx-auto mb-5">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold font-headline text-on-surface mb-2">{item.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="bg-surface py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface text-center mb-14">
            Benefits of Root Canal Treatment
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3 bg-surface-container-lowest border border-divider rounded-xl p-5">
                <span
                  className="material-symbols-outlined text-green-600 text-2xl mt-0.5 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span className="text-on-surface font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="bg-surface-container-lowest py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface text-center mb-14">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group bg-surface-container-lowest border border-divider rounded-xl overflow-hidden">
                <summary className="cursor-pointer px-6 py-5 font-semibold text-on-surface flex items-center justify-between gap-4">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-5 text-on-surface-variant leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related Services ── */}
      <section className="bg-surface py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface text-center mb-14">
            Related Services
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {related.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className="bg-surface-container-lowest border border-divider rounded-xl p-8 text-center hover:border-primary hover:shadow-lg transition-all group"
              >
                <span className="material-symbols-outlined text-primary text-4xl mb-4 block">{svc.icon}</span>
                <h3 className="text-lg font-bold font-headline text-on-surface group-hover:text-primary transition-colors">
                  {svc.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABanner
        title="Toothache? Don't Wait — Call Us Today."
        subtitle="Get painless root canal treatment at Sri Vibha Dental Clinic. Walk-ins welcome, appointments preferred."
        secondaryLabel="WhatsApp Us"
        secondaryHref="https://wa.me/916300420769?text=Hi%2C%20I%20need%20a%20root%20canal%20consultation"
        secondaryIcon="whatsapp"
      />

      {/* spacer for CTA overlap */}
      <div className="h-32 bg-surface" />
    </>
  );
}
