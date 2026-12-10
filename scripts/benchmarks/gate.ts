/**
 * Benchmark regression gate.
 *
 * Compares the latest cold-build result (produced by profile-build.ts) against
 * a committed baseline and FAILS (exit 1) when it regresses beyond the allowed
 * threshold. This turns SPEC §2.2 — "cold build must improve or hold against
 * the previous published run" — into an automated, reviewable check.
 *
 * The script never runs a build itself; it consumes the JSON ground by
 * `profile-build.ts` and the baseline committed at scripts/benchmarks/baseline.json.
 *
 * Usage:
 *   tsx scripts/benchmarks/gate.ts                  # compare latest vs committed baseline
 *   tsx scripts/benchmarks/gate.ts --write           # re-baseline (fastest recent result), use with care
 *   tsx scripts/benchmarks/gate.ts --threshold 15     # allow up to 15% regression
 *   tsx scripts/benchmarks/gate.ts --out <dir>        # where to look for cold-build profiles
 *   tsx scripts/benchmarks/gate.ts --baseline <path>  # custom baseline file
 *   tsx scripts/benchmarks/gate.ts --allow-machine-mismatch  # acknowledge a cross-machine run (threshold still enforced)
 *   tsx scripts/benchmarks/gate.ts --fixture      # SPEC §2.2: 100-page MDX fixture baseline
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import {
  currentMachine,
  isComparable,
  type MachineFingerprint,
} from './machine'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const WORKSPACE_ROOT = path.resolve(__dirname, '..', '..')

const DEFAULT_BASELINE = path.join(
  WORKSPACE_ROOT,
  'scripts',
  'benchmarks',
  'baseline.json',
)
const DEFAULT_OUT = path.join(WORKSPACE_ROOT, '.boltdocs', 'benchmarks')

interface ProfileSummary {
  timestamp?: string
  mode?: string
  medianTotalMs?: number
}

interface BaselineRecord {
  createdAt: string
  medianTotalMs: number
  /** The machine the baseline was measured on. */
  machine?: MachineFingerprint
}

function numberArg(args: string[], flag: string, fallback: number): number {
  const i = args.indexOf(flag)
  const raw = i >= 0 ? Number(args[i + 1]) : Number.NaN
  return Number.isFinite(raw) && raw >= 0 ? raw : fallback
}

function parseArgs() {
  const args = process.argv.slice(2)
  const flag = (name: string): string | null => {
    const i = args.indexOf(name)
    return i >= 0 && args[i + 1] ? args[i + 1] : null
  }
  const mode = flag('--mode') ?? 'cold'
  if (!['cold', 'warm', 'incremental'].includes(mode)) {
    throw new Error(`Unknown --mode "${mode}" (cold|warm|incremental)`)
  }
  return {
    mode,
    write: args.includes('--write'),
    thresholdPct: numberArg(args, '--threshold', 10),
    outDir:
      flag('--out') ??
      (args.includes('--fixture')
        ? path.join(DEFAULT_OUT, 'fixture')
        : DEFAULT_OUT),
    baselinePath:
      flag('--baseline') ??
      (args.includes('--fixture')
        ? path.join(
            WORKSPACE_ROOT,
            'scripts',
            'benchmarks',
            'baseline-100.json',
          )
        : path.join(
            WORKSPACE_ROOT,
            'scripts',
            'benchmarks',
            mode === 'cold' ? 'baseline.json' : `baseline-${mode}.json`,
          )),
    allowMachineMismatch: args.includes('--allow-machine-mismatch'),
  }
}

function latestProfile(outDir: string, mode: string): ProfileSummary | null {
  if (!fs.existsSync(outDir)) return null
  let best: ProfileSummary | null = null
  let bestTs = -1
  for (const entry of fs.readdirSync(outDir)) {
    if (!entry.endsWith('.json')) continue
    let parsed: ProfileSummary
    try {
      parsed = JSON.parse(fs.readFileSync(path.join(outDir, entry), 'utf-8'))
    } catch {
      continue
    }
    if (parsed.mode !== mode || typeof parsed.medianTotalMs !== 'number') {
      continue
    }
    const ts = parsed.timestamp ? Date.parse(parsed.timestamp) : 0
    if (ts >= bestTs) {
      best = parsed
      bestTs = ts
    }
  }
  return best
}

function loadBaseline(file: string): BaselineRecord | null {
  if (!fs.existsSync(file)) return null
  try {
    const raw: unknown = JSON.parse(fs.readFileSync(file, 'utf-8'))
    if (typeof raw !== 'object' || raw === null) return null
    const record = raw as Record<string, unknown>
    if (typeof record.medianTotalMs !== 'number') return null
    return {
      createdAt: typeof record.createdAt === 'string' ? record.createdAt : '',
      medianTotalMs: record.medianTotalMs,
      machine: record.machine as MachineFingerprint | undefined,
    }
  } catch {
    return null
  }
}

function writeBaseline(file: string, medianMs: number): void {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const record: BaselineRecord = {
    createdAt: new Date().toISOString(),
    medianTotalMs: Math.round(medianMs),
    machine: currentMachine(),
  }
  fs.writeFileSync(file, `${JSON.stringify(record, null, 2)}\n`)
}

function fmt(ms: number): string {
  return `${(ms / 1000).toFixed(2)}s`
}

function deltaPct(current: number, baseline: number): number {
  return ((current - baseline) / baseline) * 100
}

function main(): void {
  const opts = parseArgs()

  const current = latestProfile(opts.outDir, opts.mode)
  if (!current) {
    console.error(
      `[gate] No ${opts.mode}-build profile found in "${opts.outDir}".\n` +
        '       Run `tsx scripts/benchmarks/profile-build.ts` with the matching mode first.',
    )
    process.exit(1)
  }
  const currentMs = Math.round(current.medianTotalMs ?? 0)

  const baseline = opts.write ? null : loadBaseline(opts.baselinePath)
  const machine = currentMachine()

  if (!baseline) {
    writeBaseline(opts.baselinePath, currentMs)
    console.log(
      `[gate] No committed baseline found — wrote one: ${fmt(currentMs)}`,
    )
    console.log(`       Saved to ${opts.baselinePath}`)
    console.log(
      '       Review and commit it; subsequent runs enforce the gate.',
    )
    return
  }

  // A cross-machine comparison is noisier, but it must never bypass the
  // threshold: an explicit `--allow-machine-mismatch` acknowledges the
  // hardware difference and still runs the gate. Silently returning here made
  // CI pass even when a build regressed far beyond the allowed limit.
  if (!isComparable(baseline.machine, machine)) {
    console.log(`[gate] Current ${opts.mode} build : ${fmt(currentMs)}`)
    console.log(
      `[gate] Baseline (committed): ${fmt(baseline.medianTotalMs)} — measured on ` +
        `${baseline.machine?.cpu ?? 'an unknown machine'} ` +
        `(${baseline.machine?.cores ?? '?'} cores), this run is on ` +
        `${machine.cpu} (${machine.cores} cores)`,
    )
    if (!opts.allowMachineMismatch) {
      console.error(
        '\n[gate] REJECTED: the baseline was measured on a different machine.\n' +
          '       Write a baseline for this machine with `--write`, or acknowledge\n' +
          '       the cross-machine run with `--allow-machine-mismatch`.',
      )
      process.exit(1)
    }
    console.warn(
      '[gate] WARNING: cross-machine comparison — hardware differs, so part of ' +
        'the delta may be the runner. The regression threshold is still enforced.',
    )
  }

  const limit = baseline.medianTotalMs * (1 + opts.thresholdPct / 100)
  const ok = currentMs <= limit
  const delta = deltaPct(currentMs, baseline.medianTotalMs)

  console.log(`[gate] Current ${opts.mode} build : ${fmt(currentMs)}`)
  console.log(`[gate] Baseline (committed): ${fmt(baseline.medianTotalMs)}`)
  console.log(
    `[gate] Allowed regression  : +${opts.thresholdPct}% (<= ${fmt(limit)})`,
  )
  console.log(
    `[gate] Delta vs baseline   : ${delta >= 0 ? '+' : ''}${delta.toFixed(1)}%`,
  )

  if (!ok) {
    console.error(
      `\n[gate] REJECTED: ${opts.mode} build regressed by ${delta.toFixed(1)}% — ` +
        'must improve or hold (SPEC §2.2).',
    )
    process.exit(1)
  }

  console.log(
    `\n[gate] ACCEPTED: ${opts.mode} build holds or improves vs baseline (SPEC §2.2).`,
  )
}

main()
