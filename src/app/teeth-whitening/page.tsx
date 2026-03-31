import Link from "next/link";
import CTABanner from "@/components/CTABanner";

export const metadata = {
  title: "Teeth Whitening in Mahabubnagar",
  description:
    "Professional teeth whitening at Sri Vibha Dental Clinic, Mahabubnagar. Safe, fast results by Dr. Raghu Vardhan. Rated 5.0★. Call +91 63004 20769.",
  alternates: { canonical: "/teeth-whitening" },
};

const process = [
  { step: 1, title: "Consultation", desc: "We assess your teeth shade, check for any issues like cavities or gum problems, and confirm you are a good candidate for whitening." },
  { step: 2, title: "Gum Protection", desc: "A protective barrier is applied to your gums to shield the soft tissue from the whitening agent." },
  { step: 3, title: "Whitening Application", desc: "A clinical-grade whitening gel is applied to your teeth and activated with a special light for fast, even results." },
  { step: 4, title: "Results & Aftercare", desc: "You see visible results immediately. We provide aftercare tips to help your brighter smile last longer." },
];

const benefits = [
  "Clinical-Grade Results",
  "Safe for Enamel",
  "Even Coverage",
  "Fast (One Session)",
  "Minimises Sensitivity",
  "Long-Lasting",
];

const faqs = [
  { q: "Will teeth whitening work on my teeth?", a: "Professional whitening works well on most natural teeth with yellow or brown staining. During the consultation, we will assess your teeth and let you know the expected shade improvement." },
  { q: "Is teeth whitening safe?", a: "Yes. In-clinic whitening is done under professional supervision using approved, enamel-safe products. It is one of the safest cosmetic dental procedures available." },
  { q: "Will my teeth become sensitive after whitening?", a: "Some patients experience mild, temporary sensitivity for 24–48 hours. We use desensitising agents during and after the procedure to minimise discomfort." },
  { q: "How long do the whitening results last?", a: "Results typically last 6–12 months, depending on your diet and oral hygiene. Avoiding staining foods (coffee, tea, red wine) and tobacco helps maintain the brightness longer." },
  { q: "Can I whiten crowned or veneered teeth?", a: "Whitening agents only work on natural tooth enamel. Crowns, veneers, and fillings will not change shade. We can discuss options to match your restorations to your newly whitened teeth." },
];

const related = [
  { title: "Smile Designing", href: "/services", icon: "sentiment_very_satisfied" },
  { title: "Braces & Aligners", href: "/services", icon: "straighten" },
  { title: "General Dentistry", href: "/services", icon: "dentistry" },
];

export default function TeethWhiteningPage() {
  return (
    <>
      {/* ── Breadcrumb Bar ── */}
      <div className="bg-surface-container-low border-b border-divider">
        <div className="max-w-[1200px] mx-auto px-6 py-3">
          <p className="text-sm text-on-surface-variant">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-on-surface font-medium">Teeth Whitening</span>
          </p>
        </div>
      </div>

      {/* ── Banner ── */}
      <section className="bg-primary py-20 text-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline leading-tight">
            Teeth Whitening in Mahabubnagar
          </h1>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            Professional, safe teeth whitening for a visibly brighter smile — in just one session.
          </p>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-surface py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface mb-6">
              A Brighter Smile, Safely Done.
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-4">
              Over time, teeth can become stained by coffee, tea, tobacco, or simply ageing. Professional teeth whitening uses clinical-grade bleaching agents to remove deep stains that brushing alone cannot reach.
            </p>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              At Sri Vibha Dental Clinic, Dr. Raghu Vardhan performs in-office whitening treatments that deliver dramatic results in a single visit — safely, comfortably, and with minimal sensitivity.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {["5.0 Highly Rated", "One-Session Results", "Mahabubnagar"].map((chip) => (
                <span key={chip} className="bg-primary-light text-primary text-sm font-semibold px-4 py-2 rounded-full">
                  {chip}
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
            A simple, comfortable process — from start to a brighter finish.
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
            Benefits of Professional Whitening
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
        title="Ready for a Brighter Smile?"
        subtitle="Book a professional whitening session at Sri Vibha Dental Clinic. See results in one visit."
        secondaryLabel="WhatsApp Us"
        secondaryHref="https://wa.me/916300420769?text=Hi%2C%20I%20am%20interested%20in%20teeth%20whitening"
        secondaryIcon="whatsapp"
      />

      {/* spacer for CTA overlap */}
      <div className="h-32 bg-surface" />
    </>
  );
}
