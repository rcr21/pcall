import { pcall, pcallSync } from "./index.js";

function lol(msg) {
  return new Promise(() => {
    throw new Error(msg);
  });
}

function lolSync(msg) {
  throw new Error(msg);
};

console.log(pcallSync(lolSync, "fah"))

async function main() {
  const ret = await pcall(lol, "fah");
  console.log(ret)
};

main();
