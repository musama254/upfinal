# Design Guidelines: Mobile-First Dashboard Builder for Designers

## Design Approach

**System-Based Approach**: Drawing from Linear's clean productivity aesthetic combined with Notion's modular flexibility and Material Design's robust data visualization patterns. This creates a professional, designer-friendly tool that prioritizes clarity and efficiency on mobile devices.

**Core Principle**: Touch-first interaction with generous tap targets and swipe gestures. Every element must work flawlessly on a phone screen while scaling elegantly to desktop.

---

## Typography

**Font Stack**: Inter (primary), SF Mono (data/numbers)
- **Headlines**: 24px (mobile) / 32px (desktop), semibold
- **Widget Titles**: 18px, medium weight
- **Body Text**: 15px, regular
- **Data Labels**: 13px, medium
- **Metric Numbers**: 32px (mobile) / 48px (desktop), bold, tabular numbers

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, and 6 for tight cohesion; 8, 12, and 16 for section spacing.

**Grid Structure**:
- Mobile: Single column, full-width cards with 4-unit padding
- Tablet: 2-column grid for widgets
- Desktop: 3-4 column flexible grid

**Touch Targets**: Minimum 44px height for all interactive elements, 48px for primary actions.

---

## Component Library

### Navigation
**Bottom Tab Bar (Mobile)**: Fixed position with 4 core tabs - Dashboard, Widgets, Data, Export. Large icons (24px) with labels. Active state indicated by bold text.

**Top App Bar**: Logo left, save/load actions right, minimal height (56px) with subtle shadow.

### Dashboard Canvas
**Widget Cards**: Rounded corners (12px), subtle elevation, drag handle at top (6 dots icon), 16-unit internal padding. Each card has title bar with edit/delete icons.

**Empty State**: Centered illustration placeholder with "Tap + to add widget" messaging, large add button (56px circle) fixed bottom-right.

### Widget Builder Panel
**Slide-up Sheet (Mobile)**: Full-height modal with drag handle, categorized widget templates in scrollable grid (2 columns), preview thumbnails showing chart types.

**Desktop Sidebar**: 320px fixed left panel with collapsible sections for widget types, data sources, and customization options.

### Chart Widgets
**Visualization Types**: Bar, Line, Pie, Donut, Metric Card, Table
- Clean axes with minimal grid lines
- Data points emphasized with 4px circles/bars
- Legend positioned below chart on mobile, right side on desktop
- Touch-optimized tooltips that appear on tap

### Data Connection
**File Upload Area**: Dashed border dropzone (160px height on mobile), centered upload icon, "Tap to upload CSV/JSON" text, file list below with remove buttons.

**Data Preview Table**: Horizontal scroll enabled, sticky header row, alternating row backgrounds, 44px row height for easy selection.

### Export Panel
**Format Selection**: Large radio cards (120px square) with icon + label for PNG/PDF, preview thumbnail of current dashboard state.

**Action Buttons**: Full-width on mobile (48px height), inline on desktop.

---

## Mobile-Specific Patterns

**Swipe Gestures**: 
- Swipe widget cards left to reveal delete
- Swipe right on widget to edit
- Pull-to-refresh on dashboard view

**Floating Action Button**: 56px circle, positioned 16-units from bottom-right, primary action (add widget), expands to mini-menu when tapped.

**Collapsible Sections**: Accordion-style panels for widget settings, tap header to expand/collapse, chevron indicator.

---

## Icons

**Library**: Heroicons (outline for inactive, solid for active states)

Core Icons: Plus circle, chart bar, table cells, document arrow down, pencil, trash, cog, folder open

---

## Accessibility

- High contrast ratios for all text on backgrounds
- Clear focus indicators (3px offset outline) for keyboard navigation
- Screen reader labels for all interactive elements
- Touch targets never smaller than 44px
- Support for reduced motion preferences (disable widget animations)

---

## Key Interactions

**Drag-and-Drop (Mobile)**: Long-press (500ms) to enter drag mode, widget enlarges slightly, drop zones highlight, haptic feedback on successful placement.

**Chart Customization**: Inline color picker with designer-friendly presets (6 harmonious palettes), numerical input for data ranges, toggle switches for grid/legend visibility.

**Dashboard Management**: Card-based saved dashboards list, swipe to delete, tap to load, create new button prominent at top.

---

## Images

**Hero Section**: Not applicable - this is a utility application, launch directly into the dashboard canvas.

**Empty States**: Use simple line illustrations for empty dashboard, no data states, and upload prompts. Keep illustrations minimal and functional, not decorative.