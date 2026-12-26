# Resume development

1. Read the [master specification](../MASTER_PROJECT.md), [roadmap](../roadmap/ROADMAP.md) and [project state](../../.brain/PROJECT_STATE.md).
2. Clone the repository; check branch, HEAD and clean status. In `apps/dashboard`, run `npm ci`, `npm test`, `npm run build`, `npm audit` and `npm audit --omit=dev`. Start `npm run dev -- --port 5173 --strictPort` and review simulation interactions locally.
3. For physical work, confirm board compatibility and follow [firmware instructions](../../firmware/esp32/README.md). Keep credentials untracked. Compile both roles before connecting hardware.
4. Select one experiment from the [plan](../research/EXPERIMENTS.md). Record evidence, failures and limitations. Do not infer hardware success from a software build.
5. Update changelog and project state. Review staged files and whitespace; commit and push manually. No deployment, CI or release tag is required.

Current verified environment was Node 26.15.1/npm 11.16.0. Recheck dependency advisories and tool compatibility on resumption. Do not run forced dependency upgrades without review.
