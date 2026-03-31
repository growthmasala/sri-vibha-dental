import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import CTABanner from "@/components/CTABanner";
import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Patient Results Gallery",
  description:
    "See real before & after dental results from Sri Vibha Dental Clinic, Mahabubnagar. Teeth whitening, root canal, braces, implants, smile designing.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        title="Patient Results Gallery"
        subtitle="Real patients, real results — see the treatments we perform every day at Sri Vibha Dental Clinic."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <GalleryContent />
      <CTABanner
        title="Ready to Transform Your Smile?"
        subtitle="Book your consultation at Sri Vibha Dental Clinic, Mahabubnagar."
      />
    </>
  );
}
