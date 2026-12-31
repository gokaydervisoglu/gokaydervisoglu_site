// The year in Istanbul, wherever the code runs (Vercel's servers run on UTC).
export const currentYear = () =>
  Number(
    new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Europe/Istanbul" }).format(
      new Date(),
    ),
  );
