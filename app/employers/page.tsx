import type { Metadata } from "next";
import Link from "next/link";
import EmployerForm from "./EmployerForm";

const APP_STORE_URL = "https://apps.apple.com/ca/app/flexo/id6761592119";
const CONTACT_EMAIL = "team@flexo-app.com";
const PRIVACY_URL = "https://yusei5656.github.io/Flexo-Legal/Privacy-policy.html";
const TERMS_URL = "https://yusei5656.github.io/Flexo-Legal/Terms.html";

export const metadata: Metadata = {
  title: "For employers | Flexo",
  description: "Request free info on how Flexo helps Toronto businesses fill shifts.",
};

export default function EmployersPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold tracking-tight">Flexo</Link>
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-black transition">Back to home</Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="text-center mb-10">
          <p className="label-en font-bold text-gray-500 mb-5">FOR EMPLOYERS</p>
          <h1 className="heading-display font-bold tracking-tight leading-tight text-4xl md:text-6xl mb-6">
            Request free info.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            See how Flexo can help you fill shifts. We&apos;ll email you the details for free, with no commitment to hire.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            This form is for businesses. Looking for work?{" "}
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-black transition">
              Get the app
            </a>
            .
          </p>
        </div>

        <EmployerForm contactEmail={CONTACT_EMAIL} privacyUrl={PRIVACY_URL} />
      </div>

      <footer className="bg-white border-t border-gray-100 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-6">
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-black transition">Privacy</a>
            <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-black transition">Terms</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-black transition">Contact</a>
          </div>
          <div>© 2026 Flexo. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
