import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'The WELO Journey – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="The WELO Journey"
      intro="From National Qualifiers to LearnRight Verification and UK Finals — culminating in rankings and certificates."
    >
      <ol>
        <li>National Qualifiers (local/national level)</li>
        <li>LearnRight Verification (integrity checks)</li>
        <li>WELO Finals (UK)</li>
        <li>Rankings & Certificates</li>
      </ol>
      <p><em>Infographic and “Join the Movement” CTA coming soon.</em></p>
    </SubPageShell>
  )
}
