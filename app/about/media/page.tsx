import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'Media Hub – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="Media Hub"
      intro="Photos & videos, mascots & identity assets, press releases and public reports."
    >
      <ul>
        <li>Photo & Video Gallery (Finals, Qualifiers, school highlights)</li>
        <li>Mascots & Identity: Lexi the Owl, Orbi the Globe, Nova the Torch (downloadable kit)</li>
        <li>Press & Publications: releases, media pack, reports</li>
      </ul>
    </SubPageShell>
  )
}
