import { LegalDoc } from "@/components/marketing/legal-doc"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "terms",
  description:
    "Terms governing access to Aureole persistent cloud desktops, MCP endpoints, acceptable use, and billing.",
  path: "/legal/terms",
})

export default function TermsPage() {
  return (
    <LegalDoc
      activeTab="terms"
      filename="terms.md"
      title="Terms of service"
      subtitle="Rules for using Aureole desktops, MCP endpoints and paid plans."
      lastUpdated="Dec 1, 2026"
    >
      <section>
        <h2>1. the service</h2>
        <p>
          Aureole provides persistent, isolated Linux cloud desktops accessible
          over an authenticated Model Context Protocol (MCP) endpoint and live
          browser VNC. By creating an account or connecting an AI client, you
          agree to these terms.
        </p>
      </section>

      <section>
        <h2>2. accounts &amp; mcp credentials</h2>
        <p>
          You are responsible for safeguarding your account credentials, OAuth
          tokens, and personal MCP endpoint URLs. Anyone holding your active MCP
          token or session can drive your cloud desktop and access websites
          signed in inside that desktop. Notify us immediately at{" "}
          <a href="/links">the contact on our official links page</a> if you
          suspect unauthorized access.
        </p>
      </section>

      <section>
        <h2>3. acceptable use</h2>
        <p>
          You may not use Aureole cloud desktops or MCP endpoints to perform
          harmful, abusive, or unlawful activity, including:
        </p>
        <ul>
          <li>
            Unauthorized access, vulnerability scanning, DDoS attacks, or
            credential stuffing against external networks or accounts.
          </li>
          <li>
            Cryptocurrency mining, botnets, malware distribution, or automated
            spam campaigns.
          </li>
          <li>
            Attempting to escape microVM isolation or interfere with other
            users&apos; workloads or host infrastructure.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. plans, trials &amp; billing</h2>
        <p>
          Aureole offers a Free tier (subject to daily MCP call and idle timeout
          limits). Personal and Team plans are coming soon; their prices and
          terms will be published here before they open. Paid subscriptions will
          renew monthly until canceled, and you will be able to cancel anytime
          in your billing settings, with access through the end of the current
          billing period.
        </p>
      </section>

      <section>
        <h2>5. suspension &amp; termination</h2>
        <p>
          We may suspend or terminate accounts that violate these terms, exceed
          abusive resource patterns, or create security risks for the platform.
          You may stop using the service and request account deletion at any
          time.
        </p>
      </section>

      <section>
        <h2>6. limitation of liability &amp; contact</h2>
        <p>
          To the maximum extent permitted by law, Aureole is not liable for
          indirect, incidental, or consequential damages, or for loss of data or
          third-party account disruptions caused by automated agent actions.
          Questions regarding these terms can be sent to{" "}
          <a href="/links">the contact on our official links page</a>.
        </p>
      </section>
    </LegalDoc>
  )
}
