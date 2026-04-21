/**
 * @fileoverview Protected call library for typescript (index.test.ts)
 * @version 1.1.0 
 * @author Rui Reogo (@rcr21) <ruingl@proton.me>
 * @license MIT
 */

import { pcall, pcallSync } from "./index.js";

const ERR_MESSAGE = "fahh";

async function risky(msg: string): Promise<void> {
  throw new Error(msg);
};

function riskySync(msg: string): void {
  throw new Error(msg);
};

async function main() {
  console.log(await pcall(risky, ERR_MESSAGE));
  console.log(pcallSync(riskySync, ERR_MESSAGE));
};

main();
