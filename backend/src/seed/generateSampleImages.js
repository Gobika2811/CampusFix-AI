const fs = require('fs');
const path = require('path');

const reportsDir = path.join(__dirname, '../../uploads/reports');
const resDir = path.join(__dirname, '../../uploads/resolutions');

if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true });
if (!fs.existsSync(resDir)) fs.mkdirSync(resDir, { recursive: true });

const issues = [
  { name: 'sample-fan.svg', title: 'Broken Ceiling Fan', icon: '🌀', color: '#3b82f6', desc: 'Blade bent and motor sparking' },
  { name: 'sample-light.svg', title: 'Flickering Corridor Light', icon: '💡', color: '#eab308', desc: 'Tube light dead in 2nd floor hallway' },
  { name: 'sample-water.svg', title: 'Restroom Pipe Leakage', icon: '💧', color: '#06b6d4', desc: 'Continuous seepage near wash basin' },
  { name: 'sample-chair.svg', title: 'Damaged Lecture Hall Chair', icon: '🪑', color: '#f97316', desc: 'Broken armrest in Room 302' },
  { name: 'sample-trash.svg', title: 'Dustbin Overflow Near Canteen', icon: '🗑️', color: '#84cc16', desc: 'Litter spilling over pedestrian path' },
  { name: 'sample-door.svg', title: 'Damaged Hinge Door', icon: '🚪', color: '#a855f7', desc: 'Lab door lock mechanism jammed' },
  { name: 'sample-path.svg', title: 'Damaged Walkway Paver Block', icon: '🧱', color: '#ec4899', desc: 'Cracked concrete paver tiles' },
  { name: 'sample-wire.svg', title: 'Exposed Switchboard Wires', icon: '⚡', color: '#ef4444', desc: 'Open electrical junction box hazard' },
  { name: 'sample-toilet.svg', title: 'Washroom Flush Malfunction', icon: '🚽', color: '#14b8a6', desc: 'Water overflow in 1st floor restroom' },
  { name: 'sample-general.svg', title: 'Classroom Projector Screen Detached', icon: '📽️', color: '#6366f1', desc: 'Ceiling mount bracket loose' },
  { name: 'sample-resolution-1.svg', title: 'Fan Replaced & Tested', icon: '✅', color: '#10b981', desc: 'New Crompton high-speed fan installed' },
  { name: 'sample-resolution-2.svg', title: 'Plumbing Leak Fixed', icon: '🔧', color: '#10b981', desc: 'Replaced Teflon washer and PVC valve' },
  { name: 'sample-resolution-3.svg', title: 'Electrical Panel Secured', icon: '🛡️', color: '#10b981', desc: 'Insulated terminals and fitted cover' }
];

issues.forEach(item => {
  const isResolution = item.name.includes('resolution');
  const targetDir = isResolution ? resDir : reportsDir;
  const svg = `
<svg width="600" height="400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0f172a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1e293b;stop-opacity:1" />
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="600" height="400" fill="url(#grad)" rx="16"/>
  <rect x="20" y="20" width="560" height="360" fill="none" stroke="${item.color}" stroke-width="2" stroke-dasharray="6,6" rx="12" opacity="0.6"/>
  
  <circle cx="300" cy="140" r="60" fill="${item.color}" opacity="0.15"/>
  <circle cx="300" cy="140" r="50" fill="${item.color}" opacity="0.25"/>
  <text x="300" y="160" font-family="Arial, sans-serif" font-size="52" text-anchor="middle">${item.icon}</text>
  
  <text x="300" y="240" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#f8fafc" text-anchor="middle">${item.title}</text>
  <text x="300" y="275" font-family="Arial, sans-serif" font-size="14" fill="#94a3b8" text-anchor="middle">${item.desc}</text>
  
  <rect x="200" y="315" width="200" height="32" rx="16" fill="${item.color}" opacity="0.9"/>
  <text x="300" y="336" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">CAMPUSFIX AI VERIFIED</text>
</svg>
  `.trim();

  fs.writeFileSync(path.join(targetDir, item.name), svg, 'utf8');
});

console.log('Sample images successfully generated.');