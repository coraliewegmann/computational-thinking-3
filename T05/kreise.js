// Wurzel, damit die Fläche des Kreises zur Einwohnerzahl passt, nicht der Radius.
export function einwohnerZuRadius(einwohner) {
  return Math.max(3, Math.sqrt(einwohner) / 100);
}