'use client';

import { solveChallenge } from 'altcha-lib';
import { deriveKey } from 'altcha-lib/algorithms/web/pbkdf2';

/*
 * Client side of the ALTCHA check. Start solving as soon as someone begins a form (warmProof)
 * so the proof is usually ready by the time they hit submit (takeProof).
 */

const MAX_AGE_MS = 8 * 60_000; // challenges expire after 10 minutes on the server

let pending: { at: number; proof: Promise<string | null> } | null = null;

async function solve(): Promise<string | null> {
  try {
    const r = await fetch('/api/altcha', { method: 'POST' });
    if (!r.ok) return null;
    const challenge = await r.json();
    const solution = await solveChallenge({ challenge, deriveKey, timeout: 30_000 });
    if (!solution) return null;
    return btoa(JSON.stringify({ challenge, solution }));
  } catch {
    return null;
  }
}

export function warmProof() {
  if (!pending || Date.now() - pending.at > MAX_AGE_MS) pending = { at: Date.now(), proof: solve() };
}

/** Returns a one-time proof (solving now if it wasn't warmed) and clears it so the next submit gets a fresh one. */
export async function takeProof() {
  warmProof();
  const p = pending!.proof;
  pending = null;
  return p;
}
