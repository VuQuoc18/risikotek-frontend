import { getPayload } from "payload";
import config from "../payload.config";
import { seed } from "./index";

// Entry point for `npm run seed`: loads the initial content if the database has no pages yet.
const payload = await getPayload({ config });
await seed(payload);
process.exit(0);
