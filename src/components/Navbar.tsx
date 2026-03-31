"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import WhatsAppIcon from "./WhatsAppIcon";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "All Treatments", href: "/services", icon: "dentistry" },
  { label: "Root Canal", href: "/root-canal", icon: "medical_services" },
  { label: "Dental Implants", href: "/dental-implants", icon: "vital_signs" },
  { label: "Teeth Whitening", href: "/teeth-whitening", icon: "auto_fix_high" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;
  const isServicesActive =
    pathname === "/services" ||
    pathname === "/root-canal" ||
    pathname === "/dental-implants" ||
    pathname === "/teeth-whitening";

  return (
    <>
      <nav className="sticky top-0 h-[76px] w-full z-50 bg-white/80 backdrop-blur-lg shadow-[0px_2px_12px_rgba(0,0,0,0.06)]">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 h-full">
          <Link
            href="/"
            className="text-xl font-bold text-on-surface tracking-tight font-headline"
          >
            Sri Vibha Dental
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.label === "About") {
                return (
                  <span key="about-services" className="contents">
                    <Link
                      href={link.href}
                      className={`font-headline font-semibold text-sm tracking-tight transition-colors ${
                        isActive(link.href)
                          ? "text-primary border-b-2 border-primary pb-1"
                          : "text-gray-600 hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                    {/* Services Dropdown */}
                    <div className="relative group">
                      <button
                        className={`flex items-center gap-1 font-headline font-semibold text-sm tracking-tight transition-colors ${
                          isServicesActive
                            ? "text-primary border-b-2 border-primary pb-1"
                            : "text-gray-600 hover:text-primary"
                        }`}
                      >
                        Services
                        <span className="material-symbols-outlined text-[18px]">
                          keyboard_arrow_down
                        </span>
                      </button>
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                        <div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-gray-100 p-3 w-[260px]">
                          {serviceLinks.map((svc) => (
                            <Link
                              key={svc.href}
                              href={svc.href}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-primary-light transition-colors"
                            >
                              <span className="material-symbols-outlined text-primary text-[20px]">
                                {svc.icon}
                              </span>
                              <span className="text-sm font-medium">
                                {svc.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </span>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-headline font-semibold text-sm tracking-tight transition-colors ${
                    isActive(link.href)
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-gray-600 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Call Now Button (desktop) */}
          <Link
            href="tel:+916300420769"
            className="hidden md:inline-flex bg-primary text-white px-5 py-2.5 rounded-lg font-headline font-semibold text-sm hover:bg-primary-dark transition-colors items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            Call Now
          </Link>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2"
            aria-label="Open menu"
          >
            <span className="material-symbols-outlined text-[28px]">menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu fixed inset-0 z-[999] bg-white flex flex-col ${mobileOpen ? "open" : ""}`}
      >
        <div className="flex items-center justify-between px-6 h-[76px] border-b border-gray-100">
          <span className="text-xl font-bold text-on-surface font-headline">
            Sri Vibha Dental
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined text-[28px]">close</span>
          </button>
        </div>
        <div className="flex flex-col gap-1 px-6 py-6 flex-1 overflow-y-auto">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`font-headline font-semibold text-base py-3 px-4 rounded-lg ${isActive("/") ? "bg-primary-light text-primary" : "hover:bg-gray-50 text-gray-700"}`}
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className={`font-headline font-semibold text-base py-3 px-4 rounded-lg ${isActive("/about") ? "bg-primary-light text-primary" : "hover:bg-gray-50 text-gray-700"}`}
          >
            About
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileOpen(false)}
            className={`font-headline font-semibold text-base py-3 px-4 rounded-lg ${isActive("/services") ? "bg-primary-light text-primary" : "hover:bg-gray-50 text-gray-700"}`}
          >
            Services
          </Link>
          {serviceLinks.slice(1).map((svc) => (
            <Link
              key={svc.href}
              href={svc.href}
              onClick={() => setMobileOpen(false)}
              className={`font-headline font-medium text-sm py-2.5 px-8 rounded-lg ${isActive(svc.href) ? "bg-primary-light text-primary" : "hover:bg-gray-50 text-gray-500"}`}
            >
              {svc.label === "Root Canal" ? "Root Canal Treatment" : svc.label}
            </Link>
          ))}
          <Link
            href="/gallery"
            onClick={() => setMobileOpen(false)}
            className={`font-headline font-semibold text-base py-3 px-4 rounded-lg ${isActive("/gallery") ? "bg-primary-light text-primary" : "hover:bg-gray-50 text-gray-700"}`}
          >
            Gallery
          </Link>
          <Link
            href="/faq"
            onClick={() => setMobileOpen(false)}
            className={`font-headline font-semibold text-base py-3 px-4 rounded-lg ${isActive("/faq") ? "bg-primary-light text-primary" : "hover:bg-gray-50 text-gray-700"}`}
          >
            FAQ
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className={`font-headline font-semibold text-base py-3 px-4 rounded-lg ${isActive("/contact") ? "bg-primary-light text-primary" : "hover:bg-gray-50 text-gray-700"}`}
          >
            Contact
          </Link>
        </div>
        <div className="px-6 py-6 border-t border-gray-100 space-y-3">
          <Link
            href="tel:+916300420769"
            className="flex items-center justify-center gap-2 w-full bg-primary text-white py-3.5 rounded-lg font-headline font-semibold"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
            Call Now — +91 63004 20769
          </Link>
          <Link
            href="https://wa.me/916300420769"
            target="_blank"
            rel="noopener"
            className="flex items-center justify-center gap-2 w-full bg-whatsapp text-white py-3.5 rounded-lg font-headline font-semibold"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </Link>
        </div>
      </div>
    </>
  );
}
