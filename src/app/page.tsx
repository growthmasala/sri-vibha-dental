import Link from "next/link";
import CTABanner from "@/components/CTABanner";

const services = [
  {
    icon: "medical_services",
    title: "Root Canal Treatment",
    description:
      "Painless, single-visit root canal procedures to save your natural tooth. Gentle technique, lasting results.",
    href: "/root-canal",
  },
  {
    icon: "vital_signs",
    title: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacements. Restore your smile and confidence with expert implant care.",
    href: "/dental-implants",
  },
  {
    icon: "auto_fix_high",
    title: "Teeth Whitening",
    description:
      "Professional whitening that removes deep stains and gives you a noticeably brighter smile in one visit.",
    href: "/teeth-whitening",
  },
  {
    icon: "grid_view",
    title: "Braces & Aligners",
    description:
      "Straighten your teeth with traditional braces or discreet clear aligners — expert orthodontic care for all ages.",
    href: "/services",
  },
  {
    icon: "face",
    title: "Smile Designing",
    description:
      "Transform your smile with veneers, whitening, and reshaping — personalised to bring out your best look.",
    href: "/services",
  },
  {
    icon: "dentistry",
    title: "General Dentistry",
    description:
      "Routine check-ups, cleaning, scaling, fillings and preventive care — keeping your teeth healthy every day.",
    href: "/services",
  },
];

const reviews = [
  {
    name: "Rahul M.",
    rating: 5,
    quote:
      "Excellent treatment! Dr. Raghu Vardhan explained everything clearly and the root canal was completely painless. Highly recommended.",
  },
  {
    name: "Priya S.",
    rating: 5,
    quote:
      "Best dental clinic in Mahabubnagar. The clinic is very clean and modern. My teeth whitening results were amazing!",
  },
  {
    name: "Venkat R.",
    rating: 5,
    quote:
      "Very professional and caring staff. Got my dental implants done here and the results are perfect. Thank you, Doctor!",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="material-symbols-outlined text-warning text-lg">
          star
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-surface-container-lowest py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary mb-6">
                <span className="material-symbols-outlined text-warning text-base">star</span>
                5.0 &middot; 314+ Google Reviews &middot; Mahabubnagar
              </span>
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-on-surface leading-tight mb-6">
                Best Dental Clinic in{" "}
                <span className="text-primary">Mahabubnagar</span>
              </h1>
              <p className="text-on-surface-variant text-lg mb-8 max-w-lg">
                Led by Dr. Raghu Vardhan, Sri Vibha Dental Clinic provides advanced,
                painless dental care for the entire family. Your smile is in expert hands.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href="tel:+916300420769"
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary/90 transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">call</span>
                  Call Now
                </a>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-primary text-primary font-semibold px-6 py-3 rounded-full hover:bg-primary-light transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">directions</span>
                  Get Directions
                </a>
              </div>
              <p className="text-on-surface-variant text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-base">schedule</span>
                Open 7 days a week &middot; Mon-Sat 10 AM - 8 PM &middot; Sun 10 AM - 2 PM
              </p>
            </div>
            <div className="relative">
              <div className="bg-surface-container-low rounded-3xl aspect-4/5 flex items-center justify-center border border-divider">
                <div className="text-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-6xl mb-2">image</span>
                  <p className="text-sm">Clinic / Doctor Photo</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-surface rounded-2xl shadow-lg p-4 border border-divider flex items-center gap-3">
                <div className="bg-primary-light rounded-full p-2">
                  <span className="material-symbols-outlined text-primary">star</span>
                </div>
                <div>
                  <p className="font-headline font-bold text-on-surface text-lg">5.0</p>
                  <p className="text-on-surface-variant text-xs">Google Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section className="bg-primary py-8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div>
              <p className="font-headline text-3xl font-bold">5.0<span className="text-lg ml-1">&#9733;</span></p>
              <p className="text-white/80 text-sm mt-1">Google Rating</p>
            </div>
            <div>
              <p className="font-headline text-3xl font-bold">314+</p>
              <p className="text-white/80 text-sm mt-1">Google Reviews</p>
            </div>
            <div>
              <p className="font-headline text-3xl font-bold">Expert</p>
              <p className="text-white/80 text-sm mt-1">Dr. Raghu Vardhan</p>
            </div>
            <div>
              <p className="font-headline text-3xl font-bold flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-2xl">location_on</span>
              </p>
              <p className="text-white/80 text-sm mt-1">Rajendra Nagar, Mahabubnagar</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Our Services
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-4">
              Comprehensive Dental Care
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              From routine check-ups to advanced procedures, we offer a full range
              of dental services under one roof.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-surface-container-lowest rounded-2xl p-6 border border-divider hover:border-primary hover:shadow-lg transition-all"
              >
                <div className="bg-primary-light rounded-xl w-12 h-12 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    {service.icon}
                  </span>
                </div>
                <h3 className="font-headline text-xl font-semibold text-on-surface mb-2">
                  {service.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all">
                  Learn More
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Why Choose Us
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-4">
              Why Patients Trust Sri Vibha
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: "star",
                  title: "5.0 Google Rating",
                  text: "Rated 5.0 by 314+ patients on Google for outstanding dental care.",
                },
                {
                  icon: "spa",
                  title: "Painless Care",
                  text: "Advanced techniques and gentle hands ensure a comfortable experience.",
                },
                {
                  icon: "location_on",
                  title: "Conveniently Located",
                  text: "Easy to reach at Rajendra Nagar, Mahabubnagar with ample parking.",
                },
                {
                  icon: "calendar_month",
                  title: "Open 7 Days",
                  text: "We are open every day of the week so you never have to wait.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-surface-container-lowest rounded-2xl p-6 border border-divider"
                >
                  <div className="bg-primary-light rounded-xl w-10 h-10 flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-primary">
                      {card.icon}
                    </span>
                  </div>
                  <h3 className="font-headline font-semibold text-on-surface mb-1">
                    {card.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-surface-container-lowest rounded-3xl aspect-square flex items-center justify-center border border-divider">
              <div className="text-center text-on-surface-variant">
                <span className="material-symbols-outlined text-6xl mb-2">image</span>
                <p className="text-sm">Clinic Interior Photo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GOOGLE REVIEWS ===== */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Patient Reviews
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-4">
              What Our Patients Say
            </h2>
            <p className="text-on-surface-variant">
              Rated 5.0 on Google with 314+ reviews
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-surface-container-lowest rounded-2xl p-6 border border-divider"
              >
                <StarRating count={review.rating} />
                <p className="text-on-surface-variant mt-4 mb-6 leading-relaxed text-sm">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-on-surface text-sm">{review.name}</p>
                    <p className="text-on-surface-variant text-xs">Google Review</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-surface-container-lowest rounded-3xl aspect-4/3 flex items-center justify-center border border-divider">
              <div className="text-center text-on-surface-variant">
                <span className="material-symbols-outlined text-6xl mb-2">image</span>
                <p className="text-sm">Dr. Raghu Vardhan Photo</p>
              </div>
            </div>
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                About Us
              </p>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-6">
                Your Trusted Dental Partner in Mahabubnagar
              </h2>
              <p className="text-on-surface-variant leading-relaxed mb-4">
                Sri Vibha Dental Clinic, led by Dr. Raghu Vardhan, is Mahabubnagar&apos;s
                most trusted dental care centre. With years of experience, advanced
                technology, and a patient-first approach, we deliver painless, high-quality
                dental treatments for the entire family.
              </p>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                From routine cleanings to complex implants and smile makeovers, our clinic
                provides comprehensive care in a warm, modern environment.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary/90 transition-colors"
              >
                Meet Dr. Raghu Vardhan
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <CTABanner
        title="Ready for a Healthier, More Beautiful Smile?"
        subtitle="Call Sri Vibha Dental Clinic today — open 7 days a week in Mahabubnagar."
      />
    </>
  );
}
