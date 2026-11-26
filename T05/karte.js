import { lonZuX, latZuY, zoomeAusschnitt, imAusschnitt } from "./projektion.js";
import { orteImUmkreis, nachEntfernung } from "./entfernung.js";
import { einwohnerZuRadius } from "./kreise.js";


const AUSSCHNITT = { west: -180, ost: 180, nord: 90, sued: -90 };
const ZOOMPUNKT = { lat: 48.8, lon: 9.79 }; // Schwäbisch Gmünd


const response = await fetch("orte.json");
const orte = await response.json();

const sliderBreite = document.querySelector("#breite");
const sliderZoom = document.querySelector("#zoom");
const sliderRadius = document.querySelector("#radius");
const radiusWert = document.querySelector("#radiusWert");
const karte = document.querySelector("#karte");
const liste = document.querySelector("#liste");

function zeichnen() {
  const breite = Number(sliderBreite.value);
  const hoehe = breite / 2;
  const faktor = 2 ** Number(sliderZoom.value); // 0 → 1×, 1 → 2×, 7 → 128×
  const radiusKm = Number(sliderRadius.value);
  const ausschnitt = zoomeAusschnitt(AUSSCHNITT, ZOOMPUNKT, faktor);

    radiusWert.textContent = `${radiusKm} km`;

const sichtbar = nachEntfernung(orteImUmkreis(orte, ZOOMPUNKT, radiusKm), ZOOMPUNKT)
  .filter((ort) => imAusschnitt(ort, ausschnitt));

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${breite}" height="${hoehe}">
  <rect width="${breite}" height="${hoehe}" fill="#f4f1ea" stroke="#222"/>`;

  for (const ort of sichtbar) {
  const x = lonZuX(ort.lon, breite, ausschnitt);
  const y = latZuY(ort.lat, hoehe, ausschnitt);
  const r = einwohnerZuRadius(ort.einwohner);
  svg += `
  <circle cx="${x}" cy="${y}" r="${r}" fill="${ort.farbe}" fill-opacity="0.5"/>
  <text x="${x + r + 3}" y="${y + 4}" font-family="sans-serif" font-size="11">${ort.name}</text>`;
}

  svg += `
</svg>`;

  karte.innerHTML = svg;

// Liste unter der Karte
  let html = "";
  for (const ort of sichtbar) {
    html += `<li>${ort.name} – ${Math.round(ort.km)} km</li>`;
  }
  liste.innerHTML = html;
}


// Beide Slider rufen dieselbe Funktion auf. zeichnen() liest beide jedes Mal neu.
sliderBreite.addEventListener("input", zeichnen);
sliderZoom.addEventListener("input", zeichnen);
sliderRadius.addEventListener("input", zeichnen);

zeichnen();
