import { describe, expect, it } from 'vitest';
import { findViolations } from '../../scripts/lib/content-rules.mjs';
import { resume } from '../../src/lib/resume';

const all = JSON.stringify(resume);

describe('resume content', () => {
  it('fills every fact token', () => {
    expect(all).not.toMatch(/\{[a-zA-Z0-9]+\}/);
  });

  it('lists Home Security Lab, ComputeDesk, Preflight, and Independent Investor with clean links', () => {
    expect(resume.experience.map((e) => e.link?.href ?? e.org)).toEqual([
      'Home Security & Infrastructure Lab — Proxmox VE · OPNsense · Active Directory · Wazuh SIEM',
      'https://computedesk.dev',
      'https://github.com/Blakells/preflight',
      'Self-Employed',
    ]);
    // Never link private GitHub repositories for ComputeDesk or TrackAttack.
    expect(all).not.toContain('github.com/Blakells/compute-memory-dashboard');
    expect(all).not.toContain('github.com/Blakells/trackattack');
  });

  it('omits Umbreonics completely', () => {
    expect(all.toLowerCase()).not.toContain('umbreonics');
  });

  it('names the upstream project only with its credit', () => {
    expect(all).toContain('ApplyPilot 0.3.0 by Pickle-Pixel');
    expect(findViolations(all, 'all')).toEqual([]);
  });

  it('lists Security+ first, then the expected degree, with no completion percentage', () => {
    expect(resume.education[0]).toMatchObject({ title: 'CompTIA Security+', dates: 'November 2026' });
    expect(resume.education[1]).toMatchObject({
      title: 'B.A. in Liberal Studies',
      org: 'Thomas Edison State University',
      dates: 'Expected March 2027',
    });
    expect(JSON.stringify(resume.education)).not.toMatch(/\d+ ?%/);
  });

  it('has no figures about finances and leaves out the brake-fade story', () => {
    expect(all).not.toMatch(/-figure|\$\d/);
    expect(all.toLowerCase()).not.toContain('brake fade');
  });

  it('links TrackAttack and the portfolio site without private study repos', () => {
    const linked = resume.projectNotes.flatMap((note) => note.items.map((item) => item.label));
    expect(linked).toEqual(['trackattack.us', 'blakells.dev']);
    expect(all).not.toContain('HTB-notes');
  });
});
