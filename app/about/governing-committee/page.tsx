import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'Governing Committee – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Governing Committee"
      intro="Committee members, roles, subcommittees, and meeting minutes that guide WELO’s rules, fairness and strategic growth."
    >
      <h3>Committee & Subcommittees</h3>
      <p>Profiles, responsibilities, and charter excerpts.</p>
      <h3>Meeting Minutes</h3>
      <p>Published summaries and decisions (download center to follow).</p>
    </SubPageShell>
  )
}
