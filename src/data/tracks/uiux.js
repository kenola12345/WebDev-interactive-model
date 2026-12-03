import { c } from '../helpers'

export default {
  id: 'uiux',
  stage: 2,
  title: 'UI / UX Principles',
  icon: '✨',
  color: '#f472b6',
  blurb: 'Hierarchy, typography, colour, usability heuristics, laws of UX, design systems and mobile design.',
  sources: [
    ['Nielsen Norman Group', 'https://www.nngroup.com/articles/'],
    ['Laws of UX', 'https://lawsofux.com/'],
    ['web.dev: Learn Design', 'https://web.dev/learn/design'],
    ['Material Design', 'https://m3.material.io/'],
  ],
  concepts: [
    c('visual-hierarchy', 'Visual hierarchy, spacing and typography', 'beginner',
      'Guide the eye: size, weight, colour, contrast and whitespace say what matters most.',
      [
        'Use a type scale (e.g. 1.25 ratio) and limit to 1–2 typefaces.',
        'Spacing on a 4/8px grid keeps rhythm consistent.',
        'Line length of 45–75 characters and line-height 1.4–1.6 for body text.',
        'Proximity groups related things (Gestalt): space separates, not borders.',
      ],
      [['A screen feels cluttered. What do you change first?', 'Establish hierarchy: pick one primary action, increase whitespace between groups, reduce competing weights/colours, and align to a consistent grid.']],
      null,
      { mcq: ['Which Gestalt principle groups items placed close together?', ['Similarity', 'Proximity', 'Closure', 'Symmetry'], 1] }),

    c('color-contrast', 'Colour systems and contrast', 'beginner',
      'Colour carries meaning and brand but must never be the only signal. Build from tokens.',
      [
        'A palette: neutrals + one brand + semantic (success, warning, danger).',
        'Meet WCAG contrast; never rely on colour alone (add icons/text for errors).',
        'Provide dark mode through tokens, not duplicated components.',
      ],
      [['How do you make an error state accessible?', 'Use text and an icon along with red, associate the message with the input via aria-describedby, and ensure sufficient contrast.']],
      null,
      { mcq: ['Colour-only error indicators are bad because…', ['They look ugly', 'Colour-blind users may miss them', 'They are slow', 'They break SEO'], 1] }),

    c('usability-heuristics', "Nielsen's 10 usability heuristics", 'intermediate',
      'Ten timeless rules for evaluating interfaces: visibility of status, match with the real world, user control, consistency, error prevention, recognition over recall, flexibility, minimalism, error recovery, help.',
      [
        'Always show system status (loading, saved, failed).',
        'Prevent errors (constraints, confirmations for destructive actions) before reporting them.',
        'Recognition over recall: show options instead of making users remember.',
        'Run heuristic evaluations and 5-user usability tests to find most problems.',
      ],
      [['Pick a heuristic and apply it to a checkout form.', 'Error prevention + visibility of status: inline validation as the user types, disabled-until-valid submit with explanation, progress indicator, and clear confirmation after payment.']],
      null,
      { mcq: ['"Undo" support best matches which heuristic?', ['Consistency', 'User control and freedom', 'Aesthetic design', 'Help'], 1] }),

    c('laws-of-ux', 'Laws of UX: Fitts, Hick, Miller, Jakob', 'intermediate',
      'Psychology-backed rules of thumb that explain why interfaces feel easy or hard.',
      [
        "Fitts's law: bigger, closer targets are faster to hit, so make primary buttons large and reachable by thumb.",
        "Hick's law: more choices means slower decisions, so progressively disclose.",
        "Jakob's law: users expect your site to work like the ones they already know.",
        "Miller's law: chunk information; don't rely on 7±2 as a hard limit.",
      ],
      [['How does Fitts law influence mobile design?', 'Place primary actions in the thumb zone at the bottom, use targets at least 44px, and add spacing so they are not mis-tapped. That is why bottom navigation is common.']],
      null,
      { mcq: ["Hick's law is about…", ['Target size', 'Number of choices vs decision time', 'Memory limits', 'Colour'], 1] }),

    c('design-systems', 'Design systems and component libraries', 'advanced',
      'Tokens, components and guidelines that give consistency and speed across teams.',
      [
        'Tokens (colour, spacing, type) → primitives → composed components → patterns.',
        'Headless libraries (Radix, React Aria) provide accessible behaviour; you style them.',
        'Document in Storybook; version it; measure adoption.',
      ],
      [['Build vs adopt a design system?', 'Adopt (shadcn/ui, MUI, Radix) for speed unless brand/scale needs justify custom. Even then start with tokens and headless primitives so accessibility is not reinvented.']],
      null,
      { tool: true, mcq: ['Design tokens are…', ['Auth tokens', 'Named design decisions such as colours and spacing', 'Components', 'Icons only'], 1] }),

    c('mobile-ux', 'Mobile-first UX and touch', 'intermediate',
      'Thumbs, small screens and flaky networks shape the design.',
      [
        'Touch targets ≥44px; avoid hover-only interactions.',
        'Respect safe-area insets; keep primary nav within thumb reach.',
        'Optimise for slow networks: skeletons, optimistic UI, offline tolerance.',
        'Inputs: right keyboard types (inputmode), autocomplete, avoid zoom-on-focus (16px font).',
      ],
      [['What causes iOS zoom on input focus?', 'Input font size under 16px. Set 16px or larger.']],
      null,
      { mcq: ['A good minimum touch target is…', ['16px', '24px', '44px', '100px'], 2] }),
  ],
}
