import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-display text-4xl text-navy">Page not found</h1>
      <Link href="/" className="mt-6 inline-block text-berry underline">← Back home</Link>
    </div>
  );
}
