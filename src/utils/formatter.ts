const numberFormat = new Intl.NumberFormat("fa-IR");

const paddedFormat = new Intl.NumberFormat("fa-IR", {
  minimumIntegerDigits: 2,
});

export const formatNumber = (value: number) => numberFormat.format(value);

export const formatClock = (hour: number, minute: number) =>
  `${paddedFormat.format(hour)}:${paddedFormat.format(minute)}`;
