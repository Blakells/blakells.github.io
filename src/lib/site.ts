import { z } from 'astro/zod';
import raw from '../data/site.yaml?raw';
import { parseYamlData } from './yaml-data';

const Site = z.object({
  name: z.string(),
  role: z.string(),
  tagline: z.string(),
  url: z.url(),
  email: z.email(),
  github: z.object({ handle: z.string(), url: z.url() }),
  linkedin: z.object({ handle: z.string(), url: z.url() }),
  location: z.string(),
  citizenship: z.string(),
  work: z.string(),
  cert: z.object({ name: z.string(), earned: z.string() }),
  degree: z.object({ name: z.string(), school: z.string(), status: z.string() }),
  preflight: z.object({ repo: z.url(), tests: z.number().int().positive(), ci: z.string() }),
  computedesk: z.object({
    url: z.url(),
    feeds: z.number().int().positive(),
    models: z.number().int().positive(),
    unitTests: z.number().int().positive(),
    e2eSuites: z.number().int().positive(),
  }),
  trackattack: z.object({
    url: z.url(),
    circuits: z.number().int().positive(),
    states: z.number().int().positive(),
    records: z.number().int().positive(),
    organizers: z.number().int().positive(),
  }),
});

export type Site = z.infer<typeof Site>;
export const site: Site = parseYamlData(raw, Site, 'src/data/site.yaml');
