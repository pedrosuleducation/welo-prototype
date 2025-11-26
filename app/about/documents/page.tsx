import SubPageShell from '@/app/components/SubPageShell'
import Link from 'next/link'

export const metadata = { title: 'Documents & Policies – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Documents & Policies"
      intro="Charter (v2), Annex I–III, Tender Guidelines, Safeguarding Policy, Data Protection for Minors, LearnRight Framework."
    >
      <ul>
        <li><Link href="/documents/charter">Charter (v2)</Link> (stub)</li>
        <li>Annex I–III (stub)</li>
        <li>Tender Guidelines (stub)</li>
        <li>Safeguarding Policy (stub)</li>
        <li>Data Protection Policy for Minors (stub)</li>
        <li>LearnRight Framework (stub)</li>
      </ul>
    </SubPageShell>
  )
}
