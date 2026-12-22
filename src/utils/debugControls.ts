// The debug panel (leva) is only downloaded when the URL contains #debug.
// Without it, useControls simply returns the default values.
type Leva = typeof import("leva");

// what a control definition turns into: { value: x, min, max } -> x, anything else stays as it is
type Values<Schema> = { [Key in keyof Schema]: Schema[Key] extends { value: infer Value } ? Value : Schema[Key] };

let leva: Leva | null = null;

// call once before the first render; whether leva is used never changes afterwards
export async function loadDebugControls() {
  if (window.location.hash.includes("#debug")) leva = await import("leva");
}

export function getLeva() {
  return leva;
}

export function useControls<Schema extends Record<string, unknown>>(folder: string, schema: Schema): Values<Schema> {
  // conditional hook call is safe: `leva` is fixed before the first render, so the hook order never changes
  if (leva) {
    return leva.useControls(folder, schema as Parameters<Leva["useControls"]>[1]) as Values<Schema>;
  }
  const defaults = Object.entries(schema).map(([key, entry]) => [
    key,
    typeof entry === "object" && entry !== null && "value" in entry ? entry.value : entry,
  ]);
  return Object.fromEntries(defaults) as Values<Schema>;
}
