// PRD NFR12 / STORY-012 AC3: the CV text in src/content must equal BRD §15 word for word.
// Changing one word in src/content (or in the BRD) makes this test fail.
import { describe, expect, it } from 'vitest';
import brd from '../../../BRD.md?raw';
import design from '../../../DESIGN.md?raw';
import { profile } from '../content/profile';
import { projects, projectsMeta } from '../content/projects';
import { contact } from '../content/contact';

const cells = (line: string) => line.split('|').slice(1, -1).map((c) => c.trim());
const row = (id: string, header: string) => {
  const start = brd.indexOf(header);
  expect(start, `BRD table "${header}"`).toBeGreaterThan(-1);
  const line = brd.slice(start).split('\n').find((l) => l.startsWith(`| ${id} |`));
  expect(line, `BRD row ${id} under "${header}"`).toBeDefined();
  return cells(line!);
};
const strip = (s: string) => s.replace(/\*\*/g, '').replace(/\\\|/g, '|');

describe('profile (BRD §15.1, §15.3)', () => {
  it('name and location', () => {
    expect(`${profile.name.given} ${profile.name.initial}`).toBe(row('C1', '### 15.1')[2]);
    expect(profile.location).toBe(row('C2', '### 15.1')[2]);
  });

  it('role headline equals C3', () => {
    const quoted = brd.split('**Role headline (C3, from S7, the owner\'s wording):**\n> ')[1]!.split('\n')[0];
    expect(profile.roles.join(' | ')).toBe(quoted);
  });

  it('summary equals C9 word for word', () => {
    const quoted = brd.split('**Summary (C9):**\n> ')[1]!.split('\n')[0];
    expect(profile.summary).toBe(quoted);
  });

  it('"At a glance" values come from confirmed facts', () => {
    const [experience, lastRole, coreStack, education] = profile.glance;
    expect(experience!.value).toBe(row('C4', '### 15.1')[2]);
    const employer = row('C5', '### 15.1')[2]!.split(',')[0];
    expect(lastRole!.value).toBe(`${row('C6', '### 15.1')[2]}, ${employer}, ${row('C7', '### 15.1')[2]}`);
    for (const tech of coreStack!.value.split(', ')) expect(profile.summary).toContain(tech);
    expect(row('C11', '### 15.1')[2]).toContain('BCA');
    expect(education!.value).toBe('BCA, CGPA 9.4');
    expect(strip(row('C11', '### 15.1')[4]!)).toContain('"CGPA 9.4"');
  });

  it('highlights use the owner-approved Q18 wording and CV facts', () => {
    const line = design.split('\n').find((l) => l.includes('**Hero highlights (Q18, approved)**'))!;
    const approved = [...line.matchAll(/"([^"]+)"/g)].map((m) => m[1]).slice(0, 3);
    expect(profile.highlights).toEqual(approved);
    expect(brd).toContain('3 years');
    expect(brd).toContain('8+ enterprise-scale MERN applications');
    expect(brd).toContain('improving response times by 30–40%');
  });
});

describe('projects P1–P6 (BRD §15.1, §15.3)', () => {
  it('exactly the six CV projects, in CV order', () => {
    expect(projects.map((p) => p.id)).toEqual(['P1', 'P2', 'P3', 'P4', 'P5', 'P6']);
  });

  for (const p of projects) {
    it(`${p.id}: name, period and description equal the "Name shown" table`, () => {
      const [, name, period, description] = row(p.id, '| ID | Name shown (S1) |');
      expect(p.name).toBe(name);
      expect(p.period).toBe(period);
      expect(p.description).toBe(description);
    });

    it(`${p.id}: technology labels equal the allowed-labels column`, () => {
      const allowed = row(p.id, '| ID | Project (as named in S1) |')[4]!;
      expect(p.labels).toEqual(allowed.startsWith('None') ? [] : allowed.split(', '));
    });

    it(`${p.id}: every CV point, word for word`, () => {
      const line = brd.split('\n').find((l) => l.startsWith(`- ${p.id} (`))!;
      const points = line.slice(line.indexOf('): ') + 3).split(' · ');
      expect(p.points).toEqual(points);
    });
  }

  it('section meta line', () => {
    expect(projectsMeta).toBe('6 projects · 2023–2026');
  });
});

describe('contact (BRD C13, C15, C16)', () => {
  it('email, LinkedIn and GitHub equal the confirmed values', () => {
    expect(contact.email).toBe(row('C13', '### 15.1')[2]);
    expect(contact.github).toBe(row('C15', '### 15.1')[2]);
    expect(contact.linkedin).toBe(row('C16', '### 15.1')[2]);
  });
});

describe('no photo, no phone, no third parties (BRD BR-R6, BR-R7, PRD AC5)', () => {
  it('no image files under web/src or web/public', () => {
    const images = import.meta.glob(['/src/**/*.{jpg,jpeg,png,webp,avif,gif,heic}', '/public/**/*.{jpg,jpeg,png,webp,avif,gif,heic}']);
    expect(Object.keys(images)).toEqual([]);
  });

  it('source never references the photo, a phone number or an unapproved domain', () => {
    const sources = import.meta.glob(['/src/**/*.{ts,tsx,css}', '/index.html', '!/src/test/**'], {
      query: '?raw',
      import: 'default',
      eager: true,
    }) as Record<string, string>;
    expect(Object.keys(sources).length).toBeGreaterThan(10);
    for (const [file, text] of Object.entries(sources)) {
      expect(text, file).not.toMatch(/profile-photo|<img/i);
      // Only the owner-supplied URLs (BR-R3).
      for (const url of text.match(/https?:\/\/[^\s'"`)]+/g) ?? []) {
        expect([contact.linkedin, contact.github], `${file}: ${url}`).toContain(url);
      }
      // No phone number (C14, R5): no run of 10+ digits, and neither known number.
      expect(text.replace(/\s|-/g, ''), file).not.toMatch(/\+?\d{10,}|9180356788|8088071881/);
    }
  });
});
