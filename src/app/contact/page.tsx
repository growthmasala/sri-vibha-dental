import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Sri Vibha Dental Clinic",
  description:
    "Contact Sri Vibha Dental Clinic, Rajendra Nagar, Mahabubnagar. Call +91 63004 20769, WhatsApp, or visit us. Open 7 days, 9 AM\u20139 PM. Book your appointment.",
  alternates: { canonical: "/contact" },
};

const GOOGLE_MAPS_URL =
  "https://maps.google.com/?q=Sri+Vibha+Dental+Clinic+Mahabubnagar";

const clinicHours = [
  { day: "Monday", time: "9:00 AM \u2013 9:00 PM" },
  { day: "Tuesday", time: "9:00 AM \u2013 9:00 PM" },
  { day: "Wednesday", time: "9:00 AM \u2013 9:00 PM" },
  { day: "Thursday", time: "9:00 AM \u2013 9:00 PM" },
  { day: "Friday", time: "9:00 AM \u2013 9:00 PM" },
  { day: "Saturday", time: "9:00 AM \u2013 9:00 PM" },
  { day: "Sunday", time: "9:00 AM \u2013 9:00 PM", badge: "Open" },
];

const serviceOptions = [
  "Root Canal Treatment",
  "Dental Implants",
  "Teeth Whitening",
  "Braces & Aligners",
  "Smile Designing",
  "General Check-up",
  "Other",
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        gradient={true}
        title="Contact Sri Vibha Dental Clinic"
        subtitle="Rajendra Nagar, Mahabubnagar \u2014 Open 7 days a week, 9 AM to 9 PM."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      {/* Contact Cards */}
      <section className="py-16 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Call */}
            <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mx-auto mb-5">
                <span className="material-symbols-outlined text-primary text-[28px]">
                  call
                </span>
              </div>
              <h3 className="text-lg font-bold font-headline text-on-surface mb-2">
                Call Us
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-5">
                Speak directly with our team to book an appointment or ask a
                question.
              </p>
              <Link
                href="tel:+916300420769"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  call
                </span>
                +91 63004 20769
              </Link>
            </div>

            {/* WhatsApp */}
            <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-[#DCFCE7] rounded-xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-7 h-7 fill-[#25D366]"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold font-headline text-on-surface mb-2">
                WhatsApp
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-5">
                Send us a message anytime. We typically reply within minutes
                during clinic hours.
              </p>
              <Link
                href="https://wa.me/916300420769"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#1fb855] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </Link>
            </div>

            {/* Visit */}
            <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mx-auto mb-5">
                <span className="material-symbols-outlined text-primary text-[28px]">
                  location_on
                </span>
              </div>
              <h3 className="text-lg font-bold font-headline text-on-surface mb-2">
                Visit Us
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-5">
                Sri Vibha Dental Clinic, Rajendra Nagar, Mahabubnagar,
                Telangana 509001
              </p>
              <Link
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 rounded-xl font-semibold text-sm hover:bg-primary-light transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  directions
                </span>
                Get Directions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Placeholder */}
      <section className="bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="h-[480px] bg-[#E8F2FC] rounded-2xl flex flex-col items-center justify-center text-center px-6">
            <span className="material-symbols-outlined text-primary/40 text-[64px] mb-4">
              map
            </span>
            <p className="text-on-surface-variant font-medium mb-1">
              Google Maps Embed
            </p>
            <p className="text-on-surface-variant/60 text-sm max-w-md">
              Replace this placeholder with a Google Maps iframe pointing to
              Sri Vibha Dental Clinic, Mahabubnagar.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form + Sidebar */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3 bg-surface-container-lowest rounded-2xl shadow-sm p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold font-headline text-on-surface mb-2">
                Book an Appointment
              </h2>
              <p className="text-on-surface-variant mb-8">
                Fill out the form and we&apos;ll confirm your appointment
                within hours.
              </p>

              <form action="#" method="POST" className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-on-surface mb-1.5"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="w-full border border-divider rounded-xl px-4 py-3 text-sm bg-white text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-on-surface mb-1.5"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="+91 00000 00000"
                    className="w-full border border-divider rounded-xl px-4 py-3 text-sm bg-white text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-on-surface mb-1.5"
                  >
                    Email{" "}
                    <span className="text-on-surface-variant font-normal">
                      (optional)
                    </span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full border border-divider rounded-xl px-4 py-3 text-sm bg-white text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-on-surface mb-1.5"
                  >
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full border border-divider rounded-xl px-4 py-3 text-sm bg-white text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-on-surface mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your concern or preferred appointment time..."
                    className="w-full border border-divider rounded-xl px-4 py-3 text-sm bg-white text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white px-6 py-4 rounded-xl font-bold text-base hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    send
                  </span>
                  Submit Appointment Request
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Clinic Hours */}
              <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-bold font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    schedule
                  </span>
                  Clinic Hours
                </h3>
                <table className="w-full text-sm">
                  <tbody>
                    {clinicHours.map((row) => (
                      <tr
                        key={row.day}
                        className="border-b border-gray-100 last:border-0"
                      >
                        <td className="py-2.5 text-on-surface font-medium">
                          {row.day}
                        </td>
                        <td className="py-2.5 text-on-surface-variant text-right">
                          {row.time}
                          {row.badge && (
                            <span className="ml-2 inline-block bg-[#DCFCE7] text-[#16A34A] text-xs font-bold px-2 py-0.5 rounded-full">
                              {row.badge}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Address */}
              <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-bold font-headline text-on-surface mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    location_on
                  </span>
                  Address
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                  Sri Vibha Dental Clinic, Rajendra Nagar, Mahabubnagar,
                  Telangana 509001
                </p>
                <Link
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all"
                >
                  Open in Google Maps
                  <span className="material-symbols-outlined text-[16px]">
                    open_in_new
                  </span>
                </Link>
              </div>

              {/* Emergency CTA */}
              <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold font-headline mb-2">
                  Dental Emergency?
                </h3>
                <p className="text-blue-100 text-sm leading-relaxed mb-4">
                  Severe pain, broken tooth, or swelling? Call us immediately
                  and we&apos;ll see you as soon as possible.
                </p>
                <Link
                  href="tel:+916300420769"
                  className="inline-flex items-center gap-2 bg-white text-primary px-5 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    call
                  </span>
                  Call Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Ready to Book Your Visit?"
        subtitle="No waiting, no referrals. Walk in or call to schedule your appointment today."
        secondaryIcon="whatsapp"
        secondaryLabel="WhatsApp Us"
        secondaryHref="https://wa.me/916300420769"
      />

      <div className="h-24 bg-surface-container-low" />
    </>
  );
}
