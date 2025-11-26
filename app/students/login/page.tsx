import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'Student Dashboard (Login) – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Student Dashboard (Secure Login)"
      intro="Access your results, qualification status and certificates using your unique student code."
    >
      <ul>
        <li>Student Code (login)</li>
        <li>School & Country</li>
        <li>Status (Participated / Qualified / Finalist / Completed)</li>
        <li>Results graph + LearnRight badge</li>
        <li>Print Certificate</li>
      </ul>
      <p><em>Authentication coming soon.</em></p>
    </SubPageShell>
  )
}
