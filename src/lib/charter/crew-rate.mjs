// Only Sea Ya has explicit month boundaries in the verified operator snapshot.
export function crewRate(y, start, weeks) {
  const rates = y.rates;
  const low = Math.min(...rates),
    high = Math.max(...rates);
  const dates = [0, weeks * 7 - 1].map((n) =>
    new Date(Date.parse(start) + n * 86400000).getUTCMonth(),
  );
  const summer = dates.map((m) => m === 6 || m === 7);
  const mapped = y.seasons?.[1] === "Июль и август" && summer[0] === summer[1];
  const rent = (mapped && summer[0] ? high : low) * weeks;
  return {
    rent,
    mapped,
    low: low * weeks,
    high: high * weeks,
    label: (mapped ? "≈ " : "от ") + rent.toLocaleString("ru-RU") + " €",
  };
}
