import SubPageShell from '@/app/components/SubPageShell'
import Link from 'next/link'

export const metadata = { title: 'Become a Member School – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Become a Member School"
      intro="Criteria, benefits, and responsibilities for joining WELO’s network. Application form coming soon."
    >
      <ul>
        <li>Eligibility & criteria</li>
        <li>Benefits: recognition, resources, fair verification</li>
        <li>Representative obligations and timelines</li>
      </ul>
      <p>Already a member? <Link href="/members/login">Access My WELO</Link>.</p>
    </SubPageShell>
  )
}
