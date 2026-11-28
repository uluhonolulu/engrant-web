import * as React from "react"
import { Link } from "gatsby"
import Footer from "../components/Footer"
import { OgTwitterMeta } from "../utils/seoMeta"

const LAST_UPDATED = "November 28, 2026"

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <Link to="/" className="inline-block mb-8 text-primary-600 hover:text-primary-700">
            ← Back to Home
          </Link>

          <h1 className="text-4xl font-bold text-neutral-800 mb-8">Privacy Policy</h1>

          <div className="prose prose-lg max-w-none text-neutral-700">
            <p className="text-neutral-600">Last updated: {LAST_UPDATED}</p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">1. Introduction</h2>
            <p>
              At Engrant, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal data when you use our marketing website (engrant.eu), our application (app.engrant.eu), and our Model Context Protocol (MCP) connector, in compliance with the General Data Protection Regulation (GDPR) and other applicable EU data protection laws.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">2. Data Protection and AI Processing</h2>
            <p>
              We implement security measures to protect your data. Sensitive information is encrypted in transit and stored securely with access controls appropriate to the service.
            </p>
            <p className="mt-4">
              Engrant uses <strong>third-party large language model (LLM) API providers</strong> to power product features such as organization research, funding-need expansion, grant discovery and scoring, grant evaluation, and related assistance. We do <strong>not</strong> operate a private, self-hosted LLM for these features. Relevant account and content data — for example organization profile material, funding needs, grant text or URLs, and instructions needed to complete a task — may be sent to those providers in order to deliver the service. The set of providers may change as the product evolves.
            </p>
            <p className="mt-4">
              We use these providers under commercial or API terms. Where a provider offers it, we configure or rely on terms under which API inputs are not used to train that provider&apos;s public models. We do not sell your personal data. We do not share your client or organization information with other Engrant users, and we do not use your data to train Engrant models for competitors or for other customers.
            </p>
            <p className="mt-4">
              Separately, if you connect Engrant to an MCP host such as Claude, that host receives the tool inputs and outputs you authorize. Processing by the host is governed by that host&apos;s privacy policy (for example, Anthropic&apos;s policy when you use Claude), in addition to this Privacy Policy.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">3. MCP Connectors (Claude and Other Hosts)</h2>
            <p>
              Engrant offers a remote MCP connector at <code>https://app.engrant.eu/mcp</code>. You may connect it from Claude or from other MCP hosts that support remote Streamable HTTP and OAuth. Tools run as your signed-in Engrant user.
            </p>

            <h3 className="text-xl font-semibold text-neutral-800 mt-6">What we collect via MCP</h3>
            <ul className="list-disc pl-6">
              <li>Tool arguments that the MCP host sends when invoking Engrant tools</li>
              <li>Your authenticated identity via OAuth (Clerk), mapped to your Engrant account</li>
              <li>Organization profiles, funding needs, searches, grant evaluations, and save or reject decisions created or updated through the tools</li>
            </ul>

            <h3 className="text-xl font-semibold text-neutral-800 mt-6">What we do not collect</h3>
            <ul className="list-disc pl-6">
              <li>Your full Claude (or other host) chat history, memory, conversation summaries, or uploaded files, beyond what the host includes in a specific tool call</li>
              <li>Extraneous conversation content for logging or profiling</li>
              <li>Data used to build profiles from Claude conversation content or to change Claude&apos;s behavior across sessions</li>
            </ul>

            <h3 className="text-xl font-semibold text-neutral-800 mt-6">How we use MCP data</h3>
            <p>
              We use MCP data to provide the same Engrant product actions available in the web app — researching organizations, defining funding needs, running and polling grant searches, evaluating grant URLs, and saving or rejecting opportunities — as the signed-in user. When those features require AI processing, Engrant may call third-party LLM API providers as described in Section 2.
            </p>

            <h3 className="text-xl font-semibold text-neutral-800 mt-6">Storage, read access, and write access</h3>
            <p>
              Data created or updated through MCP is stored in your Engrant account, the same store used at app.engrant.eu. Read-oriented tools return account, organization, funding-need, and search data. Write-oriented tools can create or update organization information and funding needs, and can save or reject grants in your pipeline.
            </p>

            <h3 className="text-xl font-semibold text-neutral-800 mt-6">Third parties involved in MCP</h3>
            <ul className="list-disc pl-6">
              <li><strong>Clerk</strong> — OAuth authentication for the MCP connection</li>
              <li><strong>MCP host</strong> (for example Anthropic / Claude) — receives tool results because you connected that host; Engrant does not control the host&apos;s processing</li>
              <li><strong>Third-party LLM API providers</strong> — process data when Engrant product features invoked via MCP require AI processing</li>
            </ul>

            <h3 className="text-xl font-semibold text-neutral-800 mt-6">Retention and disconnect</h3>
            <p>
              Account and product data associated with MCP use is retained while your Engrant account is active, and is subject to the deletion rights in Section 5. Authentication and connection metadata may be kept only as needed for security and troubleshooting. You can disconnect the connector in your MCP host&apos;s settings and/or manage access through your Engrant account; once OAuth access is revoked, tools can no longer act on your behalf.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">4. Your Rights</h2>
            <p>
              Under GDPR, you have the following rights:
            </p>
            <ul className="list-disc pl-6">
              <li>Right to access your personal data</li>
              <li>Right to rectification of inaccurate data</li>
              <li>Right to erasure (&quot;right to be forgotten&quot;)</li>
              <li>Right to restrict processing</li>
              <li>Right to data portability</li>
              <li>Right to object to processing</li>
            </ul>
            <p className="mt-4">
              These rights apply to personal data in your Engrant account, including data created or updated through the web app or MCP connector.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">5. Data Deletion</h2>
            <p>
              You can request the deletion of your data at any time. Upon receiving a deletion request, we will:
            </p>
            <ul className="list-disc pl-6">
              <li>Permanently delete your data from our systems</li>
              <li>Remove any backups containing your data</li>
              <li>Provide confirmation of deletion</li>
            </ul>
            <p className="mt-4">
              Deletion covers account and product data associated with web app and MCP use. Third-party providers (including LLM API providers and MCP hosts) process data under their own policies; we will take reasonable steps within our control to discontinue processing after deletion.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">6. Data Processing</h2>
            <p>
              We process your data to provide Engrant services through the web application and MCP connector, including authentication, organization and funding-need management, grant search and evaluation, pipeline actions, support, and security. We do not sell personal data.
            </p>
            <p className="mt-4">
              Categories of subprocessors and service providers we may use include authentication providers (Clerk), third-party LLM API providers, and hosting or infrastructure providers as needed to operate the service.
            </p>
            <p className="mt-4">
              All processing is done in accordance with GDPR principles:
            </p>
            <ul className="list-disc pl-6">
              <li>Lawfulness, fairness, and transparency</li>
              <li>Purpose limitation</li>
              <li>Data minimization</li>
              <li>Accuracy</li>
              <li>Storage limitation</li>
              <li>Integrity and confidentiality</li>
            </ul>
            <p className="mt-4">
              Account and product data is generally retained while your account is active. When you request deletion, we follow Section 5. Operational logs and authentication records may be retained for a limited period as needed for security and troubleshooting.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">7. Cookies and Tracking Technologies</h2>
            <p>
              Our marketing website (engrant.eu) may use cookies and similar technologies to understand how visitors use the site and to measure advertising performance. These may include:
            </p>
            <ul className="list-disc pl-6">
              <li>Google Tag Manager and Google Analytics</li>
              <li>Hotjar (session analytics)</li>
              <li>LinkedIn Insight Tag</li>
              <li>Facebook Pixel</li>
            </ul>
            <p className="mt-4">
              You can limit tracking through your browser cookie settings or industry opt-out tools offered by those providers. When you use the Engrant application at app.engrant.eu, separate product terms and in-app notices may apply.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8">8. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, the MCP connector, or wish to exercise your rights under GDPR, please contact us at:
            </p>
            <p className="mt-4">
              Email: founder@engrant.eu<br />
              Address: Belmonto 17C-1, Vilnius, Lithuania
            </p>
          </div>
        </div>
      </main>
      <Footer tagline="AI-powered grant matching for nonprofits" />
    </div>
  )
}

export default PrivacyPolicyPage

export const Head = () => (
  <>
    <title>Privacy Policy | Engrant</title>
    <meta
      name="description"
      content="Engrant Privacy Policy: how we collect, use, and protect personal data for nonprofit grant search and the MCP connector, in compliance with GDPR."
    />
    <link rel="canonical" href="https://engrant.eu/privacy-policy/" />
    <OgTwitterMeta
      title="Privacy Policy | Engrant"
      description="Engrant Privacy Policy: how we collect, use, and protect personal data for nonprofit grant search and the MCP connector, in compliance with GDPR."
      url="https://engrant.eu/privacy-policy/"
    />
  </>
)
