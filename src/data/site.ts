/**
 * All page content lives here. Empty strings and empty arrays are simply not
 * rendered, so you can fill things in later without touching the components.
 */
import type { ImageMetadata } from 'astro';

import advancedGit from '../assets/certificates/advanced-git-concepts.png';
import computerServers from '../assets/certificates/setting-up-computer-servers.png';
import computerNetworks from '../assets/certificates/setting-up-computer-networks.png';
import installingSystems from '../assets/certificates/installing-and-configuring-computer-systems.png';
import introCss from '../assets/certificates/introduction-to-computer-systems-servicing.png';
import ciscoIot from '../assets/certificates/exploring-iot-with-cisco-packet-tracer.png';
import ciscoNetworking from '../assets/certificates/exploring-networking-with-cisco-packet-tracer.png';

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Bob Kaizer Alap-ap',
  intro:
    'I build web and mobile apps and have training in networking and computer servicing.',
  status: '4th-year BSIT student and web development intern at KM100STC',
  city: '', // TODO: e.g. 'Davao City' → "…at KM100STC, based in Davao City."
  email: 'bobkaizeralapap6@gmail.com',
  github: 'https://github.com/kai-zze',
  linkedin: '', // TODO: full URL, e.g. 'https://www.linkedin.com/in/your-name'
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/**
 * kind:   'phone' (tall), 'desktop' (wide) or 'document' (portrait page).
 * src:    import the image from src/assets/projects/ — leave it out to show
 *         a placeholder frame of the right shape.
 * alt:    describe what the screenshot shows.
 */
export type Shot = {
  kind: 'phone' | 'desktop' | 'document';
  src?: ImageMetadata;
  alt?: string;
  caption?: string;
};

/**
 * layout controls how the row is arranged on wide screens:
 *   'phones'        text left, a strip of phone screenshots right
 *   'wide'          one large screenshot across the row, text below
 *   'wide-document' large screenshot plus a portrait page beside it, text below
 *   'side'          large screenshot left, text right
 */
export type Project = {
  id: string;
  name: string;
  summary: string;
  role: string;
  stack: string[];
  status: string;
  links: { label: string; href: string }[];
  layout: 'phones' | 'wide' | 'wide-document' | 'side';
  shots: Shot[];
};

export const projects: Project[] = [
  {
    id: 'macrosync',
    name: 'MacroSync',
    summary: 'Fitness and nutrition tracking app.',
    role: 'Frontend Developer',
    stack: ['React Native (Expo)', 'FastAPI', 'Supabase'],
    status: '',
    links: [],
    layout: 'phones',
    shots: [{ kind: 'phone' }, { kind: 'phone' }, { kind: 'phone' }],
  },
  {
    id: 'ims',
    name: 'IMS',
    summary:
      'Inventory management system for KM100 Skills and Training Center, with a printable inventory report.',
    role: 'Full Stack Developer',
    stack: [], // TODO
    status: '',
    links: [],
    layout: 'wide-document',
    shots: [{ kind: 'desktop' }, { kind: 'document', caption: 'Printable inventory report' }],
  },
  {
    id: 'hris',
    name: 'HRIS',
    summary: 'HR system for the KM100 group.',
    role: 'Full Stack Developer',
    stack: ['Laravel', 'Filament'],
    status: '', // TODO
    links: [],
    layout: 'wide',
    shots: [{ kind: 'desktop' }],
  },
  {
    id: 'kuryentsee',
    name: 'KuryentSee',
    summary: '', // TODO: what it does
    role: 'Frontend Developer',
    stack: [], // TODO
    status: '',
    links: [],
    layout: 'side',
    shots: [{ kind: 'desktop' }],
  },
];

/* ------------------------------------------------------------------ */
/* Certificates (sorted newest first on the page)                      */
/* ------------------------------------------------------------------ */

export type Certificate = {
  title: string;
  issuer: string;
  date: string; // ISO yyyy-mm-dd
  image: ImageMetadata;
};

export const certificates: Certificate[] = [
  { title: 'Advanced Git Concepts', issuer: 'Simplilearn SkillUP', date: '2026-09-24', image: advancedGit },
  { title: 'Setting Up Computer Servers', issuer: 'TESDA', date: '2026-09-16', image: computerServers },
  { title: 'Setting Up Computer Networks', issuer: 'TESDA', date: '2026-08-08', image: computerNetworks },
  { title: 'Installing and Configuring Computer Systems', issuer: 'TESDA', date: '2026-07-18', image: installingSystems },
  { title: 'Introduction to Computer Systems Servicing', issuer: 'TESDA', date: '2026-07-04', image: introCss },
  { title: 'Exploring Internet of Things with Cisco Packet Tracer', issuer: 'Cisco Networking Academy', date: '2025-12-27', image: ciscoIot },
  { title: 'Exploring Networking with Cisco Packet Tracer', issuer: 'Cisco Networking Academy', date: '2025-11-22', image: ciscoNetworking },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-09-24" → "24 Sep 2026" (no locale surprises like "Sept"). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
