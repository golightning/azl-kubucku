// Maßblock des Porsche 911 (997) „UL QC 1“. Eine Quelle für Geometrie und Anzeige.
// Achsen: x quer (links = +x aus Fahrersicht), y hoch, z längs (vorn = +z). Meter. Boden y = 0.
// Grundmaße: öffentliche 997-Daten (L 4,46 m, Radstand 2,355 m). Höhen/Profil von Fotos geschätzt (reference/qc1/).

export const L = 4.46;
export const Z_FRONT = L / 2, Z_REAR = -L / 2;
export const WHEELBASE = 2.355;
export const AXLE_F = Z_FRONT - 0.98, AXLE_R = AXLE_F - WHEELBASE;
// 235/35 R19 vorn, 305/30 R19 hinten
export const WHEEL_F = {r: 0.323, w: 0.235, rim: 0.2413, track: 1.50};
export const WHEEL_R = {r: 0.333, w: 0.305, rim: 0.2413, track: 1.53};
export const RIDE = 0.1; // Bodenfreiheit Unterboden, KW V3 tief

// glatte Kurve über z (Hermite, Tangenten aus den Nachbarn, Enden flach), Stützstellen von hinten nach vorn
function curve(pts) {
  const m = pts.map((_, i) => (i === 0 || i === pts.length - 1 ? 0 : (pts[i + 1][1] - pts[i - 1][1]) / (pts[i + 1][0] - pts[i - 1][0])));
  return (z) => {
    if (z <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      if (z <= pts[i][0]) {
        const [z0, v0] = pts[i - 1], [z1, v1] = pts[i], h = z1 - z0, t = (z - z0) / h, t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * v0 + (t3 - 2 * t2 + t) * h * m[i - 1] + (-2 * t3 + 3 * t2) * v1 + (t3 - t2) * h * m[i];
      }
    }
    return pts[pts.length - 1][1];
  };
}
export const halfW = curve([[-2.23, 0.55], [-2.2, 0.7], [-2.12, 0.82], [-2.0, 0.88], [-1.75, 0.915], [-1.15, 0.926], [-0.7, 0.9], [0.2, 0.875], [0.9, 0.895], [1.35, 0.9], [1.7, 0.885], [1.9, 0.85], [2.05, 0.76], [2.15, 0.62], [2.21, 0.45], [2.23, 0.35]]); // Grundriss vorn/hinten rund
// Seitenansicht Mittellinie oben: Bugschürze, Haube, Scheibe, Dach, Fastback, Motordeckel
export const topY = curve([[-2.23, 0.78], [-2.2, 0.88], [-2.14, 0.975], [-2.08, 1.03], [-1.98, 1.03], [-1.85, 1.0], [-1.6, 1.01], [-1.4, 1.05], [-1.2, 1.1], [-1.0, 1.155], [-0.75, 1.215], [-0.45, 1.258], [-0.22, 1.258], [-0.05, 1.225], [0.1, 1.16], [0.62, 0.86], [1.3, 0.775], [1.9, 0.685], [2.05, 0.645], [2.15, 0.6], [2.21, 0.55], [2.23, 0.52]]); // Dach als durchgehender Bogen bis aufs Heck (rear-3q-low-ig.png), Haube fällt gleichmäßig
// Kotflügelkuppen: vorn über den Rädern deutlich über der Haube, hinten breite Schultern
export const fenderY = curve([[-2.23, 0.78], [-2.2, 0.9], [-2.1, 0.95], [-1.75, 0.98], [-1.3, 0.95], [-0.9, 0.9], [-0.7, 0.87], [0.55, 0.84], [1.25, 0.835], [1.85, 0.825], [2.0, 0.795], [2.1, 0.74], [2.23, 0.58]]); // Kotflügelspitzen deutlich über der Haube
// Schulter / Gürtellinie (größte Breite knapp darunter)
export const beltY = curve([[-2.23, 0.7], [-2.1, 0.8], [-1.75, 0.85], [-1.3, 0.83], [-0.6, 0.88], [0.55, 0.84], [1.3, 0.72], [2.0, 0.64], [2.23, 0.52]]);
// Unterkante (vor dem Ausschnitt der Radhäuser)
export const sillY = curve([[-2.23, 0.24], [-2.08, 0.18], [-1.6, 0.16], [1.7, 0.16], [2.12, 0.1], [2.23, 0.12]]);
// Kabine: 0 = Haube/Deck mit Kotflügelkuppen, 1 = Dach mit Seitenscheiben
export const cabin = curve([[-2.23, 0], [-1.7, 0.05], [-1.25, 1], [0.45, 1], [0.75, 0], [2.23, 0]]); // C-Säule läuft lang in die hinteren Kotflügel aus
// Dachbreite (halb) über der Gürtellinie, Tumblehome
export const roofHalf = curve([[-2.23, 0.6], [-1.3, 0.62], [-0.6, 0.58], [0.2, 0.6], [0.6, 0.72]]);

// Radhaus-Ausschnitt in der Seitenansicht
export function archBottom(z) {
  let y = sillY(z);
  for (const [za, w] of [[AXLE_F, WHEEL_F], [AXLE_R, WHEEL_R]]) {
    const R = w.r + 0.045, d = z - za;
    if (Math.abs(d) < R) y = Math.max(y, w.r + Math.sqrt(R * R - d * d));
  }
  return y;
}

// Teile, die sich öffnen: Längsbereiche
export const DOOR = {z0: -0.62, z1: 0.6};
export const FRONT_LID = {z0: 0.66, z1: 2.02};
export const ENGINE_LID = {z0: -2.08, z1: -1.32}; // endet oben auf der Bürzelkante, Stufe darunter gehört zur Karosserie
export const GLASS = {side: [-0.96, 0.56], windshield: [-0.06, 0.64], rear: [-1.35, -0.74]};

// Fahrt
export const SPEED_KMH = 96;
export const kmh2ms = (v) => v / 3.6;
