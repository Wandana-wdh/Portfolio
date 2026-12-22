/**
 * Shared responsive grid for card lists. From two columns up, cells stretch and every
 * row is as tall as the tallest card, so cards side by side match in size — even on a
 * partly filled last row. On phones (one column) each card keeps its natural height.
 */
export const cardGrid = 'grid grid-cols-1 items-stretch gap-6 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3';
