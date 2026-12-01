export type Clock = {
  hour: number;
  minute: number;
};

export const readClock = (value: string): Clock | null => {
  const match = /T(\d{2}):(\d{2})/.exec(value);
  if (!match) return null;

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) return null;

  return { hour, minute };
};
