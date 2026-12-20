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

const PAGE_PATH = '/compare/funds-online-alternatives/';
const CANONICAL_URL = `https://engrant.eu${PAGE_PATH}`;
const PAGE_TITLE = 'Funds Online Alternatives After DSC Closure';
const PAGE_DESCRIPTION = 'DSC has closed. Funds Online still works for existing subscribers, with no end date. Compare GrantFinder, Grants Online and free UK tools.';

const FAQS = [
  {
    question: 'Is Funds Online closing?',
    answer: `The Directory of Social Change, which runs Funds Online, published a statement on 19 November 2026 saying it had appointed an insolvency practitioner to manage its closure. The same statement says Funds Online "will remain working for existing subscribers". It gives no end date and names no buyer. Checked on ${UK_CHECKED_LABEL}, the Funds Online website still showed no closure notice.`,
  },
  {
    question: 'What happened to the Directory of Social Change?',
    answer: 'On 19 November 2026 the Directory of Social Change said it had appointed Sarah Cook and Miles Needham of FRP Advisory Trading Limited to manage its closure, after more than 50 years supporting charities and community groups. DSC said emails are no longer monitored and asked people to contact cp.stalbans@frpadvisory.com with "Directory of Social Change (DSC)" in the subject line.',
  },
  {
    question: 'Can I still use my Funds Online subscription?',
    answer: 'DSC\'s 19 November 2026 statement says: "During this time Funds Online will remain working for existing subscribers." It does not say how long that will last. If you rely on saved funders, keep using the service while it works and save the records you need.',
  },
  {
    question: 'Can I still buy a Funds Online subscription?',
    answer: `DSC's 19 November 2026 statement says no new course, event bookings or publication purchases can be made. It does not say whether new Funds Online subscriptions are still sold. On ${UK_CHECKED_LABEL} the Funds Online homepage still described annual and weekly subscriptions and carried no closure notice. Ask FRP Advisory before you pay.`,
  },
  {
    question: 'What is the best alternative to Funds Online?',
    answer: 'There is no single replacement, because Funds Online was sold as four databases: grant-making charities, companies, government and statutory programmes, and grants for individuals. GrantFinder is the broad paid UK database. Grants Online is a lower-cost UK funding news service. Free options include the Charity Commission register, 360Giving GrantNav, Get Grants Funding Finder, and GOV.UK Find a grant. Engrant is for finding funders outside UK databases and checking fit for a named organisation.',
  },
  {
    question: 'Is there a free alternative to Funds Online?',
    answer: 'Yes, for parts of what Funds Online covered. The Charity Commission register, OSCR and the Charity Commission for Northern Ireland are free ways to find and vet registered grant-makers. 360Giving GrantNav is free for past grants published by participating funders. Get Grants Funding Finder is free. GOV.UK Find a grant covers government grants. Free tools still need you to check whether a funder is open and whether you are eligible.',
  },
  {
    question: 'What replaced the Directory of Grant Making Trusts?',
    answer: 'The Directory of Grant Making Trusts was a DSC publication behind much of the trusts coverage in Funds Online. No official successor has been named. Practical replacements are other trust directories and registers: GrantFinder, Grants Online, the Charity Commission register, OSCR, the Charity Commission for Northern Ireland, 360Giving GrantNav for past grants, and free finders such as Get Grants.',
  },
  {
    question: 'How much does GrantFinder cost compared with Funds Online?',
    answer: `DSC's funding-websites page still states that a Funds Online subscription to each dataset is priced from £475 plus VAT for one year and one user. GrantFinder's subscriptions page, checked on ${UK_CHECKED_LABEL}, lists VCSE Essentials at £1,020 a year for one user, Growth at £1,500 a year for up to three users, and Enterprise on enquiry. Many councils and libraries also provide GrantFinder access.`,
  },
  {
    question: 'Should I export my Funds Online data, and how?',
    answer: 'Save the funder records you rely on while you can still open them. DSC has not published an end date, and it has not published a public export guide that we could verify. Copy names, criteria, deadlines and notes into your own spreadsheet or CRM rather than waiting for a shutdown notice.',
  },
  {
    question: 'Which Funds Online alternative covers international funders?',
    answer: `Most UK replacements are built around UK trusts, government schemes or UK funding news. Engrant searches the live web, so it can surface international, corporate and newly launched programmes and then check each one against your organisation. ${ONE_LINE_DEFINITION}`,
  },
];

const ALTERNATIVES = [
  { name: 'GrantFinder', url: 'https://www.grantfinder.co.uk/', bestFor: 'Broad UK funding search for charities and the public sector' },
  { name: 'Grants Online', url: 'https://www.grantsonline.org.uk/', bestFor: 'Low-cost daily UK funding news, database and alerts' },
  { name: 'My Funding Central', url: 'https://www.myfundingcentral.co.uk/', bestFor: 'Smaller organisations in England' },
  { name: 'Charity Commission register', url: 'https://register-of-charities.charitycommission.gov.uk/en/charity-search', bestFor: 'Finding and vetting grant-making charities in England and Wales' },
  { name: '360Giving GrantNav', url: 'https://grantnav.threesixtygiving.org/', bestFor: 'Seeing who has already funded organisations like yours' },
  { name: 'Get Grants Funding Finder', url: 'https://www.getgrants.org.uk/funding-finder/', bestFor: 'Free funder profiles and application tips' },
  { name: 'GOV.UK Find a grant', url: 'https://www.find-government-grants.service.gov.uk/', bestFor: 'UK government grants' },
  { name: 'Turn2us Grants Search', url: 'https://grants-search.turn2us.org.uk/', bestFor: 'Grants for individuals' },
  { name: 'Hinchilla', url: 'https://www.hinchilla.com/', bestFor: 'A free UK funder directory, with a paid research tool' },
  { name: 'Engrant', url: 'https://engrant.eu/', bestFor: 'Funders outside UK databases, checked for fit' },
];

const FundsOnlineAlternativesPage = () => {
  return (
    <div className="bg-[#fffbf5] text-neutral-700 min-h-screen w-full">
      <Header />
      <LastReviewed label={UK_LAST_REVIEWED_LABEL} />
      <main className="w-full">
        <Hero />
        <StatusBlock />
        <CompareAnswerBox
          title="Funds Online in 30 seconds"
          answer={
            <>
              <strong className="text-slate-800">
                The Directory of Social Change has closed. Funds Online is still working for existing subscribers, with no published end date.
              </strong>{' '}
              DSC said this on 19 November 2026. Checked on {UK_CHECKED_LABEL}, the Funds Online site still showed no closure notice. No single tool replaces all four Funds Online databases. Use the table below by funder type, and treat Engrant as one option for funders outside UK databases.
            </>
          }
          bullets={[
            'DSC statement, 19 November 2026: Funds Online remains working for existing subscribers',
            'No end date and no buyer named in that statement',
            'Funds Online homepage still showed 8,272 sources of funding, with no closure notice',
            'DSC funding-websites page: from £475 + VAT per dataset per year, one user',
            'GrantFinder direct subscriptions start at £1,020 a year',
            'Grants Online: £125 + VAT a year for one user',
          ]}
        />
        <WhatToDoNow />
        <WhatFundsOnlineCovered />
        <AlternativesByType />
        <AlternativeNotes />
        <HowToChoose />
        <NotForYouSection
          competitorHint="Funds Online covered UK trusts, companies, statutory programmes and grants for individuals. Engrant is not a like-for-like replacement for every one of those jobs."
          items={[
            'You need grants for individuals. Engrant is built for organisations, not personal grants.',
            'You only want local UK trusts and your council or library already gives you free GrantFinder access.',
            'You need five or more people on one shared licence with an account manager.',
            'You want a weekly UK funding newsletter and have time to judge every listing yourself. Grants Online is built for that.',
          ]}
        />
        <BuyerPersonasSection
          title="Which option for which person"
          personas={[
            {
              name: 'Existing Funds Online subscriber at a small charity',
              description: 'You need to keep a pipeline of UK trusts, and your renewal or access may change without much notice.',
              winner: 'GrantFinder or free UK tools',
              verdict: 'start with any GrantFinder access you already have, then use free registers for trusts you still need to vet.',
            },
            {
              name: 'Freelance bid writer with several clients',
              description: 'You research funders for more than one organisation, and fit work is still mostly manual.',
              winner: 'Engrant',
              verdict: 'separate organisation profiles and a fit check for each client, including funders outside UK databases.',
            },
            {
              name: 'Charity with international work or overseas partners',
              description: 'UK trust databases were never the whole picture for your programmes.',
              winner: 'Engrant',
              verdict: 'live-web search for international, corporate and cross-border funders, with eligibility checked for your organisation.',
            },
            {
              name: 'Very small group with no software budget',
              description: 'You need a starting list of UK funders and cannot pay for a database.',
              winner: 'Free tools',
              verdict: 'Charity Commission register, GrantNav, Get Grants Funding Finder, and GOV.UK Find a grant.',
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
            <a href="#status" className="text-neutral-600 hover:text-teal-700 font-medium">Status</a>
            <a href="#alternatives" className="text-neutral-600 hover:text-teal-700 font-medium">Alternatives</a>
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
    <section className="hero-gradient py-16 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <div className="inline-flex items-center bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4 mr-2" />
          UK funding tools
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6 leading-tight">
          Funds Online alternatives after the Directory of Social Change closed
        </h1>
        <p className="text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
          DSC supported the sector for more than 50 years. This page sets out what DSC has said, what to do if you subscribe, and which alternatives fit trusts, companies, government funding, and grants for individuals.
        </p>
      </div>
    </section>
  );
};

const StatusBlock = () => {
  return (
    <section id="status" className="py-12 bg-white border-b border-neutral-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Is Funds Online closing?</h2>
        <p className="text-sm text-neutral-500 mb-4">Last checked {UK_CHECKED_LABEL}. Update: no newer DSC statement was published between 19 November 2026 and this check.</p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          On 19 November 2026 the Directory of Social Change said it had appointed an insolvency practitioner to manage its closure. The statement names Sarah Cook and Miles Needham of FRP Advisory Trading Limited, and says:{' '}
          <a href="https://www.dsc.org.uk/content/directory-of-social-change-has-closed/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
            &quot;During this time Funds Online will remain working for existing subscribers.&quot;
          </a>
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          The same statement says no new course, event bookings or publication purchases can be made. It gives no date for Funds Online to stop, and it names no buyer. DSC asked people with enquiries to email cp.stalbans@frpadvisory.com and put Directory of Social Change (DSC) in the subject line.
        </p>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside mb-4">
          <li>14 October 2026: DSC published an earlier closure statement.</li>
          <li>19 November 2026: DSC named FRP Advisory and said Funds Online would keep working for existing subscribers.</li>
          <li>{UK_CHECKED_LABEL}: fundsonline.org.uk still showed funding totals and subscription wording, and no closure notice.</li>
        </ul>
        <p className="text-neutral-700 leading-relaxed">
          Still unknown: whether a buyer will appear, whether access has an end date, whether new subscriptions or renewals are possible, and what happens to saved subscriber data.
        </p>
      </div>
    </section>
  );
};

const WhatToDoNow = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">What should Funds Online subscribers do now?</h2>
        <ul className="space-y-3 text-neutral-700 leading-relaxed list-disc list-inside">
          <li>Keep using Funds Online while it still works for your account.</li>
          <li>Save the funder records, criteria and notes you rely on. Do not assume you will get a long warning.</li>
          <li>Note your renewal date, and do not prepay a long subscription elsewhere until you have trialled the replacement.</li>
          <li>Check whether your council, library or local infrastructure body already gives you free access to a funding database.</li>
          <li>If your website or resource list still sends people to Funds Online, review that link.</li>
        </ul>
      </div>
    </section>
  );
};

const WhatFundsOnlineCovered = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">What did Funds Online cover?</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Funds Online was DSC&apos;s subscription funder search, built from its printed guides, including The Directory of Grant Making Trusts. On {UK_CHECKED_LABEL} the homepage showed <strong>8,272</strong> sources of funding and these totals:
        </p>
        <ul className="space-y-2 text-neutral-700 leading-relaxed list-disc list-inside mb-4">
          <li>£4.9 billion from grant-making charities to organisations</li>
          <li>£330 million in cash and in-kind contributions from companies</li>
          <li>£383 million from grant-making charities to individuals</li>
          <li>£2.4 billion from statutory sources, including local and central government and the EU</li>
        </ul>
        <p className="text-neutral-700 leading-relaxed">
          DSC&apos;s{' '}
          <a href="https://www.dsc.org.uk/funding-websites/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
            funding-websites page
          </a>{' '}
          still says a subscription to each dataset is priced from £475 plus VAT for one year and one user, and describes access to more than 8,000 funders. Those pages were still live on {UK_CHECKED_LABEL}. A replacement has to be judged against the kind of funder you actually used, not against the headline count alone.
        </p>
      </div>
    </section>
  );
};

const AlternativesByType = () => {
  return (
    <section id="alternatives" className="py-12 bg-[#fffbf5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">What can I use instead of Funds Online?</h2>
        <p className="text-neutral-700 leading-relaxed mb-6">
          Map the replacement to the Funds Online database you used. Prices were checked on {UK_CHECKED_LABEL} unless a source date is given. Engrant is listed where it does a distinct job. It is not a replacement for grants to individuals.
        </p>
        <div className="overflow-x-auto bg-white border border-neutral-200 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="px-4 py-3 font-semibold">Funder type</th>
                <th className="px-4 py-3 font-semibold">Tool</th>
                <th className="px-4 py-3 font-semibold">Best for</th>
                <th className="px-4 py-3 font-semibold">Price, checked {UK_CHECKED_LABEL}</th>
                <th className="px-4 py-3 font-semibold">Fit checked for your organisation</th>
              </tr>
            </thead>
            <tbody className="text-neutral-700">
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Trusts and foundations</td>
                <td className="px-4 py-3"><a href="/compare/grantfinder/" className="text-teal-700 underline">GrantFinder</a></td>
                <td className="px-4 py-3">Broad UK funding search</td>
                <td className="px-4 py-3">From £1,020 a year, one user</td>
                <td className="px-4 py-3">You search and judge the results</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Trusts and foundations</td>
                <td className="px-4 py-3"><a href="/compare/grants-online/" className="text-teal-700 underline">Grants Online</a></td>
                <td className="px-4 py-3">Daily UK funding news and alerts</td>
                <td className="px-4 py-3">£125 + VAT a year, one user</td>
                <td className="px-4 py-3">You read each listing</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Trusts and foundations</td>
                <td className="px-4 py-3">My Funding Central</td>
                <td className="px-4 py-3">Smaller organisations in England</td>
                <td className="px-4 py-3">£100 to £750 + VAT a year</td>
                <td className="px-4 py-3">You search the database</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Trusts and foundations</td>
                <td className="px-4 py-3"><a href="/docs/how-to-find-grant-making-trusts-charity-commission/" className="text-teal-700 underline">Charity Commission register</a></td>
                <td className="px-4 py-3">Finding and vetting registered grant-makers</td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">No. The register does not show open rounds</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Trusts and foundations</td>
                <td className="px-4 py-3"><a href="/docs/how-to-use-360giving-grantnav/" className="text-teal-700 underline">360Giving GrantNav</a></td>
                <td className="px-4 py-3">Past grants, not open calls</td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">No. It shows awards already made</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Trusts and foundations</td>
                <td className="px-4 py-3">Get Grants Funding Finder</td>
                <td className="px-4 py-3">Free profiles and application tips</td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">You read the profiles</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Trusts, companies, international</td>
                <td className="px-4 py-3">Engrant</td>
                <td className="px-4 py-3">Funders outside UK databases, plus fit checks</td>
                <td className="px-4 py-3">${PRICE_MONTHLY}/month, about £{PRICE_MONTHLY_GBP}</td>
                <td className="px-4 py-3">Yes. Fit, eligibility, competition and red flags</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Companies</td>
                <td className="px-4 py-3">GrantFinder; Charity Excellence company finder</td>
                <td className="px-4 py-3">Corporate sponsors and company giving</td>
                <td className="px-4 py-3">GrantFinder paid; Charity Excellence free after registration</td>
                <td className="px-4 py-3">You check each programme</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Government and statutory</td>
                <td className="px-4 py-3">GOV.UK Find a grant; GrantFinder; council portals</td>
                <td className="px-4 py-3">Public funding</td>
                <td className="px-4 py-3">GOV.UK is free</td>
                <td className="px-4 py-3">You check eligibility</td>
              </tr>
              <tr className="border-t border-neutral-100">
                <td className="px-4 py-3">Grants for individuals</td>
                <td className="px-4 py-3">Turn2us Grants Search</td>
                <td className="px-4 py-3">People looking for a grant for themselves</td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">Engrant is not for this</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-neutral-500 mt-4">{ENGRANT_GBP_NOTE}</p>
      </div>
    </section>
  );
};

const AlternativeNotes = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h2 className="text-3xl font-bold text-slate-800">Which Funds Online alternative should I look at?</h2>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">GrantFinder</h3>
          <p className="text-neutral-700 leading-relaxed">
            Idox describes GrantFinder as &quot;the UK&apos;s most comprehensive funding intelligence platform&quot; for local authorities, charities, not-for-profits, housing associations and education providers. On {UK_CHECKED_LABEL} the homepage said it offers 8,500+ live funding opportunities, updated daily. Direct subscriptions start at £1,020 a year. Some councils and libraries provide access. Read the <a href="/compare/grantfinder/" className="text-teal-700 underline">GrantFinder review</a>.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Grants Online</h3>
          <p className="text-neutral-700 leading-relaxed">
            Grants Online describes itself as a UK funding information service with a searchable database, daily updates, email alerts and a Monday newsletter. One user costs £125 + VAT a year, or £17 + VAT for one month. It is cheaper than Engrant. The difference is the job: a news feed you read, or a shortlist checked for one organisation. Read the <a href="/compare/grants-online/" className="text-teal-700 underline">Grants Online review</a>.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Get Grants Funding Finder</h3>
          <p className="text-neutral-700 leading-relaxed">
            Get Grants is a UK training, community and consultancy organisation, not a software rival. Its Funding Finder is free and says it covers hundreds of grant funders, including what they fund, how much they give, and how to apply. Best for small charities and groups learning trust fundraising. Their Meet the Funder events are a separate, useful resource.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Charity Commission register and 360Giving GrantNav</h3>
          <p className="text-neutral-700 leading-relaxed">
            These are free public tools. The register helps you find and vet grant-making charities. GrantNav shows grants that participating UK funders have already published. Neither one tells you, on its own, who is open now and whether your organisation is eligible. See the <a href="/docs/how-to-find-grant-making-trusts-charity-commission/" className="text-teal-700 underline">register guide</a> and the <a href="/docs/how-to-use-360giving-grantnav/" className="text-teal-700 underline">GrantNav guide</a>.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Hinchilla</h3>
          <p className="text-neutral-700 leading-relaxed">
            Hinchilla published a Funds Online alternatives guide on 23 November 2026 and runs a free UK funder directory plus a paid research tool. It is one of the pages people and AI tools already cite for this question. Check its own coverage notes, especially for Scotland, Northern Ireland, government and company funding.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Engrant</h3>
          <p className="text-neutral-700 leading-relaxed">
            {ONE_LINE_DEFINITION} {MECHANISM} Engrant is available to UK charities. It is most useful when you need funders outside UK databases, or a fit check for a named organisation. It does not replace Turn2us for grants to individuals, and it is not a claim that a named UK trust is missing from any database. Price: ${PRICE_MONTHLY}/month or ${PRICE_ANNUAL_TOTAL}/year, about £{PRICE_MONTHLY_GBP}/month or £{PRICE_ANNUAL_TOTAL_GBP}/year at the rate above. {TRIAL_MICRO}.
          </p>
        </div>
      </div>
    </section>
  );
};

const HowToChoose = () => {
  return (
    <section className="py-12 bg-[#fffbf5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">How should I choose a Funds Online replacement?</h2>
        <ul className="space-y-3 text-neutral-700 leading-relaxed list-disc list-inside">
          <li>If you need grants for individuals, start with Turn2us, not a charity funding database.</li>
          <li>If your council or library already gives you GrantFinder, use that before paying for another UK database.</li>
          <li>If you want a cheap way to keep up with UK funding news, Grants Online is built for that.</li>
          <li>If you are in England, small, and mainly need a UK funds database, check My Funding Central&apos;s income bands.</li>
          <li>If you research several organisations, or need funders outside UK databases, test Engrant on one real profile.</li>
          <li>If you have no budget, use the free registers, GrantNav, Get Grants and GOV.UK Find a grant, and allow time to check each funder.</li>
        </ul>
      </div>
    </section>
  );
};

const FAQSection = () => {
  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">Funds Online questions</h2>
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
          <li><a href="https://www.dsc.org.uk/content/directory-of-social-change-has-closed/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">DSC closure statement</a>, published 19 November 2026, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.fundsonline.org.uk/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Funds Online homepage</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.dsc.org.uk/funding-websites/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">DSC funding websites</a>, £475 + VAT per dataset, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://grantfinder.co.uk/subscriptions/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">GrantFinder subscriptions</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.grantsonline.org.uk/subscribe/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Grants Online subscribe</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.myfundingcentral.co.uk/Default/ShowPage/Pricing" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">My Funding Central fees</a>, page last updated June 2026, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.getgrants.org.uk/funding-finder/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Get Grants Funding Finder</a>, checked {UK_CHECKED_LABEL}</li>
          <li><a href="https://www.hinchilla.com/learn/funds-online-alternatives" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Hinchilla, what to use instead of Funds Online</a>, published 23 November 2026</li>
        </ul>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-16 bg-teal-700 text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Try Engrant on your own organisation profile</h2>
        <p className="text-teal-50 mb-8 leading-relaxed">
          Use it when you need funders outside UK databases, or a fit check for one organisation. {TRIAL_MICRO}.
        </p>
        <AppLink cta="final" className="inline-flex items-center bg-white text-teal-700 px-8 py-3 rounded-full font-semibold">
          {CTA_LABEL}
          <ArrowRight className="w-4 h-4 ml-2" />
        </AppLink>
      </div>
    </section>
  );
};

export default FundsOnlineAlternativesPage;

export const Head = () => {
  const faqSchema = buildFaqSchema(FAQS);
  const breadcrumbSchema = buildBreadcrumbSchema('Funds Online alternatives', PAGE_PATH);
  const productSchema = buildProductSchema({
    description: 'AI grant research for charities and consultants, including UK organisations looking beyond UK funder databases.',
    offers: [buildMonthlyOffer(), buildAnnualOffer()],
  });
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    dateModified: UK_LAST_REVIEWED,
    mainEntity: {
      '@type': 'ItemList',
      name: 'Funds Online alternatives',
      itemListElement: ALTERNATIVES.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
        description: item.bestFor,
      })),
    },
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
