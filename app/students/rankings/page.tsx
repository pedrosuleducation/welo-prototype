import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'Student Rankings – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Student Rankings"
      intro="Code-based listings (no names) with filters: Global / Continent / Country / Region / City / School / Division."
    >
      <p>Columns: Rank | Student Code | School | Country | Score | Stage | Badge.</p>
    </SubPageShell>
  )
}
