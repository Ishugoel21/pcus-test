/**
 * Generate all prime numbers up to the inclusive `limit` using the
 * Sieve of Eratosthenes algorithm.
 *
 * The function returns an array of primes in ascending order.
 *
 * Complexity: O(n log log n) time, O(n) space.
 *
 * @param limit - The inclusive upper bound to generate primes for. If limit < 2, returns an empty array.
 * @returns number[] - Array of prime numbers <= limit
 */
export function generatePrimesDev2(limit: number): number[] {
  if (!Number.isFinite(limit) || Number.isNaN(limit)) {
    throw new TypeError('limit must be a finite number');
  }

  // handle non-integer gracefully by flooring
  const n = Math.floor(limit);
  if (n < 2) return [];

  const sieve = new Uint8Array(n + 1); // 0 means potentially prime, 1 means composite
  const primes: number[] = [];

  for (let p = 2; p * p <= n; p++) {
    if (sieve[p] === 0) {
      // mark multiples of p starting from p*p
      for (let multiple = p * p; multiple <= n; multiple += p) {
        sieve[multiple] = 1;
      }
    }
  }

  for (let i = 2; i <= n; i++) {
    if (sieve[i] === 0) primes.push(i);
  }

  return primes;
}

// Small default export for convenience (dev-2 copy)
export default generatePrimesDev2;
