"use client";

import Link from "next/link";

const grades = ["Grade R","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7"];
const icons = ["🌈","🚀","🦋","🐝","🦊","🐬","🦉","🌟"];

export default function TrialPage() {
  return (
    <main className="trial-world">
      <header className="trial-topbar">
        <Link href="/" className="trial-brand"><span>✦</span><b>LuminaLearn</b></Link>
        <Link href="/" className="trial-back">← Main learning world</Link>
      </header>
      <section className="trial-hero">
        <span className="trial-kicker">🌼 PARENT & CAREGIVER PREVIEW</span>
        <h1>See little minds<br/><em>shine bright.</em></h1>
        <p>Explore a small sample of LuminaLearn with your child. Choose a grade, visit Maths, English and Science, and try two sample topics in each subject.</p>
        <div className="trial-points">
          <span>✓ No payment required</span>
          <span>✓ No child account needed</span>
          <span>✓ Sample learning activities</span>
        </div>
      </section>
      <section className="trial-grade-section">
        <div className="trial-section-heading">
          <span>🎒 START THE PREVIEW</span>
          <h2>Choose your child’s grade</h2>
          <p>The preview opens with a small selection of activities. Other topics are shown as locked examples of the full learning library.</p>
        </div>
        <div className="trial-grade-grid">
          {grades.map((grade, index) => (
            <Link key={grade} href={"/learn/" + grade.toLowerCase().replace(" ", "-") + "?trial=1"} className="trial-grade-card">
              <span>{icons[index]}</span><b>{grade}</b><small>Explore sample lessons</small><i>Start preview →</i>
            </Link>
          ))}
        </div>
      </section>
      <section className="trial-note">
        <span>💛</span>
        <div><b>A preview, not a paid subscription</b><p>This is an early family-testing experience. Some content, parent reports and account features are still being developed. Please share feedback with Zenithora before making a purchase decision.</p></div>
      </section>
      <footer className="trial-footer">© {new Date().getFullYear()} LuminaLearn · Powered by Zenithora Elevate Partners</footer>
    </main>
  );
}
