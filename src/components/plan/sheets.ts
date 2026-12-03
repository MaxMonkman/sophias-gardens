/** The drawing register: every "sheet" in the set, used by the title block and the sheet index. */
export type Sheet = { id: string; no: string; title: string; scale: string; href: string; thumb: string };

export const homeSheets: Sheet[] = [
  { id: 'cover', no: 'A-00', title: 'Cover', scale: '1:100', href: '/plan/#cover', thumb: 'hero/wylam-view.jpg' },
  { id: 'principles', no: 'A-01', title: 'Three promises', scale: 'NTS', href: '/plan/#principles', thumb: 'hero/your-style.jpg' },
  { id: 'drawn', no: 'A-02', title: 'Plan to garden', scale: '1:100', href: '/plan/#drawn', thumb: 'hero/wylam-evening.jpg' },
  { id: 'reasons', no: 'A-03', title: 'Details', scale: '1:250', href: '/plan/#reasons', thumb: 'hero/specialist-knowledge.jpg' },
  { id: 'process', no: 'A-04', title: 'Process: nine stages', scale: 'NTS', href: '/plan/#process', thumb: 'process/stage5.jpg' },
  { id: 'consultancy', no: 'A-05', title: 'Consultancy', scale: 'NTS', href: '/plan/#consultancy', thumb: 'process/consultancy-plans.jpg' },
  { id: 'featured', no: 'A-06', title: 'Before, plan, after', scale: '1:100', href: '/plan/#featured', thumb: 'work/contemporary-rural-garden-design.jpg' },
  { id: 'proof', no: 'A-07', title: 'Recognition', scale: 'NTS', href: '/plan/#proof', thumb: 'brand/pro-landscaper-shortlist.jpg' },
  { id: 'comments', no: 'A-08', title: 'Client comments', scale: 'NTS', href: '/plan/#comments', thumb: 'hero/loved-by-clients.jpg' },
  { id: 'areas', no: 'A-09', title: 'Areas served', scale: 'NTS', href: '/plan/#areas', thumb: 'locations/tea-house-meadow-stocksfield.jpg' },
  { id: 'about', no: 'A-10', title: 'About Sophia', scale: 'NTS', href: '/plan/#about', thumb: 'process/stage3.jpg' },
  { id: 'contact', no: 'A-11', title: 'Contact', scale: 'NTS', href: '/plan/#contact', thumb: 'process/consultancy-stage1.jpg' },
];

export const workSheets: Sheet[] = [
  { id: 'register', no: 'B-01', title: 'Work register', scale: 'NTS', href: '/plan/work/', thumb: 'work/contemporary-rural-retreat-garden-wylam.jpg' },
];

/** Top-level navigation, in the order the brief asks for. */
export const navItems = [
  { label: 'Work', href: '/plan/work/' },
  { label: 'Process', href: '/plan/#process' },
  { label: 'Consultancy', href: '/plan/#consultancy' },
  { label: 'About', href: '/plan/#about' },
  { label: 'Areas', href: '/plan/#areas' },
  { label: 'Contact', href: '/plan/#contact' },
];
