export default function Page() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 space-y-4">
      <h1 className="text-3xl font-bold">Cookies & Consent</h1>
      <p>
        This website uses cookies and similar technologies to provide its services, enable security,
        and measure usage. Only functional cookies are set by default.
      </p>

      <h2 className="text-xl font-semibold mt-6">Analytics & Security</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Google Analytics 4 (GA4)</strong> with Consent Mode, used to measure site traffic only after consent.</li>
        <li><strong>Google reCAPTCHA</strong> on forms, used to protect against spam and automated abuse.</li>
        <li><strong>Functional cookies</strong> required for navigation and form submissions are always active.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6">Consent Banner</h2>
      <p>
        When you first visit the site, a banner appears allowing you to accept or deny optional
        cookies and review granular settings. You can change your preferences anytime by clearing
        cookies in your browser.
      </p>

      <h2 className="text-xl font-semibold mt-6">Contact</h2>
      <p>
        For questions about cookie usage or your preferences, contact the Secretariat at{' '}
        <a href="mailto:[insert]" className="text-blue-600 underline">[insert]</a>.
      </p>

      <p className="text-sm text-slate-500 mt-8">
        Last updated: October 2025 — template version.
      </p>
    </section>
  )
}

