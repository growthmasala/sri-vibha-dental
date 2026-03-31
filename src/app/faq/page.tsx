import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "FAQs about dental treatments at Sri Vibha Dental Clinic, Mahabubnagar — root canal, implants, whitening, braces, and general questions. Call +91 63004 20769.",
  alternates: { canonical: "/faq" },
};

const rootCanalFAQs = [
  {
    q: "Is root canal treatment painful?",
    a: "Not at all. With modern anaesthesia and rotary instruments, root canal treatment at Sri Vibha is virtually painless. Most patients say it feels no different from getting a filling. You may feel mild sensitivity for a day or two afterwards, which subsides on its own.",
  },
  {
    q: "How long does a root canal take?",
    a: "Most root canals are completed in a single sitting of 45-60 minutes. In rare cases involving severe infection, a second visit may be needed. Dr. Raghu Vardhan will let you know the expected timeline before starting.",
  },
  {
    q: "What happens if I don\u2019t get a root canal when I need one?",
    a: "An untreated infected tooth can lead to abscess formation, bone loss, and the spread of infection to neighbouring teeth or even other parts of the body. Early treatment saves the tooth and prevents costly complications later.",
  },
  {
    q: "Will my tooth last after a root canal?",
    a: "Yes. A properly treated and crowned tooth can last a lifetime with normal oral hygiene. We recommend a dental crown after root canal treatment to protect the tooth from fracture.",
  },
];

const implantFAQs = [
  {
    q: "Are dental implants suitable for everyone?",
    a: "Most adults with adequate jawbone density are good candidates. Conditions like uncontrolled diabetes or heavy smoking may require additional evaluation. Dr. Raghu Vardhan will assess your bone health and medical history before recommending implants.",
  },
  {
    q: "How long does the implant process take?",
    a: "The implant is placed in a single appointment (about 30-60 minutes). However, the implant needs 3-6 months to fuse with the bone before the final crown is placed. During this healing period, a temporary tooth is provided.",
  },
  {
    q: "How much do dental implants cost?",
    a: "Implant costs depend on the type of implant and whether additional procedures (like bone grafting) are needed. We offer transparent pricing with no hidden charges. Call us or visit the clinic for an exact quote after examination.",
  },
  {
    q: "Can a dental implant be done in one day?",
    a: "In select cases, immediate-loading implants allow a temporary crown on the same day. However, the permanent crown is placed after the implant integrates with the bone (3-6 months). Dr. Raghu Vardhan will advise what\u2019s best for your situation.",
  },
];

const whiteningFAQs = [
  {
    q: "How many shades whiter can my teeth get?",
    a: "Professional in-clinic whitening can brighten your teeth by 5-8 shades in a single visit. Results vary depending on the type and severity of staining. Dr. Raghu Vardhan will give you realistic expectations during consultation.",
  },
  {
    q: "Is professional whitening better than whitening toothpaste?",
    a: "Significantly. Whitening toothpastes only remove surface stains and may take months to show minor results. Professional whitening penetrates deeper, delivers faster and more dramatic results, and is supervised for safety.",
  },
  {
    q: "How long do whitening results last?",
    a: "Results typically last 1-2 years with good oral hygiene. Avoiding heavy staining from tea, coffee, tobacco, and red wine helps maintain brightness. Touch-up treatments can be done periodically.",
  },
  {
    q: "What is smile designing?",
    a: "Smile designing is a comprehensive cosmetic approach that combines multiple treatments \u2014 veneers, bonding, contouring, whitening \u2014 to create a perfectly balanced, natural-looking smile tailored to your facial features.",
  },
];

const generalFAQs = [
  {
    q: "What are the clinic timings?",
    a: "Sri Vibha Dental Clinic is open 7 days a week, from 9:00 AM to 9:00 PM (Monday to Sunday). We recommend booking an appointment to avoid waiting, but walk-ins are welcome.",
  },
  {
    q: "How do I book an appointment?",
    a: "You can call us at +91 63004 20769, send a WhatsApp message to the same number, or visit the clinic directly. We\u2019ll confirm your appointment slot within minutes.",
  },
  {
    q: "Do you see children?",
    a: "Yes! We treat patients of all ages, including children. Paediatric dental care includes routine check-ups, fluoride treatments, sealants, and early orthodontic assessment. We make the experience comfortable and friendly for kids.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: "Call us immediately at +91 63004 20769. We handle dental emergencies including severe toothache, knocked-out teeth, broken crowns, and swelling. If it\u2019s after hours, leave a WhatsApp message and we\u2019ll respond as soon as possible.",
  },
  {
    q: "Is the clinic hygienic and properly sterilised?",
    a: "Absolutely. We follow strict sterilisation protocols for every instrument using autoclaves. Disposable items are used wherever possible, and the clinic is sanitised between every patient. Your safety is our top priority.",
  },
];

function FAQSection({
  icon,
  iconBg,
  title,
  faqs,
}: {
  icon: string;
  iconBg: string;
  title: string;
  faqs: { q: string; a: string }[];
}) {
  return (
    <div className="max-w-[800px] mx-auto px-6">
      <div className="flex items-center gap-4 mb-8">
        <div
          className={`w-12 h-12 ${iconBg} rounded-lg flex items-center justify-center`}
        >
          <span className="material-symbols-outlined text-white text-[24px]">
            {icon}
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold font-headline text-on-surface">
          {title}
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.q}
            className="group bg-surface-container-lowest rounded-xl border border-gray-100"
          >
            <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-bold text-on-surface select-none list-none [&::-webkit-details-marker]:hidden">
              {faq.q}
              <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200 group-open:rotate-180 shrink-0">
                expand_more
              </span>
            </summary>
            <div className="px-6 pb-5">
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {faq.a}
              </p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Honest answers to the questions our patients ask most often."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-surface mb-5">
            Everything You Want to Know
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
            We believe informed patients make better decisions. Browse our most
            common questions below, or call us directly for anything not
            covered here.
          </p>
          <Link
            href="tel:+916300420769"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
            Call +91 63004 20769
          </Link>
        </div>
      </section>

      {/* Root Canal */}
      <section className="py-16 bg-surface-container-low">
        <FAQSection
          icon="dentistry"
          iconBg="bg-primary"
          title="Root Canal Treatment"
          faqs={rootCanalFAQs}
        />
      </section>

      {/* Dental Implants */}
      <section className="py-16 bg-white">
        <FAQSection
          icon="medical_services"
          iconBg="bg-[#22C55E]"
          title="Dental Implants"
          faqs={implantFAQs}
        />
      </section>

      {/* Whitening & Cosmetics */}
      <section className="py-16 bg-surface-container-low">
        <FAQSection
          icon="auto_awesome"
          iconBg="bg-[#F59E0B]"
          title="Whitening & Cosmetics"
          faqs={whiteningFAQs}
        />
      </section>

      {/* General Questions */}
      <section className="py-16 bg-white">
        <FAQSection
          icon="help"
          iconBg="bg-[#6B7280]"
          title="General Questions"
          faqs={generalFAQs}
        />
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <span className="material-symbols-outlined text-primary text-[48px] mb-4">
            help
          </span>
          <h2 className="text-2xl md:text-3xl font-bold font-headline text-on-surface mb-4">
            Still Have Questions?
          </h2>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            Can&apos;t find what you&apos;re looking for? Our team is happy to
            help. Call us or send a WhatsApp message and we&apos;ll get back
            to you right away.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="tel:+916300420769"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">
                call
              </span>
              Call Now
            </Link>
            <Link
              href="https://wa.me/916300420769"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1fb855] transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Ready to Book? We're Open 7 Days."
        subtitle="No waiting, no referrals. Walk in or call to schedule your appointment today."
        secondaryIcon="whatsapp"
        secondaryLabel="WhatsApp Us"
        secondaryHref="https://wa.me/916300420769"
      />

      <div className="h-24 bg-surface-container-low" />
    </>
  );
}
