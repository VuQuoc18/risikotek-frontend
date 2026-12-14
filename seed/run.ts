import { getPayload } from "payload";
import config from "../payload.config";
import { seed } from "./index";
import { applyContentUpdates } from "./updates";

// Entry point for `npm run seed`, run after migrations: loads the initial content into an empty
// database, then applies content updates that are still pending on an existing one.
const payload = await getPayload({ config });
await seed(payload);
await applyContentUpdates(payload);
process.exit(0);
