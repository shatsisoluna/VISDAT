# Design Guidelines: Student Performance Analytics Dashboard

## Design Approach

**Selected Framework**: Material Design 3 (Data-Dense Variant)  
**Rationale**: This is a utility-focused, information-dense analytics dashboard requiring clarity, efficiency, and established interaction patterns for data exploration. Material Design provides excellent guidelines for data visualization, filtering interfaces, and multi-view coordination.

**Core Principles**:
- Clarity over decoration: Every pixel serves the data
- Immediate comprehension: Users should understand filtering and interaction patterns instantly
- Visual hierarchy guides exploration: Most important insights surface first
- Consistent interaction patterns across all charts and filters

---

## Typography

**Font Stack**: Inter (via Google Fonts CDN)

**Hierarchy**:
- Dashboard Title: 32px, font-weight 700
- Section Headers (Filter Panel, Chart Titles): 20px, font-weight 600
- Chart Axis Labels: 14px, font-weight 500
- Data Labels & Tooltips: 13px, font-weight 400
- Filter Labels: 12px, font-weight 500, uppercase, letter-spacing 0.5px
- Body Text/Descriptions: 14px, font-weight 400, line-height 1.5

---

## Layout System

**Spacing Units**: Use Tailwind units 2, 4, 6, 8, 12, 16 (as in p-4, gap-8, mb-12)

**Grid Structure**:
- Container: max-w-7xl mx-auto px-6
- Dashboard Layout: Two-column grid on desktop (lg:grid-cols-12)
  - Left Sidebar (Filters): lg:col-span-3, sticky positioning
  - Main Content Area (Charts): lg:col-span-9
- Chart Grid: 2-column layout for medium charts (md:grid-cols-2), single column on mobile
- Consistent gap-6 between all major sections

**Responsive Breakpoints**:
- Mobile: Single column, filters collapse into expandable drawer
- Tablet (md): 2-column chart grid, filters remain in drawer
- Desktop (lg): Full sidebar + multi-column chart grid

---

## Component Library

### Dashboard Header
- Full-width bar with subtle border-bottom
- Contains: Dashboard title, data summary (e.g., "1002 Students Analyzed"), last updated timestamp
- Height: 72px with py-5 padding
- Background: Subtle contrast from main area

### Filter Panel (Sidebar)
- Sticky positioning (top-20) for scroll persistence
- Sections with clear headers: Demographics, Study Habits, Health & Lifestyle
- Each filter group: mb-6 spacing
- Filter components:
  - **Range Sliders**: For continuous variables (study hours, age, exam score)
    - Display current value above slider
    - Min/max labels on ends
  - **Dropdown Selects**: For categorical variables (gender, parental education, diet quality)
    - Native select elements styled with custom appearance
  - **Checkbox Groups**: For binary filters (part-time job, extracurricular participation)
- "Reset Filters" button at bottom: ghost button style, w-full
- Mobile: Collapsible drawer with hamburger trigger button

### Chart Containers
- Card-style containers with subtle border and minimal shadow
- Padding: p-6
- Border radius: rounded-lg
- Each chart includes:
  - Title (top-left): 20px font-weight 600
  - Subtitle/Description (if needed): 14px muted text
  - Chart area: Minimum height 350px for scatter plots, 280px for bar charts
  - Legend: Positioned top-right or bottom depending on chart type

### Statistics Panel
- Positioned above chart grid or as dedicated card
- Grid layout: 4 columns on desktop (grid-cols-4), 2 on tablet, 1 on mobile
- Each stat card:
  - Large number: 36px font-weight 700
  - Label below: 13px font-weight 500, muted
  - Optional trend indicator (↑↓ with percentage)
  - Padding: p-4
  - Minimal background contrast

### Tooltips (Details-on-Demand)
- Appears on hover over data points
- White background, subtle shadow (shadow-lg)
- Border radius: rounded-md
- Padding: p-3
- Content structure:
  - Student ID as header (font-weight 600)
  - Key metrics in 2-column grid
  - All values with labels
- Arrow pointing to data point

### Interactive Elements
- **Data Points**: Circle markers, r=4-6, with stroke on hover (r=7, stroke-width=2)
- **Brushing Area**: Semi-transparent overlay (opacity-20) when selecting region
- **Axis Controls**: Dropdown menus to switch X/Y variables, positioned above chart
- **Zoom Controls**: +/- buttons in chart corner (subtle, appear on hover)

---

## Chart Specifications

### Primary Scatter Plot
- X-axis: Study Hours (default), switchable
- Y-axis: Exam Score (default), switchable  
- Color encoding: Gender (3 distinct colors)
- Size encoding: Attendance Percentage (radius 3-8)
- Grid lines: Subtle, stroke-width=1, opacity-10
- Axes: Clear labels, tick marks every logical interval

### Secondary Visualizations
- **Bar Chart**: Average exam scores by categorical variables (parental education, diet quality)
  - Horizontal bars for better label readability
  - Height proportional to value
  - Gap-2 between bars
- **Distribution Histogram**: Exam score distribution with overlay filters
  - 20 bins
  - Semi-transparent bars to show overlap

### Multi-View Coordination
- All charts respond to filter changes simultaneously
- Visual feedback: 300ms fade transition when data updates
- Brushing in one chart highlights corresponding points in others
- Shared color legend across all views

---

## Animations

**Principle**: Purposeful, quick, non-distracting

- **Data Updates**: 300ms ease-in-out transitions when filters change
- **Chart Axis Switching**: 400ms ease transition, stagger data point movements
- **Tooltip Appearance**: 150ms fade-in
- **Hover States**: Instant feedback (no delay), scale transform 1.05 for clickable elements
- **Loading State**: Skeleton screens with subtle pulse animation (not spinners)

**Avoid**: Unnecessary scroll animations, decorative motion, anything over 500ms

---

## Accessibility

- All interactive elements keyboard navigable (tab order follows visual hierarchy)
- ARIA labels on all charts, filters, and controls
- Tooltips accessible via keyboard focus
- Color encodings supplemented with patterns/shapes where critical
- Minimum contrast ratio 4.5:1 for all text
- Focus indicators: 2px solid ring on all interactive elements

---

## Images

**No hero images or decorative imagery** - this is a data-focused dashboard. All visual content is data-driven (charts, graphs, data points).

Optional: Small icon set (via Heroicons CDN) for filter categories and stat cards for visual scanning aid.

---

## Visual Hierarchy

1. **Dashboard title and key statistics** (immediate comprehension)
2. **Primary scatter plot** (largest visual weight, center of exploration)
3. **Filter panel** (persistent access, secondary visual weight)
4. **Supporting charts** (supplementary insights)
5. **Footer/metadata** (least prominent)

This dashboard prioritizes data discovery, enabling users to immediately begin exploring correlations between student habits and academic performance through intuitive filtering and coordinated multi-view interactions.