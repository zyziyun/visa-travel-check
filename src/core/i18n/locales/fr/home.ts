// TODO translate: copied from English as a placeholder.
import type { HomeCopy, IslandsCopy } from '../../pages/home';

const fr: HomeCopy = {
  title: 'Automatic Visa Revalidation Checker for F-1, J-1 and H-1B',
  description: 'Expired U.S. visa and a short trip to Mexico, Canada or the Caribbean? Answer a few questions and see whether automatic revalidation under 22 CFR 41.112(d) covers you, with an official source on every rule.',
  h1: 'Expired U.S. visa. Can you still make this trip?',
  lede: 'Coming back from a short trip to Canada, Mexico or the Caribbean on an expired visa? Answer the questions below. Every answer points to the official rule it comes from.',
  islands: null as IslandsCopy | null,
  watchTitle: 'Rules that may change soon',
  lapses: (date: string) => `: the U.S. visa entry rule is set to lapse on ${date}. Check with the embassy for travel after that.`,
  dsNote: 'D/S on student I-94s: the 2026 rule that replaced D/S with fixed dates was vacated by a federal court on November 16, 2026. The government may appeal.',
  changeLog: 'Change log',
  situations: 'Common situations',
  allSituations: 'See all situations',
};

export default fr;
