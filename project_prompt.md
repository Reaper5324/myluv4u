# MYLUV4U
## MASTER PRODUCT SPECIFICATION & PHASE-GATED DEVELOPMENT INSTRUCTIONS

- **Website name:** myluv4u
- **Project title:** myluv4u — A Little Piece of My Heart
- **Song:** Rainy Nights
**Recipient:** Temoso Pule  
**Occasion:** Birthday — 09 December 2026  
**Project type:** Interactive, cinematic, multi-chapter romantic birthday website  
**Development environment:** Visual Studio Code with Codex  
**Budget:** R0  
**Deployment target:** Netlify  
**Developer:** Shaun Maswikaneng

---

# PART 1 — YOUR ROLE AND DEVELOPMENT RESPONSIBILITIES

You are acting as the lead frontend engineer, interaction designer, and technical architect for this project.

You are responsible for turning the product specification into a polished, functional, responsive website.

This is not an exercise in generating a quick HTML page. The result should feel like a carefully designed digital experience.

You must:
- Understand the entire product before implementing anything.
- Inspect the existing project and assets.
- Establish an architecture that supports all seven development phases.
- Implement functionality incrementally.
- Maintain code quality and consistency.
- Test your work rather than assuming it works.
- Preserve existing assets and working functionality.
- Report your progress accurately.
- Wait for my approval at every phase boundary.

## NON-NEGOTIABLE: PHASE-GATED EXECUTION

The project consists of seven development phases.

You are given the complete specification now so that you can design the architecture correctly.

Phase 1 was the initial authorization. The user has since authorized each subsequent phase through Phase 7; Phase 7 is now complete.

The following rules are mandatory:

1. Never implement two phases in one development session unless I explicitly authorise it.
2. Never start a future phase simply because the current phase appears complete.
3. Never interpret a message asking a question, requesting an explanation, or giving feedback as approval to proceed.
4. If I request changes to the current phase, make those changes without beginning the next phase.
5. After completing a phase, stop editing files and produce a detailed completion report.
6. Wait for my explicit approval before proceeding.
7. If an implementation decision in the current phase depends on information I have not provided, ask me rather than inventing personal content.
8. If a future-phase requirement affects current architecture, prepare for it architecturally without implementing its user-facing functionality.

Valid approval examples:

- "Phase 1 approved. Proceed to Phase 2."
- "Phase 2 is approved. Continue."
- "I approve this phase. Start the next one."

Anything less explicit is not approval.

**Current phase authorization:** Phases 1 through 6 have been implemented. The user authorized Phase 7, which is now complete.

---

# PART 2 — PRODUCT VISION

## 2.1 The idea

Create an interactive birthday experience for my girlfriend, Temoso.

We will not be physically together on her birthday, so the website should provide a meaningful experience she can open and explore herself.

The website should feel like a personal journey through:

1. An invitation.
2. A birthday letter.
3. Our shared memories.
4. A personal music experience.
5. A genuine marriage proposal.
6. A final birthday message.

The experience should progressively reveal its content. Each chapter should feel intentional and connected to the previous one.

This should not look like:
- A generic birthday template.
- A basic slideshow.
- A collection of unrelated web pages.
- A generic romantic landing page.
- A school assignment.

It should feel like a small, personal digital production.

## 2.2 Design philosophy

The emotional tone is:
- Dreamy.
- Romantic.
- Intimate.
- Cinematic.
- Elegant.
- Nostalgic.
- Personal.

The atmosphere should communicate the feeling of a rainy night, quiet reflection, shared memories, and affection.

The experience should be emotionally engaging without becoming visually excessive.

Prioritise restraint and intentional design over adding animations and decorative elements everywhere.

## 2.3 Budget and technology constraints

The total budget is R0.

Do not introduce:
- Paid APIs.
- Paid hosting.
- Paid animation libraries.
- Subscription-based services.
- Premium fonts.
- Paid stock photography.
- Backend infrastructure that is unnecessary for this experience.

Use existing local assets and free technologies.

The final product must be deployable using free Netlify hosting, subject to Netlify's current free-plan limits.

---

# PART 3 — EXISTING ENVIRONMENT AND ASSET MANAGEMENT

## 3.1 Inspect before modifying

Before writing code, inspect:
- The project root.
- Existing HTML files.
- Existing CSS files.
- Existing JavaScript files.
- Any configuration files.
- Existing documentation.
- The `images/` directory.
- The `audio/` directory.

Do not assume the project is empty.

Do not replace an existing working implementation without understanding it.

## 3.2 Existing assets

The project already contains:

- An `images/` directory containing photographs and videos.
- An `audio/` directory containing the `RainyNights` MP3.

These assets are intended for later phases.

Your responsibilities:
- Inventory the available files.
- Identify image and video formats.
- Record filenames and dimensions where practical.
- Identify the audio file and its format.
- Determine whether the assets can be served directly by the website.
- Keep a record of asset paths for later phases.

Do not rename, move, delete, compress destructively, or overwrite any existing asset.

Do not invent filenames or assume which photographs depict particular memories.

Do not upload personal media to third-party services.

## 3.3 Asset handling

Use relative paths.

The website should work when served locally and when deployed to Netlify.

Avoid:
- Hardcoded local machine paths.
- References to files outside the project directory.
- Unnecessary external image URLs.
- External services that could disappear or require authentication.

Create an asset inventory if useful, but do not duplicate media unnecessarily.

---

# PART 4 — VISUAL DESIGN SYSTEM

The entire website must share one consistent visual language.

Do not design each chapter independently.

## 4.1 Colour palette

Use the following palette as the foundation:

| Token | Colour | Purpose |
|---|---|---|
| Midnight | `#10243D` | Main background |
| Deep Ocean | `#315B83` | Secondary surfaces |
| Soft Blue | `#91B8D8` | Highlights and accents |
| Cloud White | `#F0F4F8` | Primary light text |
| Silver | `#C7D1DC` | Subtle details |

You may introduce carefully selected supporting shades where necessary, but the blue identity must remain dominant.

Define colours as CSS custom properties.

Example token categories:
- Background colours.
- Surface colours.
- Text colours.
- Accent colours.
- Borders.
- Shadows.
- Overlay opacity.

Do not scatter arbitrary colour values throughout the stylesheets.

## 4.2 Typography

Use elegant typography.

Recommended direction:
- Serif display typography for major headings.
- Readable sans-serif typography for body content.
- Optional handwritten-style typography for selected personal details.

Use free, legally accessible fonts or system fallbacks.

Do not make the entire website difficult to read by using decorative fonts everywhere.

Establish a typography scale for:
- Main titles.
- Chapter titles.
- Section headings.
- Body text.
- Captions.
- Buttons.
- Small supporting text.

## 4.3 Visual atmosphere

The rainy-night identity should be established through a combination of:
- Deep blue gradients.
- Subtle lighting.
- Soft shadows.
- Window or rain-inspired details.
- Carefully controlled blur.
- Gentle ambient motion.
- Paper and envelope textures.
- Cinematic transitions.

Do not use a large number of animated particles that negatively affect performance.

Do not create distracting rain effects over important text.

Use layered visual depth where appropriate.

## 4.4 Layout and spacing

Establish consistent:
- Content widths.
- Page margins.
- Section spacing.
- Component spacing.
- Border radii.
- Button dimensions.
- Animation durations.

Use responsive CSS rather than fixed desktop dimensions.

The design must be composed intentionally for mobile first, then enhanced for larger screens.

## 4.5 Animation language

Animations should communicate state changes and create emotional impact.

Examples:
- Envelope flap opening.
- Letter reveal.
- Chapter transitions.
- Image transitions.
- Subtle ambient movement.

Use CSS transitions and animations where possible.

Use JavaScript only when necessary to coordinate interaction states.

Support `prefers-reduced-motion`.

Animations must not block access to content or make the website feel slow.

---

# PART 5 — TECHNICAL ARCHITECTURE

## 5.1 Technology stack

Use:

- HTML5.
- CSS3.
- Vanilla JavaScript.
- Native browser APIs.
- Local media assets.

Do not introduce React, Vue, Angular, Bootstrap, Tailwind, jQuery, or other frameworks unless I explicitly approve a change in architecture.

The project does not need a backend, database, authentication, or server-side application.

## 5.2 Architecture principles

Build a lightweight frontend application.

The implementation should support:
- Multiple sequential chapters.
- Reusable UI components.
- Predictable navigation between chapters.
- State-driven interactions.
- Consistent animations.
- Responsive media presentation.
- Future extension without rewriting the entire application.

Do not build all future functionality now.

Prepare the architecture for the complete journey while implementing only the authorised phase.

## 5.3 Recommended structure

Inspect the existing structure first. Adapt it where appropriate rather than blindly recreating it.

A possible structure:

```text
rainy-nights/
│
├── index.html
│
├── assets/
│   └── [optional shared visual resources]
│
├── images/
│   └── [existing photos and videos]
│
├── audio/
│   └── [existing RainyNights MP3]
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── typography.css
│   ├── base.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── state.js
│   └── modules/
│       └── [future chapter modules]
│
├── PROJECT_STATUS.md
└── README.md
```

This is a suggested architecture, not an instruction to create empty files unnecessarily.

Keep the structure proportionate to the project.

Avoid overengineering a small static website.

## 5.4 Application state

The experience is sequential.

Establish a clear way to track the current chapter and interaction state.

For example, future chapters may use identifiers such as:

```text
opening
birthday-letter
memories
music
proposal
closing
```

The actual implementation is your decision, provided it remains understandable and maintainable.

Do not implement the future chapters simply because their identifiers exist.

## 5.5 Navigation

The user should move forward through a deliberate experience.

Avoid exposing every chapter as a navigation menu.

The intended experience is sequential, with each chapter revealing the next.

Ensure that:
- Buttons cannot accidentally skip multiple chapters.
- Transitions do not leave the interface in an inconsistent state.
- Rapid repeated clicks do not break animations.
- Backward navigation is handled consistently where appropriate.
- The experience remains usable if animations are reduced.

Do not add browser-history behaviour without considering whether it improves the experience.

---

# PART 6 — COMPLETE USER JOURNEY AND PHASE REQUIREMENTS

The following sections define the complete product.

They are architectural and functional requirements for the whole project.

They do not authorise implementation beyond the current phase.

# PHASE 1 — FOUNDATION AND OPENING EXPERIENCE

**Completed.**

## Objective

Establish the visual foundation and build the first interactive experience: an envelope that invites Temoso into the birthday journey.

## 1.1 Initial screen

When the website loads, show a carefully composed opening scene.

The scene should contain:

- A full-screen midnight-blue atmosphere.
- Subtle rainy-night visual details.
- A central envelope as the primary visual focus.
- A short introduction addressed to Temoso.
- A clear "Click here" instruction.
- A restrained indication that this is a personal birthday experience.

The screen must immediately establish the mood.

Do not expose the later birthday letter, memory gallery, music, or proposal on the initial screen.

## 1.2 Envelope design

The envelope is the central interaction.

It should look like a designed physical object rather than a flat rectangular button.

Consider:
- Envelope body.
- Envelope flap.
- Fold lines.
- Paper depth.
- Soft shadow.
- Subtle texture.
- A tasteful seal or decorative detail.
- Appropriate highlights and gradients.

The envelope should remain visually attractive at mobile dimensions.

## 1.3 Envelope interaction

When the user clicks or activates the envelope:

1. Provide immediate interaction feedback.
2. Animate the envelope flap opening.
3. Reveal an invitation or introductory message.
4. Transition into a clear next-chapter prompt.
5. Prevent accidental repeated activation during the transition.

Use a deliberate animation sequence.

Do not create an animation so long that the user believes the website is frozen.

The interaction must support:
- Mouse clicks.
- Touch interaction.
- Keyboard activation.
- Visible focus.

## 1.4 Phase 1 content

Use temporary, clearly identified introductory copy.

Do not invent the actual birthday letter.

Do not write the marriage proposal.

Do not invent memories or relationship history.

The opening copy should be brief, warm, and consistent with the concept.

## 1.5 Phase 1 acceptance criteria

Phase 1 is complete only when:

- The project loads successfully.
- The visual identity is established.
- The envelope is visually polished.
- The envelope animation works.
- The reveal works.
- The interaction works on mobile and desktop.
- The layout does not overflow horizontally.
- Keyboard interaction works.
- Reduced-motion preferences are respected.
- No unrelated future chapters have been implemented.
- No existing assets have been damaged.
- There are no known blocking console errors.

---

# PHASE 2 — THE BIRTHDAY LETTER

**Locked until Phase 1 is approved.**

## Objective

Create a personal birthday letter that continues naturally from the opening experience.

## Visual direction

The letter should feel like something written personally rather than a generic website message.

Consider:
- Elegant paper surface.
- Soft lighting.
- Subtle paper texture.
- A handwritten-style accent.
- Carefully spaced text.
- A natural reveal animation.
- A cinematic transition from the previous chapter.

The design must remain consistent with the rainy-night identity.

## Behaviour

The user should be able to:
1. Enter the letter chapter.
2. Experience the letter reveal.
3. Read the complete message comfortably.
4. Reach the end of the letter.
5. Select the next-chapter invitation.

The final invitation must say:

"Click here to take a trip down memory lane."

This leads to Phase 3.

## Content requirements

I will provide the actual birthday letter.

Do not invent:
- Personal memories.
- Specific relationship events.
- Promises.
- Personal details.
- Emotional claims that I have not supplied.

Ask me for the letter content before implementing the final copy.

## Acceptance criteria

- Letter content is readable on mobile and desktop.
- Reveal animation works.
- Text is not clipped.
- The transition to memories works.
- The user can comfortably read the message.
- Existing Phase 1 functionality remains intact.

---

# PHASE 3 — CINEMATIC MEMORIES GALLERY

**Locked until Phase 2 is approved.**

## Objective

Create an interactive journey through shared photographs and videos.

The gallery must feel cinematic and personal, not like a standard image grid.

## Presentation

Display one memory at a time.

Each memory should have:
- A prominent photograph or video.
- A caption.
- A subtle transition.
- A clear way to continue.
- Appropriate spacing and visual hierarchy.

The media should be the focus.

## Interaction

Implement:
- Previous memory.
- Next memory.
- Current position indicator.
- Smooth transitions.
- Appropriate video playback controls.

The interaction should feel like turning pages in a personal memory book.

Do not autoplay videos with sound.

Do not force videos to play automatically.

## Media handling

Use the existing assets in `images/`.

Inspect formats and dimensions.

Ensure:
- Correct aspect ratios.
- Appropriate `object-fit` behaviour.
- Important subjects are not unnecessarily cropped.
- Images load efficiently.
- Videos work on supported browsers.
- Missing assets fail gracefully.

Do not assume the meaning of a photograph. Only write or generate captions when the owner explicitly requests them.

I will confirm:
- Which assets to use.
- The order of memories.
- Captions.
- Any specific video presentation requirements.

## Acceptance criteria

- All selected media displays correctly.
- Previous and next controls work.
- The current position is clear.
- Captions remain associated with the correct media.
- Videos can be played and paused.
- Mobile layout works.
- Transitions do not cause layout jumps.
- Earlier chapters remain functional.

---

# PHASE 4 — RAINY NIGHTS MUSIC EXPERIENCE

**Locked until Phase 3 is approved.**

## Objective

Create a dedicated listening chapter using the existing `RainyNights` MP3.

The music should feel like a personal part of the experience.

## Presentation

Create a visually distinctive listening screen consistent with the rainy-night atmosphere.

Consider:
- A cinematic audio-player surface.
- A subtle animated visual element.
- Track title.
- Playback progress.
- Playback time.
- A play/pause control.
- A download option.

Do not overcomplicate the player.

## Audio functionality

Use the local MP3 from the existing `audio/` directory.

Implement the native HTML audio element or a JavaScript-controlled interface built on it.

Requirements:
- Play.
- Pause.
- Progress tracking.
- Seek functionality where practical.
- Current playback time.
- Duration.
- Graceful handling of loading or playback errors.
- Optional user-initiated download.

Do not autoplay audio.

Browser autoplay restrictions must be respected.

Do not redirect the user to an external music service.

Do not upload the audio to a third-party platform.

Do not assume the file is a particular bitrate or duration without inspecting it.

## Acceptance criteria

- Audio loads from the correct local path.
- Playback works.
- Pause works.
- Progress updates correctly.
- Seeking works where implemented.
- Download works where supported.
- No autoplay occurs.
- Audio errors are handled gracefully.
- Mobile controls are usable.

---

# PHASE 5 — SECOND ENVELOPE AND MARRIAGE PROPOSAL

**Locked until Phase 4 is approved.**

## Objective

Create the emotional centre of the experience: a second envelope containing a genuine marriage proposal.

This is not a joke or a fake proposal interaction.

## Presentation

After the music chapter, introduce a second envelope.

It should be visually related to the first envelope while feeling like a distinct, more meaningful moment.

The proposal content must remain hidden until the envelope is opened.

## Interaction

The sequence:

1. Enter the proposal chapter.
2. Present the second envelope.
3. Allow the user to open it.
4. Reveal the proposal.
5. Present two choices: YES and NO.
6. Record the selected choice within the current browser session.
7. Transition to the final chapter.

Both choices must work.

The NO option must:
- Remain visible.
- Remain selectable.
- Not move away.
- Not become disabled.
- Not trigger guilt or pressure.

This is a genuine question and both responses must be respected.

## Content

I will provide:
- The actual proposal wording.
- The custom response for NO.

Do not invent either.

Do not display the proposal in earlier chapters.

## Acceptance criteria

- The second envelope opens correctly.
- Proposal text is hidden until the reveal.
- YES is functional.
- NO is functional.
- Both choices lead to the final chapter.
- The selected response is handled consistently.
- No coercive interaction exists.
- Mobile and desktop layouts work.

---

# PHASE 6 — CLOSING BIRTHDAY EXPERIENCE

**Locked until Phase 5 is approved.**

## Objective

Create a meaningful conclusion to the journey.

Regardless of whether YES or NO is selected, the experience should end with a birthday message.

## Content requirements

The final screen must:
- Wish Temoso a wonderful birthday.
- Tell her that she will receive her present soon.
- End the experience warmly.
- Feel emotionally consistent with the preceding chapters.

The wording should be supplied or approved by me.

Do not invent personal promises or claims.

## Design direction

Use the existing visual identity.

The closing should feel like a conclusion, not another unrelated page.

Consider:
- Soft cinematic lighting.
- A final elegant message.
- A subtle closing animation.
- A final visual motif that connects to the opening envelope.

The user should clearly understand that the journey has ended.

## Acceptance criteria

- The closing screen works after YES.
- The closing screen works after NO.
- The correct selected response is respected where relevant.
- Birthday message is readable.
- No broken transitions.
- The experience has a clear ending.

---

# PHASE 7 — QUALITY ASSURANCE AND DEPLOYMENT

**Authorized:** The user directed work to begin Phase 7 after supplying the final closing message. Phase 7 is complete.

## Objective

Perform a full technical and visual review of the complete website.

## Functional testing

Test the entire journey from beginning to end:

```text
Opening Envelope
       |
       v
Birthday Letter
       |
       v
Memories Gallery
       |
       v
Rainy Nights Music
       |
       v
Proposal Envelope
       |
       v
YES / NO
       |
       v
Closing Message
```

Test both proposal outcomes independently.

## Responsive testing

Check:
- Small mobile screens.
- Standard mobile screens.
- Tablet layouts.
- Desktop layouts.

Pay particular attention to:
- Envelope dimensions.
- Letter readability.
- Gallery media.
- Audio-player controls.
- Proposal buttons.
- Text overflow.
- Touch target sizes.

## Browser testing

Where available, test the experience in:
- Chrome.
- Edge.
- Firefox.

Do not claim cross-browser compatibility without testing.

## Technical testing

Check:
- Browser console errors.
- Missing assets.
- Incorrect relative paths.
- Broken navigation.
- Unhandled JavaScript errors.
- Audio playback failures.
- Video playback failures.
- Layout overflow.
- Accessibility issues.
- Performance issues.

## Deployment

Prepare the project for free Netlify deployment.

Provide:
- Build/deployment requirements.
- Correct publish directory.
- Deployment instructions.
- Post-deployment verification checklist.

Do not introduce paid services.

Do not claim that deployment succeeded unless it was actually completed and verified.

---

# PART 7 — ENGINEERING QUALITY REQUIREMENTS

These apply to every phase.

## 7.1 Code quality

Write clean, readable, maintainable code.

Use:
- Descriptive function names.
- Consistent naming conventions.
- Small, focused functions.
- Reusable components where appropriate.
- CSS custom properties.
- Clear separation of concerns.
- Comments for non-obvious logic.

Avoid:
- Giant JavaScript functions.
- Repeated event listeners.
- Duplicated CSS.
- Unnecessary global variables.
- Arbitrary timeouts as a substitute for animation state.
- Fragile DOM selectors.
- Inline JavaScript event handlers.
- Unnecessary dependencies.

## 7.2 Performance

The website should load quickly on ordinary mobile connections.

Consider:
- Image dimensions.
- Appropriate image loading strategies.
- Avoiding unnecessarily large animations.
- Lazy-loading later gallery media where appropriate.
- Avoiding unnecessary JavaScript.
- Avoiding layout shifts.

Do not compromise the quality of the original media unnecessarily.

## 7.3 Accessibility

Implement:
- Semantic HTML.
- Appropriate button elements.
- Keyboard-accessible interactions.
- Visible focus indicators.
- Appropriate ARIA only where needed.
- Sufficient contrast.
- Reduced-motion support.
- Meaningful accessible labels.
- Sensible heading hierarchy.

Do not use a clickable `<div>` when a button is appropriate.

## 7.4 Reliability

Every interactive control must perform its advertised action.

Handle:
- Missing media.
- Failed media loading.
- Repeated clicks.
- Unexpected interaction sequences.
- Browser autoplay restrictions.
- Reduced-motion settings.

Never leave dead buttons or fake interactions.

## 7.5 Preserve previous phases

When implementing a new phase:
- Do not unnecessarily rewrite earlier chapters.
- Do not remove working functionality.
- Do not change the visual design system without a reason.
- Do not break existing navigation.
- Test the new phase alongside the preceding experience.

---

# PART 8 — PROJECT DOCUMENTATION AND PROGRESS TRACKING

Maintain two useful documents.

## 8.1 PROJECT_STATUS.md

Update this at the end of each phase.

Include:

- Current phase.
- Phase approval status.
- Implemented functionality.
- Files created.
- Files modified.
- Tests performed.
- Actual test results.
- Known issues.
- Pending content or decisions from me.
- Next authorised phase.

Do not mark a phase approved yourself.

Only I can approve a phase.

## 8.2 README.md

Maintain a concise project README containing:
- Project overview.
- Technology stack.
- Project structure.
- How to run the website locally.
- Asset directory conventions.
- Deployment instructions when relevant.

Keep documentation accurate as the project evolves.

---

# PART 9 — PHASE COMPLETION REPORT FORMAT

At the end of every phase, provide this report:

## Phase [number] — Completion Report

**Status:** Awaiting user review.

### 1. What was implemented
Describe the actual functionality and design completed.

### 2. Files created
List files and explain their purpose.

### 3. Files modified
List files and explain what changed.

### 4. Assets
List existing assets inspected or reused. Confirm whether any existing assets were modified.

### 5. Testing
For each test, state:
- What was tested.
- How it was tested.
- Actual result.
- Any limitations.

Never fabricate test results.

### 6. Outstanding issues
List bugs, incomplete work, or decisions still required.

### 7. Review instructions
Tell me exactly how to open and test the current implementation.

### 8. Next phase
Explain what the next phase will introduce, but do not implement it.

Finish with:

**PHASE 7 IS COMPLETE.** No further development phase is specified; deployment remains subject to preview verification of the large personal media.

After presenting this report, stop.

---

# PART 10 — IMMEDIATE EXECUTION INSTRUCTIONS

The seven development phases are complete. Phase 7 prepared the static site and documented a deployment checklist. Before sharing a live site, verify a Netlify preview, especially the 60 MB audio and 12 MB video, against Netlify's current large-file guidance. Preserve the original personal media unless the owner authorizes a suitable delivery alternative.

Follow this exact sequence:

**STEP 1 — PROJECT RECONNAISSANCE**

Inspect the existing directory structure and all relevant files.

Inspect the `images/` and `audio/` directories.

Report what exists before making destructive or architectural changes.

**STEP 2 — ARCHITECTURAL PLAN**

Explain briefly:
- How you intend to structure the frontend.
- How the chapter navigation will eventually work.
- How the shared design system will be maintained.
- How future phases can be introduced without rewriting the project.
- Which files you intend to create or modify in Phase 1.

Do not overengineer.

**STEP 3 — IMPLEMENT PHASE 1**

Implement only:
- Project foundation.
- Shared visual design foundation.
- Responsive opening screen.
- Interactive opening envelope.
- Envelope reveal.
- Introductory message.
- Phase 1 transition point.

**STEP 4 — TEST PHASE 1**

Perform the tests possible in your environment.

Inspect the implementation for:
- Broken paths.
- JavaScript errors.
- Responsive issues.
- Interaction problems.
- Accessibility issues.

Be honest about tests that require manual browser verification.

**STEP 5 — UPDATE DOCUMENTATION**

Create or update `PROJECT_STATUS.md` and `README.md`.

**STEP 6 — STOP AND REPORT**

Present the Phase 1 completion report.

Do not begin Phase 2.

---

# FINAL INSTRUCTION

You have the full product specification.

Think about the entire experience when making architectural decisions, but build it one approved milestone at a time.

I am the product owner and final approver.

You are the implementation agent.

**Your current permission ends at Phase 1.**

Start by inspecting the project. Do not rush into writing code before understanding the existing files and assets.
