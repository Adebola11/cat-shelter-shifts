# Cat Shelter Shifts

A small Expo app for a cat shelter with around 40 volunteers and 30 cats. It lets people view shifts, take available places, arrange swaps and check cat or vet-trip details. The prototype keeps its example data in the app, so no server is needed.

## Main screens

### Shifts

- Switch between the coordinator, student, retired volunteer, driver and new volunteer views.
- See open, partly covered and fully covered shifts at a glance.
- Take a shift or ask for a swap.
- Show larger text and a simple Tuesday-morning confirmation for the retired volunteer.
- Stop a full shift being double-booked and prevent new volunteers taking medication shifts alone.

### Cats and vet trips

- Find the cat, carrier and clinic details for each vet trip.
- Read short handling notes, medication times and where each cat is staying.

### Swap board

- Post an available shift swap instead of relying on the main WhatsApp chat.
- Check the requester, reason and whether it has been taken.
- Keep medication and driver rules in place when someone accepts.

## Design justification

`DESIGN_RATIONALE.md` explains the user evidence, workflow, constraints and interface choices behind the app. It links the main screens to the coordinator, student, retired volunteer, driver and new volunteer personas.

## Run the app

```bash
npm install
npx expo start --clear --web
```

Then open `http://localhost:8081`.
