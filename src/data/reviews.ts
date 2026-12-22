/**
 * Reviews to show on the site. Empty on purpose.
 *
 * Google's terms do not allow copying review text without the API, and we have
 * no authorised access yet. Add an entry only when the reviewer has agreed to be
 * quoted here, or when the text comes from the official Places API.
 * The home page renders review cards by itself once this list has entries.
 */
export interface Review {
  author: string;
  /** Whole stars, 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** The reviewer's own words, unedited. */
  text: string;
  /** ISO date, e.g. 2026-12-22 */
  date: string;
  /** Link to the original review. */
  url: string;
}

export const reviews: Review[] = [];
