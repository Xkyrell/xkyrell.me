export interface Project {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  video?: string;
  tags?: string[];
}

export const projects: Project[] = [
  {
    title: 'Custom Axes & Abilities',
    description:
      'A custom axe progression system featuring 6 unique axes each upgradeable up to level 5. Each tier unlocks new abilities while dropping below level 0 results in a 7-day ban.',
    image: 'custom-axes.png',
    imageAlt: 'Custom axes and abilities preview',
    video: 'https://youtu.be/NyhpvULHXKM',
    tags: ['Kotlin', 'Paper', 'PacketEvents'],
  },
  {
    title: 'Upgrader Replica',
    description:
      'A recreation of the upgrader items mod made without requiring any mods.',
    image: 'upgrader-replica.png',
    imageAlt: 'Upgrader items preview',
    video: 'https://youtu.be/UFW-GcPicTo',
    tags: ['Java', 'Paper', 'PacketEvents'],
  },
  {
    title: 'Custom Bosses',
    description:
      'A custom boss plugin featuring unique enemy entities, multi-phase fights, special abilities, summoning rituals and rewards.',
    image: 'custom-bosses.png',
    imageAlt: 'Custom boss fight preview',
    video: 'https://youtu.be/FNBULR4fW6o',
    tags: ['Java', 'Paper'],
  },
  {
    title: 'Player Schematic Builder',
    description:
      'A schematic building plugin featuring live previews, resource-based costs and safe build cancellation and rollback.',
    image: 'schematic-builder.png',
    imageAlt: 'Player schematic builder preview',
    video: 'https://youtu.be/OXw8nKU_JNw',
    tags: ['Java', 'Paper', 'Folia', 'PacketEvents', 'H2'],
  },
  {
    title: 'Dungeons',
    description:
      'A dungeon plugin with template-based generation, customizable loot and different dungeon types with chests unlocked using keys or quests.',
    image: 'dungeons.png',
    imageAlt: 'Dungeons preview',
    video: 'https://youtu.be/1q22ucXm4Ao',
    tags: ['Java', 'Paper', 'SQL', 'MySQL', 'SQLite'],
  },
  {
    title: 'Cases',
    description:
      'A case system plugin with random rewards, Halloween-themed animation, flexible configuration and per-player case settings.',
    image: 'cases.png',
    imageAlt: 'Cases system preview',
    video: 'https://youtu.be/YABor-IRii4',
    tags: ['Kotlin', 'Paper', 'SQL', 'Redis', 'MySQL'],
  },
  {
    title: 'PvP Duels',
    description:
      'A flexible duel system with fully customizable team sizes from 1 vs 1 to N vs N. Supports different worlds, prepared maps and random locations with matchmaking, queues and customizable entry requirements.',
    image: 'pvp-duels.png',
    imageAlt: 'PvP duels preview',
    video: 'https://youtu.be/78XBflGc-WU',
    tags: ['Java', 'Paper', 'ProtocolLib'],
  },
  {
    title: 'Mystery Souls',
    description:
      'A soul system where each soul is linked to its owner and grants different abilities depending on its type.',
    image: 'mystery-souls.png',
    imageAlt: 'Mystery souls preview',
    video: 'https://youtu.be/WPCDsDz_0cA',
    tags: ['Java', 'Paper', 'Folia', 'ProtocolLib'],
  },
  {
    title: 'Proxy Captcha',
    description:
      'A proxy captcha plugin where players must break blocks marked with particles. Breaking the wrong block even once fails the verification.',
    image: 'proxy-captcha.png',
    imageAlt: 'Proxy captcha preview',
    video: 'https://youtu.be/UGljZ-GRHr8',
    tags: ['Java', 'Velocity', 'Netty', 'H2'],
  },
];
