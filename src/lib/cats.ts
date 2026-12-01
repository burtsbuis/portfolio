/** An item's categories (primary plus any extras), A-Z, for display. */
export const catList = (x: { cat: string; alsoIn?: readonly string[] }) =>
  [x.cat, ...(x.alsoIn || [])].sort((a, b) => a.localeCompare(b)).join(', ');
