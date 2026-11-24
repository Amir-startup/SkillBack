import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="page-narrow prose">
      <Link href="/" className="logo">skillback</Link>
      <h1>Платформа туралы</h1>
      <p>
        Skillback — ақшасыз білім алмасу. Адам нені үйрете алатынын және нені үйренгісі келетінін жазады.
        Жүйе тізімдері айнадай түйіскен жұпты табады.
      </p>
      <p>
        Сабақтан кейін екі жақ та кері байланыс қалдырады: не жақсы болды, нені жақсартуға болады.
        Платформаның аты осыдан шыққан.
      </p>
      <p>1 сағат сабақ = 1 кредит. Айнадай жұпта кредит есептен шықпайды.</p>
      <Link className="btn btn-dark" href="/signup">Жұп табу</Link>
    </main>
  );
}
