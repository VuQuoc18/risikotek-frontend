import * as migration_20261213_033951_initial from "./20261213_033951_initial";
import * as migration_20261213_035000_media_object_key from "./20261213_035000_media_object_key";
import * as migration_20261213_040000_seed_content from "./20261213_040000_seed_content";

export const migrations = [
  {
    up: migration_20261213_033951_initial.up,
    down: migration_20261213_033951_initial.down,
    name: "20261213_033951_initial",
  },
  {
    up: migration_20261213_035000_media_object_key.up,
    down: migration_20261213_035000_media_object_key.down,
    name: "20261213_035000_media_object_key",
  },
  {
    up: migration_20261213_040000_seed_content.up,
    down: migration_20261213_040000_seed_content.down,
    name: "20261213_040000_seed_content",
  },
];
