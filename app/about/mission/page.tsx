import SubPageShell from '@/app/components/SubPageShell'
import Link from 'next/link'

export const metadata = {
  title: 'Our Mission – World English Language Olympics (WELO)',
  description:
    'Discover the mission of the World English Language Olympics (WELO): promoting English excellence, fairness, and cultural exchange through LearnRight standards.',
}

export default function Page() {
  return (
    <SubPageShell
      title="Our Mission"
      intro="The World English Language Olympics (WELO) empowers schools and students worldwide to celebrate language mastery, cultural exchange, and academic integrity under the LearnRight Framework."
    >
      <h2>Building Bridges Through Language</h2>
      <p>
        WELO exists to connect schools, teachers, and learners through
        constructive English competition.  We believe that language learning is
        not a test of memory but a journey of expression, creativity, and
        understanding.  Every challenge, quiz, and presentation within WELO is
        designed to reward curiosity and collaboration — not rote repetition.
      </p>

      <h2>Guided by LearnRight Principles</h2>
      <p>
        All WELO activities are verified under the <strong>LearnRight
        Framework</strong>, a global code of fairness, inclusion, and academic
        ethics.  This framework ensures that each participating school upholds
        transparent assessment methods, honest reporting of results, and equal
        opportunity for students regardless of background.
      </p>
      <ul>
        <li>Transparency in evaluation and scoring</li>
        <li>Equal access to resources and guidance</li>
        <li>Respect for cultural and linguistic diversity</li>
        <li>Data protection and well-being of minors</li>
      </ul>

      <h2>Aligned with Global Goals</h2>
      <p>
        WELO’s educational vision aligns with the <em>United Nations
        Sustainable Development Goal 4: Quality Education</em>.  We encourage
        inclusive participation, promote gender equality in representation, and
        support lifelong learning skills such as communication, teamwork, and
        critical thinking.
      </p>

      <blockquote>
        “Every word spoken honestly is a step toward understanding the world.”
        <br /> — WELO Charter, Article I
      </blockquote>

      <h2>From Competition to Collaboration</h2>
      <p>
        Beyond rankings and medals, WELO nurtures an international community of
        schools that collaborate on projects, teacher training, and cultural
        exchange.  Participants leave the program not only as stronger speakers
        of English but as ambassadors of integrity and cooperation.
      </p>

      <div className="mt-8 border-t pt-6">
        <h3 className="text-xl font-semibold">Related Sections</h3>
        <ul className="list-disc list-inside mt-2">
          <li>
            <Link href="/about/governing-committee">
              Meet the Governing Committee
            </Link>
          </li>
          <li>
            <Link href="/about/journey">
              Explore the WELO Journey
            </Link>
          </li>
          <li>
            <Link href="/about/partners">Our Partners & Sponsors</Link>
          </li>
        </ul>
      </div>
    </SubPageShell>
  )
}

