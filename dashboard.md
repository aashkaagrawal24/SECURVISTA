# Design System Specification: The Sentinel Interface

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Kinetic Fortress."** 

Unlike standard enterprise software that feels static and administrative, this system mimics a high-functioning Security Operations Center (SOC). It is designed to feel alive—pulsing with data, yet grounded by an unwavering sense of structural integrity. We achieve this through "Atmospheric Precision": combining the technical coldness of graphite surfaces with the volatile energy of neon accents. 

To break the "template" look, we reject the rigid, centered grid. We favor **intentional asymmetry**, where data visualization anchors the left and "glass" utility panels float with generous negative space on the right. Overlapping elements and "luminous depth" replace standard box-shadows to create a UI that feels like a HUD (Heads-Up Display) for elite cyber-intelligence.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a "Deep Space" hierarchy, using charcoal and graphite to minimize eye strain during long-shift monitoring while using light as a functional signifier.

### Surface Hierarchy & Nesting
We do not use borders to define space. We use **Tonal Layering**.
- **Base Layer:** `surface` (#131313) for the primary application background.
- **Secondary Sections:** `surface_container_low` (#1C1B1B) for sidebars or secondary navigation.
- **Interactive Cards:** `surface_container` (#201F1F) for primary data modules.
- **Top-Level Modals:** `surface_container_highest` (#353534) for floating diagnostic tools.

### The "No-Line" Rule
Explicitly prohibit 1px solid, high-contrast borders for sectioning. Boundaries must be defined through background shifts. If a visual break is required, use a subtle transition from `surface` to `surface_container_low`.

### The "Glass & Gradient" Rule
To achieve the "Presentation-Quality" look, use glassmorphism for all floating elements. 
- **Recipe:** Apply `surface_variant` at 40% opacity with a `24px` backdrop-blur. 
- **Luminous Borders:** Instead of a solid line, use a 1px inner-stroke with a linear gradient: `primary` (#FFB5A0) to `transparent`, creating a "shimmer" effect on the top-left edge of cards.

---

## 3. Typography: Technical Authority
We pair a brutalist, futuristic display face with a highly legible humanist sans-serif to balance "The Future" with "The Functional."

*   **Display & Headlines (Space Grotesk):** Use for high-level metrics and page titles. The wide apertures and geometric shapes signal a futuristic, technical environment. 
    *   *Directorial Note:* Use `display-lg` with `tracking-tighter` (-0.02em) to create an editorial, high-end feel.
*   **UI & Body (Inter):** Use for all data points, logs, and form fields. Inter’s tall x-height ensures readability in high-density SOC environments.
    *   *Directorial Note:* Never use pure white for body text. Use `on_surface_variant` (#E7BDB2) to reduce glare and maintain the premium "charcoal" aesthetic.

---

## 4. Elevation & Depth
Depth in this system is not about "lift" (shadows), but about "glow" and "transparency."

### The Layering Principle
Stack tiers to create natural focus. A `surface_container_lowest` (#0E0E0E) card sitting inside a `surface_container` (#201F1F) section creates an "inset" look, perfect for terminal windows or log feeds.

### Ambient Shadows
Standard shadows are forbidden. If a component must float, use an **Ambient Glow**:
- **Color:** `secondary_container` (#920703) at 8% opacity.
- **Blur:** 40px to 60px.
- **Effect:** This mimics the soft light emitted from a high-end monitor in a dark room.

### The "Ghost Border" Fallback
Where containment is critical for accessibility, use a **Ghost Border**. Apply `outline_variant` (#5D4038) at **15% opacity**. It should be felt, not seen.

---

## 5. Components & Primitive Styling

### Buttons (The "Signal" Component)
*   **Primary:** Background of `primary_container` (#FF5625) with a subtle `primary` (#FFB5A0) outer glow on hover. Text uses `on_primary_fixed` (#3B0900).
*   **Secondary:** Ghost style. No background fill. 1px border using `outline_variant` at 40% opacity. 

### Input Fields (The "Terminal" Style)
*   **Style:** `surface_container_lowest` background. 
*   **Active State:** No thick border change. Instead, change the background to `surface_container_high` and add a 1px "shimmer" top-border using `primary`.
*   **Error State:** Use `error_container` (#93000A) as a soft glow background rather than a harsh red text outline.

### Cards & Lists (The "Anti-Divider" Rule)
Forbid the use of horizontal divider lines. 
*   **Separation:** Use `spacing.6` (1.3rem) of vertical white space or a subtle background toggle between `surface_container_low` and `surface_container_high`.
*   **Interactive Lists:** On hover, list items should shift to `surface_bright` (#393939) with a `0.25rem` (DEFAULT) corner radius.

### Signature Component: "The Neural Node" Radar
A custom visualization tool utilizing the logo's "camera lens" concept. Use `tertiary_container` (#929090) for the radar grid and `primary` for active threats.

---

## 6. Do's and Don'ts

### Do:
*   **Use Intentional Asymmetry:** Anchor heavy data modules to one side and leave wide "breathing room" on the other.
*   **Embrace the "Subtle Glow":** Use the `secondary` (#FFB4A8) and `error` (#FFB4AB) tokens sparingly as "hot spots" to draw the eye to critical alerts.
*   **Layer with Transparency:** Stack semi-transparent surfaces to create a sense of digital "glass" depth.

### Don't:
*   **Don't use 100% Opaque Borders:** This shatters the "glassmorphism" atmosphere and makes the UI feel like a legacy spreadsheet.
*   **Don't use Standard Drop Shadows:** These look "muddy" on dark graphite backgrounds. Use "Ambient Glows" (tinted blurs) instead.
*   **Don't Over-Saturate:** The beauty of this system lies in the contrast between the 90% "dead" charcoal space and the 10% "vivid" neon alerts.