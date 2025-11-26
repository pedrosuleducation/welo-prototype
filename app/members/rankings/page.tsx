import SubPageShell from '@/app/components/SubPageShell'
import Link from 'next/link'

export const metadata = { title: 'School Rankings – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="School Rankings"
      intro="Sorted by country, region, and global performance. Displaying public top cohort; full tables for verified members."
    >
      <p>Columns: Rank | School | Country | Avg. Score | LearnRight Verified.</p>
      <p>For the directory, see <Link href="/members">Member School Directory</Link>.</p>
    </SubPageShell>
  )
}
