import {
  GITHUB_REPO_URL,
  NPM_PACKAGE_URL,
  X_HANDLE,
} from "@/lib/official-links"

type Item = { href: string; label: string; size: number; path: string }

// Monochrome marks drawn at one optical weight; a thin gold ring (the halo) appears on hover.
const ITEMS: Item[] = [
  ...(X_HANDLE
    ? [
        {
          href: `https://x.com/${X_HANDLE}`,
          label: `Aureole on X (@${X_HANDLE})`,
          size: 13,
          path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
        },
      ]
    : []),
  ...(GITHUB_REPO_URL
    ? [
        {
          href: GITHUB_REPO_URL,
          label: "Aureole source on GitHub",
          size: 15,
          path: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
        },
      ]
    : []),
  ...(NPM_PACKAGE_URL
    ? [
        {
          href: NPM_PACKAGE_URL,
          label: "Aureole CLI on npm (npx aureole)",
          size: 14,
          path: "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z",
        },
      ]
    : []),
]

export function SocialLinks({
  variant = "glass",
}: {
  variant?: "glass" | "bar"
}) {
  if (ITEMS.length === 0) return null
  return (
    <nav
      className={`hd-social hd-social--${variant}`}
      aria-label="Aureole elsewhere"
    >
      {ITEMS.map((it) => (
        <a
          key={it.href}
          href={it.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={it.label}
          title={it.label}
        >
          <svg
            viewBox="0 0 24 24"
            width={it.size}
            height={it.size}
            aria-hidden="true"
            fill="currentColor"
          >
            <path d={it.path} />
          </svg>
        </a>
      ))}
    </nav>
  )
}
