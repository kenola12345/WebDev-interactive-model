import { c } from '../helpers'

export default {
  id: 'css',
  stage: 1,
  title: 'CSS & Layout',
  icon: '🎨',
  color: '#38bdf8',
  blurb: 'The cascade, box model, Flexbox, Grid, responsive design and modern CSS.',
  sources: [
    ['MDN: CSS', 'https://developer.mozilla.org/en-US/docs/Web/CSS'],
    ['web.dev: Learn CSS', 'https://web.dev/learn/css'],
  ],
  concepts: [
    c('box-model', 'Box model and box-sizing', 'beginner',
      'Every element is a box: content, padding, border, margin. box-sizing decides what width actually means.',
      [
        'Default content-box: width is content only, so padding and border add to it.',
        'border-box: width includes padding and border. Most resets use it globally.',
        'Vertical margins between siblings can collapse into one.',
        'Use DevTools box-model view to debug spacing.',
      ],
      [['Why do people set box-sizing: border-box globally?', 'It makes sizing predictable: a 300px element stays 300px regardless of padding or border, so layouts and grids do not overflow unexpectedly.']],
      `*, *::before, *::after { box-sizing: border-box; }`,
      { lab: 'boxmodel', mcq: ['With content-box, width: 200px; padding: 20px gives a total width of…', ['200px', '220px', '240px', '160px'], 2] }),

    c('specificity', 'Cascade, specificity and inheritance', 'beginner',
      'Which rule wins? Origin and importance, then layers, specificity, then source order.',
      [
        'Specificity (inline > id > class/attr/pseudo-class > element). !important is a last resort.',
        'Some properties inherit (color, font); others do not (margin, border).',
        'Keep selectors flat and low specificity; avoid id selectors for styling.',
        'Cascade layers (@layer) let you control order independent of specificity.',
      ],
      [['A style is not applying. How do you debug it?', 'Open DevTools, check the Computed and Styles panes for struck-through rules, compare specificity and source order, check for a more specific selector, an @layer ordering issue or an inherited value being overridden.']],
      `@layer reset, base, components;
@layer components { .btn { padding: .6rem 1rem; } }`,
      { mcq: ['Which has the highest specificity?', ['.card', 'div', '#card', 'div p'], 2] }),

    c('flexbox', 'Flexbox', 'beginner',
      'One-dimensional layout along a main axis. Best for rows of items, toolbars, centering and distribution.',
      [
        'justify-content aligns on the main axis; align-items on the cross axis.',
        'flex: 1 1 0 means grow, shrink, basis. Use gap for spacing.',
        'flex-wrap lets items flow onto new lines.',
        'min-width: 0 fixes flex children refusing to shrink (text overflow).',
      ],
      [['Flexbox vs Grid?', 'Flexbox is content-first and one-dimensional (a row or a column). Grid is layout-first and two-dimensional (rows and columns together). Use Grid for page-level structure and Flexbox for components inside it, and they combine freely.']],
      `.row { display: flex; gap: 1rem; justify-content: space-between; align-items: center; }`,
      { lab: 'flexbox', mcq: ['Which property aligns items on the cross axis?', ['justify-content', 'align-items', 'flex-grow', 'order'], 1] }),

    c('grid', 'CSS Grid', 'intermediate',
      'Two-dimensional layout with explicit tracks. Great for page layouts, galleries and dashboards.',
      [
        'grid-template-columns with fr units, minmax() and repeat().',
        'auto-fit/auto-fill + minmax makes responsive card grids without media queries.',
        'Named areas make layouts readable. subgrid aligns nested content to parent tracks.',
      ],
      [['How do you build a responsive card grid with no media queries?', 'grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)). The browser fits as many 240px+ columns as possible and stretches them.']],
      `.cards { display: grid; gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }`,
      { mcq: ['What does 1fr mean?', ['1 pixel', 'One share of free space', '100% width', 'One font size'], 1] }),

    c('responsive', 'Responsive and mobile-first design', 'intermediate',
      'Design for the smallest screen first, then enhance. Use fluid units, flexible layouts and sensible breakpoints.',
      [
        'Always include the viewport meta tag.',
        'Use rem/em, clamp() for fluid type, and min-width media queries (mobile-first).',
        'Container queries style a component based on its own width, not the viewport.',
        'Touch targets should be at least 44×44px. Test on a real phone.',
      ],
      [['Why mobile-first?', 'It forces you to prioritise content, produces lighter base CSS that desktops enhance, and matches how most traffic arrives. min-width queries layer features on rather than undoing them.']],
      `h1 { font-size: clamp(1.75rem, 4vw + 1rem, 3rem); }
@container (min-width: 480px) { .card { display: flex; } }`,
      { mcq: ['A mobile-first stylesheet mostly uses which media query?', ['max-width', 'min-width', 'orientation only', 'print'], 1] }),

    c('modern-css', 'Modern CSS: variables, layers, :has, nesting', 'advanced',
      'Custom properties, cascade layers, container queries, :has() and native nesting replace much of what preprocessors did.',
      [
        'Custom properties are runtime-resolved and inherit, so theming (dark mode) is trivial.',
        ':has() is a parent selector: .card:has(img) styles cards containing images.',
        'Native nesting, color-mix(), and logical properties (margin-inline) reduce boilerplate.',
        'Use a design-token layer: CSS variables as the single source of truth.',
      ],
      [['How would you implement dark mode?', 'Define colour tokens as custom properties on :root, override them under @media (prefers-color-scheme: dark) and/or a [data-theme] attribute, and let components only reference tokens.']],
      `:root { --bg: #fff; --fg: #111; }
@media (prefers-color-scheme: dark) { :root { --bg: #0b0f1a; --fg: #e8ecf5; } }
body { background: var(--bg); color: var(--fg); }`,
      { mcq: ['What does :has() let you do?', ['Select a parent based on its children', 'Add JavaScript', 'Load fonts', 'Create animations'], 0] }),

    c('css-performance', 'CSS performance and animation', 'advanced',
      'Layout and paint are expensive. Keep animations on the compositor and avoid layout thrashing.',
      [
        'Animate transform/opacity, hint will-change sparingly.',
        'Reading layout (offsetHeight) after writing styles forces synchronous reflow: batch reads then writes.',
        'content-visibility: auto skips rendering off-screen sections.',
      ],
      [['What is layout thrashing?', 'Interleaving DOM writes and layout reads in a loop, forcing the browser to recalculate layout repeatedly. Batch reads before writes or use requestAnimationFrame / FastDOM-style scheduling.']],
      null,
      { mcq: ['Which triggers layout?', ['opacity', 'transform', 'width', 'filter'], 2] }),
  ],
}
