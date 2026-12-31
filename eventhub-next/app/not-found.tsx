import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold">404 – Page Not Found</h1>

      <p className="mt-3 text-gray-600">
        Sorry, the event you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="mt-5 inline-block rounded bg-teal-700 px-4 py-2 text-white"
      >
        Back to Events
      </Link>
    </main>
  );
}