export interface Scene {
  slug: string;
  tab: string;
  title: string;
  place: string;
}

export const scenes: Scene[] = [
  { slug: 'st-margaret', tab: 'St Margaret’s', title: 'Church of St Margaret', place: 'Laceby' },
  { slug: 'st-lawrence', tab: 'St Lawrence', title: 'St Lawrence Church', place: 'Aylesby' },
  { slug: 'bradley-fdc', tab: 'Bradley FDC', title: 'Bradley Football Development Centre', place: 'Grimsby' },
  { slug: 'havelock-academy', tab: 'Havelock Academy', title: 'Havelock Academy', place: 'Grimsby' },
  { slug: 'rnli-cleethorpes', tab: 'RNLI Cleethorpes', title: 'RNLI Cleethorpes Lifeboat Station', place: 'Cleethorpes' },
  { slug: 'cleethorpes-pier', tab: 'Cleethorpes Pier', title: 'Cleethorpes Pier', place: 'Cleethorpes' },
];
