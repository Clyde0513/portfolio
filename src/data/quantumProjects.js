import qdcImage from '@/assets/qdc-website.webp';
import qcsaUclaImage from '@/assets/qcsa-ucla-website.webp';
import qcsaNonprofitImage from '@/assets/qcsa-nonprofit-website.webp';

export const quantumProjects = [
  {
    id: 'qdc-website',
    category: 'FULL-STACK WEB',
    title: 'Quantum Device Consortium',
    description: 'Led development of the consortium website, including registration and payments for the Quantum Device Workshop and a hub for open-source quantum device tools.',
    tags: ['Next.js', 'Supabase', 'Stripe'],
    image: qdcImage,
    imageAlt: 'Quantum Device Consortium homepage',
    tone: 'clove',
    website: 'https://qdc-qcsa.org/',
    repository: 'https://github.com/qcsa-at-ucla/qdc'
  },
  {
    id: 'qcsa-ucla-website',
    category: 'FULL-STACK WEB',
    title: 'QCSA at UCLA',
    description: 'Led full-stack development for UCLA’s Quantum Computing Student Association, giving students a place to find events, workshops, and ways to get involved.',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    image: qcsaUclaImage,
    imageAlt: 'Quantum Computing Student Association at UCLA homepage',
    tone: 'reyna',
    website: 'https://www.qcsa-ucla.org/',
    repository: 'https://github.com/qcsa-at-ucla/qcsa'
  },
  {
    id: 'qcsa-nonprofit-website',
    category: 'NONPROFIT WEB',
    title: 'QCSA Nonprofit',
    description: 'Helped build the website for the Quantum Computing Science Association, a 501(c)(3) nonprofit that connects campus chapters and shares quantum research and education resources.',
    tags: ['Next.js', 'TypeScript', 'Cloudflare Pages'],
    image: qcsaNonprofitImage,
    imageAlt: 'Quantum Computing Science Association nonprofit homepage',
    tone: 'sage',
    website: 'https://qcsa.org/',
    repository: 'https://github.com/QuantumComputingScienceAssociation/QCSA'
  }
];
