import * as migration_20261213_033951_initial from './20261213_033951_initial';
import * as migration_20261213_035000_media_object_key from './20261213_035000_media_object_key';
import * as migration_20261213_040000_seed_content from './20261213_040000_seed_content';
import * as migration_20261214_100000_home_slogan from './20261214_100000_home_slogan';
import * as migration_20261214_100539_announcement_popup from './20261214_100539_announcement_popup';
import * as migration_20261214_110630_about_media_and_callout_video from './20261214_110630_about_media_and_callout_video';
import * as migration_20261214_120436_popup_video_panel from './20261214_120436_popup_video_panel';

export const migrations = [
  {
    up: migration_20261213_033951_initial.up,
    down: migration_20261213_033951_initial.down,
    name: '20261213_033951_initial',
  },
  {
    up: migration_20261213_035000_media_object_key.up,
    down: migration_20261213_035000_media_object_key.down,
    name: '20261213_035000_media_object_key',
  },
  {
    up: migration_20261213_040000_seed_content.up,
    down: migration_20261213_040000_seed_content.down,
    name: '20261213_040000_seed_content',
  },
  {
    up: migration_20261214_100000_home_slogan.up,
    down: migration_20261214_100000_home_slogan.down,
    name: '20261214_100000_home_slogan',
  },
  {
    up: migration_20261214_100539_announcement_popup.up,
    down: migration_20261214_100539_announcement_popup.down,
    name: '20261214_100539_announcement_popup',
  },
  {
    up: migration_20261214_110630_about_media_and_callout_video.up,
    down: migration_20261214_110630_about_media_and_callout_video.down,
    name: '20261214_110630_about_media_and_callout_video',
  },
  {
    up: migration_20261214_120436_popup_video_panel.up,
    down: migration_20261214_120436_popup_video_panel.down,
    name: '20261214_120436_popup_video_panel'
  },
];
