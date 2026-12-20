import React from 'react';
import DocsPageLayout from '../../components/docs/DocsPageLayout';
import { OgTwitterMeta } from '../../utils/seoMeta';
import grantFilters from '../../images/uk/charity-commission-grant-filters.png';
import { CTA_LABEL, TRIAL_MICRO } from '../../constants/positioning';
import { UK_CHECKED_LABEL, UK_LAST_REVIEWED } from '../../constants/ukPricing';
import AppLink from '../../components/AppLink';

const PAGE_PATH = '/docs/how-to-find-grant-making-trusts-charity-commission/';
const CANONICAL_URL = `https://engrant.eu${PAGE_PATH}`;
const PAGE_TITLE = 'Find Grant-Making Trusts on the Charity Register';
const PAGE_DESCRIPTION = 'Find UK grant-making trusts free with the Charity Commission advanced search, then vet them. Includes OSCR and Northern Ireland.';

const FAQ_ITEMS = [
  {
    question: 'Is the Charity Commission register free?',
    answer: 'Yes. GOV.UK says you can search the charity register for free. The register covers charities in England and Wales. Scotland uses OSCR, and Northern Ireland uses the Charity Commission for Northern Ireland.',
  },
  {
    question: 'How do I find grant-making trusts near me?',
    answer: 'Open Advanced search on the Charity Commission register. Under How the charity helps, select Makes Grants To Organisations. You can also tick Main way of carrying out purposes is grant making. Then use the local-area filters. The register warns that a local-area search only includes charities that said they work in that specific area.',
  },
  {
    question: 'Can I download the list of all charities?',
    answer: `Yes. The register offers a search export and a full register download for larger research. On ${UK_CHECKED_LABEL}, a search results page said: "You can only export a maximum of 5,000 records. Please refine your search or download the full register." Some older guides still say 10,000, so check the message on the results page.`,
  },
  {
    question: 'Why can I not find a small trust?',
    answer: 'GOV.UK says charities will not be on the register if they have not registered because their income is below £5,000, if they are excepted, or if they are exempt from Charity Commission regulation. A small local trust can also be registered in Scotland or Northern Ireland instead.',
  },
  {
    question: 'How do I find trusts in Scotland?',
    answer: 'Use the OSCR Scottish Charity Register search. Under Activities, OSCR lists "It makes grants, donations or gifts to organisations". You can also filter by local authority, beneficiaries and income. Charities registered only in Scotland are not on the Charity Commission register for England and Wales.',
  },
  {
    question: 'Does the register show which funders are open for applications?',
    answer: 'No. The register shows what a charity does, who it helps, how it operates, where it works, trustees, income, spending and accounts. It does not show an open funding round, a current deadline, or whether the trust accepts unsolicited applications.',
  },
  {
    question: 'How do I know if a trust accepts unsolicited applications?',
    answer: 'The register will not tell you. Check the trust\'s own website or guidelines. If the trust has no website, look at its accounts and objects, then use 360Giving GrantNav to see whether it has published past grants. Many small trusts only fund by invitation.',
  },
];

const HOW_TO_STEPS = [
  {
    name: 'Open Advanced search',
    text: 'Go to the Charity Commission register search and select Advanced search under the search box.',
  },
  {
    name: 'Select grant-making classifications',
    text: 'Under How the charity helps, select Makes Grants To Organisations. To narrow further, tick Main way of carrying out purposes is grant making.',
  },
  {
    name: 'Add cause, beneficiaries and area',
    text: 'Use What the charity does, Who the charity helps, and the national or local area filters that match the work you need funded.',
  },
  {
    name: 'Open each charity record and vet it',
    text: 'Read the objects, where the charity operates, income and spending, trustees and accounts before you treat it as a prospect.',
  },
  {
    name: 'Export or download if the list is long',
    text: 'Export the search if it is within the current record limit, or download the full register and filter it in a spreadsheet.',
  },
];

const HowToFindGrantMakingTrustsPage = () => {
  return (
    <DocsPageLayout
      title="How to find grant-making trusts on the Charity Commission register"
      description="You can find UK grant-making trusts for free with the Charity Commission's advanced search: filter for charities that make grants to organisations, then narrow by cause, beneficiaries and area."
    >
      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <p className="text-lg text-neutral-700 leading-relaxed">
          <strong>Short answer:</strong> You can find UK grant-making trusts for free using the Charity Commission&apos;s advanced search. Filter for charities that make grants to organisations, then narrow by cause, beneficiaries and area. The register helps you find and vet a trust. It does not tell you who is open now, or whether your organisation is eligible.
        </p>
        <p className="text-sm text-neutral-500 mt-4">Register labels checked {UK_CHECKED_LABEL}.</p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Can you find grant funders on the Charity Commission register?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Yes, for charities registered in England and Wales. The register is the official public record. GOV.UK says you can search it for free by name, number, or words in charity objects, activities or classifications, and view finances, trustees and accounts.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          It is a research tool, not a funding portal. Use it to build a prospect list and to check a trust before you spend time on an application. Then confirm the current programme on the trust&apos;s own information, or with a tool that checks live funder pages.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How to search for grant-making charities</h2>
        <ol className="space-y-4 text-neutral-700 leading-relaxed list-decimal list-inside mb-6">
          <li>Open the <a href="https://register-of-charities.charitycommission.gov.uk/en/charity-search" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">register search</a> and select <strong>Advanced search</strong>.</li>
          <li>Under <strong>How the charity helps</strong>, select <strong>Makes Grants To Organisations</strong>. On {UK_CHECKED_LABEL} the register showed 49,049 charities with that classification.</li>
          <li>To focus on charities whose main method is grant-making, also tick <strong>Main way of carrying out purposes is grant making</strong>.</li>
          <li>Narrow with <strong>What the charity does</strong> and <strong>Who the charity helps</strong>, for example Disability and Children/Young People.</li>
          <li>Choose area carefully. The register says a search for &quot;throughout London&quot; will not show charities that work throughout the whole of England, or only in certain London boroughs. A local-area search will not include charities that said they work throughout all of England.</li>
          <li>Use the income range if you want to set aside the smallest or largest organisations, then select Search.</li>
        </ol>
        <img
          src={grantFilters}
          alt="Charity Commission advanced search showing Makes Grants To Organisations and the grant-making filter"
          className="w-full rounded-xl border border-neutral-200"
        />
        <p className="text-sm text-neutral-500 mt-3">Charity Commission advanced search, checked {UK_CHECKED_LABEL}. Crown copyright, Open Government Licence.</p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How to vet a trust from its register entry</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          A classification match is only a prospect. Open the charity record and work through this checklist before you add it to a shortlist:
        </p>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside">
          <li>Do the objects and activities match your work, or only sit near it?</li>
          <li>Does &quot;Who the charity helps&quot; include organisations like yours, or only individuals?</li>
          <li>Does &quot;Where the charity operates&quot; include your area?</li>
          <li>Is income large enough, and is spending consistent with making grants rather than running services?</li>
          <li>Are the latest accounts filed, and do they show grant expenditure?</li>
          <li>Who are the trustees, and is the charity still registered?</li>
          <li>Is there a website, and does it publish guidelines?</li>
          <li>Does the trust say it accepts unsolicited applications?</li>
          <li>Have similar organisations been funded, if that history is public?</li>
          <li>Is the next step an application, an enquiry, or no approach at all?</li>
        </ul>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How do I export register results?</h2>
        <p className="text-neutral-700 leading-relaxed">
          Use Export results on the search page. On {UK_CHECKED_LABEL}, the results page said you can only export a maximum of 5,000 records, and to refine the search or download the full register if you need more. If your grant-making search is larger than that, split it by area or income, or download the full dataset and filter it yourself.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How do I find trusts in Scotland and Northern Ireland?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          The Charity Commission register is for England and Wales. For Scotland, use the <a href="https://www.oscr.org.uk/search/register-search" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">OSCR register search</a>. OSCR&apos;s Activities filter includes &quot;It makes grants, donations or gifts to organisations&quot; and a separate option for grants to individuals. You can also filter by local authority, beneficiaries and income.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          For Northern Ireland, use the <a href="https://www.charitycommissionni.org.uk/charity-search" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">Charity Commission for Northern Ireland charity search</a>. A trust that funds work in your nation may be registered in another UK nation, so search the register for the nation where the charity is registered, not only the nation where you work.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">What the register cannot tell you</h2>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside">
          <li>Whether the trust has an open funding round, or a deadline this month.</li>
          <li>The current application process.</li>
          <li>Whether your project is eligible.</li>
          <li>Whether the trust accepts unsolicited applications.</li>
          <li>A website, if the trust has never published one.</li>
        </ul>
        <p className="text-neutral-700 leading-relaxed mt-4">
          GOV.UK also notes that charities with income below £5,000, excepted charities and exempt charities may not appear.
        </p>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">How do I turn a register list into a shortlist?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          The manual route is to open each trust&apos;s website, read the guidelines, and use <a href="/docs/how-to-use-360giving-grantnav/" className="text-primary-700 underline">360Giving GrantNav</a> to see past grants where the funder publishes them. Get Grants also publishes free Meet the Funder recordings, which can help you understand how some funders describe their priorities.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          Engrant is the step after that research when you want live funder pages checked against your organisation, including funders that are not on the UK registers. It does not replace the register. Use the register to find and vet; use a live check to see who is open and whether you fit. {TRIAL_MICRO}.
        </p>
        <div className="mt-6">
          <AppLink cta="docs" className="btn-primary text-white px-6 py-3 rounded-full font-semibold inline-block">
            {CTA_LABEL}
          </AppLink>
        </div>
      </section>

      <section className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-10 mb-10">
        <h2 className="text-3xl font-bold text-neutral-700 mb-5">Which free tools build on the register?</h2>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside">
          <li><a href="https://www.360giving.org/resources/charity-commission-for-england-wales-ccew-advanced-search-guide/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">360Giving&apos;s Charity Commission advanced search guide</a></li>
          <li><a href="/docs/how-to-use-360giving-grantnav/" className="text-primary-700 underline">How to use 360Giving GrantNav</a> for past grants</li>
          <li><a href="https://www.getgrants.org.uk/funding-finder/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">Get Grants Funding Finder</a>, free profiles of hundreds of funders</li>
          <li><a href="/compare/funds-online-alternatives/" className="text-primary-700 underline">Funds Online alternatives</a>, if you are replacing a paid UK database</li>
        </ul>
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
          <li><a href="https://www.gov.uk/find-charity-information" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">GOV.UK, search the charity register</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://register-of-charities.charitycommission.gov.uk/en/charity-search" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">Charity Commission register search</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.oscr.org.uk/search/register-search" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">OSCR register search</a></li>
          <li><a href="https://www.charitycommissionni.org.uk/charity-search" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">Charity Commission for Northern Ireland</a></li>
          <li><a href="https://www.360giving.org/resources/charity-commission-for-england-wales-ccew-advanced-search-guide/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">360Giving advanced search guide</a></li>
        </ul>
      </section>
    </DocsPageLayout>
  );
};

export default HowToFindGrantMakingTrustsPage;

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
    name: 'How to find grant-making trusts on the Charity Commission register',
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
    headline: 'How to find grant-making trusts on the Charity Commission register',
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
      { '@type': 'ListItem', position: 3, name: 'Find grant-making trusts', item: CANONICAL_URL },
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
