import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'Partners – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Partners"
      intro="Founding organisations, academic and assessment partners, sponsorship and collaboration pathways."
    >
      <ul>
        <li>Founding: SUL Education</li>
        <li>Academic & Assessment Partners</li>
        <li>Sponsorship guidelines & opportunities</li>
      </ul>
    </SubPageShell>
  )
}
