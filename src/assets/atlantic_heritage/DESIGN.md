# Design System Specification: Heritage Digital

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Architectural Editorial."** 

This system represents a sophisticated collision between the logical, elevation-based physics of Google’s Material Design and the tactile, premium desktop metaphors of the classic macOS era (Tiger/Leopard). We are moving away from the "flatness" of the modern web to embrace a UI that feels heavy, intentional, and curated. 

By utilizing Noto Serif’s heritage aesthetic alongside high-performance sans-serifs, we create an environment that feels like a premium digital broadsheet. We break the "template" look through **intentional asymmetry**: using oversized serif headers that bleed across grid lines, contrasted against ultra-functional, hyper-legible utility areas.

---

## 2. Colors & Surface Logic
The palette is rooted in a "Volcanic Atlantic" mood—deep charcols, weathered stone, and oxblood reds. We do not use color merely for decoration; we use it to define physical presence.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Boundaries must be defined solely through background color shifts. For instance, a `surface-container-low` section should sit directly on a `surface` background to create a "recessed" or "elevated" zone.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the surface-container tiers to create "nested" depth:
- **`surface-container-lowest` (#ffffff):** Used for primary content cards or "active" paper elements.
- **`surface` (#f9f9f9):** The base canvas of the application.
- **`surface-container` (#eeeeee):** For sidebars or persistent utility zones.
- **`surface-dim` (#dadada):** To indicate a "sunken" or inactive area.

### The "Glass & Gradient" Rule
To capture the classic macOS soul, apply a **Subtle Linear Gradient** to primary surfaces and buttons. 
- **CTAs:** Transition from `primary` (#620000) at the top to `primary_container` (#8c0100) at the bottom.
- **Floating Modals:** Use `surface_container_lowest` with a 90% opacity and a `20px` backdrop-blur to allow underlying "volcanic" hues to bleed through.

---

## 3. Typography
Our typography is a dialogue between the traditional and the modern.

- **Display & Headlines (Noto Serif):** These are our "Heritage" markers. Use `display-lg` and `headline-md` for editorial moments. These should feel authoritative and "ink-on-paper."
- **Body & Labels (Manrope):** Our "Utility" engine. Manrope provides the high-legibility of *Lucida Grande* but with a contemporary geometric polish. 

| Role | Font | Size | Weight | Intent |
| :--- | :--- | :--- | :--- | :--- |
| **Display-LG** | Noto Serif | 3.5rem | 700 | Hero editorial statements. |
| **Headline-MD**| Noto Serif | 1.75rem | 600 | Section entry points. |
| **Title-LG**   | Manrope    | 1.375rem| 600 | Component-level headers. |
| **Body-MD**    | Manrope    | 0.875rem| 400 | Primary reading / data. |
| **Label-MD**   | Manrope    | 0.75rem | 500 | Metadata and small caps. |

---

## 4. Elevation & Depth
We eschew the "flat-box" look for **Tonal Layering**.

### The Layering Principle
Depth is achieved by stacking. Place a `surface-container-lowest` card on a `surface-container-low` background. This creates a soft, natural lift without the clutter of a stroke.

### Ambient Shadows (The "Classic Window" Effect)
When an element must float (Modals, Popovers), use an **Ambient Shadow**:
- **X/Y:** 0px 8px
- **Blur:** 32px
- **Color:** `on_surface` (#1a1c1c) at **6% Opacity**.
- **Result:** A diffused, expensive-looking lift reminiscent of a macOS window.

### The "Ghost Border" Fallback
If a border is required for accessibility, use the "Ghost Border": `outline_variant` (#c3c7cb) at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Buttons (The Tactile Bezel)
Buttons must feel pressable.
- **Primary:** Background gradient (`primary` to `primary_container`), 8px rounded corners, and a `1px` inner-top-highlight (white @ 20%) to create a "bezel" effect.
- **Secondary:** `surface_container_high` with a subtle `outline` (#73777b) at 10% opacity.
- **Tertiary:** Pure text using `primary` color, with a `surface_variant` background appearing only on hover.

### Cards & Lists (The Divider-Free Rule)
**Forbid the use of divider lines.** 
- Separate list items using 12px of vertical white space from our spacing scale.
- For Cards, use a subtle background shift (e.g., `surface_container_lowest` against a `surface` background).

### Input Fields
- **Background:** `surface_container_low`.
- **Shape:** 8px (`md` roundedness scale).
- **Focus State:** A 2px "Focus Ring" using `secondary` at 30% opacity, echoing the "Aqua" focus style but in our Atlantic charcoal palette.

### Interactive Chips
- Use `tertiary_container` for inactive states and `primary` for selected.
- Apply a very subtle inner-shadow (y: 1px, blur: 2px, 10% black) to make them feel "recessed" into the UI.

---

## 6. Do's and Don'ts

### Do
- **Do** use asymmetrical layouts where text blocks are offset from image blocks.
- **Do** use Noto Serif for all numbers in a data-viz context to give them a "financial journal" weight.
- **Do** embrace "Atlantic" white space—generous margins (48px+) between major sections.

### Don't
- **Don't** use 100% black (#000000). Use our `on_surface` charcoal for text and `inverse_surface` for dark modes.
- **Don't** use standard 4px "web-default" rounded corners. Stick strictly to the **8px-12px (md/lg)** scale to maintain the classic macOS softness.
- **Don't** use drop shadows on buttons. Use tonal contrast and inner-bezels to create the "pressable" feel instead.

---

## 7. Signature Textures
To finalize the high-end feel, designers are encouraged to apply a **0.02 opacity grain overlay** on top of `surface_container` areas. This breaks the digital sterile look, providing a tactile "brushed metal" or "fine paper" quality that bridges the gap between Material's logic and the Heritage of macOS Tiger.