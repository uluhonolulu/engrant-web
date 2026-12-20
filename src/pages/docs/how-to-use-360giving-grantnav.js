import React from 'react';
import DocsPageLayout from '../../components/docs/DocsPageLayout';
import { OgTwitterMeta } from '../../utils/seoMeta';
import grantNavHome from '../../images/uk/grantnav-homepage.png';
import { CTA_LABEL, TRIAL_MICRO } from '../../constants/positioning';
import { UK_CHECKED_LABEL, UK_LAST_REVIEWED } from '../../constants/ukPricing';
import AppLink from '../../components/AppLink';

const PAGE_PATH = '/docs/how-to-use-360giving-grantnav/';
const CANONICAL_URL = `https://engrant.eu${PAGE_PATH}`;
const PAGE_TITLE = 'How to Use 360Giving GrantNav to Find Funders';
const PAGE_DESCRIPTION = '360Giving GrantNav is a free search of grants published by UK funders. Use it to see who funded organisations like yours, then check who is open now.';

const FAQ_ITEMS = [
  {
    question: 'Is GrantNav free?',
    answer: 'Yes. 360Giving describes GrantNav as a free-to-use platform for searching, exploring and downloading grants data published by UK funders in the 360Giving Data Standard.',
  },
  {
    question: 'How many funders are on GrantNav?',
    answer: `On ${UK_CHECKED_LABEL}, the GrantNav homepage showed 1,578,576 grants, 358 funders, 459,577 recipient organisations and 256,131 grants to individuals. Those counts change as funders publish more data.`,
  },
  {
    question: 'Does GrantNav show open grants?',
    answer: 'No. GrantNav shows grants that funders have already published. It does not list open calls, current deadlines, or whether your organisation is eligible for a new round.',
  },
  {
    question: 'How often is GrantNav updated?',
    answer: '360Giving says new data is added to GrantNav as more funders publish grants in the 360Giving Data Standard. Recheck the homepage counts when you quote a figure in your own research.',
  },
  {
    question: 'Can I download GrantNav data?',
    answer: 'Yes. Search results can be downloaded as CSV, including a Custom CSV option if you want to choose columns. 360Giving also publishes the underlying data. GrantNav data is licensed under Creative Commons Attribution 4.0, so credit 360Giving if you reuse it.',
  },
  {
    question: 'Which funders publish to 360Giving?',
    answer: 'Only funders who publish their grants in the 360Giving Data Standard appear in GrantNav. On 20 December 2026 the homepage listed 358 funders. Many UK trusts do not publish this data, so an empty GrantNav search is not evidence that a trust has never given a grant.',
  },
  {
    question: 'What is the difference between GrantNav and GrantFinder?',
    answer: 'GrantNav is a free search of past grants published by participating funders. GrantFinder is a paid UK funding database of current opportunities. They answer different questions: who has funded work like yours, and which live opportunities a database currently lists.',
  },
];

const HOW_TO_STEPS = [
  {
    name: 'Open Grants search',
    text: 'On the GrantNav homepage, select Grants search.',
  },
  {
    name: 'Search for a similar organisation',
    text: 'Enter the organisation name, select Recipients, then select Search. Use quotation marks around a multi-word name.',
  },
  {
    name: 'Filter to the right recipient',
    text: 'Use the Recipient Organisations filter so the results show grants to that organisation only.',
  },
  {
    name: 'Read the funders',
    text: 'Open the recipient page or the Funding Organisations filter to see who has funded that organisation, and for how much.',
  },
  {
    name: 'Download the results',
    text: 'Select Download as CSV if you want to sort by funder, amount and year in a spreadsheet.',
  },
];

const HowToUseGrantNavPage = () => {
  return (
    <DocsPageLayout
      title="How to use 360Giving GrantNav to find funders"
      description="360Giving GrantNav is a free search engine of grants published by UK funders. Use it to see which funders have backed organisations like yours, where, and for how much."
    >
      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <p className="text-lg text-neutral-700 leading-relaxed">
          <strong>Short answer:</strong> 360Giving GrantNav is a free search of grants published by UK funders. On {UK_CHECKED_LABEL} the homepage showed 1,578,576 grants from 358 funders. Use it to see who has funded organisations like yours. Then check who is open now, because GrantNav shows past awards, not current calls.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">What is 360Giving GrantNav?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          360Giving is a UK charity that helps funders publish grants data openly. GrantNav is its free search engine for that data. The homepage says you can search, explore and download grants data published by UK funders in the 360Giving Data Standard.
        </p>
        <img
          src={grantNavHome}
          alt="360Giving GrantNav homepage showing 1,578,576 grants and 358 funders"
          className="w-full rounded-xl border border-neutral-200 mb-3"
        />
        <p className="text-sm text-neutral-500 mb-4">
          GrantNav homepage, checked {UK_CHECKED_LABEL}. Data licensed under CC BY 4.0. Credit 360Giving if you reuse GrantNav data.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          GrantNav is a complement to other research, not a rival to it. 360Giving&apos;s own guides are the best place to learn the search modes: <a href="https://www.360giving.org/explore/how-to-search/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">How to search</a>.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How to find funders who have supported organisations like yours</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          360Giving&apos;s worked example uses the organisation name 42nd Street. The same steps work for a peer charity in your field:
        </p>
        <ol className="space-y-3 text-neutral-700 leading-relaxed list-decimal list-inside">
          <li>On the GrantNav homepage, select <strong>Grants search</strong>.</li>
          <li>Enter the peer organisation&apos;s name. Select <strong>Recipients</strong>, then <strong>Search</strong>. Put quotation marks around a multi-word name.</li>
          <li>Check the search summary. Similar names can appear more than once.</li>
          <li>Open <strong>Recipient Organisations</strong> in the filters and select the organisation you mean.</li>
          <li>Open the recipient page, or use the <strong>Funding Organisations</strong> filter, to list the funders.</li>
          <li>Note the grant amounts, dates and purposes. A past grant is evidence of interest, not a promise of a future award.</li>
        </ol>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How to find funders active in your area</h2>
        <p className="text-neutral-700 leading-relaxed">
          GrantNav can group grants by UK region and local authority district. 360Giving&apos;s guide <a href="https://www.360giving.org/explore/how-to-search/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">Find grants in a particular place</a> walks through that search. Use it to see which publishing funders have already funded work in your area. It will not show funders who do not publish to the standard.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How to search GrantNav by cause</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Use the homepage search box for keywords in grant titles, descriptions and locations. 360Giving notes that several words are matched broadly, so grants containing any of the words can appear. Quotation marks keep a phrase together. The operators AND and NOT must be in capitals.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          After the keyword search, use filters to narrow by funder, recipient, amount or award date. Sort by award date if you need recent grants rather than the closest keyword match.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How to download and analyse GrantNav results</h2>
        <p className="text-neutral-700 leading-relaxed">
          On a results page, select <strong>Download as CSV</strong>, or Custom CSV if you want specific columns. In a spreadsheet, sort by funder, amount and year. If you publish a chart or table from that data, credit 360Giving and note the date you downloaded it. The licence is CC BY 4.0.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">What GrantNav cannot tell you</h2>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside">
          <li>Which funders have an open round today.</li>
          <li>Current deadlines or application forms.</li>
          <li>Whether your organisation is eligible.</li>
          <li>Grants from funders who do not publish to the 360Giving Data Standard.</li>
          <li>Most funders outside the UK.</li>
        </ul>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How do I move from past grants to a live shortlist?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          For each funder GrantNav surfaces, check the funder&apos;s current programme yourself. Pair that with the <a href="/docs/how-to-find-grant-making-trusts-charity-commission/" className="text-primary-700 underline">Charity Commission register guide</a> if you need to vet a registered trust.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          Engrant is useful at that next step: it searches live funder pages for open opportunities and checks eligibility for your organisation, including funders that do not publish to 360Giving. GrantNav remains the better tool for &quot;who has already funded work like ours?&quot; {TRIAL_MICRO}.
        </p>
        <div className="mt-6">
          <AppLink cta="docs" className="btn-primary text-white px-6 py-3 rounded-full font-semibold inline-block">
            {CTA_LABEL}
          </AppLink>
        </div>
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

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Sources</h2>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside">
          <li><a href="https://grantnav.threesixtygiving.org/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">GrantNav homepage</a>, counts checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://grantnav.threesixtygiving.org/about" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">About GrantNav</a></li>
          <li><a href="https://www.360giving.org/resources/funders-of-specific-organisations/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">360Giving: find funders of specific organisations</a></li>
          <li><a href="https://www.360giving.org/user-guide/search/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">360Giving: using the GrantNav search bar</a></li>
          <li><a href="/compare/funds-online-alternatives/" className="text-primary-700 underline">Funds Online alternatives</a></li>
        </ul>
      </section>
    </DocsPageLayout>
  );
};

export default HowToUseGrantNavPage;

export const Head = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to use 360Giving GrantNav to find funders',
    description: PAGE_DESCRIPTION,
    step: HOW_TO_STEPS.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to use 360Giving GrantNav to find funders',
    description: PAGE_DESCRIPTION,
    datePublished: UK_LAST_REVIEWED,
    dateModified: UK_LAST_REVIEWED,
    author: { '@type': 'Organization', name: 'Engrant', url: 'https://engrant.eu' },
    publisher: { '@type': 'Organization', name: 'Engrant', url: 'https://engrant.eu' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL_URL },
    inLanguage: 'en-GB',
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://engrant.eu/' },
      { '@type': 'ListItem', position: 2, name: 'Docs', item: 'https://engrant.eu/docs/' },
      { '@type': 'ListItem', position: 3, name: 'Use 360Giving GrantNav', item: CANONICAL_URL },
    ],
  };

  return (
    <>
      <title>{PAGE_TITLE}</title>
      <meta name="description" content={PAGE_DESCRIPTION} />
      <link rel="canonical" href={CANONICAL_URL} />
      <OgTwitterMeta title={PAGE_TITLE} description={PAGE_DESCRIPTION} url={CANONICAL_URL} type="article" />
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </>
  );
};
