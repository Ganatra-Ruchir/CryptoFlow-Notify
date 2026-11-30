# CryptoFlow Wallet Studio

## Direction
Purpose: a calm, practical wallet and blockchain-notification workspace, not a crypto exchange or a live market feed. Approved matte black (#0f1012), graphite surfaces (#17191d), off-white primary text (#f5f7fa), yellow accent (#ffd54a), silver borders rgba(167,173,183,.2), and amber demo notices. Metallic effects are restrained and decorative. System sans with monospace for technical metadata; no external font or motion dependency. Keep the existing routes and provider APIs. No sidebar: primary navigation is horizontal with a mobile disclosure menu.

## Design decisions
- Home: cinematic three-column desktop hero with matte-metal orbital map, selected-area panel, truthful status strip, six workspace tiles, functional connection-map links, direct navigation to all six work areas. Do not invent adoption or uptime figures.
- Overview: account and network status, provider-reported native balance, clearly marked simulated CFT balance, gas quote and example activity. No unsupported USD valuation.
- Other routes: shared palette, consistent spacing, focus indicators, clearer form labels and status text. Analytics has deterministic example histories and 7/30/90-day selection; its headline values remain illustrative.
- Mint, transfer and governance are simulations. Do not suggest that success messages are blockchain confirmations. Gas choices must not submit a form. Never add real transactions or change wallet signing behavior without a separately reviewed implementation.
- Notifications and wallet integrations are retained. Verify backend connection and network-specific behavior separately. Do not request private keys or seed phrases.
- Use lightweight hover feedback, keyboard focus and reduced-motion support; no decorative continuously running animation.

## QA / release gates
1. Build on the exact proposed commit. Confirm all seven routes render and direct URLs work.
2. At 320, 390, 768 and 1440px, check no clipping or horizontal overflow; check mobile menu, labels, touch targets and keyboard focus.
3. Test a disconnected wallet and a synthetic connected provider. Never send a real transaction. Check notification menu, switch-network control, clipboard success/failure, and that a gas option never submits its parent form.
4. Check analytics date-range counts and overlap, demo disclosures, chart legibility and visible selection.
5. Confirm the existing production project and stable domain before release; keep main unchanged if runtime or visual verification is unavailable.

## Learning and limitations
Applied relevant V3 playbook guidance: Hallmark (original direction and preserve controls), Impeccable (surface-specific refinement), UI UX Pro Max (shared tokens, responsive behavior), Ponytail (no added runtime packages), Diagram Design (functional relationship map), Humanizer (plain, accurate copy), REA (source inspection), ECC (separate build, testing, release evidence). Onyx, Scrapling and Last 30 Days are not required to implement this UI. No upstream tools were installed. Existing wallet/backend correctness and real on-chain integration are outside this redesign; mock data must remain disclosed.

## Immersive homepage extension
The six existing destinations form an interactive orbital atlas. Node buttons update a descriptive detail panel and a separate link opens the selected existing route. Decorative SVG never represents actual chain traffic. Pointer lighting is mouse-only and disabled for reduced motion; finite entrance, pulse and selection animations replace perpetual motion. Preserve keyboard access, mobile layout, demo disclosures, all routes and wallet handlers. Verify at 320–1440px, including all six node selections, matching destination links and reduced-motion mode, before production release.

## Approved matte-metal edition
Reference: user-approved generated design mockup. Reproduce its visual hierarchy, elliptical metallic orbit, yellow active states, charcoal cards and six-tile desktop row. Do not reproduce the mockup's invented wallet value, adoption statistics, transaction counts or security claims. Connected values come from the existing wallet provider; all demo labels remain visible. No additional dependencies.
