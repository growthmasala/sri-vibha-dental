import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-footer-bg pt-40 pb-8 text-gray-400">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6">
        {/* Brand */}
        <div>
          <span className="text-xl font-bold text-white mb-5 block font-headline">
            Sri Vibha Dental Clinic
          </span>
          <p className="text-sm leading-relaxed mb-3">
            Expert Dental Care in Mahabubnagar
          </p>
          <p className="text-sm leading-relaxed">
            Trusted dental care at Rajendra Nagar, Mahabubnagar. Open 7 days.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-5 font-headline">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-white transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/gallery"
                className="hover:text-white transition-colors"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                className="hover:text-white transition-colors"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Treatments */}
        <div>
          <h4 className="text-white font-bold mb-5 font-headline">
            Treatments
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/root-canal"
                className="hover:text-white transition-colors"
              >
                Root Canal Treatment
              </Link>
            </li>
            <li>
              <Link
                href="/dental-implants"
                className="hover:text-white transition-colors"
              >
                Dental Implants
              </Link>
            </li>
            <li>
              <Link
                href="/teeth-whitening"
                className="hover:text-white transition-colors"
              >
                Teeth Whitening
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Braces &amp; Aligners
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Smile Designing
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-5 font-headline">
            Contact Details
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-primary text-[20px] flex-shrink-0 mt-0.5">
                location_on
              </span>
              <span>
                Bayammathota Lane, Opp. Shetty Complex, Beside Anil Surgicare,
                Rajendra Nagar, Mahbubnagar, Telangana 509001
              </span>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-primary text-[20px] flex-shrink-0">
                call
              </span>
              <Link
                href="tel:+916300420769"
                className="hover:text-white transition-colors"
              >
                +91 63004 20769
              </Link>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-primary text-[20px] flex-shrink-0">
                chat
              </span>
              <Link
                href="https://wa.me/916300420769"
                target="_blank"
                rel="noopener"
                className="hover:text-white transition-colors"
              >
                WhatsApp: +91 63004 20769
              </Link>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-primary text-[20px] flex-shrink-0">
                schedule
              </span>
              <span>Mon–Sun: 9:00 AM – 9:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-12 pt-6 border-t border-white/10 px-6 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-xs opacity-60">
          &copy; 2026 Sri Vibha Dental Clinic. All rights reserved.
        </p>
        <p className="text-xs opacity-60">
          Website by{" "}
          <span className="text-primary font-medium">Growth Masala</span>
        </p>
      </div>
    </footer>
  );
}
