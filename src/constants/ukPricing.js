import {
  PRICE_ANNUAL_PER_MONTH,
  PRICE_ANNUAL_TOTAL,
  PRICE_MONTHLY,
} from './positioning';

// Mid-market rate used only for approximate GBP display on UK pages.
// Engrant is billed in US dollars. Re-check the rate when these pages are reviewed.
export const UK_LAST_REVIEWED = '2026-12-20';
export const UK_LAST_REVIEWED_LABEL = 'December 2026';
export const UK_CHECKED_LABEL = '20 December 2026';

export const GBP_PER_USD = 0.783;
export const GBP_RATE_DATE = '20 December 2026';
export const GBP_RATE_NOTE = `1 USD = £${GBP_PER_USD.toFixed(3)} mid-market on ${GBP_RATE_DATE}`;

const roundGbp = (usd) => Math.round(usd * GBP_PER_USD);

export const PRICE_MONTHLY_GBP = roundGbp(PRICE_MONTHLY);
export const PRICE_ANNUAL_PER_MONTH_GBP = roundGbp(PRICE_ANNUAL_PER_MONTH);
export const PRICE_ANNUAL_TOTAL_GBP = roundGbp(PRICE_ANNUAL_TOTAL);

export const ENGRANT_GBP_NOTE = `Engrant is billed in US dollars: $${PRICE_MONTHLY}/month, or $${PRICE_ANNUAL_TOTAL}/year ($${PRICE_ANNUAL_PER_MONTH}/month). At ${GBP_RATE_NOTE}, that is about £${PRICE_MONTHLY_GBP}/month or £${PRICE_ANNUAL_TOTAL_GBP}/year. Card rates will differ.`;
