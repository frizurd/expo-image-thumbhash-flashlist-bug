## Expo Image + FlashList Thumbhash Repro

Minimal repro for:

- `expo-image` built-in `placeholder={{ thumbhash }}`
- `@shopify/flash-list` recycled cells
- `recyclingKey` present, but stale thumbhash placeholders still appearing

### Data set

The repro already includes 24 real public `thumbnail_url` + `thumbhash` pairs in [data/images.ts](/Users/frizurd/dev/preloved/mobile/repros/expo-image-flashlist-thumbhash/data/images.ts), repeated into a longer list so FlashList recycles aggressively.

The original thumbhash values came from Postgres `bytea` hex strings like `\x9ff709...`. Expo Image expects base64 thumbhash strings, so the data file stores the converted base64 form.

### 1. Install and run

```bash
npm install
npx expo start
```

Run it on:

- iOS Simulator
- preferably a development build or Expo Go

### 2. Reproduce

Scroll far enough that the first visible cells are recycled into later rows.

Optional: throttle network in iOS Simulator to make the placeholder state easier to see.

Expected:

- recycled cells should show the correct thumbhash for the new item before the final image loads

Actual:

- the final image source updates correctly
- but the built-in thumbhash placeholder can be reused from earlier visible cells

### 3. Compare fixes

There are two toggles at the top of [App.tsx](/Users/frizurd/dev/preloved/mobile/repros/expo-image-flashlist-thumbhash/App.tsx):

- `USE_REACT_KEY`
- `USE_MANUAL_THUMBHASH_LAYER`

Use them to demonstrate:

- baseline broken behavior
- React `key` workaround
- manual two-layer workaround
# expo-image-thumbhash-flashlist-bug
