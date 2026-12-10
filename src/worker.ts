import { parentPort, workerData } from "node:worker_threads";
import { adapters } from "./adapters.js";
import { requestSchema } from "./schema.js";

try {
  const request = requestSchema.parse(workerData);
  const adapter = adapters.find((a) => a.id === request.adapter);
  if (!adapter) throw new Error("Unknown adapter: " + request.adapter);
  parentPort?.postMessage(await adapter.execute(request.test));
} catch (error) {
  parentPort?.postMessage({
    kind: "error",
    message: error instanceof Error ? error.message : String(error),
  });
}
