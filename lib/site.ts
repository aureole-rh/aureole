import { X_HANDLE } from "@/lib/official-links"
import type { Metadata } from "next"

import { env } from "@/env"
import { mcpEndpoint } from "@/lib/mcp-path"
import { ogSize } from "@/lib/og-card"
import { PRIVATE_PATH_PREFIXES, readSiteOrigin } from "@/lib/security-headers"

export { PRIVATE_PATH_PREFIXES }

export const SITE_NAME = "Aureole"

export const SITE_TITLE = "Aureole — Let agents work. Keep control."

export const SITE_DESCRIPTION =
  "A persistent environment for autonomous digital work. Aureole gives AI agents a cloud desktop of their own (browser, terminal and disk) while you keep the authority to watch, take over and decide. Connect any MCP client with one address."

export const PUBLIC_PATHS = [
  "/",
  "/docs",
  "/links",
  "/legal/privacy",
  "/legal/terms",
  "/legal/disclaimer",
] as const

export function siteOrigin(): string {
  return readSiteOrigin({
    NEXT_PUBLIC_APP_URL: env.NEXT_PUBLIC_APP_URL,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
  })
}

export function mcpUrl(): string {
  return mcpEndpoint(siteOrigin())
}

export function marketingMcpSnippet(endpoint: string): string {
  return JSON.stringify(
    {
      mcpServers: {
        aureole: {
          url: endpoint,
        },
      },
    },
    null,
    2
  )
}

export function absoluteUrl(path: string): string {
  return new URL(path, `${siteOrigin()}/`).toString()
}

export function rootMetadata(): Metadata {
  const origin = siteOrigin()

  return {
    metadataBase: new URL(origin),
    title: {
      default: SITE_TITLE,
      template: "%s — Aureole",
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: "Aureole", url: origin }],
    creator: "Aureole",
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url: origin,
      images: [
        {
          url: "/opengraph-image",
          width: ogSize.width,
          height: ogSize.height,
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      ...(X_HANDLE ? { site: `@${X_HANDLE}`, creator: `@${X_HANDLE}` } : {}),
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: ["/twitter-image"],
    },
  }
}

export function pageMetadata(input: {
  title?: string
  absoluteTitle?: string
  description: string
  path: string
}): Metadata {
  return {
    title: input.absoluteTitle
      ? { absolute: input.absoluteTitle }
      : input.title,
    description: input.description,
    alternates: {
      canonical: input.path,
    },
    openGraph: {
      url: input.path,
      description: input.description,
      images: [
        {
          url: "/opengraph-image",
          width: ogSize.width,
          height: ogSize.height,
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      ...(X_HANDLE ? { site: `@${X_HANDLE}`, creator: `@${X_HANDLE}` } : {}),
      description: input.description,
      images: ["/twitter-image"],
    },
  }
}

export const noIndexMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}
