import Link from "next/link";
import WhatsAppIcon from "./WhatsAppIcon";

interface CTABannerProps {
  title: string;
  subtitle: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  secondaryIcon?: "directions" | "whatsapp";
}

export default function CTABanner({
  title,
  subtitle,
  primaryLabel = "Call Now — +91 63004 20769",
  primaryHref = "tel:+916300420769",
  secondaryLabel = "Get Directions",
  secondaryHref = "https://maps.google.com/?q=Sri+Vibha+Dental+Clinic+Mahabubnagar",
  secondaryIcon = "directions",
}: CTABannerProps) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 -mb-24 relative z-10">
      <div className="bg-primary rounded-2xl md:rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl shadow-primary/30">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold font-headline mb-5">
          {title}
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          {subtitle}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={primaryHref}
            className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-base hover:bg-blue-50 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined">call</span>
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            target={secondaryHref.startsWith("http") ? "_blank" : undefined}
            rel={secondaryHref.startsWith("http") ? "noopener" : undefined}
            className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-base hover:bg-white/20 transition-all flex items-center gap-2"
          >
            {secondaryIcon === "whatsapp" ? (
              <WhatsAppIcon />
            ) : (
              <span className="material-symbols-outlined">directions</span>
            )}
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
