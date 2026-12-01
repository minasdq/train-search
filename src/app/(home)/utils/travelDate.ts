const travelDateFormat = new Intl.DateTimeFormat("fa-IR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const travelDate = (isoDate: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return new Date(Date.UTC(year, month - 1, day));
};

export const formatTravelDate = (isoDate: string) => {
  const date = travelDate(isoDate);
  if (!date) return isoDate;
  return travelDateFormat.format(date);
};
