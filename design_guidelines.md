# Design Guidelines: PathwaysToPeace - Mental Health & Motivation Platform

## Design Approach

**Reference-Based**: Drawing from Calm's compassionate minimalism, Headspace's playful approachability, and Medium's content-first layout. Creates an emotionally safe, uplifting space that balances inspiration with practical guidance.

**Core Principle**: Every interaction should feel gentle and encouraging. Design elements breathe, content is discoverable without overwhelm, and visual hierarchy guides users toward hope and action.

---

## Typography

**Font Stack**: Poppins (headings - friendly warmth), Inter (body - clarity)

- **Hero Headlines**: 48px (mobile) / 72px (desktop), semibold
- **Page Titles**: 32px (mobile) / 48px (desktop), medium
- **Section Headers**: 24px, medium
- **Quote Text**: 20px (mobile) / 28px (desktop), regular, italic
- **Body Text**: 16px, regular, 1.7 line-height
- **Card Titles**: 18px, medium
- **Metadata/Labels**: 14px, medium

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8 for component spacing; 12, 16, 20 for section breathing room.

**Container Strategy**:
- Full-width hero and feature sections with inner `max-w-6xl`
- Content sections: `max-w-4xl` for optimal reading
- Card grids: `max-w-7xl`

**Responsive Grid**:
- Mobile: Single column, full-width cards
- Tablet: 2-column for resource cards/guides
- Desktop: 3-column for topic cards, 2-column for detailed guides

---

## Component Library

### Navigation

**Top Navigation**: Logo left, main links center (Home, Guides, Quotes, Challenges), user profile/settings right. Semi-transparent background with backdrop blur when scrolling. Sticky positioning.

**Topic Navigation**: Horizontal pill-style tabs below hero, swipeable on mobile. Each topic gets its distinct visual treatment (depression, anxiety, chronic, systemic). Active state with subtle underline and bolder weight.

### Hero Section

**Landing Hero**: Full-viewport-height immersive section with large background image (overlay for text legibility), centered headline + supportive tagline + primary CTA. Buttons with blurred backgrounds positioned over imagery. Gentle fade-in animation on load.

**Topic Heroes**: 60vh height with topic-specific imagery, breadcrumb navigation, topic icon + title overlay.

### Content Cards

**Guide Cards**: Rounded corners (16px), subtle elevation, topic-specific accent border (4px left edge), featured image thumbnail top, title, brief excerpt (2 lines), read time indicator, CTA link. Hover lift effect (8px translate).

**Quote Cards**: Centered layout, large quotation marks (decorative), quote text prominent, attribution below, share button bottom-right. Minimal background with soft gradient.

**Challenge Cards**: Badge/icon top-left indicating difficulty, challenge title, participant count, progress indicator (if enrolled), join/view button. Glass-morphism effect with semi-transparent background.

### Resource Sections

**Guide Article Layout**: Hero image, progress indicator (sticky top), table of contents (desktop sidebar), rich content with pull-quotes, embedded exercises (distinct background treatment), related resources footer.

**Quote Gallery**: Masonry grid layout (Pinterest-style) with varying card heights, infinite scroll, filter by topic, save/favorite functionality.

**Challenge View**: Overview card, milestone timeline (vertical on mobile, horizontal on desktop), community highlights (recent participants), enrollment form.

### Interactive Elements

**Daily Quote Widget**: Refreshes daily, full-width card with generous padding, background image or gradient, share/save actions, "Get Another" button for exploration.

**Progress Trackers**: Circular progress for challenges, bar charts for mood tracking, calendar heatmaps for consistency. All with smooth animation on reveal.

**Community Highlights**: Carousel of user testimonials/success stories, anonymous avatars, supportive quotes, subtle movement on scroll.

### Forms & Actions

**Primary Buttons**: 48px height, rounded (12px), generous horizontal padding (32px), medium weight text. Blurred backgrounds when over images.

**Secondary Buttons**: Ghost style with border, same sizing as primary.

**Input Fields**: 52px height, rounded (8px), clear labels above, supportive helper text below, icon indicators for validation states.

---

## Images

**Hero Imagery**: Use compassionate, uplifting photography - sunrise/dawn scenes, peaceful nature, gentle human moments (hands holding, supportive gestures), abstract calm patterns. Never clinical or sterile.

**Placement**:
- Landing hero: Full-width background image with overlay
- Topic pages: 60vh hero with thematic imagery
- Guide cards: 16:9 thumbnail images
- Quote backgrounds: Subtle textures or soft gradients
- Challenge headers: Motivational/achievement-oriented imagery

**Treatment**: Soft vignettes, subtle color overlays aligned with topic themes, never harsh or high-contrast.

---

## Layout Patterns

**Landing Page Structure**:
1. Hero (100vh) - Main value proposition
2. Topic Overview (4-column grid on desktop) - Quick access to categories
3. Featured Guides (2-column) - Curated content
4. Daily Quote Section - Central focal point
5. Community Impact Stats (4-column metrics) - Social proof
6. Active Challenges - Current opportunities
7. Newsletter Signup - Supportive footer with quick links

**Guide Detail Pages**: Single-column reading flow, max-width prose, generous vertical spacing (20 units between sections), sticky progress bar.

**Quote Gallery**: Infinite-scroll masonry grid, filter bar sticky at top, floating save/share actions on hover.

---

## Accessibility

- Minimum contrast ratio 4.5:1 for all body text, 3:1 for large text
- Focus indicators: 3px outline with 2px offset
- All interactive elements minimum 44px tap target
- Screen reader-friendly labels for icons and image content
- Reduced motion support (disable all animations when preferred)
- Clear content hierarchy with semantic HTML
- Skip-to-content links for keyboard navigation

---

## Icons

**Library**: Heroicons (outline style for gentle appearance)

**Core Icons**: Heart, light bulb, chat bubble, bookmark, share, chevrons (navigation), check circle (progress), calendar, users (community), sparkles (daily content)

---

## Key Interactions

**Scroll Reveals**: Gentle fade-up animation for cards as they enter viewport (respect reduced motion).

**Card Interactions**: Subtle lift on hover (desktop), tap feedback on mobile, smooth transitions (300ms ease).

**Quote Sharing**: Modal overlay with formatted quote image preview, social share options, copy link functionality.

**Progress Persistence**: Local storage for challenge tracking, visual feedback on milestone completion, celebration micro-interactions.

**Content Bookmarking**: Instant feedback with heart-fill animation, syncs across devices, accessible from profile.