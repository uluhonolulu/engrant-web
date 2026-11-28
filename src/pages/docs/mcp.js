import React from 'react';
import DocsPageLayout from '../../components/docs/DocsPageLayout';
import { OgTwitterMeta } from '../../utils/seoMeta';

const PAGE_PATH = '/docs/mcp/';
const CANONICAL_URL = `https://engrant.eu${PAGE_PATH}`;
const MCP_SERVER_URL = 'https://app.engrant.eu/mcp';

const TOOLS = [
  { name: 'whoami', description: 'Confirm the signed-in Engrant user id' },
  { name: 'get_my_context', description: 'Bootstrap orgs, funding needs, recent searches, and suggested next step' },
  { name: 'find_organization', description: 'Quick lookup when a name or handle is ambiguous' },
  { name: 'research_organization', description: 'Research and create/update an org profile (~1–2 minutes)' },
  { name: 'get_organization_profile', description: 'Show what Engrant knows about an org' },
  { name: 'add_organization_info', description: 'Add facts (budget, legal status, etc.) and refresh the profile' },
  { name: 'create_funding_need', description: 'Expand a short idea into a saved funding need' },
  { name: 'refine_funding_need', description: 'Update a funding need with more context' },
  { name: 'start_grant_search', description: 'Start a search; returns a searchId and Engrant deep link immediately' },
  { name: 'get_search_results', description: 'Poll progress and grant cards (use while a search is running)' },
  { name: 'get_grant_details', description: 'Full evaluation details (may enrich and save missing Phase-2 fields)' },
  { name: 'evaluate_grant_url', description: 'Score an external grant URL or name against a funding need' },
  { name: 'save_grant', description: 'Save a grant to your Engrant pipeline' },
  { name: 'reject_grant', description: 'Mark a grant as not a fit and record why' },
];

const FAQ_ITEMS = [
  {
    question: 'Do I need an Engrant account to use the MCP connector?',
    answer:
      'Yes. You sign in with Clerk using the same login as the Engrant web app. Searches and some setup actions require an active trial or paid plan.',
  },
  {
    question: 'Which MCP hosts work with Engrant?',
    answer:
      'Claude is the primary host. Any MCP host that supports remote Streamable HTTP + OAuth can use the same server URL: https://app.engrant.eu/mcp.',
  },
  {
    question: 'How long does a grant search take?',
    answer:
      'Discovery and scoring usually take about 10–15 minutes. Claude polls for progress, and you can also open the live results page in Engrant.',
  },
  {
    question: 'Where are results stored?',
    answer:
      'Organization research, funding needs, search results, and save/reject decisions are stored in your Engrant account — the same data as when you use the website.',
  },
  {
    question: 'Does Engrant access my Claude chat history?',
    answer:
      'No. Engrant does not need access to your Claude chat history beyond what Claude sends as tool arguments.',
  },
];

const McpDocsPage = () => {
  return (
    <DocsPageLayout
      title="Engrant MCP connector"
      description="Connect Claude (and other MCP hosts) to Engrant to research your organization, define a funding need, run grant searches, and save or reject opportunities — using the same account as the web app."
    >
      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <p className="text-lg text-neutral-700 leading-relaxed mb-4">
          <strong>Short answer:</strong> Add Engrant as an MCP connector at{' '}
          <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">{MCP_SERVER_URL}</code>, sign in with your
          Engrant account, then ask Claude to find grants. Results sync to your Engrant pipeline at{' '}
          <a href="https://app.engrant.eu" className="text-primary-700 hover:text-primary-800 underline">
            app.engrant.eu
          </a>
          .
        </p>
        <p className="text-neutral-700 leading-relaxed">
          <strong>MCP server URL:</strong>{' '}
          <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">{MCP_SERVER_URL}</code>
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Who it&apos;s for</h2>
        <ul className="space-y-3 text-neutral-700 leading-relaxed list-disc list-inside mb-5">
          <li>Nonprofit staff and fundraisers who already use Engrant (or are starting a trial)</li>
          <li>Anyone who wants to discover grants in Claude while keeping results in their Engrant pipeline</li>
        </ul>
        <p className="text-neutral-700 leading-relaxed">
          You need an Engrant account. Searches and some setup actions require an active trial or paid plan. If a tool
          is blocked by plan limits, Engrant returns an upgrade link:{' '}
          <a href="https://app.engrant.eu/pricing" className="text-primary-700 hover:text-primary-800 underline">
            app.engrant.eu/pricing
          </a>
          .
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Connect in Claude</h2>
        <ol className="space-y-3 text-neutral-700 leading-relaxed list-decimal list-inside mb-5">
          <li>Add a custom connector (or install Engrant from the directory when listed).</li>
          <li>
            Enter the server URL:{' '}
            <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">{MCP_SERVER_URL}</code>
          </li>
          <li>Complete sign-in with Clerk (the same login as the Engrant web app).</li>
          <li>Confirm the connection. Claude should be able to call Engrant tools on your behalf.</li>
        </ol>
        <p className="text-neutral-700 leading-relaxed">
          Other MCP hosts that support remote Streamable HTTP + OAuth can use the same URL.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">What you can do</h2>
        <p className="text-neutral-700 leading-relaxed mb-5">
          Typical flow when you ask Claude to &quot;find me grants&quot;:
        </p>
        <ol className="space-y-4 text-neutral-700 leading-relaxed list-decimal list-inside mb-5">
          <li>
            <strong>Context</strong> — Engrant loads your organizations, funding needs, recent searches, and plan
            status.
          </li>
          <li>
            <strong>Organization</strong> — Research or refresh your org from a website or name; fill any required
            profile gaps.
          </li>
          <li>
            <strong>Funding need</strong> — Turn a short idea (even a few words) into a structured funding need, or
            search org-wide.
          </li>
          <li>
            <strong>Search</strong> — Start a full grant search. Discovery and scoring usually take about{' '}
            <strong>10–15 minutes</strong>. Claude polls for progress; you can also open the live results page in
            Engrant.
          </li>
          <li>
            <strong>Decide</strong> — Review Ready-to-Apply and Worth Watching grants, open details, then save or
            reject with reasons.
          </li>
        </ol>
        <p className="text-neutral-700 leading-relaxed">
          You can also paste a grant URL or program name and ask Engrant to evaluate it against a funding need.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Tools (overview)</h2>
        <div className="overflow-x-auto mb-5">
          <table className="w-full border border-neutral-200 rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-neutral-100">
                <th className="text-left text-neutral-700 font-semibold px-4 py-3 border-b border-neutral-200">
                  Tool
                </th>
                <th className="text-left text-neutral-700 font-semibold px-4 py-3 border-b border-neutral-200">
                  What it does
                </th>
              </tr>
            </thead>
            <tbody className="text-neutral-700">
              {TOOLS.map((tool, index) => (
                <tr
                  key={tool.name}
                  className={index < TOOLS.length - 1 ? 'border-b border-neutral-100' : undefined}
                >
                  <td className="px-4 py-3">
                    <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">{tool.name}</code>
                  </td>
                  <td className="px-4 py-3">{tool.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-neutral-700 leading-relaxed">
          Engrant never invents organization or grant IDs — only IDs returned by these tools are valid.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Search progress and the Engrant web app</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          After <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">start_grant_search</code>, Engrant
          returns an <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">engrantUrl</code> such as:
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          <code className="text-sm bg-neutral-100 px-1.5 py-0.5 rounded">
            https://app.engrant.eu/search/{'{searchId}'}
          </code>
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Open that link anytime. The web app shows the same live progress as in Claude (discovery → scoring →
          results). When the search finishes, results appear in Engrant and can be polled again from Claude without
          starting a new run.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          Searches are expensive. Prefer reviewing a recent complete search unless you explicitly want a fresh one.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Privacy and data</h2>
        <ul className="space-y-3 text-neutral-700 leading-relaxed list-disc list-inside">
          <li>Authentication is OAuth via Clerk; tools run as your Engrant user.</li>
          <li>
            Organization research, funding needs, search results, and save/reject decisions are stored in your Engrant
            account, same as using the website.
          </li>
          <li>
            Engrant does not need access to your Claude chat history beyond what Claude sends as tool arguments.
          </li>
        </ul>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Support</h2>
        <ul className="space-y-3 text-neutral-700 leading-relaxed list-disc list-inside mb-5">
          <li>
            Product:{' '}
            <a href="https://app.engrant.eu" className="text-primary-700 hover:text-primary-800 underline">
              app.engrant.eu
            </a>
          </li>
          <li>
            Pricing / upgrade:{' '}
            <a href="https://app.engrant.eu/pricing" className="text-primary-700 hover:text-primary-800 underline">
              app.engrant.eu/pricing
            </a>
          </li>
        </ul>
        <p className="text-neutral-700 leading-relaxed">
          For connection or account issues, contact Engrant support through the channels listed on the Engrant site.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10" id="faq">
        <h2 className="text-3xl font-bold text-neutral-700 mb-6">Frequently asked questions</h2>
        <div className="space-y-5">
          {FAQ_ITEMS.map((faq) => (
            <div key={faq.question} className="border border-neutral-200 rounded-xl p-5 bg-neutral-50">
              <h3 className="text-xl font-semibold text-neutral-700 mb-2">{faq.question}</h3>
              <p className="text-neutral-700 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </DocsPageLayout>
  );
};

export default McpDocsPage;

export const Head = () => {
  const pageTitle = 'Engrant MCP connector | Docs';
  const pageDescription =
    'Connect Claude and other MCP hosts to Engrant. Research your organization, run grant searches, and manage your pipeline with the same account as the web app.';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Engrant MCP connector',
    description: pageDescription,
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    author: {
      '@type': 'Organization',
      name: 'Engrant',
      url: 'https://engrant.eu',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Engrant',
      url: 'https://engrant.eu',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': CANONICAL_URL,
    },
    isAccessibleForFree: true,
    inLanguage: 'en',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://engrant.eu/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Docs',
        item: 'https://engrant.eu/docs/',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Engrant MCP connector',
        item: CANONICAL_URL,
      },
    ],
  };

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta
        name="keywords"
        content="Engrant MCP, MCP connector, Claude grants, Model Context Protocol, nonprofit grant search, Engrant Claude"
      />
      <OgTwitterMeta title={pageTitle} description={pageDescription} url={CANONICAL_URL} type="article" />
      <meta property="article:published_time" content="2026-11-28T00:00:00.000Z" />
      <link rel="canonical" href={CANONICAL_URL} />
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </>
  );
};
