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

const PAGE_PATH = '/compare/grantfinder/';
const CANONICAL_URL = `https://engrant.eu${PAGE_PATH}`;
const PAGE_TITLE = 'GrantFinder Review: Price, Coverage, Alternatives';
const PAGE_DESCRIPTION = `GrantFinder subscriptions start at £1,020 a year. See coverage, free council access, My Funding Central, and when Engrant at $${PRICE_MONTHLY}/month is a different job.`;

const FAQS = [
  {
    question: 'How much does GrantFinder cost?',
    answer: `On ${UK_CHECKED_LABEL}, GrantFinder's subscriptions page listed VCSE Essentials at £1,020 a year for one user, Growth at £1,500 a year for up to three users, and Enterprise on enquiry. The page did not show a monthly price. Direct subscriptions are priced separately from council or library access.`,
  },
  {
    question: 'Is there a free version of GrantFinder?',
    answer: 'GrantFinder\'s own pricing page does not list a free plan or a free trial. Some councils and libraries do provide access, sometimes only on site. Bury Council, for example, describes GRANTfinder as only accessible in libraries. Search for your council name with GrantFinder, GRANTnet or Open4Community before you buy a direct subscription.',
  },
  {
    question: 'What is the difference between GrantFinder and My Funding Central?',
    answer: 'Both are Idox products. GrantFinder is sold to UK VCSE organisations, small businesses on Growth, and public-sector or larger organisations on Enterprise. My Funding Central is for small local communities, town and parish councils, voluntary and charitable organisations and small businesses in England. Its fees page, last updated June 2026, runs from £100 + VAT to £750 + VAT a year by turnover.',
  },
  {
    question: 'Can freelance consultants use GrantFinder?',
    answer: 'GrantFinder Essentials is listed as available to UK VCSE organisations only, with income up to £500,000. Growth is listed for UK VCSE organisations and registered UK small businesses, with income over £500,000 up to £2 million. A consultant working outside those rules should check eligibility with Idox before subscribing.',
  },
  {
    question: 'Does GrantFinder cover international funders?',
    answer: 'GrantFinder describes its coverage as local, national and international funding, including trusts, foundations, government and corporate sponsors. That is a database of opportunities its researchers have catalogued. Engrant searches the live web, so it is a different way to look for funders outside a UK database.',
  },
  {
    question: 'Does GrantFinder have a free trial?',
    answer: `A free trial is not stated on GrantFinder's subscriptions page, checked on ${UK_CHECKED_LABEL}. Ask Idox, or check whether your council already provides access. Engrant offers a 14-day free trial with no credit card required.`,
  },
  {
    question: 'Is GrantFinder worth it for a small charity?',
    answer: 'It can be, if you need a broad UK database and will use the daily updates, alerts and saved searches. It is harder to justify if you already have free access, if the £1,020 Essentials price is a large share of a small budget, or if much of your work is outside UK funding. Engrant is a different tool: live-web search with a fit check for one organisation.',
  },
  {
    question: 'What is a cheaper alternative to GrantFinder?',
    answer: `Cheaper UK options include free tools, My Funding Central for eligible organisations in England, and Grants Online at £125 + VAT a year for one user. Engrant is $${PRICE_MONTHLY}/month or $${PRICE_ANNUAL_TOTAL}/year, about £${PRICE_MONTHLY_GBP}/month or £${PRICE_ANNUAL_TOTAL_GBP}/year at the ${UK_CHECKED_LABEL} rate. Cheaper is not the same job: Grants Online is a news feed, and Engrant evaluates funders for your organisation.`,
  },
  {
    question: 'Does GrantFinder use AI?',
    answer: `AI matching is not mentioned on GrantFinder's product or subscriptions pages, checked on ${UK_CHECKED_LABEL}. GrantFinder describes daily updates by an in-house content team. Engrant uses parallel search agents on the live web and returns each result pre-evaluated for fit.`,
  },
  {
    question: 'GrantFinder or Funds Online?',
    answer: 'Funds Online was DSC\'s subscription database. DSC said on 19 November 2026 that Funds Online would remain working for existing subscribers, with no end date. GrantFinder is the broad paid UK database many former Funds Online users will look at. See the Funds Online alternatives page for replacements by funder type.',
  },
];

const GrantFinderPage = () => {
  return (
    <div className="bg-[#fffbf5] text-neutral-700 min-h-screen w-full">
      <Header />
      <LastReviewed label={UK_LAST_REVIEWED_LABEL} />
      <main className="w-full">
        <Hero />
        <CompareAnswerBox
          title="GrantFinder in 30 seconds"
          answer={
            <>
              <strong className="text-slate-800">
                GrantFinder is Idox&apos;s UK funding database. Direct subscriptions start at £1,020 a year.
              </strong>{' '}
              It is built for local authorities, charities, housing associations and education providers, and some councils and libraries provide access. Engrant is a different job: live-web search with a fit check for one organisation, at ${PRICE_MONTHLY}/month. Prices checked {UK_CHECKED_LABEL}.
            </>
          }
          bullets={[
            'VCSE Essentials: £1,020 a year, 1 user, UK VCSE only, income up to £500,000',
            'Growth: £1,500 a year, up to 3 users, income over £500,000 up to £2 million',
            'Enterprise: price on enquiry, unlimited users',
            'Homepage claim: 8,500+ live funding opportunities, updated daily',
            'Free trial: not stated on the subscriptions page',
            `Engrant: $${PRICE_MONTHLY}/month, about £${PRICE_MONTHLY_GBP}, billed in US dollars`,
          ]}
        />
        <PricingSection />
        <FreeAccessSection />
        <CoverageSection />
        <AudienceSection />
        <FeaturesSection />
        <MyFundingCentralSection />
        <ComparisonSection />
        <NotForYouSection
          competitorHint="If you need GrantFinder's UK database, public-sector features, or access you already have through a council, GrantFinder is the better choice."
          items={[
            'You are a council, housing association or larger VCSE team that needs Enterprise features and an account manager.',
            'Your council or library already gives you GrantFinder, and your search is mainly local UK funding.',
            'You want one shared UK database that several colleagues search in the same way.',
            'You need grants for individuals rather than funding for an organisation.',
          ]}
        />
        <BuyerPersonasSection
          title="Which tool for which person"
          personas={[
            {
              name: 'Council funding officer or housing association team',
              description: 'You need a UK database used across a public-sector or larger organisation, with room for more users.',
              winner: 'GrantFinder',
              verdict: 'Enterprise is sold for public-sector organisations, large VCSE and enterprise organisations, with unlimited users.',
            },
            {
              name: 'Small charity that already has GrantFinder through its council',
              description: 'The database is free to you, so the first step is to use the access you have.',
              winner: 'GrantFinder',
              verdict: 'free access beats a new subscription. Engrant is only worth adding if you also need funders outside that database.',
            },
            {
              name: 'Solo trusts fundraiser at a charity under £500,000',
              description: 'You need UK trusts, and £1,020 a year is a real budget decision.',
              winner: 'Depends',
              verdict: 'GrantFinder if you need UK breadth and can pay for it. Engrant if the budget is tight or the work is international.',
            },
            {
              name: 'Freelance bid writer with several clients',
              description: 'Essentials is listed for UK VCSE organisations only, and each client needs a separate fit check.',
              winner: 'Engrant',
              verdict: 'unlimited organisation profiles and a fit check for each client, without the VCSE-only Essentials rule.',
            },
            {
              name: 'UK charity with overseas programmes or partners',
              description: 'You need funders that a UK-centred database may not be the first place to look for.',
              winner: 'Engrant',
              verdict: 'live-web search for international, corporate and cross-border funders, checked against your organisation.',
            },
          ]}
        />
        <AlternativesSection />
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4 mr-2" />
          Grant finder for UK charities
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6 leading-tight">
          GrantFinder: what it costs, what it covers, and when to use something else
        </h1>
        <p className="text-xl text-neutral-600 leading-relaxed">
          A grant finder for UK charities, reviewed from Idox&apos;s own pages. Check free council access before you pay for a direct subscription.
        </p>
      </div>
    </section>
  );
};

const PricingSection = () => {
  return (
    <section id="pricing" className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">How much does GrantFinder cost in 2026?</h2>
        <p className="text-sm text-neutral-500 mb-4">Prices checked {UK_CHECKED_LABEL} on grantfinder.co.uk/subscriptions.</p>
        <div className="overflow-x-auto border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Plan</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Who it is for</th>
                <th className="px-4 py-3 font-semibold">Users and extras</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">VCSE Essentials</td>
                <td className="px-4 py-3">£1,020 a year</td>
                <td className="px-4 py-3">UK VCSE only, income up to £500,000</td>
                <td className="px-4 py-3">1 user. Search, save, share and alerts</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Growth</td>
                <td className="px-4 py-3">£1,500 a year</td>
                <td className="px-4 py-3">UK VCSE and registered UK small businesses, income over £500,000 up to £2 million</td>
                <td className="px-4 py-3">Up to 3 users. Adds highlighting, notifications, activity and outcome tracking</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Enterprise</td>
                <td className="px-4 py-3">Price on enquiry</td>
                <td className="px-4 py-3">Public sector, large VCSE and enterprise organisations</td>
                <td className="px-4 py-3">Unlimited users, account manager, tailored onboarding</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-neutral-700 leading-relaxed mt-4">
          The subscriptions page did not show a monthly price on {UK_CHECKED_LABEL}. VAT treatment is not stated on that page. Council portal packages are sold separately through G-Cloud and are not the same as a charity subscription.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">Does GrantFinder have a free trial or free plan?</h3>
        <p className="text-neutral-700 leading-relaxed">
          A free trial and a free plan are not stated on the subscriptions page. Free access, where it exists, usually comes through a council or library rather than from Idox directly.
        </p>
      </div>
    </section>
  );
};

const FreeAccessSection = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Can you get GrantFinder free?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Sometimes. Many councils and libraries buy GrantFinder or a related Idox portal and let local groups use it. Bury Council says GRANTfinder is only accessible in libraries, and a member of staff has to log you in. Argyll and Bute has published a GRANTnet service powered by GrantFinder.
        </p>
        <ol className="space-y-2 text-neutral-700 leading-relaxed list-decimal list-inside">
          <li>Search the web for your council name plus GrantFinder, GRANTnet or Open4Community.</li>
          <li>Check the library catalogue or business-information page.</li>
          <li>Ask your local CVS or infrastructure body whether they host a funding portal.</li>
          <li>Only then compare a direct GrantFinder subscription with other tools.</li>
        </ol>
      </div>
    </section>
  );
};

const CoverageSection = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">How many grants are in GrantFinder?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          On {UK_CHECKED_LABEL}, GrantFinder&apos;s homepage said: &quot;Access 8,500+ live funding opportunities, updated daily.&quot; It also describes GrantFinder as &quot;the UK&apos;s most comprehensive funding intelligence platform&quot; for local authorities, charities, not-for-profits, housing associations and education providers.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          A live-opportunity count tells you how many records the publisher says are currently listed. It does not tell you how many of those fit your organisation, your place, or your income. The useful test is to run your own profile through any tool and read the results.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          For the difference between a catalogued database and a live-web search, see <a href="/how-engrant-search-works/" className="text-teal-700 underline">how Engrant search works</a>.
        </p>
      </div>
    </section>
  );
};

const AudienceSection = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Who is GrantFinder built for?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          GrantFinder says it helps &quot;local authorities, charities, not-for-profits, housing associations and education providers find relevant grant funding faster.&quot; Essentials is limited to UK VCSE organisations. Growth adds registered UK small businesses. Enterprise is for public-sector, large VCSE and enterprise organisations.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          That makes GrantFinder a strong fit for UK organisations that want a researched database, daily editorial updates, alerts, and, on higher tiers, team features. It is a weaker fit if you are outside those eligibility rules, or if you need each result checked against one organisation before you read it.
        </p>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">What can you do in GrantFinder?</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold">GrantFinder, from its own pages</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Funding search</td><td className="px-4 py-3">Yes. Keyword, organisation type, geography and activity filters</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Save, share and alerts</td><td className="px-4 py-3">Yes, on the listed plans</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Activity and outcome tracking</td><td className="px-4 py-3">Growth and Enterprise</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Account manager</td><td className="px-4 py-3">Enterprise</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">PolicyMatch add-on</td><td className="px-4 py-3">Mentioned on the homepage</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">AI fit scoring</td><td className="px-4 py-3">Not stated publicly</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Security</td><td className="px-4 py-3">GDPR, ISO 27001 and Cyber Essentials, plus optional SSO</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">What GrantFinder does not claim to do</h3>
        <p className="text-neutral-700 leading-relaxed">
          GrantFinder&apos;s public pages describe search, alerts, tracking and editorial updates. They do not describe a per-organisation fit score, competition level or red-flag check of the kind Engrant returns. That is a difference in product design, not a claim that GrantFinder&apos;s records are incomplete.
        </p>
      </div>
    </section>
  );
};

const MyFundingCentralSection = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">What is My Funding Central?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          My Funding Central is Idox&apos;s smaller funding search. Its homepage says it is &quot;an affordable funding search tool for Charities and VCSE organisations in England&quot; and that an annual subscription starts from £100. The fees page says it is only accessible for small local communities, small town and parish councils, voluntary and charitable organisations and small business enterprises in England.
        </p>
        <div className="overflow-x-auto bg-white border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Annual turnover</th>
                <th className="px-4 py-3 font-semibold">Annual fee</th>
                <th className="px-4 py-3 font-semibold">User accounts</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Up to £30,000</td><td className="px-4 py-3">£100 + VAT</td><td className="px-4 py-3">1</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Over £30,000 up to £50,000</td><td className="px-4 py-3">£200 + VAT</td><td className="px-4 py-3">2</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Over £50,000 up to £100,000</td><td className="px-4 py-3">£300 + VAT</td><td className="px-4 py-3">3</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Over £100,000 up to £500,000</td><td className="px-4 py-3">£500 + VAT</td><td className="px-4 py-3">4</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Over £500,000 up to £1 million</td><td className="px-4 py-3">£750 + VAT</td><td className="px-4 py-3">5</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Over £1 million</td><td className="px-4 py-3">See GrantFinder</td><td className="px-4 py-3">Not listed</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-neutral-700 leading-relaxed mt-4">
          Fees page checked {UK_CHECKED_LABEL}; the page says it was last updated in June 2026. For registered charities, turnover means total organisation income recorded with the Charity Commission. Fees are non-refundable. Organisations over £1 million are pointed to GrantFinder.
        </p>
      </div>
    </section>
  );
};

const ComparisonSection = () => {
  return (
    <section id="comparison" className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">GrantFinder vs Engrant at a glance</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold">GrantFinder</th>
                <th className="px-4 py-3 font-semibold">Engrant</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">How results are found</td><td className="px-4 py-3">Search a curated database, updated daily</td><td className="px-4 py-3">{MECHANISM}</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Geography</td><td className="px-4 py-3">UK-centred, with international funding also described</td><td className="px-4 py-3">Worldwide, not limited to one database</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Fit check</td><td className="px-4 py-3">Filters. AI fit scoring not stated publicly</td><td className="px-4 py-3">Each result pre-evaluated for fit, eligibility, competition and red flags</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Entry price</td><td className="px-4 py-3">£1,020 a year, 1 user</td><td className="px-4 py-3">${PRICE_ANNUAL_TOTAL}/year, about £{PRICE_ANNUAL_TOTAL_GBP}</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Who can subscribe</td><td className="px-4 py-3">UK VCSE on Essentials; wider on Growth and Enterprise</td><td className="px-4 py-3">Any organisation, any country</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Several client organisations</td><td className="px-4 py-3">Not stated on the subscriptions page</td><td className="px-4 py-3">Unlimited organisation profiles</td></tr>
              <tr className="border-t border-neutral-100"><td className="px-4 py-3">Trial</td><td className="px-4 py-3">Not stated</td><td className="px-4 py-3">{TRIAL_MICRO}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-neutral-500 mt-4">{ENGRANT_GBP_NOTE} At that rate, Engrant&apos;s annual price is about a third of GrantFinder Essentials. Exchange rates move, and the products do different jobs.</p>
      </div>
    </section>
  );
};

const AlternativesSection = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Alternatives to GrantFinder</h2>
        <ul className="space-y-3 text-neutral-700 leading-relaxed list-disc list-inside">
          <li>Your council or library portal, if you already have GrantFinder access.</li>
          <li><a href="/compare/grants-online/" className="text-teal-700 underline">Grants Online</a>, a lower-cost UK funding news service.</li>
          <li>My Funding Central, if you are an eligible organisation in England.</li>
          <li>Free tools: the <a href="/docs/how-to-find-grant-making-trusts-charity-commission/" className="text-teal-700 underline">Charity Commission register</a>, <a href="/docs/how-to-use-360giving-grantnav/" className="text-teal-700 underline">360Giving GrantNav</a>, Get Grants Funding Finder, and GOV.UK Find a grant.</li>
          <li>Engrant, for live-web search and a fit check. {ONE_LINE_DEFINITION}</li>
          <li>If you are replacing Funds Online, start with the <a href="/compare/funds-online-alternatives/" className="text-teal-700 underline">Funds Online alternatives</a> page.</li>
        </ul>
      </div>
    </section>
  );
};

const FAQSection = () => {
  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">GrantFinder questions</h2>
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
          <li><a href="https://www.grantfinder.co.uk/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">GrantFinder homepage</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://grantfinder.co.uk/subscriptions/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">GrantFinder subscriptions</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.myfundingcentral.co.uk/Default/ShowPage/Pricing" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">My Funding Central subscription fees</a>, last updated June 2026, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.bury.gov.uk/libraries-and-archives/online-reference-library/business-information-databases/grantfinder-only-accessible-in-libraries" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Bury Council GRANTfinder library access</a></li>
          <li><a href="https://argyll-bute.gov.uk/grantnet" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Argyll and Bute GRANTnet</a></li>
        </ul>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-16 bg-teal-700 text-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Test Engrant on your own organisation profile</h2>
        <p className="text-teal-50 mb-8">{TRIAL_MICRO}.</p>
        <AppLink cta="final" className="inline-flex items-center bg-white text-teal-700 px-8 py-3 rounded-full font-semibold">
          {CTA_LABEL}
          <ArrowRight className="w-4 h-4 ml-2" />
        </AppLink>
      </div>
    </section>
  );
};

export default GrantFinderPage;

export const Head = () => {
  const faqSchema = buildFaqSchema(FAQS);
  const breadcrumbSchema = buildBreadcrumbSchema('GrantFinder review', PAGE_PATH);
  const productSchema = buildProductSchema({
    description: 'AI grant research for charities and consultants comparing GrantFinder with live-web search.',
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
