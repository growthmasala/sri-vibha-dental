import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";

export const metadata = {
  title: "Dental Treatments in Mahabubnagar",
  description:
    "Explore all dental treatments at Sri Vibha Dental Clinic, Mahabubnagar — root canal, implants, teeth whitening, braces, smile designing & more. Led by Dr. Raghu Vardhan. Call +91 63004 20769.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    icon: "medical_services",
    title: "Root Canal Treatment",
    description:
      "Save your natural tooth with painless, single-sitting root canal therapy using advanced rotary instruments. We treat infected or damaged teeth so you can chew comfortably again.",
    href: "/root-canal",
    linkLabel: "Learn More",
    badge: "root canal treatment mahabubnagar",
  },
  {
    icon: "vital_signs",
    title: "Dental Implants",
    description:
      "Replace missing teeth permanently with titanium implants that look, feel, and function like natural teeth. A long-lasting solution backed by precision planning.",
    href: "/dental-implants",
    linkLabel: "Learn More",
    badge: "dental implants mahabubnagar",
  },
  {
    icon: "auto_fix_high",
    title: "Teeth Whitening",
    description:
      "Brighten your smile by up to 8 shades in a single visit with safe, in-clinic whitening treatments. Remove years of stains from tea, coffee, and tobacco.",
    href: "/teeth-whitening",
    linkLabel: "Learn More",
    badge: "teeth whitening mahabubnagar",
  },
  {
    icon: "grid_view",
    title: "Braces & Aligners",
    description:
      "Straighten crooked or misaligned teeth with metal braces, ceramic braces, or clear aligners. Customised treatment plans for children, teens, and adults.",
    href: "/services",
    linkLabel: "Learn More",
    badge: "braces aligners mahabubnagar",
  },
  {
    icon: "face",
    title: "Smile Designing",
    description:
      "Transform your entire smile with a combination of veneers, bonding, and contouring. We design a smile that complements your face and boosts your confidence.",
    href: "/services",
    linkLabel: "Learn More",
    badge: "smile designing mahabubnagar",
  },
  {
    icon: "dentistry",
    title: "General Dentistry",
    description:
      "Routine check-ups, cleanings, fillings, and extractions for the whole family. Preventive care that catches problems early and keeps your oral health on track.",
    href: "/contact",
    linkLabel: "Book a Check-up",
    badge: "dentist mahabubnagar",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner */}
      <PageBanner
        title="Dental Treatments in Mahabubnagar"
        subtitle="From routine check-ups to advanced cosmetic care — all under one roof, led by Dr. Raghu Vardhan."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Intro Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-surface mb-5">
            Comprehensive Dental Care for Every Need
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Whether you need a simple cleaning or a complete smile makeover, Sri
            Vibha Dental Clinic provides every treatment you need — with modern
            equipment, gentle hands, and honest advice. No unnecessary
            procedures, no surprise bills.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 pb-24 bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-surface-container-lowest p-10 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-[28px]">
                    {service.icon}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-headline text-on-surface mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-on-surface-variant leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Keyword Badge */}
                <span className="inline-block bg-primary-light text-primary text-xs font-semibold px-3 py-1 rounded-full mb-5">
                  {service.badge}
                </span>

                {/* Link */}
                <div>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all"
                  >
                    {service.linkLabel}
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Not Sure Which Treatment You Need?"
        subtitle="Dr. Raghu Vardhan will examine your case and recommend the best treatment plan — no pressure, no unnecessary procedures."
        secondaryIcon="whatsapp"
        secondaryLabel="WhatsApp Us"
        secondaryHref="https://wa.me/916300420769"
      />

      {/* Spacer for CTA overlap */}
      <div className="h-24 bg-surface-container-low" />
    </>
  );
}
