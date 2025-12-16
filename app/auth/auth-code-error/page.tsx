"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function AuthCodeErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const errorMessage = error
    ? decodeURIComponent(error)
    : "An unknown error occurred during authentication.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-zinc-50 to-white px-4 py-12 dark:from-black dark:to-zinc-950 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-block text-2xl font-semibold text-zinc-900 dark:text-zinc-50"
          >
            Supabase SAML Demo
          </Link>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Authentication Error
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            There was a problem completing your sign-in
          </p>
        </div>

        {/* Error Card */}
        <div className="rounded-lg border border-red-200 bg-white p-8 shadow-sm dark:border-red-800 dark:bg-zinc-900">
          <div className="flex flex-col items-center justify-center space-y-4">
            {/* Error Icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
              <svg
                className="h-6 w-6 text-red-600 dark:text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>

            {/* Error Message */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                Sign-in Failed
              </h3>
              <p className="mt-2 text-sm text-red-700 dark:text-red-400">
                {errorMessage}
              </p>
            </div>

            {/* Error Details */}
            <div className="w-full rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
              <div className="flex items-start space-x-3">
                <svg
                  className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="text-sm text-red-800 dark:text-red-300">
                  <p className="font-medium">What happened?</p>
                  <p className="mt-1">
                    The authentication code exchange failed. This could be due
                    to an expired code, invalid session, or a configuration
                    issue with your identity provider.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex w-full gap-3">
              <Link
                href="/auth/sign-in"
                className="flex flex-1 justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Try Again
              </Link>
              <Link
                href="/"
                className="flex flex-1 justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="flex items-start space-x-3">
            <svg
              className="h-5 w-5 shrink-0 text-zinc-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              <p className="font-medium text-zinc-900 dark:text-zinc-50">
                Need Help?
              </p>
              <p className="mt-1">
                If this problem persists, please contact your organization&apos;s
                IT administrator or check your SAML configuration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthCodeErrorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-900 dark:border-zinc-700 dark:border-t-zinc-50"></div>
        </div>
      }
    >
      <AuthCodeErrorContent />
    </Suspense>
  );
}

