import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'WELO Finals 2027 – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Finals 2027"
      intro="Overview, venue, schedule, highlights, galleries, results and LearnRight verification summary."
    >
      <ul>
        <li>Gallery</li>
        <li>Results (Schools + Students)</li>
        <li>Certificates for download</li>
      </ul>
    </SubPageShell>
  )
}
