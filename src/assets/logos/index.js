// Logo exports - placeholder implementations since files were removed
// These provide dummy/placeholder content for missing logo files

// Main logo placeholder - using a simple SVG
export const main_logo = "data:image/svg+xml;base64," + btoa(`
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="128" height="128" rx="20" fill="#4F46E5"/>
  <text x="64" y="70" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="24" font-weight="bold">LOGO</text>
</svg>
`);

// Google logo placeholder
export const google = "data:image/svg+xml;base64," + btoa(`
<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="80" height="80" rx="40" fill="white"/>
  <rect x="2" y="2" width="76" height="76" rx="38" fill="#4285F4"/>
  <text x="40" y="45" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="12" font-weight="bold">Google</text>
</svg>
`);

// Additional logo placeholders that might be needed
export const main_logo2 = main_logo;
export const stat1 = "data:image/svg+xml;base64," + btoa(`
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 3v18h18V3H3zm16 16H5V5h14v14z" fill="#4F46E5"/>
</svg>
`);

export const stat2 = stat1;
export const stat3 = stat1;
export const stat4 = stat1;
