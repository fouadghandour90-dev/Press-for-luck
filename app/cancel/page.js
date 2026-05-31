import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="legal-page">
      <div className="legal-card">
        <h1>Payment cancelled</h1>
        <p>No luck was activated.</p>
        <Link href="/">Return</Link>
      </div>
    </main>
  );
}
