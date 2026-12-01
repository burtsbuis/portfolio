import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './privacy.module.css';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What this site collects, why, where it lives, and how to have it deleted.',
};

const UPDATED = 'December 1, 2026';

export default function PrivacyPage() {
  return (
    <article className={styles.page}>
      <header className={styles.head}>
        <span className="label">Privacy</span>
        <h1 className="rise">
          Your info, in plain English<span className="dot">.</span>
        </h1>
        <p className={styles.lede}>
          This is a personal portfolio, not an ad business. I collect only what you choose to send me, use it only to get back to you, and never sell it.
        </p>
        <p className={styles.updated}>Last updated {UPDATED}</p>
      </header>

      <div className={styles.body}>
        <section>
          <h2>What I collect</h2>
          <div className={styles.text}>
            <p>Only what you type into one of two forms:</p>
            <ul>
              <li>
                <strong>Contact form:</strong> your name, email, phone number (optional), the type of work, and your message.
              </li>
              <li>
                <strong>Resume download:</strong> your email address.
              </li>
            </ul>
            <p>There are no accounts, no newsletters, and nothing collected in the background to profile you.</p>
          </div>
        </section>

        <section>
          <h2>Why</h2>
          <div className={styles.text}>
            <p>
              To reply to your message, or to follow up after you’ve downloaded my resume. I won’t add you to a mailing list or contact you about anything
              unrelated.
            </p>
          </div>
        </section>

        <section>
          <h2>Where it lives and who else touches it</h2>
          <div className={styles.text}>
            <p>I don’t sell, rent, or trade your information. A few services help run the site, and they handle data only to do that job:</p>
            <ul>
              <li>
                <strong>Supabase</strong> stores form submissions in a private database.
              </li>
              <li>
                <strong>Google (Gmail)</strong> delivers a copy of each submission to my inbox.
              </li>
              <li>
                <strong>Vercel</strong> hosts the site. Like any web host, it keeps standard server logs, such as IP address and browser type, for security and
                performance.
              </li>
              <li>
                <strong>Vimeo</strong> plays the films. The players load with Vimeo’s “do not track” setting turned on.
              </li>
            </ul>
            <p>I’d share information beyond this only if the law required it.</p>
          </div>
        </section>

        <section>
          <h2>Cookies and browser storage</h2>
          <div className={styles.text}>
            <p>
              This site doesn’t use advertising or tracking cookies. It saves a few small preferences in your own browser so they stick between visits: light or
              dark mode, whether motion is paused, and the email you used for the resume download (so you don’t have to type it twice). They stay on your
              device, and clearing your browser’s data for this site removes them.
            </p>
          </div>
        </section>

        <section>
          <h2>Visitor stats</h2>
          <div className={styles.text}>
            <p>
              I use Vercel Web Analytics to see which pages get visited, roughly where visitors come from (country and referring site), and what kind of device
              they use. It doesn’t use cookies, doesn’t identify you, and doesn’t follow you to other websites. I only ever see totals, never a profile of any one
              person.
            </p>
          </div>
        </section>

        <section>
          <h2>Do Not Track</h2>
          <div className={styles.text}>
            <p>
              Some browsers can send a “Do Not Track” signal. This site doesn’t track you across other websites whether or not that signal is on, so there’s
              nothing for it to switch off.
            </p>
          </div>
        </section>

        <section>
          <h2>How long I keep it</h2>
          <div className={styles.text}>
            <p>As long as it’s useful for our conversation or a possible project. You can ask me to delete it at any time.</p>
          </div>
        </section>

        <section>
          <h2>Your choices</h2>
          <div className={styles.text}>
            <p>
              You can ask to see what I have about you, correct it, or have it deleted. Send a note through the <Link href="/contact?work=other">contact form</Link> (choose “Something else”) and
              I’ll take care of it promptly.
            </p>
          </div>
        </section>

        <section>
          <h2>Kids</h2>
          <div className={styles.text}>
            <p>This site isn’t meant for children under 13, and I don’t knowingly collect their information.</p>
          </div>
        </section>

        <section>
          <h2>Changes</h2>
          <div className={styles.text}>
            <p>If this policy changes, I’ll update it here and change the date at the top.</p>
          </div>
        </section>
      </div>
    </article>
  );
}
