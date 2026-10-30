# AI Claims Assistant — Design System

## Design Direction

Interface produit de gestion de sinistres : « un bureau d’instruction ouvert au jour, calme et net ». La surface reste blanche et fonctionnelle ; un bleu pétrole discret porte les actions principales. Une terre cuite profonde marque les points qui demandent une attention humaine. La densité augmente dans la file du gestionnaire, jamais dans le parcours de l’assuré.

Le ton est fiable, humain, précis et simple. Les actions courantes restent visibles et directes, avec deux clics maximum depuis le contexte où elles sont attendues. Les actions à conséquence métier gardent leur confirmation explicite.

## Inspiration et limites

- [Lemonade — expérience de déclaration](https://www.lemonade.com/claims) : retenir le démarrage direct et le récit guidé de l’incident. Ne pas reprendre l’approbation automatique, qui ne correspond pas au périmètre AI Claims Assistant.
- [Allstate — fonctionnalités de l’application mobile](https://www.allstate.com/help-support/allstate-mobile) et [suivi des sinistres](https://www.allstate.com/claims/file-track) : retenir la continuité entre déclaration, justificatifs et suivi du dossier.
- Les références inspirent des motifs de parcours ; elles ne déterminent ni les règles métier ni les décisions du projet.

## Color Tokens

Palette construite autour du seed bleu ciel OKLCH `oklch(0.650 0.100 200)`, dans une stratégie produit retenue et à surfaces blanches.

```css
:root {
  --color-canvas: oklch(1 0 0);
  --color-surface: oklch(0.975 0.012 220);
  --color-surface-raised: oklch(1 0 0);
  --color-ink: oklch(0.26 0.025 225);
  --color-ink-secondary: oklch(0.42 0.025 225);
  --color-border: oklch(0.88 0.018 215);
  --color-primary: oklch(0.50 0.07 200);
  --color-primary-hover: oklch(0.44 0.07 200);
  --color-primary-soft: oklch(0.94 0.035 200);
  --color-accent: oklch(0.48 0.12 28);
  --color-accent-soft: oklch(0.95 0.025 28);
  --color-success: oklch(0.43 0.10 150);
  --color-warning-ink: oklch(0.38 0.09 70);
  --color-warning-soft: oklch(0.95 0.045 85);
  --color-danger: oklch(0.43 0.15 25);
  --color-focus: oklch(0.55 0.13 235);
}
```

Use color to identify actions and status. Status badges also include text and, where useful, an icon. White text is reserved for sufficiently dark primary/accent fills; warning text uses a pale fill with dark ink.

## Typography

- One system sans stack: `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Fixed product scale: 12, 14, 16, 20, 26 and 32 px; use weight and spacing for hierarchy.
- Body copy uses comfortable line lengths; dense tables are limited to the manager workspace.
- Never use display typography for controls, labels or case data.

## Layout

- Desktop: persistent left navigation, compact top bar, readable content column, and a contextual side panel only when it helps the current task.
- Insured workspace: spacious form, visible progress/status, one clear primary action.
- Manager workspace: denser queue and review detail, with source evidence next to extracted fields.
- Mobile: collapse the left navigation into a compact menu; preserve direct access to the primary action and dossier status.
- Use spacing steps of 4, 8, 12, 16, 24, 32 and 48 px. Avoid nested cards; use dividers and open layouts first.

## Components and States

- Buttons, links and fields have default, hover, focus, active, disabled and loading states.
- Forms include visible labels, inline validation, retained values after recoverable errors and a clear confirmation.
- Tables expose row actions without requiring hover; they reflow to stacked summaries on narrow screens.
- Loading uses content skeletons. Empty states suggest the next useful action. Errors explain recovery.
- AI suggestions identify their source and carry a visible “À vérifier” state until reviewed by a person.
- Native confirmation/inline review is preferred to modal-first flows. Decisions require a deliberate confirmation.

## Motion and Accessibility

- Transitions last 150–200 ms and communicate a state change only.
- Respect `prefers-reduced-motion`; the interface remains complete with motion disabled.
- Target WCAG 2.2 AA: keyboard access, visible focus, semantic headings and labels, adequate contrast, non-color status cues and comfortable touch targets.

## Prototype Scope

The clickable prototype in `docs/prototype/` uses synthetic data and local browser state only. It demonstrates the insured claim flow and manager review flow; it is not connected to FastAPI and does not persist or transmit claims.
