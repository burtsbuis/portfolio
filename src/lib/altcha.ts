import 'server-only';
import { createHmac } from 'node:crypto';
import { CappedMap, createChallenge, randomInt, verifySolution } from 'altcha-lib';
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2';
import type { Challenge, Solution } from 'altcha-lib/types';
import { secret } from './server';

/*
 * ALTCHA proof-of-work (open source, self-hosted, no cookies or third parties).
 * The browser fetches a signed challenge and spends ~0.5-1s of CPU solving it; the server checks
 * the answer in about a millisecond. Cheap for one person, expensive for a bot sending hundreds.
 * Secrets are derived from the site's existing server secret, so there's nothing extra to configure.
 */

const ALGORITHM = 'PBKDF2/SHA-256';
const TTL_MS = 10 * 60_000;

const sub = (label: string) => createHmac('sha256', secret()).update(label).digest('hex');
const keys = () => ({ hmacSignatureSecret: sub('altcha-signature'), hmacKeySignatureSecret: sub('altcha-key-signature') });

// Remembers recently used challenges so one solved proof can't be replayed (best effort, per server instance).
const used = new CappedMap<string, number>({ maxSize: 5000 });

export function altchaReady() {
  return Boolean(secret());
}

export function newChallenge() {
  return createChallenge({
    algorithm: ALGORITHM,
    cost: 500,
    counter: randomInt(1500, 3000),
    deriveKey,
    expiresAt: new Date(Date.now() + TTL_MS),
    ...keys(),
  });
}

/** True only for a valid, unexpired, unused proof. */
export async function verifyProof(proof: unknown) {
  if (!proof || typeof proof !== 'string' || proof.length > 4000) return false;
  try {
    const { challenge, solution } = JSON.parse(Buffer.from(proof, 'base64').toString('utf8')) as { challenge: Challenge; solution: Solution };
    if (!challenge?.signature || challenge.parameters?.algorithm !== ALGORITHM || used.has(challenge.signature)) return false;
    const r = await verifySolution({ challenge, solution, deriveKey, ...keys() });
    if (r.verified) used.set(challenge.signature, Date.now());
    return r.verified;
  } catch {
    return false;
  }
}
