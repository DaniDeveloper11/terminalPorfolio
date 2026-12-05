import Link from "next/link";
import { WindowDots } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center p-gutter-md">
      <div className="w-full max-w-xl overflow-hidden rounded-md border border-outline bg-surface-container">
        <div className="flex items-center gap-gutter-md border-b border-outline bg-surface px-gutter-md py-gutter-sm">
          <WindowDots size="sm" />
          <span className="font-mono text-label-sm text-on-surface-variant">
            daniel@montes-dev: <span className="text-on-surface">~/portfolio</span>
          </span>
        </div>
        <div className="flex flex-col gap-gutter-sm p-gutter-lg font-mono text-label-lg">
          <p>
            <span className="text-secondary">$</span> <span className="text-primary">cd ./this-page</span>
          </p>
          <p className="text-tertiary">zsh: no such file or directory (404)</p>
          <h1 className="pt-gutter-md text-headline-lg text-on-surface">Page not found · Página no encontrada</h1>
          <div className="flex flex-wrap gap-gutter-sm pt-gutter-md">
            <Link
              href="/"
              className="rounded-base bg-primary px-gutter-md py-gutter-xs text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary/90"
            >
              cd ~
            </Link>
            <Link
              href="/es"
              className="rounded-base border border-outline px-gutter-md py-gutter-xs text-label-lg text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
            >
              cd ~/es
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
