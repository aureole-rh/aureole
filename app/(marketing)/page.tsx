import { Approach } from "@/components/halden/approach"
import { Demo } from "@/components/halden/demo"
import { Connect } from "@/components/halden/connect"
import { Faq } from "@/components/halden/faq"
import { Features } from "@/components/halden/features"
import { Hero } from "@/components/halden/hero"
import { Intro } from "@/components/halden/intro"
import { NightBand } from "@/components/halden/night-band"
import { Pricing } from "@/components/halden/pricing"
import { Problem } from "@/components/halden/problem"
import { Shift } from "@/components/halden/shift"
import { Thesis } from "@/components/halden/thesis"
import { Trust } from "@/components/halden/trust"
import { Workflows } from "@/components/halden/workflows"
import {
  marketingMcpSnippet,
  mcpUrl,
  pageMetadata,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site"

export const metadata = pageMetadata({
  absoluteTitle: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
})

export default function Page() {
  const endpoint = mcpUrl()
  const snippet = marketingMcpSnippet(endpoint)

  return (
    <>
      <Hero endpoint={endpoint} />
      <Intro />
      <Shift />
      <Problem />
      <Approach />
      <Demo />
      <Features />
      <Trust />
      <Thesis />
      <Workflows />
      <Connect endpoint={endpoint} snippet={snippet} />
      <Pricing />
      <Faq />
      <NightBand />
    </>
  )
}
