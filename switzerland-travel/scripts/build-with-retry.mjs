#!/usr/bin/env node
// next/font/google downloads fonts during `next build`. Google Fonts sometimes
// returns a transient error or an extensionless file URL, which makes Next.js
// 14.2.15 exit with code 1 in about 20 seconds. Retry the same build so a
// single flaky font fetch does not fail the Vercel deploy. Fonts and layout
// stay unchanged.
import { spawnSync } from "node:child_process";

const attempts = 3;

for (let attempt = 1; attempt <= attempts; attempt += 1) {
  const result = spawnSync("next", ["build"], {
    stdio: "inherit",
    env: process.env,
  });

  if (result.status === 0) {
    process.exit(0);
  }

  if (attempt < attempts) {
    console.error(
      `next build failed (attempt ${attempt}/${attempts}). Retrying the same production build...`
    );
  }
}

process.exit(1);
