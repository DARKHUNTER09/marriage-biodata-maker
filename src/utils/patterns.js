export function getPatternSVG(pattern, color) {
  const c = encodeURIComponent(color);

  const patterns = {
    ornament: `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'>
      <path d='M30 5 L35 20 L50 20 L38 29 L42 44 L30 35 L18 44 L22 29 L10 20 L25 20 Z'
        fill='none' stroke='${c}' stroke-width='0.5' opacity='0.15'/>
    </svg>`,

    floral: `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'>
      <circle cx='20' cy='20' r='3' fill='${c}' opacity='0.1'/>
      <circle cx='20' cy='8'  r='5' fill='none' stroke='${c}' stroke-width='0.8' opacity='0.12'/>
      <circle cx='20' cy='32' r='5' fill='none' stroke='${c}' stroke-width='0.8' opacity='0.12'/>
      <circle cx='8'  cy='20' r='5' fill='none' stroke='${c}' stroke-width='0.8' opacity='0.12'/>
      <circle cx='32' cy='20' r='5' fill='none' stroke='${c}' stroke-width='0.8' opacity='0.12'/>
    </svg>`,

    geometric: `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'>
      <rect x='5' y='5' width='30' height='30' fill='none' stroke='${c}'
        stroke-width='0.5' opacity='0.12' transform='rotate(45 20 20)'/>
      <rect x='10' y='10' width='20' height='20' fill='none' stroke='${c}'
        stroke-width='0.5' opacity='0.08' transform='rotate(45 20 20)'/>
    </svg>`,

    leaf: `<svg xmlns='http://www.w3.org/2000/svg' width='50' height='50'>
      <path d='M25 10 Q40 25 25 40 Q10 25 25 10Z'
        fill='none' stroke='${c}' stroke-width='0.8' opacity='0.1'/>
      <path d='M10 25 Q25 10 40 25 Q25 40 10 25Z'
        fill='none' stroke='${c}' stroke-width='0.8' opacity='0.1'/>
    </svg>`,

    mandala: `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'>
      <circle cx='30' cy='30' r='20' fill='none' stroke='${c}' stroke-width='0.5' opacity='0.1'/>
      <circle cx='30' cy='30' r='12' fill='none' stroke='${c}' stroke-width='0.5' opacity='0.1'/>
      <circle cx='30' cy='30' r='5'  fill='none' stroke='${c}' stroke-width='0.5' opacity='0.12'/>
    </svg>`,

    stars: `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'>
      <circle cx='10' cy='10' r='1'   fill='${c}' opacity='0.3'/>
      <circle cx='30' cy='5'  r='1.5' fill='${c}' opacity='0.2'/>
      <circle cx='50' cy='15' r='1'   fill='${c}' opacity='0.25'/>
      <circle cx='20' cy='35' r='1.2' fill='${c}' opacity='0.2'/>
      <circle cx='45' cy='45' r='1'   fill='${c}' opacity='0.3'/>
      <circle cx='5'  cy='50' r='0.8' fill='${c}' opacity='0.2'/>
    </svg>`,
  };

  const svg = patterns[pattern] || patterns.geometric;
  return `url("data:image/svg+xml,${svg.replace(/\n\s*/g, " ")}")`;
}
