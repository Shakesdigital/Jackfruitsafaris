import Link from "next/link";

export const metadata = {
  title: "Admin Login",
  description: "Jackfruit Safaris Admin Panel",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const error = params.error;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
      <div className="w-full max-w-md space-y-8 rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-8 shadow-card">
        <div>
          <img
            src="/images/jackfruit-safaris-logo-transparent.png"
            alt="Jackfruit Safaris logo"
            className="mx-auto mb-4 h-20 w-auto"
            width="135"
            height="80"
          />
          <h1 className="text-2xl font-medium text-center text-[var(--foreground)]">
            Jackfruit Safaris Admin
          </h1>
          <p className="mt-2 text-center text-[var(--brand-muted-text)]">Sign in to access the CMS</p>
        </div>
        {error && (
          <div className="rounded-[var(--brand-radius)] bg-red-50 p-4 text-sm text-red-700">
            {decodeURIComponent(error)}
          </div>
        )}
        <form action="/api/admin/login" method="POST" className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-fluid-sm font-medium text-[var(--foreground)]">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 block w-full rounded-[var(--brand-button-radius)] border border-[var(--hairline)] px-3 py-2 text-fluid-sm focus:border-[var(--brand-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-secondary)]/20"
              placeholder="admin@jackfruitsafarisuganda.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-fluid-sm font-medium text-[var(--foreground)]">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 block w-full rounded-[var(--brand-button-radius)] border border-[var(--hairline)] px-3 py-2 text-fluid-sm focus:border-[var(--brand-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-secondary)]/20"
            />
          </div>
          <button
            type="submit"
            className="w-full btn-h-responsive inline-flex items-center justify-center rounded-[var(--brand-button-radius)] bg-[var(--brand-primary)] px-4 text-fluid-sm font-medium text-white transition-colors hover:bg-[#165342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
          >
            Sign in
          </button>
        </form>
        <div className="text-center">
          <Link href="/" className="text-fluid-sm text-[var(--brand-primary)] hover:underline">
            Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
