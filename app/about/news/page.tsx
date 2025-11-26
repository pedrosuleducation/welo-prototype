import SubPageShell from '@/app/components/SubPageShell'

export const metadata = { title: 'News – WELO' }

export default function Page() {
  return (
    <SubPageShell
      title="News"
      intro="Announcements, Charter updates, and global education coverage."
    >
      <p>Press-ready stories and official event communications will be listed here.</p>
    </SubPageShell>
  )
}
