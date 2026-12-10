import { loadCases } from "./io.js";

export { getRules } from "./rules.js";

export async function getCases() {
  return loadCases(undefined, "json");
}
