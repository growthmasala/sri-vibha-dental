import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dr. Raghu Vardhan — Dentist in Mahabubnagar",
  description:
    "Meet Dr. Raghu Vardhan, lead dentist at Sri Vibha Dental Clinic in Rajendra Nagar, Mahabubnagar. Expert dental care, rated 5.0\u2605 by 314+ patients. Open 7 days. Call +91 63004 20769.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: "shield",
    title: "Patient Comfort First",
    description:
      "Every procedure is designed around your comfort. We explain each step, use gentle techniques, and ensure you feel safe throughout your visit.",
  },
  {
    icon: "biotech",
    title: "Modern Techniques",
    description:
      "From digital imaging to advanced rotary instruments, we use the latest dental technology to deliver precise, efficient, and painless treatments.",
  },
  {
    icon: "people",
    title: "Community-Centred",
    description:
      "We serve families across Mahabubnagar and surrounding areas. Building long-term relationships with our patients is at the heart of what we do.",
  },
  {
    icon: "event_available",
    title: "Accessible & Flexible",
    description:
      "Open 7 days a week, 9 AM to 9 PM. Walk-ins welcome. We work around your schedule so dental care never has to wait.",
  },
];

const stats = [
  { value: "5.0\u2605", label: "Google Rating" },
  { value: "314+", label: "Verified Reviews" },
  { value: "7 Days", label: "Open" },
  { value: "9AM\u20139PM", label: "Hours" },
];

const doctorHighlights = [
  "Experienced in root canals, implants, smile designing & more",
  "Trusted by 314+ patients with a perfect 5.0\u2605 Google rating",
  "Committed to honest, no-pressure treatment recommendations",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <PageBanner
        title="About Sri Vibha Dental Clinic"
        subtitle="Trusted dental care in the heart of Rajendra Nagar, Mahabubnagar."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Our Story */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left — Text */}
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
                Our Story
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-surface mb-6 leading-tight">
                Expert Dental Care, Trusted by 314+ Patients
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-5">
                Sri Vibha Dental Clinic was founded with a simple mission: to
                bring quality, affordable dental care to the people of
                Mahabubnagar. Located in Rajendra Nagar, we are a full-service
                dental clinic led by Dr. Raghu Vardhan, offering everything from
                routine check-ups to advanced cosmetic and restorative
                treatments.
              </p>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                We believe dental care should be comfortable, transparent, and
                accessible. That is why we are open 7 days a week, explain every
                treatment before we begin, and never recommend unnecessary
                procedures. Our patients trust us — and our 5.0-star Google
                rating reflects that commitment.
              </p>

              {/* Badge Chips */}
              <div className="flex flex-wrap gap-3">
                <span className="bg-primary-light text-primary text-sm font-semibold px-4 py-2 rounded-full">
                  5.0&#9733; Rated
                </span>
                <span className="bg-primary-light text-primary text-sm font-semibold px-4 py-2 rounded-full">
                  314+ Reviews
                </span>
                <span className="bg-primary-light text-primary text-sm font-semibold px-4 py-2 rounded-full">
                  Rajendra Nagar
                </span>
              </div>
            </div>

            {/* Right — Image Placeholder */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-[1.5rem] rotate-3 scale-[1.03]" />
              <div className="relative bg-gradient-to-br from-blue-100 to-blue-200 h-[420px] rounded-[1.5rem] flex flex-col items-center justify-center text-center px-6">
                <span className="material-symbols-outlined text-primary/30 text-[64px] mb-3">
                  photo_camera
                </span>
                <p className="text-on-surface-variant font-medium text-sm">
                  Clinic photo placeholder
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Doctor */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
              Meet the Doctor
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-surface">
              The Face Behind Your Smile
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left — Image Placeholder */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-[500px] rounded-[1.5rem] flex flex-col items-center justify-center text-center px-6">
                <span className="material-symbols-outlined text-primary/30 text-[64px] mb-3">
                  person
                </span>
                <p className="text-on-surface-variant font-medium text-sm">
                  Doctor photo placeholder
                </p>
              </div>
              {/* Floating card */}
              <div className="absolute bottom-6 right-6 bg-white rounded-xl shadow-lg px-5 py-3 flex items-center gap-3">
                <span className="text-2xl font-extrabold font-headline text-primary">
                  5.0&#9733;
                </span>
                <div className="text-xs text-on-surface-variant leading-tight">
                  <span className="font-bold text-on-surface block">
                    314+ Reviews
                  </span>
                  Google Rating
                </div>
              </div>
            </div>

            {/* Right — Bio */}
            <div>
              <span className="inline-block bg-primary-light text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
                Lead Dentist
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold font-headline text-on-surface mb-5">
                Dr. Raghu Vardhan
              </h3>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-5">
                Dr. Raghu Vardhan is the founder and lead dentist at Sri Vibha
                Dental Clinic. With years of hands-on experience in general,
                cosmetic, and restorative dentistry, he has built a practice
                rooted in patient trust and clinical excellence.
              </p>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                Known for his calm demeanour and thorough approach, Dr. Raghu
                takes the time to listen, explain, and tailor every treatment to
                each patient&apos;s needs. Whether it is a routine cleaning or a
                complex implant case, his goal is always the same: a healthy,
                confident smile.
              </p>

              {/* Bullet Points */}
              <ul className="space-y-4">
                {doctorHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-[22px] mt-0.5">
                      check_circle
                    </span>
                    <span className="text-on-surface-variant leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
              Our Values
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-surface">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item) => (
              <div
                key={item.title}
                className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mx-auto mb-5">
                  <span className="material-symbols-outlined text-primary text-[28px]">
                    {item.icon}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-headline text-on-surface mb-3">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-primary py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-extrabold font-headline mb-1">
                  {stat.value}
                </p>
                <p className="text-blue-100 text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Ready to Book Your Appointment?"
        subtitle="Call us directly or send a WhatsApp message. We are open 7 days a week, 9 AM to 9 PM."
        primaryHref="tel:+916300420769"
      />

      {/* Spacer for CTA overlap */}
      <div className="h-24 bg-surface" />
    </>
  );
}
