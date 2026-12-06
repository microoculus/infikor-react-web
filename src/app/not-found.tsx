import Link from 'next/link';
import { DEFAULT_LOCALE } from '@/config/constants';

export default function RootNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <h1 className="secondary-font text-6xl font-bold primary-text-color mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-600 max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        href={`/${DEFAULT_LOCALE}`}
        className="primary-bg-color text-white px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
      >
        Return to Home
      </Link>
    </div>
  );
}
