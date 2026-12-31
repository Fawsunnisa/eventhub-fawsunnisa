'use client';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="p-10 text-center">
      <h2 className="text-xl font-bold text-red-600">
        Something went wrong!
      </h2>

      <p className="mt-2 text-gray-600">
        We could not load the page.
      </p>

      <button
        onClick={() => reset()}
        className="mt-4 rounded bg-teal-700 px-4 py-2 text-white"
      >
        Try again
      </button>
    </main>
  );
}