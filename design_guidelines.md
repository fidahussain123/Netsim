# Corporate Network Simulation Portfolio - Design Guidelines

## Design Approach
**System-Based Approach**: Technical documentation interface inspired by Linear's clarity + GitHub's developer-friendly layouts + Read the Docs' information architecture. This portfolio prioritizes code readability, technical credibility, and efficient information access.

## Core Design Principles
1. **Technical Clarity**: Every element serves the purpose of making complex network concepts accessible
2. **Professional Authority**: Design communicates expertise and attention to detail
3. **Efficient Navigation**: Quick access to configurations, diagrams, and documentation
4. **Code-First Presentation**: Syntax-highlighted code blocks and technical content are first-class citizens

## Typography System

**Font Families**:
- Headings: Inter (600-700 weight) - clean, professional sans-serif
- Body Text: Inter (400-500 weight) 
- Code/Technical: JetBrains Mono - optimized for configuration files and command displays

**Type Scale**:
- Page Titles: text-4xl font-bold
- Section Headings: text-2xl font-semibold
- Subsections: text-xl font-medium
- Body: text-base leading-relaxed
- Code Blocks: text-sm font-mono
- Table Headers: text-sm font-semibold uppercase tracking-wide
- Captions/Labels: text-xs font-medium

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24 (e.g., p-4, gap-6, mb-8, py-12)

**Grid Structure**:
- Container: max-w-7xl mx-auto px-6
- Two-column layouts: grid-cols-12 with 4-col sidebar + 8-col content
- Content max-width: max-w-4xl for readability
- Code blocks: Full width within content area

**Vertical Rhythm**:
- Section spacing: py-16
- Component spacing: mb-12
- Paragraph spacing: mb-6
- List item spacing: gap-4

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with project title, main navigation links (Design, Configs, Documentation, Tables)
- Sticky positioning (sticky top-0)
- Height: h-16
- Include "Download All Configs" CTA button aligned right

**Sidebar Navigation** (for documentation sections):
- Fixed left sidebar (w-64) with nested navigation tree
- Collapsible sections for each location (HQ, Factory, Branch, Server Room)
- Active state indicators for current page
- Scrollable with overflow-y-auto

### Content Sections

**Hero Section**:
- Minimal height (h-96 not full viewport)
- Project title: "Enterprise Network Infrastructure Simulation"
- Subtitle with key stats (e.g., "4 Locations • 5 VLANs • 25+ Network Devices")
- Quick access buttons: "View Topology" | "Browse Configs" | "Download Project"
- Network diagram preview or abstract tech pattern background image

**Network Topology Display**:
- Large canvas area for ASCII or SVG network diagrams
- Zoom/pan controls for detailed viewing
- Legend explaining device types and connections
- Tabbed interface for different locations

**Configuration Displays**:
- Syntax-highlighted code blocks with copy button
- Line numbers for reference
- File header showing device name and config type
- Collapsible sections for long configurations
- Download individual file button

**Data Tables**:
- Bordered tables with alternating row treatment
- Sticky headers for scrolling
- Monospace font for IP addresses and technical values
- Compact spacing (p-3) for dense information
- Responsive: scroll horizontally on mobile

**Documentation Cards**:
- Distinct cards for each major section (p-6, rounded-lg)
- Icon + Title + Description format
- Subtle border treatment
- Hover state with slight elevation
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6

### Interactive Elements

**Tab Navigation** (for switching between locations/config types):
- Horizontal tab bar with border bottom indicator
- Active tab with bottom border accent
- Spacing: px-6 py-3 per tab

**Accordion Sections** (for troubleshooting, FAQs):
- Chevron icon indicating expand/collapse
- Smooth height transition
- Nested content with left border accent

**Code Copy Buttons**:
- Positioned top-right of code blocks
- Icon-only button with tooltip
- Success state feedback

**Download Buttons**:
- Primary: Solid fill with icon
- Secondary: Outline style
- Grouped when multiple download options exist

## Page Layouts

### Homepage:
1. Hero (minimal, stats-focused)
2. Network Overview Cards (4 locations in grid)
3. Quick Stats Section (devices, VLANs, subnets)
4. Feature Highlights (DHCP, DNS, ACLs, Routing)
5. CTA to explore documentation

### Network Design Page:
- Sidebar navigation for locations
- Main canvas for topology diagrams
- Device details panel (appears on diagram element click)
- Table view toggle for device inventory

### Configuration Pages:
- Three-column layout: Nav sidebar | File tree | Config display
- File explorer showing organized folder structure
- Syntax-highlighted configuration viewer
- Metadata footer (device type, IOS version, last updated)

### Documentation Pages:
- Two-column: Nav sidebar | Content area
- Table of contents for long articles
- Inline code formatting
- Information callouts/alerts for important notes
- Step-by-step numbered lists with visual separation

### Tables Page:
- Tab switcher for VLAN table | Subnet table | Device table
- Filterable and sortable columns
- Export to CSV option
- Summary stats above table

## Technical Content Formatting

**Command Blocks**:
- Distinct visual treatment from regular code
- Prompt indicator (Router# or Switch>)
- Output sections clearly separated

**IP Address/Network Notation**:
- Monospace font always
- Inline code style when in paragraphs
- Distinct treatment in tables

**Device Names**:
- Badge style with icon
- Consistent formatting (e.g., HQ-Router-01)

**Status Indicators**:
- Small badges for online/offline/configured states
- Position: top-right of device cards

## Images

**Hero Background**: Abstract network visualization - interconnected nodes/lines pattern suggesting data flow and network topology (low opacity overlay)

**Section Illustrations**: Use icon-based illustrations rather than photos - network device icons, topology symbols, configuration file icons

**No photography needed** - this is a technical documentation site where diagrams and code are the primary visual elements