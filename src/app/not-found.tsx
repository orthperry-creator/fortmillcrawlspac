import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <h1>Page not found</h1>
      <p>That crawl space page is not on this site.</p>
      <p>
        <Link href="/">Return home</Link> or <Link href="/contact">book a free inspection</Link>.
      </p>
    </section>
  );
}
