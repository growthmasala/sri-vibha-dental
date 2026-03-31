import Link from "next/link";
import CTABanner from "@/components/CTABanner";

export const metadata = {
  title: "Dental Implants in Mahabubnagar",
  description:
    "Permanent dental implants at Sri Vibha Dental Clinic, Mahabubnagar. Expert care by Dr. Raghu Vardhan. Rated 5.0★. Call +91 63004 20769.",
  alternates: { canonical: "/dental-implants" },
};

const process = [
  { step: 1, title: "Consultation & Planning", desc: "We assess your oral health with digital X-rays and 3D scans, then create a personalised implant plan." },
  { step: 2, title: "Implant Placement", desc: "A titanium implant post is surgically placed into the jawbone under local anaesthesia — painless and precise." },
  { step: 3, title: "Osseointegration (Healing)", desc: "Over 3–6 months, the implant fuses with your jawbone, creating a rock-solid foundation for the new tooth." },
  { step: 4, title: "Crown Fitting", desc: "A custom-made ceramic crown is attached to the implant, giving you a tooth that looks and feels completely natural." },
];

const benefits = [
  "Permanent & Long-Lasting",
  "Look and Feel Natural",
  "Protects Jawbone",
  "No Impact on Adjacent Teeth",
  "Comfortable to Eat With",
  "Easy to Maintain",
];

const faqs = [
  { q: "Am I a suitable candidate for dental implants?", a: "Most adults with healthy gums and adequate jawbone are good candidates. During your consultation, Dr. Raghu Vardhan will evaluate your bone density and overall oral health to confirm suitability." },
  { q: "How long does the implant process take?", a: "The full process takes 3–6 months, mainly because the implant needs time to fuse with your jawbone (osseointegration). The surgical procedures themselves are quick — typically under an hour." },
  { q: "Is the implant procedure painful?", a: "No. The procedure is done under local anaesthesia, so you will not feel pain during placement. Mild soreness after the surgery is normal and managed easily with prescribed medication." },
  { q: "How do I care for my dental implant?", a: "Care for it like a natural tooth — brush twice daily, floss, and visit us for regular check-ups. Implants do not decay, but maintaining gum health around them is essential." },
  { q: "How much do dental implants cost?", a: "The cost depends on the type of implant, number of teeth being replaced, and whether bone grafting is needed. We offer transparent pricing and flexible payment options. Book a free consultation for an accurate estimate." },
];

const related = [
  { title: "Root Canal Treatment", href: "/root-canal", icon: "healing" },
  { title: "Smile Designing", href: "/services", icon: "sentiment_very_satisfied" },
  { title: "General Dentistry", href: "/services", icon: "dentistry" },
];

export default function DentalImplantsPage() {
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
            <span className="text-on-surface font-medium">Dental Implants</span>
          </p>
        </div>
      </div>

      {/* ── Banner ── */}
      <section className="bg-primary py-20 text-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline leading-tight">
            Dental Implants in Mahabubnagar
          </h1>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            Permanent, natural-looking replacement teeth — expertly placed by Dr.&nbsp;Raghu Vardhan at Sri Vibha Dental Clinic.
          </p>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-surface py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-on-surface mb-6">
              The Permanent Solution to Missing Teeth
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-4">
              Dental implants are titanium posts surgically placed into the jawbone to replace missing tooth roots. Once healed, they support a custom crown that looks, feels, and functions exactly like a natural tooth.
            </p>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              Unlike dentures or bridges, implants preserve your jawbone, do not affect neighbouring teeth, and can last a lifetime with proper care. At Sri Vibha Dental Clinic, we use premium implant systems and digital planning for predictable, long-lasting results.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {["5.0 Highly Rated", "Expert Implantologist", "Mahabubnagar"].map((chip) => (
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
              Book a Free Consultation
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
            From consultation to your brand-new tooth — here is what to expect.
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
            Benefits of Dental Implants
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
        title="Missing a Tooth? Let's Fix That."
        subtitle="Book a free implant consultation at Sri Vibha Dental Clinic. Walk-ins welcome, appointments preferred."
        secondaryLabel="WhatsApp Us"
        secondaryHref="https://wa.me/916300420769?text=Hi%2C%20I%20want%20to%20know%20about%20dental%20implants"
        secondaryIcon="whatsapp"
      />

      {/* spacer for CTA overlap */}
      <div className="h-32 bg-surface" />
    </>
  );
}
