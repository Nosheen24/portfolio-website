import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center container-px">
      <p className="display text-8xl font-semibold text-gradient">404</p>
      <h1 className="display mt-4 text-2xl font-semibold text-cloud">
        This page drifted off.
      </h1>
      <p className="mt-2 max-w-sm text-cloud-soft">
        The link you followed doesn&apos;t exist, but there&apos;s plenty more to
        explore.
      </p>
      <div className="mt-8">
        <Link href="/" className="btn-primary">
          Back home
        </Link>
      </div>
    </div>
  );
}
