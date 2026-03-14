# Knight Cold Drinks

## Current State
New project with no existing pages or components.

## Requested Changes (Diff)

### Add
- Multi-page React app: Home, Products, Flavors/Menu, About, Contact
- Sticky navigation bar linking all pages
- Home: Hero section with tagline, CTA button, scroll animations
- Products: Grid of product cards with hover effects and click-to-expand detail modal
- Flavors/Menu: Filterable flavor catalog (filter by type/profile)
- About: Brand story, mission, values sections
- Contact: Form with name, email, message fields and client-side validation
- Footer with social links, quick nav, brand info
- Dark premium theme: black, deep navy, electric blue, silver/white
- Smooth page transitions and hover effects on all interactive elements
- Contact form submissions stored in backend

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Generate Motoko backend to store contact form submissions and expose query for admin review
2. Build all 5 pages with React Router
3. Implement sticky nav, footer, and page transitions
4. Products page: card grid with modal detail view
5. Flavors page: filterable grid with category/profile filters
6. Contact page: validated form wired to backend
