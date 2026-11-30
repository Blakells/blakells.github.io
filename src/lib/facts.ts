import { site } from './site';

const FACTS: Record<string, string> = {
  preflightTests: String(site.preflight.tests),
  preflightCi: site.preflight.ci,
  certName: site.cert.name,
  certEarned: site.cert.earned,
  degreeName: site.degree.name,
  degreeSchool: site.degree.school,
  degreeStatus: site.degree.status,
  computedeskFeeds: String(site.computedesk.feeds),
  computedeskModels: String(site.computedesk.models),
  computedeskUnitTests: String(site.computedesk.unitTests),
  computedeskE2eSuites: String(site.computedesk.e2eSuites),
  trackattackCircuits: String(site.trackattack.circuits),
  trackattackStates: String(site.trackattack.states),
  trackattackRecords: String(site.trackattack.records),
  trackattackOrganizers: String(site.trackattack.organizers),
};

const TOKEN = /\{([a-zA-Z][a-zA-Z0-9]*)\}/g;

/** Replace {token} placeholders with facts from site.yaml. Unknown camelCase tokens throw. */
export function fillFacts(text: string): string {
  return text.replace(TOKEN, (whole, name: string) => {
    const value = FACTS[name];
    if (value === undefined) throw new Error(`Unknown fact token ${whole}`);
    return value;
  });
}

/** fillFacts applied to every string inside a value (objects and arrays are copied). */
export function fillFactsDeep<T>(value: T): T {
  if (typeof value === 'string') return fillFacts(value) as T;
  if (Array.isArray(value)) return value.map((item) => fillFactsDeep(item)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fillFactsDeep(item)])) as T;
  }
  return value;
}
