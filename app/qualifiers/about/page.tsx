import SubPageShell from '@/app/components/SubPageShell'
import Link from 'next/link'

export const metadata = { title: 'About National Qualifiers – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="About National Qualifiers"
      intro="Process, eligibility, verification flow and LearnRight integrity steps. Links to national timelines and representatives."
    >
      <ul>
        <li>Eligibility & divisions</li>
        <li>Integrity & verification steps</li>
        <li>Contact national representatives (see <Link href="/contact#representatives">directory</Link>)</li>
      </ul>
    </SubPageShell>
  )
}
