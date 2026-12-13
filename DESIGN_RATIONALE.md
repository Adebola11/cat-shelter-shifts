# Cat Shelter Shifts — Four-Stage UI Rationale

Each interface decision follows four stages:

1. **User evidence** — volunteer or operational fact from the brief.
2. **Workflow** — what the role needs to do.
3. **Constraint** — safety, capacity, accessibility, or operational limit.
4. **Interface choice** — the concrete UI element that implements the workflow safely.

## 1. Persona and role switcher
- Evidence: coordinator, student, retired volunteer, driver, and new volunteer have different needs and permissions.
- Workflow: evaluators and sheltered coordinators can switch context and see role-specific tasks.
- Constraint: permissions must be visible and consistently enforced.
- Interface: a horizontal role-chip strip plus a “Viewing as” banner shows the active role and summary before actions are taken.

## 2. Early open-shift warning
- Evidence: empty shifts are usually noticed only the day before, creating evening phone calls.
- Workflow: the coordinator needs an early weekly overview and quick access to gaps.
- Constraint: coverage must remain visible for the entire week, not hidden in chat.
- Interface: a red alert summary on Shifts reports open shift slots and names the risk before shift cards.

## 3. OPEN / NEEDS BACKUP / COVERED statuses
- Evidence: double-booking and gaps happen because current capacity is unclear.
- Workflow: volunteers need to see whether a shift is empty, partly covered, or full.
- Constraint: no one may take a shift above its required volunteer count.
- Interface: explicit status badges with `assigned/capacity` values, plus locked buttons for full shifts. A full shift is also visibly covered rather than accepting duplicates.

## 4. Claim shift and swap actions
- Evidence: changing weekly availability and cancellations create avoidable coordination friction.
- Workflow: volunteers need to claim or offer a replacement quickly.
- Constraint: actions must not bypass role or training requirements.
- Interface: high-contrast, full-width Claim and Request Shift Swap buttons keep primary actions predictable and one-step.

## 5. Retired-volunteer Tuesday card
- Evidence: Ritva volunteers every Tuesday morning, uses an older phone, prefers large text, and dislikes complex apps.
- Workflow: confirm or cancel the regular Tuesday shift with minimal navigation.
- Constraint: high contrast and generous tap targets are required for low-vision, older-device use.
- Interface: a large amber/green card, large text mode, and a full-width confirmation button provide a simple recurring shift flow.

## 6. Medication guardrail
- Evidence: new volunteers may accidentally sign up for solo medication work before training.
- Workflow: qualified volunteers can perform and accept certified medication shifts; new volunteers cannot.
- Constraint: the app must block unsafe assignment, not merely warn after signup.
- Interface: medication badges and blocked red controls explain eligibility. Claim and swap handlers independently verify `canMedicate` and show a clear alert if the role is blocked.

## 7. Structured swap board
- Evidence: roughly 200 weekly WhatsApp messages bury swap requests.
- Workflow: a volunteer posts a shift conflict and an eligible person accepts it.
- Constraint: replacement offers need the same coverage and qualification rules as normal claims.
- Interface: a dedicated Swaps tab displays requester, reason, shift, and status instead of free-form chat, and acceptance updates the original shift atomically in the prototype.

## 8. Driver-first vet trips
- Evidence: David needs to transport a specific cat to a specific clinic, including carrier information.
- Workflow: inspect trip details immediately before travel.
- Constraint: cat, carrier, clinic, and handling warning must not be separated across screens.
- Interface: a focused `Cat • Carrier • Clinic` card in Cats & Vet uses large, visually separated lines and handling warnings.

## 9. Cat care and safety notes
- Evidence: volunteers need shelter context such as bite risk and medication timing.
- Workflow: look up care instructions before entering a cat's area or preparing a task.
- Constraint: urgent safety notes must be quickly recognizable.
- Interface: compact cat cards use descriptive badges (high risk, medication, foster), with medication and current location in separate labeled fields.

## 10. Bottom navigation
- Evidence: users need short, repeated workflows and should not learn a complex menu.
- Workflow: move among schedule, vet/cat information, and swaps.
- Constraint: one-handed mobile use and predictable destination names.
- Interface: a persistent three-tab bar is paired with live open-shift and swap counts, while the large-text setting scales labels consistently.
