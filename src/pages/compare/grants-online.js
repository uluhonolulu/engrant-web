import React from 'react';
import '../../styles/shared.css';
import { ArrowRight, Sparkles } from 'lucide-react';
import logo from '../../images/logo-horizontal-remove-background.com.png';
import Footer from '../../components/Footer';
import AppLink from '../../components/AppLink';
import LastReviewed from '../../components/compare/LastReviewed';
import CompareAnswerBox from '../../components/compare/CompareAnswerBox';
import NotForYouSection from '../../components/compare/NotForYouSection';
import BuyerPersonasSection from '../../components/compare/BuyerPersonasSection';
import CompareCrossLinks from '../../components/compare/CompareCrossLinks';
import { OgTwitterMeta } from '../../utils/seoMeta';
import {
  CTA_LABEL,
  MECHANISM,
  ONE_LINE_DEFINITION,
  PRICE_ANNUAL_TOTAL,
  PRICE_MONTHLY,
  TRIAL_MICRO,
} from '../../constants/positioning';
import {
  ENGRANT_GBP_NOTE,
  PRICE_ANNUAL_TOTAL_GBP,
  PRICE_MONTHLY_GBP,
  UK_CHECKED_LABEL,
  UK_LAST_REVIEWED,
  UK_LAST_REVIEWED_LABEL,
} from '../../constants/ukPricing';
import { buildAnnualOffer, buildMonthlyOffer, buildProductSchema } from '../../utils/siteSchema';
import { buildBreadcrumbSchema, buildFaqSchema } from '../../utils/comparePageSchema';

const PAGE_PATH = '/compare/grants-online/';
const CANONICAL_URL = `https://engrant.eu${PAGE_PATH}`;
const PAGE_TITLE = 'Grants Online Review: Price and Alternatives';
const PAGE_DESCRIPTION = 'Grants Online costs £125 + VAT a year for one user. See coverage, GrantFinder, and when Engrant is a different job.';

const FAQS = [
  {
    question: 'How much is a Grants Online subscription?',
    answer: `On ${UK_CHECKED_LABEL}, Grants Online listed single-user prices of £17 + VAT for 1 month, £45 for 3 months, £80 for 6 months, £125 for 1 year, £200 for 2 years and £250 for 3 years. Multi-user prices for 1 year were £200 + VAT for up to 2 users, £250 for 3, £325 for 5, £500 for 10 and £750 for 20.`,
  },
  {
    question: 'Can I subscribe to Grants Online for one month?',
    answer: 'Yes. The subscribe page lists a 1 month single-user subscription at £17 + VAT. That is useful for a short project. Longer terms cost less per month.',
  },
  {
    question: 'Is Grants Online free?',
    answer: 'The homepage publishes funding news summaries, and Grants Online offers a free newsletter signup. Full opportunity details, the searchable database and email alerts are for subscribers. The FAQ says the service costs from £17 + VAT for a 1 month subscription.',
  },
  {
    question: 'What is the difference between Grants Online and GrantFinder?',
    answer: 'Both are UK funding information services. Grants Online presents itself as a funding news service with a searchable database, daily updates and a Monday newsletter, from £125 + VAT a year for one user. GrantFinder is a broader paid database, with direct subscriptions from £1,020 a year, and is also sold to councils and larger organisations.',
  },
  {
    question: 'Does Grants Online cover international funders?',
    answer: 'Grants Online says it aims to provide information on grants relevant to UK organisations, and that it does not cover grants relevant to non-UK bodies. Its subscribe page says the database includes trusts and foundations, the UK Government, the Lottery and the EU. Engrant searches worldwide and is not limited to UK sources.',
  },
  {
    question: 'Does Grants Online use AI?',
    answer: `AI matching is not mentioned on the Grants Online homepage, subscribe page or FAQ, checked on ${UK_CHECKED_LABEL}. Subscribers search the database and read the listings themselves.`,
  },
  {
    question: 'Is Grants Online good for schools?',
    answer: 'Grants Online lists Schools as one of its funding categories, and its FAQ points schools to a sister site, Grants 4 Schools, for more tailored information. A school or PTA that wants a low-cost UK funding feed may find Grants Online a good fit.',
  },
  {
    question: 'What is an alternative to Grants Online for consultants?',
    answer: `A consultant who needs a fitted shortlist for several client organisations may want more than a weekly digest. Engrant keeps a separate profile for each organisation and checks each result for fit. Grants Online remains useful if the consultant also wants a UK news feed. The two jobs can sit side by side.`,
  },
  {
    question: 'Is Grants Online cheaper than Engrant?',
    answer: `Yes. Grants Online is £125 + VAT a year for one user. Engrant is $${PRICE_ANNUAL_TOTAL} a year, about £${PRICE_ANNUAL_TOTAL_GBP} at the ${UK_CHECKED_LABEL} rate, and is billed in US dollars. The comparison is about the job, not the lower price. If you have time to scan a digest, Grants Online is strong value. If you need a shortlist fitted to one organisation, or funders outside the UK, that is a different job.`,
  },
];

const GrantsOnlinePage = () => {
  return (
    <div className="bg-[#fffbf5] text-neutral-700 min-h-screen w-full">
      <Header />
      <LastReviewed label={UK_LAST_REVIEWED_LABEL} />
      <main className="w-full">
        <Hero />
        <CompareAnswerBox
          title="Grants Online in 30 seconds"
          answer={
            <>
              <strong className="text-slate-800">
                Grants Online is a low-cost UK funding news service with a searchable database, daily updates and alerts.
              </strong>{' '}
              One user costs £125 + VAT a year, which is cheaper than Engrant. You still read and judge each listing. Engrant searches for one organisation and checks fit. Prices checked {UK_CHECKED_LABEL}.
            </>
          }
          bullets={[
            '1 year, single user: £125 + VAT',
            '1 month, single user: £17 + VAT',
            'Up to 20 users: £750 + VAT a year',
            'Subscribe page: trusts, foundations, UK Government, Lottery and the EU',
            'FAQ: aimed at UK organisations, not grants for individuals',
            `Engrant: $${PRICE_MONTHLY}/month, about £${PRICE_MONTHLY_GBP}, for a fitted shortlist`,
          ]}
        />
        <WhatSection />
        <PricingSection />
        <FreeSection />
        <CoverageSection />
        <GrantFinderCompare />
        <EngrantCompare />
        <NotForYouSection
          competitorHint="If you want an inexpensive UK funding digest and you have time to judge each listing, Grants Online is the better choice."
          items={[
            'You want the lowest-cost way to keep an eye on UK funding news.',
            'You are a school, PTA or volunteer-run group that will read a weekly digest.',
            'You are a council or CVS sharing funding news with local groups.',
            'You only need UK listings and do not want a fit check for one organisation.',
          ]}
        />
        <BuyerPersonasSection
          title="Which tool for which person"
          personas={[
            {
              name: 'Volunteer-run group watching UK funding',
              description: 'You want to know what has been announced, and you can spare time to read it.',
              winner: 'Grants Online',
              verdict: 'a low-cost daily feed and Monday digest. Free tools may be enough if there is no budget at all.',
            },
            {
              name: 'School or PTA business manager',
              description: 'You want UK funding news, including schools funding.',
              winner: 'Grants Online',
              verdict: 'Schools is a listed category, and Grants 4 Schools is offered as a sister site.',
            },
            {
              name: 'Council or CVS sharing funding news',
              description: 'You redistribute funding information to local groups.',
              winner: 'Grants Online',
              verdict: 'the local portal package is listed at £999 + VAT a year, including a 5-user Grants Online subscription.',
            },
            {
              name: 'Consultant researching several clients',
              description: 'Each client needs a shortlist, not the same weekly digest.',
              winner: 'Engrant',
              verdict: 'a separate organisation profile and a fit check for each client.',
            },
            {
              name: 'Charity that needs international or corporate funders',
              description: 'UK funding news is only part of the search.',
              winner: 'Engrant',
              verdict: 'live-web search beyond a UK news feed, with eligibility checked for your organisation.',
            },
            {
              name: 'Trusts fundraiser who wants both',
              description: 'You want to stay informed and also build a shortlist for this organisation.',
              winner: 'Both',
              verdict: 'Grants Online for the digest, Engrant when you need a fitted search.',
            },
          ]}
        />
        <FAQSection />
        <SourcesSection />
        <CompareCrossLinks currentPath={PAGE_PATH} />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

const Header = () => {
  return (
    <header className="bg-[#fffbf5]/95 backdrop-blur-md border-b border-amber-100/50 sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img src={logo} alt="Engrant logo" className="h-11 w-auto rounded-lg align-middle" />
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#pricing" className="text-neutral-600 hover:text-teal-700 font-medium">Pricing</a>
            <a href="#comparison" className="text-neutral-600 hover:text-teal-700 font-medium">Comparison</a>
            <a href="#faq" className="text-neutral-600 hover:text-teal-700 font-medium">FAQ</a>
          </nav>
          <AppLink cta="header" className="btn-primary text-white px-6 py-2.5 rounded-full font-semibold inline-block shadow-md">
            {CTA_LABEL}
          </AppLink>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="hero-gradient py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4 mr-2" />
          UK funding news
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6 leading-tight">
          Grants Online: price, coverage, and when a fitted shortlist is a different job
        </h1>
        <p className="text-xl text-neutral-600 leading-relaxed">
          Grants Online is cheaper than Engrant. This review says so, then compares the work each tool actually does.
        </p>
      </div>
    </section>
  );
};

const WhatSection = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">What is Grants Online?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Grants Online Ltd, based in Verwood, Dorset, describes its service as &quot;the UK&apos;s most up to date and comprehensive funding information service.&quot; The subscribe page says there are nearly 5,000 funding schemes available within the UK, and that subscribers get a searchable database, daily updates, email alerts and a weekly Funding Insight newsletter on Monday mornings.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          The service has run since the early 2000s and was relaunched in 2018 as a funding news service. Councils also redistribute its information, including through local funding portals.
        </p>
      </div>
    </section>
  );
};

const PricingSection = () => {
  return (
    <section id="pricing" className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">How much does Grants Online cost?</h2>
        <p className="text-sm text-neutral-500 mb-4">Prices checked {UK_CHECKED_LABEL} on grantsonline.org.uk/subscribe.</p>
        <h3 className="text-xl font-bold text-slate-800 mb-3">Single user</h3>
        <div className="overflow-x-auto bg-white border border-neutral-200 rounded-2xl mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Term</th>
                <th className="px-4 py-3 font-semibold">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">1 month</td><td className="px-4 py-3">£17 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">3 months</td><td className="px-4 py-3">£45 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">6 months</td><td className="px-4 py-3">£80 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">1 year</td><td className="px-4 py-3">£125 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">2 years</td><td className="px-4 py-3">£200 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">3 years</td><td className="px-4 py-3">£250 + VAT</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-3">Multi-user, 1 year</h3>
        <div className="overflow-x-auto bg-white border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Users</th>
                <th className="px-4 py-3 font-semibold">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Up to 2</td><td className="px-4 py-3">£200 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Up to 3</td><td className="px-4 py-3">£250 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Up to 5</td><td className="px-4 py-3">£325 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Up to 10</td><td className="px-4 py-3">£500 + VAT</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Up to 20</td><td className="px-4 py-3">£750 + VAT</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-neutral-700 leading-relaxed mt-4">
          Grants Online Local lists a council funding portal at £999 + VAT for 12 months, including a 5-user subscription to the main Grants Online service.
        </p>
      </div>
    </section>
  );
};

const FreeSection = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Is there a free version of Grants Online?</h2>
        <p className="text-neutral-700 leading-relaxed">
          You can read funding news on the public site and subscribe to a newsletter. The FAQ says email alerts are part of a paid subscription, and that you configure alerts by region and category in the members area. Full database search is a subscriber feature.
        </p>
      </div>
    </section>
  );
};

const CoverageSection = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">What does Grants Online cover?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          The subscribe page says the database covers grants from trusts and foundations, the UK Government, the Lottery and the EU. The FAQ lists categories including arts, children and young people, community development, education, environment, health, housing, regeneration, rural development, schools, and sport.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          The same FAQ says Grants Online aims to cover grants relevant to UK organisations, and that it does not cover grants for non-UK bodies, students, other individuals or sole traders. Whether every EU item is a current programme or a legacy listing is not stated on the public pages checked on {UK_CHECKED_LABEL}. Confirm a live round on the funder&apos;s own page before you apply.
        </p>
      </div>
    </section>
  );
};

const GrantFinderCompare = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Grants Online vs GrantFinder</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Both help UK organisations find funding. Grants Online is the cheaper news-and-database service. GrantFinder is the broader paid platform, with higher direct prices and a public-sector offer. Neither public site describes AI fit scoring.
        </p>
        <div className="overflow-x-auto border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold">Grants Online</th>
                <th className="px-4 py-3 font-semibold">GrantFinder</th>
                <th className="px-4 py-3 font-semibold">Engrant</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">One user, one year</td><td className="px-4 py-3">£125 + VAT</td><td className="px-4 py-3">£1,020</td><td className="px-4 py-3">${PRICE_ANNUAL_TOTAL}, about £{PRICE_ANNUAL_TOTAL_GBP}</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Short subscription</td><td className="px-4 py-3">£17 + VAT for 1 month</td><td className="px-4 py-3">Not stated</td><td className="px-4 py-3">${PRICE_MONTHLY}/month</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Main job</td><td className="px-4 py-3">UK funding news and search</td><td className="px-4 py-3">UK funding database</td><td className="px-4 py-3">Live-web search for one organisation</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-neutral-500 mt-4">{ENGRANT_GBP_NOTE}</p>
        <p className="text-neutral-700 leading-relaxed mt-3">
          See the <a href="/compare/grantfinder/" className="text-teal-700 underline">GrantFinder review</a> and the <a href="/compare/funds-online-alternatives/" className="text-teal-700 underline">Funds Online alternatives</a> page. Free research routes are in the <a href="/docs/how-to-find-grant-making-trusts-charity-commission/" className="text-teal-700 underline">Charity Commission register guide</a> and the <a href="/docs/how-to-use-360giving-grantnav/" className="text-teal-700 underline">GrantNav guide</a>.
        </p>
      </div>
    </section>
  );
};

const EngrantCompare = () => {
  return (
    <section id="comparison" className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Grants Online vs Engrant</h2>
        <div className="overflow-x-auto bg-white border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold">Grants Online</th>
                <th className="px-4 py-3 font-semibold">Engrant</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Model</td><td className="px-4 py-3">News feed, searchable database and alerts</td><td className="px-4 py-3">{MECHANISM}</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Who judges fit</td><td className="px-4 py-3">You read each listing</td><td className="px-4 py-3">Each result is pre-evaluated for fit, eligibility, competition and red flags</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Geography</td><td className="px-4 py-3">UK organisations; EU also listed</td><td className="px-4 py-3">Worldwide</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Price</td><td className="px-4 py-3">£125 + VAT a year, cheaper</td><td className="px-4 py-3">${PRICE_ANNUAL_TOTAL}/year or ${PRICE_MONTHLY}/month</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Several client organisations</td><td className="px-4 py-3">Multi-user licences are listed. Separate client profiles are not stated</td><td className="px-4 py-3">Unlimited organisation profiles</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">When Grants Online is the better choice</h3>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Choose Grants Online if you want to stay informed about UK funding, you have time to scan a digest, and price matters more than a fitted shortlist. Choose Engrant if you need funders matched to one organisation, including funders outside UK sources. {ONE_LINE_DEFINITION}
        </p>
        <h3 className="text-xl font-bold text-slate-800 mb-3">Can you use both?</h3>
        <p className="text-neutral-700 leading-relaxed">
          Yes. A trusts fundraiser can use Grants Online to keep up with UK announcements, and use Engrant when a specific organisation needs a checked shortlist.
        </p>
      </div>
    </section>
  );
};

const FAQSection = () => {
  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">Grants Online questions</h2>
        <div className="space-y-5">
          {FAQS.map((faq) => (
            <div key={faq.question} className="border border-neutral-200 rounded-xl p-5 bg-neutral-50">
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{faq.question}</h3>
              <p className="text-neutral-700 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SourcesSection = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Sources</h2>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside">
          <li><a href="https://www.grantsonline.org.uk/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Grants Online homepage</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.grantsonline.org.uk/subscribe/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Grants Online subscribe</a>, single-user and multi-user prices, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.grantsonline.org.uk/faq.html" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Grants Online FAQ</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.grantsonlinelocal.uk/key" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Grants Online Local pricing</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://grantfinder.co.uk/subscriptions/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">GrantFinder subscriptions</a>, checked {UK_CHECKED_LABEL}</li>
        </ul>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-16 bg-teal-700 text-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Use Grants Online for news. Try Engrant for a fitted shortlist.</h2>
        <p className="text-teal-50 mb-8">{TRIAL_MICRO}.</p>
        <AppLink cta="final" className="inline-flex items-center bg-white text-teal-700 px-8 py-3 rounded-full font-semibold">
          {CTA_LABEL}
          <ArrowRight className="w-4 h-4 ml-2" />
        </AppLink>
      </div>
    </section>
  );
};

export default GrantsOnlinePage;

export const Head = () => {
  const faqSchema = buildFaqSchema(FAQS);
  const breadcrumbSchema = buildBreadcrumbSchema('Grants Online review', PAGE_PATH);
  const productSchema = buildProductSchema({
    description: 'AI grant research for charities comparing Grants Online with a fitted live-web shortlist.',
    offers: [buildMonthlyOffer(), buildAnnualOffer()],
  });
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    dateModified: UK_LAST_REVIEWED,
  };

  return (
    <>
      <title>{PAGE_TITLE}</title>
      <meta name="description" content={PAGE_DESCRIPTION} />
      <meta name="dateModified" content={UK_LAST_REVIEWED} />
      <link rel="canonical" href={CANONICAL_URL} />
      <OgTwitterMeta title={PAGE_TITLE} description={PAGE_DESCRIPTION} url={CANONICAL_URL} />
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </>
  );
};
