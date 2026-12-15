export interface LookTarget {
  /** -1 (gauche) … 1 (droite) */
  x: number;
  /** -1 (haut) … 1 (bas) */
  y: number;
}

export interface SpriteManifest {
  frames: number;
  frameWidth: number;
  frameHeight: number;
  /** index de la frame « regard au centre » */
  idle: number;
  /** index de frames « yeux fermés » pour le clignement au repos */
  blink?: number[];
}

/** Vérifie qu'un JSON est bien un manifeste (en SPA, un fichier absent renvoie souvent index.html). */
export const isManifest = (m: unknown): m is SpriteManifest => {
  const x = m as Partial<SpriteManifest> | null;
  return !!x && Number.isFinite(x.frames) && Number.isFinite(x.frameWidth) && Number.isFinite(x.frameHeight) && Number.isFinite(x.idle);
};
