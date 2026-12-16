/**
 * Centralised Theme Tokens & Architectural Design System for LEO Marriage Halls
 */

export const THEME_CONFIG = {
  colors: {
    ceremonialMaroon: '#762C3B',
    deepHeritageMaroon: '#51212D',
    royalBurgundy: '#381720',
    pearlIvory: '#FBF8F1',
    pureWhite: '#FFFFFF',
    silkCream: '#F4EBDE',
    antiqueBrass: '#B18A4E',
    deepBrass: '#85622F',
    paleChampagne: '#E8D8B7',
    heritageJade: '#45675B',
    deepJade: '#29493E',
    paleJade: '#E5EDE5',
    lotusRose: '#D6A5A9',
    deepRose: '#955A64',
    paleRose: '#F5E5E4',
    warmSandstone: '#D8C6AF',
    templeStone: '#B1A191',
    darkWalnut: '#392F2B',
    mutedTaupe: '#71645D',
    ivoryBorder: '#E2D9CC',
    heritageBorder: '#65404A',
    softGoldLight: '#F1E2C3',
  },

  typography: {
    display: "'Playfair Display', Georgia, serif",
    body: "'Jost', system-ui, -apple-system, sans-serif",
    editorialAccent: "'Italiana', 'Playfair Display', Georgia, serif",
    tamilSerif: "'Noto Serif Tamil', 'Playfair Display', serif",
    tamilSans: "'Noto Sans Tamil', 'Jost', sans-serif",
  },

  layout: {
    maxPageWidth: '1920px',
    containerWidth: '1400px',
    buttonRadius: '4px',
    panelRadius: '8px',
    dialogRadius: '12px',
    inputRadius: '6px',
  },

  aos: {
    duration: 850,
    easing: 'ease-out-cubic',
    offset: 70,
    once: true,
    mirror: false,
  },
};

export default THEME_CONFIG;
