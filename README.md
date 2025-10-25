# primeSieve (small example)

This workspace now contains a simple TypeScript utility that generates all prime numbers up to a given limit using the Sieve of Eratosthenes.

File added:

- `src/primeSieve.ts` — exports `generatePrimes(limit: number): number[]` (also default export).

Usage example (TypeScript):

```ts
import { generatePrimes } from './src/primeSieve';

console.log(generatePrimes(30));
// output: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

To compile and run (if you have TypeScript installed globally):

PowerShell:

```powershell
# compile
npx tsc --init --rootDir . --outDir dist --esModuleInterop true --skipLibCheck true; npx tsc
# run
node dist/src/primeSieve.js
```

Or run directly with `ts-node` (if installed):

```powershell
npx ts-node src/primeSieve.ts
```

Notes:
- The function floors non-integer limits (e.g., 30.7 -> 30).
- If you want a small runner file that prints primes, I can add one.