export default function Page() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 space-y-4">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p>
        This Privacy Policy explains how WELO (World English Language Olympics) collects and uses
        personal data from schools, representatives, and participants.
      </p>

      <h2 className="text-xl font-semibold mt-6">Controller</h2>
      <p>
        The data controller is the <strong>WELO Secretariat</strong>.
        For any data protection enquiries, contact the Secretariat or the Data Protection Officer
        at <a href="mailto:[insert]" className="text-blue-600 underline">[insert]</a>.
      </p>

      <h2 className="text-xl font-semibold mt-6">Data Collected</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Account and contact details for schools and representatives</li>
        <li>School details and registration information</li>
        <li>Results metadata</li>
        <li>Names of winners (published only with consent)</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6">Purpose of Processing</h2>
      <p>
        Data is processed for the purpose of registration, verification, and rankings publication
        within the WELO competition framework.
      </p>

      <h2 className="text-xl font-semibold mt-6">Legal Bases</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Performance of contract (managing participation)</li>
        <li>Legitimate interests (programme administration and verification)</li>
        <li>Consent (for publication of names or images)</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6">Data Retention</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>School accounts: 5 years of inactivity</li>
        <li>Raw scripts: 90 days after event</li>
        <li>Logs: 1 year for auditing</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6">Data Subject Rights</h2>
      <p>
        You have the right to access, rectify, erase, restrict processing, request portability,
        and object to processing of your data. Requests may be submitted to the Secretariat.
      </p>

      <h2 className="text-xl font-semibold mt-6">International Transfers & Safeguards</h2>
      <p>
        Some data may be processed outside the EEA with appropriate safeguards such as Standard
        Contractual Clauses. For details, contact <a href="mailto:[insert]" className="text-blue-600 underline">[insert]</a>.
      </p>

      <p className="text-sm text-slate-500 mt-8">
        Last updated: October 2025 — template version.
      </p>
    </section>
  )
}

