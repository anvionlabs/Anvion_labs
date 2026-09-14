# Anvion Labs premium landing page

## Overview
Rebuild the current personal portfolio into a single, conversion-focused Anvion Labs website. The experience will use an original dark product-engineering visual system, interactive software mockups, restrained motion, and repeated strategy-call pathways.

The project will remain on its supported React + Vite + TypeScript stack, using Tailwind and Motion for React to deliver the requested Next.js/Framer-style experience without changing frameworks.

## What will change

### 1. Brand and navigation
- Replace all Alex Morgan branding, portfolio copy, and legacy navigation with Anvion Labs.
- Create a compact sticky navigation for Home, Services, Solutions, Work, Process, and FAQ.
- Add smooth section scrolling, active navigation states, a polished mobile menu, and a persistent “Book a Free Strategy Call” action.
- Use a distinctive Anvion wordmark/monogram treatment that remains crisp without relying on an external logo asset.

### 2. Premium opening experience
- Build a full-width near-black opening section with the exact provided badge, headline, supporting message, and primary/secondary actions.
- Make the main visual an animated workflow console showing Lead → AI Qualification → CRM → Follow-up → Booking, with flowing connectors, status states, and a compact business activity panel.
- Keep motion subtle, performant, and disabled or reduced when the visitor prefers reduced motion.
- Follow immediately with a scannable “Built for” audience strip so visitors understand fit within the first screen transition.

### 3. Services, outcomes, and credibility
- Add six differentiated service cards with concise, business-led descriptions and relevant icons.
- Build the “Don’t Just Build Software. Build Leverage.” outcomes band around lead capture, automation, launch speed, and operational scale.
- Add “Why Anvion Labs” pillars covering business-first thinking, AI-native systems, production-ready engineering, and long-term partnership.
- Present the supported technology stack as an understated engineering capability strip rather than a generic logo cloud.

### 4. Interactive product showcase
- Create accessible tabs for AI Receptionist, Lead Intelligence, SaaS Dashboard, CRM Automation, and Multi-Agent Workforce.
- Give each tab a purpose-built dashboard mockup with realistic demo records, statuses, charts, queues, and workflow details.
- Place a persistent “Demo interface — illustrative data” label inside the showcase so no number can be mistaken for a client result.
- Ensure the tab controls and mockups remain usable and legible on touch devices and narrow screens.

### 5. Process, work, global reach, and testimonials
- Build a connected four-stage process: Discover → Design → Build → Launch & Scale.
- Replace the old case studies with AI LeadFlow, EstateOS, ClientHub, and SupportAI cards, all visibly marked “Portfolio concept” or “Demo concept.”
- Avoid fabricated companies, endorsements, dates, and performance claims.
- Add a restrained global-reach section positioning the team as remote-first and globally available, without claiming existing clients in named markets.
- Build a polished testimonial-ready area using clearly labelled placeholder slots, not invented quotes or identities.

### 6. FAQ and conversion flow
- Add an accessible FAQ covering SaaS builds, MVPs, AI agents, CRM integrations, automation, timelines, ongoing support, startup fit, and how to begin.
- Repeat the exact strategy-call action naturally at key decision points and use “Tell Us About Your Project” as the supporting action.
- Add the final “Have a Problem Worth Automating?” callout with the supplied copy.
- Build the full contact form with Name, Work Email, Company, Website, Project Type, Budget, Timeline, and Project Details, including labels, validation, focus states, loading, success, and error feedback.
- Power submissions with Lovable Cloud so enquiries are stored securely rather than silently discarded.

### 7. Footer and cleanup
- Create an Anvion Labs footer with services, company anchors, placeholder contact/social links, privacy/terms placeholders, and current-year copyright.
- Remove public-facing links to obsolete portfolio pages and ensure every visible navigation action resolves correctly.
- Keep old route handling safe by directing obsolete routes back to the new one-page experience rather than leaving mismatched content visible.

### 8. Design system and polish
- Replace the warm coral system with semantic near-black/navy surfaces, cool blue/violet/cyan accents, fine borders, controlled glass effects, and restrained glow.
- Use Space Grotesk/Sora-family typography already available in the project, with large but responsive headings and no viewport-scaled text.
- Standardize spacing, card density, buttons, form fields, focus rings, contrast, and touch targets across desktop, tablet, and mobile.
- Avoid decorative blobs and generic outsourcing visuals; the product UI itself will provide the visual proof.

### 9. SEO, accessibility, and quality checks
- Set the requested title and description, matching Open Graph and Twitter metadata, semantic landmarks, one H1, descriptive labels, and accessible interaction states.
- Remove the unrelated existing social image and handle canonical metadata with relative URLs until a real public domain exists.
- Update `robots.txt` for crawlability. A production sitemap URL will be added only after the site has a public domain, because the project is not published yet.
- Verify keyboard navigation, reduced-motion behavior, form usability, contrast, broken links, and layout stability.
- Run the project checks and inspect the finished page at desktop and mobile viewport sizes, correcting overlap, overflow, and interaction issues before completion.

## Technical notes
- Main implementation will be split into focused reusable sections and small visual components rather than one oversized page file.
- Existing UI primitives will be reused for buttons, tabs, accordion, inputs, selects, and textarea controls.
- Motion for React will be added for entrance and workflow animation; CSS will handle lightweight ambient effects.
- Lovable Cloud will store contact submissions with validation and restricted access. No private keys or invented contact information will be placed in the client.
