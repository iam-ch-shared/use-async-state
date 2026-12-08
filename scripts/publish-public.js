"use strict";

const { spawnSync } = require("node:child_process");

if (!process.env.NPM_TOKEN) {
  throw new Error("NPM_TOKEN is required. Set it in the local .env file.");
}

const env = {
  ...process.env,
  "npm_config_//registry.npmjs.org/:_authToken": process.env.NPM_TOKEN,
};
const result = spawnSync(
  "npm publish --registry=https://registry.npmjs.org/ --access public",
  {
    env,
    shell: true,
    stdio: "inherit",
  },
);

if (result.error) {
  throw result.error;
}

if (result.status !== 0) {
  process.exitCode = result.status || 1;
}
