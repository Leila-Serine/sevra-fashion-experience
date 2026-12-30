# SÉVRA — The Art of Form

**A WELSE studio project in fashion identity, interaction design and creative development**

[Visit the experience](https://sevra-fashion-experience.vercel.app) · [Opening in motion](media/hero.webp)

![The Art of Form](media/hero.jpg)

## The brief

A fashion lookbook already gave people the pleasure of inspecting a garment. WELSE wanted the surrounding experience to explain how the shape came to be. SÉVRA became a fictional house with four small collections. Each pairs one garment with one accessory and a story from the cutting table.

## The creative challenge

The shoulder of the Bias gown carries much of the first collection's character. At full length, the viewer sees the weight of the skirt. Close up, the fabric gathers into the fastening. Both views matter. We kept the lens and positioned a second portrait alongside the detail on larger screens. On phones, the interactive crop comes first.

![Two views of Fluid Form](media/lookbook.jpg)

## From surface to silhouette

A single curve connects the opening ribbon, the shoulder and the Orbit cuff. The same warm light appears in the product stills. Large serif lettering occupies the quiet side of the composition. Transparent controls let the viewer follow the fabric behind them.

The Material Study changes the finish of a continuous folded form. Its six treatments isolate what a polished edge or a translucent layer does to the same silhouette.

![Material changes in the running scene](media/study.webp)

## An exhibition with exits

A row of glass easels places each portrait opposite an accessory. Scroll speed changes perspective and the pointer shifts the sightline. A visitor can go directly to a chapter, skip the aisle or follow the accessory to its product page. Reduced motion presents four direct links.

![Moving through the glass easels](media/gallery.webp)

## Engineering the details

We kept the original opening and material shaders together. The gallery uses perspective transforms on HTML elements so the displayed objects are ordinary links. Native scrolling also lets the three experiences hand off to one another without competing for input.

A tablet capture revealed an empty black texture despite a live canvas. The browser reported the displayed size of the responsive image to the graphics layer. Loading the selected file at its intrinsic dimensions corrected the mip chain. Regression tests now inspect WebGL messages at three widths.

## Outcome and lessons

The finished site connects a runway portrait, material detail, story and simulated bag across 29 paths. A printed price or alternate finish is conceptual. No orders are placed. We learned to test the populated frame alongside canvas creation, and to keep a direct path to the garment wherever motion slows an inspection.

[Design system](DESIGN-SYSTEM.md) · [Implementation notes](3D-EXPERIENCES.md) · [Reusable WELSE package](portfolio/README.md)

## Designing for Algeria

We set the price ladder around accessible contemporary pieces. The gathered organza blouse sits below the structured double-wool jacket. The long leather trench anchors the upper end. Starting in dinars lets an Algerian visitor compare those pieces immediately, while the footer keeps three international currencies within reach.
