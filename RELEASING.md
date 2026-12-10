# Releasing Boltdocs

There are two channels with two different workflows. Keep them separate.

## `next` — preview of the 4.0 line

The `4.0` branch is published to npm under the **`next`** dist-tag. Versions are
not bumped and the `latest` tag is never touched by this path.

1. In GitHub Actions, run **Release (next)** with `dry_run: true` (the default).
   It runs the full gate set — tests, typecheck, import boundaries, publishable
   dependencies, WASM build, security audits, plugin audit, all three benchmark
   regression gates and the core footprint check — then previews the publish.
2. Review the preview, then run the same workflow again with `dry_run: false`.
3. Verify with `npm view boltdocs@next version` and a fresh scaffold from a
   template (they pin `"boltdocs": "next"`).

Locally, `pnpm release:next:dry` previews the publish and `pnpm release:next`
performs it. Both require a built workspace (`pnpm run build`) and npm
credentials. The script publishes every public package with an explicit
`--tag next`; packages whose exact version is already on npm are skipped. It
does **not** use `changeset publish`, whose prerelease logic sends packages that
have only ever been prereleases to `latest`.

The parser's native binaries are built from GitHub release tags, which the
`next` workflow does not create. A prerelease install therefore falls back to
the bundled WASM parser when no binary exists for that version; that is
expected for preview builds.

## `latest` — the stable line

`main` keeps the changesets workflow (`.github/workflows/release.yml`). A push
to `main` either opens the version PR or publishes when that PR is merged.
`.changeset/config.json` uses `baseBranch: "main"` for that reason.

## Promoting `next` to stable

Promotion is an explicit decision, not an automated step. Once the `next`
build has been validated:

```bash
npm dist-tag add boltdocs@<version> latest
# repeat for each @bdocs/* package published from the 4.0 line
```

Do not change package versions to promote: the tested artifacts are promoted
as-is. `npm view <pkg> dist-tags --json` shows the result.

## Release gates

Both workflows run the same gates. Two details matter:

- The Zig toolchain is pinned to **0.17.0** in one place per workflow. The
  parser, critical-CSS extractor and their READMEs must agree with it.
- `scripts/benchmarks/gate.ts` rejects an incomparable (cross-machine) run
  unless `--allow-machine-mismatch` is passed. With that flag the delta is
  still compared against the threshold — a hardware difference is reported as
  a warning, never used to skip the check.
- The security audit gates **production** dependencies at `high`
  (`pnpm audit --prod --audit-level high`): nothing users install may carry a
  critical or high advisory. Dev-only tooling advisories are a separate
  maintenance backlog and are reported, not published.
