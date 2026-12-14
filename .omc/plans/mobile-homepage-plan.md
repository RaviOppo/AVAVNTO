# Mobile-First Homepage Plan — 3 Navigation Cards

**Plan saved to:** `.omc/plans/mobile-homepage-plan.md`

**Scope:**
- 6 tasks across 8 files
- Estimated complexity: LOW-MEDIUM

## Project Context

Fresh Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui initialized
- Components available: Button, Card, Input, Textarea, Select, Avatar, DropdownMenu, Badge, Tabs, Tooltip, Dialog
- Uses `@base-ui/react` for primitives
- Style: "base-nova" (shadcn/ui v4)
- Font: Geist Sans + Geist Mono
- Dark mode via CSS variables (oklch colors)

## Key Deliverables

1. **Design Tokens** — Brand colors for Avanto, Eswop, IOT PAD ACC
2. **NavigationCard Component** — Reusable card with icon, title, description, tap target
3. **Homepage Layout** — Mobile-first, 3 cards stacked vertically, centered
4. **Routing** — `/avanto`, `/eswop`, `/iot-pad-acc` placeholder pages
5. **Accessibility** — ARIA labels, focus states, touch targets ≥ 44×44px
6. **Responsive** — Mobile single column, tablet 2-col, desktop 3-col grid

---

## Task Decomposition

### TASK-1: Design Token Extension
**Owner:** worker-1 (designer)  
**Files:** `src/app/globals.css`  
**Dependencies:** None  
**Acceptance Criteria:**
- [ ] Add brand color tokens for each service:
  - Avanto: Primary brand color (e.g., blue/teal)
  - Eswop: Primary brand color (e.g., green/emerald)
  - IOT PAD ACC: Primary brand color (e.g., orange/amber)
- [ ] Add semantic tokens: `--color-avanto`, `--color-eswop`, `--color-iot`
- [ ] Ensure dark mode variants work
- [ ] Tokens use oklch format consistent with existing

### TASK-2: NavigationCard Component
**Owner:** worker-2 (designer)  
**Files:** `src/components/ui/navigation-card.tsx` (new)  
**Dependencies:** TASK-1  
**Acceptance Criteria:**
- [ ] Reusable Card component with: icon, title, description, chevron indicator
- [ ] Uses shadcn/ui Card primitives (Card, CardHeader, CardTitle, CardDescription, CardContent)
- [ ] Touch target: minimum 44×44px, full card clickable
- [ ] Hover/tap states: scale(0.98) on press, subtle shadow elevation
- [ ] Icon: 32×32px (mobile), 40×40px (desktop) using Lucide icons
- [ ] Variants: `avanto`, `eswop`, `iot` — each with brand-colored accent border/icon
- [ ] Accessibility: `role="button"`, `tabIndex=0`, `aria-label`, keyboard Enter/Space activates
- [ ] Focus visible: ring-2 ring-brand-color

### TASK-3: Homepage Implementation
**Owner:** worker-3 (executor)  
**Files:** `src/app/page.tsx`  
**Dependencies:** TASK-2  
**Acceptance Criteria:**
- [ ] Mobile-first: single column, cards full-width with max-w-md
- [ ] Tablet (md): 2-column grid (Avanto + Eswop top, IOT bottom spanning or 2+1)
- [ ] Desktop (lg): 3-column grid, equal width
- [ ] Vertical centering on mobile with comfortable padding
- [ ] Header: App title + subtitle
- [ ] Footer: subtle branding
- [ ] Framer Motion optional: stagger entrance animation
- [ ] Next.js Link wrapping each NavigationCard for navigation

### TASK-4: Placeholder Pages & Routing
**Owner:** worker-4 (executor)  
**Files:** `src/app/avanto/page.tsx`, `src/app/eswop/page.tsx`, `src/app/iot-pad-acc/page.tsx` (new)  
**Dependencies:** TASK-3  
**Acceptance Criteria:**
- [ ] Each page: minimal layout with brand header, "Coming Soon" message
- [ ] Back button to return home
- [ ] Consistent styling with homepage
- [ ] Dynamic route metadata (title, description)
- [ ] Build passes: `npm run build`

### TASK-5: Accessibility & Touch Testing
**Owner:** worker-5 (test-engineer)  
**Files:** All component files  
**Dependencies:** TASK-3, TASK-4  
**Acceptance Criteria:**
- [ ] Touch targets ≥ 44×44px verified on mobile viewport
- [ ] Keyboard navigation: Tab order logical, Enter/Space activates cards
- [ ] Screen reader: each card announces "Navigate to [Service Name]"
- [ ] Focus visible on all interactive elements
- [ ] Reduced motion respected
- [ ] Color contrast: WCAG AA for text on brand backgrounds
- [ ] No horizontal scroll on mobile (320px+)

### TASK-6: Responsive & Build Verification
**Owner:** worker-6 (test-engineer)  
**Files:** All files  
**Dependencies:** TASK-5  
**Acceptance Criteria:**
- [ ] Mobile (375px): single column, cards stacked, comfortable thumb reach
- [ ] Tablet (768px): 2-column grid, proper gaps
- [ ] Desktop (1440px): 3-column grid, max-width container
- [ ] `npm run build` passes with no TypeScript errors
- [ ] `npm run lint` passes
- [ ] Dev server starts: `npm run dev` → localhost:3000 accessible
- [ ] Visual check: cards render correctly, navigation works

---

## Execution Order

```
TASK-1 → TASK-2 → (TASK-3 + TASK-4 parallel) → TASK-5 → TASK-6
```

**Parallel groups:**
- TASK-3 and TASK-4 can run in parallel after TASK-2

---

## Handoffs

| From → To | Artifact | Location |
|-----------|----------|----------|
| TASK-1 → TASK-2 | Brand color tokens | CSS variables in `globals.css` |
| TASK-2 → TASK-3/4 | NavigationCard component | `components/ui/navigation-card.tsx` |
| TASK-3 → TASK-5 | Homepage implementation | `app/page.tsx` |
| TASK-4 → TASK-5 | Placeholder pages | `app/avanto/`, `app/eswop/`, `app/iot-pad-acc/` |

---

## Success Criteria

- [ ] Homepage loads at localhost:3000 with 3 branded cards
- [ ] Tap/click on card navigates to correct placeholder page
- [ ] Back navigation works
- [ ] Mobile viewport: cards are thumb-friendly, no zoom needed
- [ ] Build passes, no console errors
- [ ] Accessibility: keyboard + screen reader functional
- [ ] Ready for user preview

---

## Open Questions

- [ ] Specific brand colors for Avanto/Eswop/IOT PAD ACC — need hex/oklch values
- [ ] Icons for each service — use Lucide icons or custom SVGs?
- [ ] Should cards have background images/patterns or solid brand colors?
- [ ] Animation preference: Framer Motion stagger or CSS-only?
- [ ] Placeholder page content: just "Coming Soon" or more details?