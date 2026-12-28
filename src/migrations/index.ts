import * as migration_20261207_172126_initial from './20261207_172126_initial';
import * as migration_20261228_085659_cms_fields from './20261228_085659_cms_fields';
import * as migration_20261228_094310_contact_messages from './20261228_094310_contact_messages';

export const migrations = [
  {
    up: migration_20261207_172126_initial.up,
    down: migration_20261207_172126_initial.down,
    name: '20261207_172126_initial',
  },
  {
    up: migration_20261228_085659_cms_fields.up,
    down: migration_20261228_085659_cms_fields.down,
    name: '20261228_085659_cms_fields',
  },
  {
    up: migration_20261228_094310_contact_messages.up,
    down: migration_20261228_094310_contact_messages.down,
    name: '20261228_094310_contact_messages'
  },
];
