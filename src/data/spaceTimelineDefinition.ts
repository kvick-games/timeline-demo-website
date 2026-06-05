import {
  buildTimelineArticleIndex,
  indexTimelineArticles,
  type CompanyRecord,
  type TimelineArticle,
  type TimelineDefinition,
  type TimelineEventTypeConfig,
  type TimelineFacetId,
  type TimelineTag,
} from '@kvick-games/timeline-library';

const spaceEventTypes = [
  {
    id: 'mission',
    kind: 'release',
    label: 'Mission',
    shortLabel: 'Mission',
    description: 'A spacecraft, probe, crew flight, or orbital infrastructure mission.',
  },
  {
    id: 'launch',
    kind: 'event',
    label: 'Launch',
    shortLabel: 'Launch',
    description: 'A major launch event or launch vehicle milestone.',
  },
  {
    id: 'landing',
    kind: 'event',
    label: 'Landing',
    shortLabel: 'Landing',
    description: 'A landing, recovery, or arrival milestone.',
  },
  {
    id: 'program',
    kind: 'event',
    label: 'Program',
    shortLabel: 'Program',
    description: 'A program start, station assembly milestone, or strategic transition.',
  },
] satisfies TimelineEventTypeConfig[];

const spaceFacets = [
  {
    id: 'orbital',
    classId: 'world-models',
    label: 'Orbital firsts',
    description: 'Satellites, orbital crew flights, stations, and space observatories.',
  },
  {
    id: 'human-spaceflight',
    classId: 'robotics',
    label: 'Human spaceflight',
    description: 'Crewed missions and human-rated spacecraft milestones.',
  },
  {
    id: 'lunar',
    classId: '3d-generation',
    label: 'Lunar exploration',
    description: 'Moon orbiters, landers, sample returns, and crewed lunar flights.',
  },
  {
    id: 'planetary',
    classId: 'image-generation',
    label: 'Planetary science',
    description: 'Deep-space science missions beyond Earth orbit.',
  },
  {
    id: 'mars',
    classId: 'vehicle-autonomy',
    label: 'Mars missions',
    description: 'Mars orbiters, landers, rovers, and sample preparation missions.',
  },
  {
    id: 'stations',
    classId: 'coding-harnesses',
    label: 'Space stations',
    description: 'Long-duration orbital stations and assembly milestones.',
  },
  {
    id: 'commercial',
    classId: 'open-source-llms',
    label: 'Commercial space',
    description: 'Commercial launch, cargo, crew, and reusable vehicle milestones.',
  },
  {
    id: 'firsts',
    classId: 'frontier-llms',
    label: 'Firsts',
    description: 'Milestones that opened a new operational capability.',
  },
  {
    id: 'sample-return',
    classId: 'events',
    label: 'Sample return',
    description: 'Missions that returned extraterrestrial material to Earth.',
  },
] satisfies Array<{classId: string; description: string; id: TimelineFacetId; label: string}>;

const spaceGroups = [
  {
    id: 'soviet-roscosmos',
    name: 'Soviet / Roscosmos',
    accent: '#d84a3d',
    logoMark: 'su',
    raceRank: 1,
    defaultClasses: ['events'],
    defaultPresets: ['orbital', 'human-spaceflight'],
    productLines: [
      {
        id: 'early-orbit',
        label: 'Sputnik, Luna, and Vostok',
        shortLabel: 'Sputnik/Vostok',
        classId: 'events',
        markerShape: 'circle',
        defaultPresets: ['orbital', 'firsts'],
        defaultTags: ['first'],
        releases: [
          {
            articleSlug: 'sputnik-1',
            name: 'Sputnik 1',
            date: '1957-10-04',
            eventType: 'launch',
            presets: ['orbital', 'firsts'],
            tags: ['first', 'landmark'],
          },
          {
            name: 'Luna 2',
            date: '1959-09-12',
            eventType: 'mission',
            presets: ['lunar', 'firsts'],
            tags: ['first'],
          },
          {
            name: 'Vostok 1',
            date: '1961-04-12',
            eventType: 'launch',
            presets: ['human-spaceflight', 'orbital', 'firsts'],
            tags: ['first', 'crew', 'landmark'],
          },
          {
            name: 'Voskhod 2 EVA',
            date: '1965-03-18',
            eventType: 'mission',
            presets: ['human-spaceflight', 'orbital', 'firsts'],
            tags: ['first', 'crew'],
          },
          {
            name: 'Luna 16',
            date: '1970-09-12',
            endDate: '1970-09-24',
            eventType: 'mission',
            presets: ['lunar', 'sample-return', 'firsts'],
            tags: ['sample-return', 'first'],
          },
        ],
      },
      {
        id: 'stations',
        label: 'Salyut and Mir stations',
        shortLabel: 'Stations',
        classId: 'coding-harnesses',
        markerShape: 'square',
        defaultPresets: ['stations', 'human-spaceflight'],
        releases: [
          {
            name: 'Salyut 1',
            date: '1971-04-19',
            eventType: 'launch',
            presets: ['stations', 'firsts'],
            tags: ['first'],
          },
          {
            name: 'Apollo-Soyuz Test Project',
            date: '1975-07-15',
            endDate: '1975-07-24',
            eventType: 'mission',
            presets: ['human-spaceflight', 'orbital'],
            tags: ['crew', 'international'],
          },
          {
            name: 'Mir core module',
            date: '1986-02-19',
            eventType: 'launch',
            presets: ['stations', 'human-spaceflight'],
            tags: ['crew'],
          },
        ],
      },
    ],
  },
  {
    id: 'nasa',
    name: 'NASA',
    accent: '#5aa6ff',
    logoMark: 'nasa',
    raceRank: 2,
    defaultClasses: ['frontier-llms'],
    defaultPresets: ['human-spaceflight', 'orbital'],
    productLines: [
      {
        id: 'mercury-gemini-apollo',
        label: 'Mercury, Gemini, and Apollo',
        shortLabel: 'Mercury/Apollo',
        classId: 'frontier-llms',
        markerShape: 'circle',
        defaultPresets: ['human-spaceflight', 'lunar'],
        defaultTags: ['crew'],
        releases: [
          {
            name: 'Explorer 1',
            date: '1958-01-31',
            eventType: 'launch',
            presets: ['orbital', 'firsts'],
            tags: ['first'],
          },
          {
            name: 'Mercury-Redstone 3',
            date: '1961-05-05',
            eventType: 'mission',
            presets: ['human-spaceflight', 'firsts'],
            tags: ['crew', 'first'],
          },
          {
            name: 'Gemini 4',
            date: '1965-06-03',
            endDate: '1965-06-07',
            eventType: 'mission',
            presets: ['human-spaceflight', 'orbital'],
            tags: ['crew'],
          },
          {
            name: 'Apollo 8',
            date: '1968-12-21',
            endDate: '1968-12-27',
            eventType: 'mission',
            presets: ['human-spaceflight', 'lunar', 'firsts'],
            tags: ['crew', 'first'],
          },
          {
            articleSlug: 'apollo-11',
            name: 'Apollo 11',
            date: '1969-07-16',
            endDate: '1969-07-24',
            eventType: 'landing',
            presets: ['human-spaceflight', 'lunar', 'firsts'],
            tags: ['crew', 'first', 'landmark'],
          },
          {
            name: 'Skylab',
            date: '1973-05-14',
            eventType: 'launch',
            presets: ['stations', 'human-spaceflight'],
            tags: ['crew'],
          },
        ],
      },
      {
        id: 'shuttle-station-science',
        label: 'Shuttle, station, and science',
        shortLabel: 'Shuttle/ISS',
        classId: 'coding-harnesses',
        markerShape: 'square',
        defaultPresets: ['orbital', 'stations'],
        releases: [
          {
            name: 'STS-1 Columbia',
            date: '1981-04-12',
            endDate: '1981-04-14',
            eventType: 'launch',
            presets: ['human-spaceflight', 'orbital', 'firsts'],
            tags: ['crew', 'first'],
          },
          {
            name: 'Hubble Space Telescope',
            date: '1990-04-24',
            eventType: 'launch',
            presets: ['orbital', 'planetary'],
            tags: ['science'],
          },
          {
            name: 'ISS Unity module',
            date: '1998-12-04',
            eventType: 'program',
            presets: ['stations', 'human-spaceflight'],
            tags: ['crew', 'international'],
          },
          {
            name: 'Curiosity landing',
            date: '2012-08-06',
            eventType: 'landing',
            presets: ['mars', 'planetary'],
            tags: ['science'],
          },
          {
            name: 'Perseverance landing',
            date: '2021-02-18',
            eventType: 'landing',
            presets: ['mars', 'planetary'],
            tags: ['science', 'sample-return'],
          },
          {
            articleSlug: 'artemis-i',
            name: 'Artemis I',
            date: '2022-11-16',
            endDate: '2022-12-11',
            eventType: 'mission',
            presets: ['lunar', 'human-spaceflight'],
            tags: ['lunar', 'landmark'],
          },
        ],
      },
    ],
  },
  {
    id: 'esa',
    name: 'European Space Agency',
    accent: '#52d2c9',
    logoMark: 'esa',
    raceRank: 4,
    defaultClasses: ['world-models'],
    defaultPresets: ['planetary'],
    productLines: [
      {
        id: 'ariane-science',
        label: 'Ariane and science missions',
        shortLabel: 'Ariane/Science',
        classId: 'world-models',
        markerShape: 'diamond',
        defaultPresets: ['planetary', 'orbital'],
        releases: [
          {
            name: 'Ariane 1',
            date: '1979-12-24',
            eventType: 'launch',
            presets: ['orbital', 'firsts'],
            tags: ['first'],
          },
          {
            name: 'Giotto',
            date: '1985-07-02',
            eventType: 'mission',
            presets: ['planetary'],
            tags: ['science'],
          },
          {
            name: 'Rosetta',
            date: '2004-03-02',
            endDate: '2016-09-30',
            eventType: 'mission',
            presets: ['planetary'],
            tags: ['science'],
          },
          {
            name: 'Columbus module',
            date: '2008-02-07',
            eventType: 'launch',
            presets: ['stations', 'human-spaceflight'],
            tags: ['international'],
          },
          {
            name: 'Philae comet landing',
            date: '2014-11-12',
            eventType: 'landing',
            presets: ['planetary', 'firsts'],
            tags: ['first', 'science'],
          },
          {
            name: 'JUICE',
            date: '2023-04-14',
            eventType: 'launch',
            presets: ['planetary'],
            tags: ['science'],
          },
        ],
      },
    ],
  },
  {
    id: 'cnsa',
    name: 'CNSA',
    accent: '#f3c64b',
    logoMark: 'cnsa',
    raceRank: 5,
    defaultClasses: ['vehicle-autonomy'],
    defaultPresets: ['lunar', 'mars'],
    productLines: [
      {
        id: 'shenzhou-tiangong',
        label: 'Shenzhou and Tiangong',
        shortLabel: 'Shenzhou/Tiangong',
        classId: 'robotics',
        markerShape: 'square',
        defaultPresets: ['human-spaceflight', 'stations'],
        releases: [
          {
            name: 'Shenzhou 5',
            date: '2003-10-15',
            eventType: 'launch',
            presets: ['human-spaceflight', 'firsts'],
            tags: ['crew', 'first'],
          },
          {
            name: 'Tiangong-1',
            date: '2011-09-29',
            eventType: 'launch',
            presets: ['stations', 'human-spaceflight'],
            tags: ['crew'],
          },
          {
            name: 'Tiangong core module',
            date: '2021-04-29',
            eventType: 'launch',
            presets: ['stations', 'human-spaceflight'],
            tags: ['crew'],
          },
        ],
      },
      {
        id: 'change-tianwen',
        label: "Chang'e and Tianwen",
        shortLabel: "Chang'e/Tianwen",
        classId: 'vehicle-autonomy',
        markerShape: 'circle',
        defaultPresets: ['lunar', 'mars', 'planetary'],
        releases: [
          {
            name: "Chang'e 3",
            date: '2013-12-14',
            eventType: 'landing',
            presets: ['lunar'],
            tags: ['science'],
          },
          {
            articleSlug: 'change-5',
            name: "Chang'e 5",
            date: '2020-11-23',
            endDate: '2020-12-16',
            eventType: 'mission',
            presets: ['lunar', 'sample-return'],
            tags: ['sample-return', 'landmark'],
          },
          {
            name: 'Tianwen-1',
            date: '2020-07-23',
            endDate: '2021-05-15',
            eventType: 'mission',
            presets: ['mars', 'planetary', 'firsts'],
            tags: ['first', 'science'],
          },
          {
            name: "Chang'e 6",
            date: '2024-05-03',
            endDate: '2024-06-25',
            eventType: 'mission',
            presets: ['lunar', 'sample-return', 'firsts'],
            tags: ['sample-return', 'first'],
          },
        ],
      },
    ],
  },
  {
    id: 'spacex',
    name: 'SpaceX',
    accent: '#f08a52',
    logoMark: 'spx',
    raceRank: 3,
    defaultClasses: ['open-source-llms'],
    defaultPresets: ['commercial'],
    productLines: [
      {
        id: 'falcon-dragon',
        label: 'Falcon and Dragon',
        shortLabel: 'Falcon/Dragon',
        classId: 'open-source-llms',
        markerShape: 'circle',
        defaultPresets: ['commercial', 'orbital'],
        defaultTags: ['commercial'],
        releases: [
          {
            name: 'Falcon 1 reaches orbit',
            date: '2008-09-28',
            eventType: 'launch',
            presets: ['commercial', 'orbital', 'firsts'],
            tags: ['commercial', 'first'],
          },
          {
            name: 'Dragon COTS 2',
            date: '2012-05-22',
            eventType: 'mission',
            presets: ['commercial', 'stations', 'firsts'],
            tags: ['commercial', 'first'],
          },
          {
            articleSlug: 'falcon-9-landing',
            name: 'Falcon 9 first landing',
            date: '2015-12-21',
            eventType: 'landing',
            presets: ['commercial', 'firsts'],
            tags: ['commercial', 'first', 'landmark'],
          },
          {
            name: 'Falcon Heavy demo',
            date: '2018-02-06',
            eventType: 'launch',
            presets: ['commercial', 'orbital'],
            tags: ['commercial'],
          },
          {
            articleSlug: 'crew-dragon-demo-2',
            name: 'Crew Dragon Demo-2',
            date: '2020-05-30',
            endDate: '2020-08-02',
            eventType: 'mission',
            presets: ['commercial', 'human-spaceflight', 'stations'],
            tags: ['commercial', 'crew', 'landmark'],
          },
        ],
      },
      {
        id: 'starship',
        label: 'Starship flight tests',
        shortLabel: 'Starship',
        classId: 'vehicle-autonomy',
        markerShape: 'diamond',
        defaultPresets: ['commercial', 'lunar'],
        defaultTags: ['commercial'],
        releases: [
          {
            name: 'Starship IFT-1',
            date: '2023-04-20',
            eventType: 'launch',
            presets: ['commercial'],
            tags: ['commercial'],
          },
          {
            name: 'Starship Flight 4',
            date: '2024-06-06',
            eventType: 'launch',
            presets: ['commercial'],
            tags: ['commercial'],
          },
        ],
      },
    ],
  },
] satisfies CompanyRecord[];

const spaceArticles = [
  {
    slug: 'sputnik-1',
    release: {
      companyId: 'soviet-roscosmos',
      productLineId: 'early-orbit',
      name: 'Sputnik 1',
      date: '1957-10-04',
    },
    logo: {
      modelLabel: 'Sputnik 1',
      modelMark: 's1',
    },
    eyebrow: 'Orbital first',
    title: 'Sputnik 1 opens the orbital age',
    dek: 'The first artificial satellite turned Earth orbit into an active operating domain.',
    summary: 'Sputnik 1 proved a satellite could be launched, tracked, and heard from orbit.',
    impact: 'The mission reshaped science policy, defense planning, education, and the pace of early spaceflight.',
    facts: [
      {label: 'Agency', value: 'Soviet space program'},
      {label: 'Domain', value: 'Earth orbit'},
      {label: 'Type', value: 'Satellite launch'},
    ],
    sections: [
      {
        heading: 'Why it mattered',
        body: [
          'Sputnik 1 was small, but it made spaceflight visible and immediate to the public.',
          'The mission established orbital tracking, launch cadence, and geopolitical urgency as central parts of space history.',
        ],
      },
    ],
    sources: [],
  },
  {
    slug: 'apollo-11',
    release: {
      companyId: 'nasa',
      productLineId: 'mercury-gemini-apollo',
      name: 'Apollo 11',
      date: '1969-07-16',
      endDate: '1969-07-24',
    },
    logo: {
      modelLabel: 'Apollo 11',
      modelMark: 'a11',
    },
    eyebrow: 'Crewed lunar landing',
    title: 'Apollo 11 lands humans on the Moon',
    dek: 'Apollo 11 connected launch, lunar orbit, powered descent, EVA, ascent, rendezvous, and Earth return into one mission.',
    summary: 'The mission remains the clearest benchmark for crewed deep-space operations.',
    impact: 'Apollo 11 turned the Moon from a target into a place humans had worked, sampled, and returned from.',
    facts: [
      {label: 'Agency', value: 'NASA'},
      {label: 'Crew', value: 'Armstrong, Aldrin, Collins'},
      {label: 'Duration', value: '8 days'},
    ],
    sections: [
      {
        heading: 'Mission arc',
        body: [
          'Apollo 11 launched on Saturn V, entered lunar orbit, landed the Eagle lunar module, and returned samples and crew safely to Earth.',
          'The timeline treats the full flight as a dated range because the launch, landing, EVA, ascent, and splashdown all matter.',
        ],
      },
    ],
    sources: [],
  },
  {
    slug: 'falcon-9-landing',
    release: {
      companyId: 'spacex',
      productLineId: 'falcon-dragon',
      name: 'Falcon 9 first landing',
      date: '2015-12-21',
    },
    logo: {
      modelLabel: 'Falcon 9',
      modelMark: 'f9',
    },
    eyebrow: 'Reusable launch milestone',
    title: 'Falcon 9 returns from orbit-class flight',
    dek: 'The first successful Falcon 9 first-stage landing showed that orbital-class booster recovery could be operational.',
    summary: 'It moved reusable launch vehicles from demonstration ambition toward repeated service.',
    impact: 'The landing changed expectations around launch economics, cadence, and vehicle design.',
    facts: [
      {label: 'Organization', value: 'SpaceX'},
      {label: 'Vehicle', value: 'Falcon 9'},
      {label: 'Milestone', value: 'First-stage landing'},
    ],
    sections: [
      {
        heading: 'Operational shift',
        body: [
          'The landing followed an orbital launch profile and ended with the booster upright at Landing Zone 1.',
          'Later reuse was not guaranteed by this single flight, but the event made recovery a credible path for commercial launch.',
        ],
      },
    ],
    sources: [],
  },
  {
    slug: 'crew-dragon-demo-2',
    release: {
      companyId: 'spacex',
      productLineId: 'falcon-dragon',
      name: 'Crew Dragon Demo-2',
      date: '2020-05-30',
      endDate: '2020-08-02',
    },
    logo: {
      modelLabel: 'Demo-2',
      modelMark: 'd2',
    },
    eyebrow: 'Commercial crew',
    title: 'Crew Dragon Demo-2 restores US orbital crew launch',
    dek: 'Demo-2 carried astronauts to the International Space Station on a commercially developed crew vehicle.',
    summary: 'The mission validated crew transport operations under NASA Commercial Crew.',
    impact: 'It changed station logistics and made commercial crew transport part of routine orbital operations.',
    facts: [
      {label: 'Organizations', value: 'NASA and SpaceX'},
      {label: 'Destination', value: 'International Space Station'},
      {label: 'Vehicle', value: 'Crew Dragon'},
    ],
    sections: [
      {
        heading: 'Program signal',
        body: [
          'Demo-2 joined launch, rendezvous, docking, station operations, reentry, and splashdown into one end-to-end crew validation flight.',
          'The mission sits in both commercial space and human spaceflight filters in the demo timeline.',
        ],
      },
    ],
    sources: [],
  },
  {
    slug: 'artemis-i',
    release: {
      companyId: 'nasa',
      productLineId: 'shuttle-station-science',
      name: 'Artemis I',
      date: '2022-11-16',
      endDate: '2022-12-11',
    },
    logo: {
      modelLabel: 'Artemis I',
      modelMark: 'ar1',
    },
    eyebrow: 'Lunar systems test',
    title: 'Artemis I tests SLS and Orion around the Moon',
    dek: 'The uncrewed mission sent Orion beyond the Moon and back to validate the core stack for later crewed Artemis flights.',
    summary: 'Artemis I put a new lunar crew architecture through a full deep-space shakedown.',
    impact: 'The flight marked the first integrated Artemis step from development hardware toward repeatable lunar missions.',
    facts: [
      {label: 'Agency', value: 'NASA'},
      {label: 'Vehicle', value: 'SLS and Orion'},
      {label: 'Domain', value: 'Lunar orbit and Earth return'},
    ],
    sections: [
      {
        heading: 'Timeline role',
        body: [
          'The mission is represented as a range because its value came from the full outbound, lunar, and return sequence.',
          'It also shows that the same library can mix historic dates with recent program milestones.',
        ],
      },
    ],
    sources: [],
  },
  {
    slug: 'change-5',
    release: {
      companyId: 'cnsa',
      productLineId: 'change-tianwen',
      name: "Chang'e 5",
      date: '2020-11-23',
      endDate: '2020-12-16',
    },
    logo: {
      modelLabel: "Chang'e 5",
      modelMark: 'ce5',
    },
    eyebrow: 'Lunar sample return',
    title: "Chang'e 5 returns lunar samples",
    dek: 'The mission collected and returned lunar material through a robotic sequence of landing, ascent, rendezvous, and Earth reentry.',
    summary: "Chang'e 5 made modern lunar sample return an active capability again.",
    impact: 'It demonstrated a complex robotic chain that matters for future lunar science and sample logistics.',
    facts: [
      {label: 'Agency', value: 'CNSA'},
      {label: 'Domain', value: 'Lunar surface'},
      {label: 'Type', value: 'Sample return'},
    ],
    sections: [
      {
        heading: 'Robotic sequence',
        body: [
          'The mission combined landing, drilling and scooping, ascent from the Moon, orbital rendezvous, and sample return.',
          'That makes it useful demo data for multi-day item ranges and attribute filters.',
        ],
      },
    ],
    sources: [],
  },
] satisfies TimelineArticle[];

const eventTypesById = Object.fromEntries(spaceEventTypes.map((eventType) => [eventType.id, eventType]));
const articlesBySlug = indexTimelineArticles(spaceArticles);
const articleIndexEntries = buildTimelineArticleIndex({
  articlesBySlug,
  eventTypesById,
  fallbackEventTypeId: 'mission',
  groups: spaceGroups,
});

export const spaceTimelineDefinition = {
  articleIndexBySlug: Object.fromEntries(articleIndexEntries.map((entry) => [entry.slug, entry])),
  attributeFilterIds: ['firsts', 'sample-return'],
  contentTypeOptions: [
    {
      id: 'all',
      label: 'All',
      description: 'Show missions and dated milestones in the selected exploration domains.',
    },
    {
      id: 'events',
      label: 'Events',
      description: 'Show launches, landings, and program milestones only.',
    },
    {
      id: 'releases',
      label: 'Missions',
      description: 'Show spacecraft and mission records only.',
    },
  ],
  defaultClassId: 'events',
  defaultDisplayLimit: 5,
  defaultEventTypeId: 'mission',
  defaultFilterState: {
    attributeIds: [],
    companyIds: [],
    contentType: 'all',
    domainIds: ['human-spaceflight'],
  },
  defaultSortMode: 'significance',
  displayLimits: [5, 10, 20, 'all'],
  eventTypes: spaceEventTypes,
  facets: spaceFacets,
  filterGroups: [
    {
      label: 'Flight domains',
      domainIds: ['orbital', 'human-spaceflight', 'stations'],
    },
    {
      label: 'Destinations',
      domainIds: ['lunar', 'mars', 'planetary'],
    },
    {
      label: 'Industry',
      domainIds: ['commercial'],
    },
  ],
  groups: spaceGroups,
  logoAssetPaths: {},
  routeItemPathPrefix: 'missions',
  scoring: {
    getEventTypeSignificanceBonus(eventTypeId: string) {
      switch (eventTypeId) {
        case 'landing':
          return 6;
        case 'launch':
          return 4;
        case 'mission':
          return 3;
        case 'program':
          return 2;
        default:
          return 0;
      }
    },
    getFacetSignificanceBase(facetId: string) {
      switch (facetId) {
        case 'human-spaceflight':
          return 84;
        case 'firsts':
          return 82;
        case 'lunar':
          return 78;
        case 'sample-return':
          return 76;
        case 'stations':
          return 70;
        case 'mars':
          return 68;
        case 'commercial':
          return 66;
        case 'planetary':
          return 62;
        case 'orbital':
          return 60;
        default:
          return 50;
      }
    },
    getGroupRankBonus(group) {
      return Math.max(0, 7 - (group.raceRank ?? 8));
    },
    getTagSignificanceBonus(tags: TimelineTag[]) {
      return (
        (tags.includes('landmark') ? 10 : 0) +
        (tags.includes('first') ? 8 : 0) +
        (tags.includes('crew') ? 5 : 0) +
        (tags.includes('sample-return') ? 4 : 0)
      );
    },
  },
  sortOptions: [
    {id: 'significance', label: 'Historic weight'},
    {id: 'latest', label: 'Latest mission'},
    {id: 'alphabetical', label: 'A-Z'},
  ],
  startDate: '1957-01-01',
  wideLogoMarks: [],
  copy: {
    allRelevantLabel: 'All relevant',
    articleBackLabel: 'Timeline',
    clearFiltersLabel: 'Clear',
    clearFiltersTitle: 'Clear filters',
    companyFilterEmpty: 'Select a domain to show organization filters.',
    companyFiltersHeading: 'Organizations',
    compositeBoardDescription: (label: string) =>
      `${label} puts selected mission lanes onto one shared timeline for full-field comparison.`,
    compositeBoardDescriptionMobile: (label: string) =>
      `${label} shows selected mission lanes together. Use zoom when the field gets dense.`,
    contentTypeHeading: 'Content type',
    defaultBoardDescription:
      'Explore major spaceflight milestones across crewed flight, lunar exploration, planetary science, stations, commercial launch, and the organizations that built them.',
    displayedRowsHeading: 'Displayed rows',
    emptyBoardDescription:
      'Add dated missions tagged to the selected lanes and the same timeline, summary cards, and recency markers will render here.',
    emptyBoardDetail: 'Turn on one or more exploration domains to compose the timeline.',
    emptyBoardLabel: 'No filters selected',
    emptyDataDetail:
      'The page has no organization data to render. Add at least one group with mission lanes and dated items before rendering the timeline.',
    emptyDataTitle: 'Timeline data is missing',
    filterPanelLabel: 'Filters',
    groupPluralLabel: 'organizations',
    latestDesktopLabel: 'Latest organization on the board',
    latestMobileLabel: 'Latest',
    latestUnavailable: 'n/a',
    primaryHeading: 'Mapping major spaceflight history across time',
    recencyHeading: 'Organization recency',
    resetCameraLabel: 'Reset camera',
    resetFiltersLabel: 'Reset',
    resetFiltersTitle: 'Reset filters and sort',
    routeMissingDetail: 'No mission entry exists for {slug}.',
    routeMissingTitle: 'Mission not found',
    selectAllLabel: 'All',
    selectAllTitle: 'Select all domain filters',
    showHiddenLabel: 'Show hidden organizations',
    significanceLabel: 'Historic weight',
    singleBoardDescription: (label: string) =>
      `${label} is shown on the same absolute timeline, so newer programs can be scanned without flattening every organization into separate rows.`,
    singleBoardDescriptionMobile: (label: string) =>
      `${label} is isolated into its own board, keeping the mission field readable on mobile.`,
    sortHeading: 'Sorting settings',
    statusEyebrow: 'Timeline status',
    timezoneLabel: 'All dates rendered in UTC',
    timelineGridHideLabel: 'Hide timeline grid',
    timelineGridShowLabel: 'Show timeline grid',
    timelineInteractionNoteDesktop:
      'Drag the field to pan the board like a canvas. Wheel or use the zoom rail to move the camera in and out.',
    timelineInteractionNoteMobile: 'Drag to pan the board. Pinch or use the zoom rail to move the camera.',
    timelineNotesHeading: 'Reading notes',
    timelineStatusDataErrorDetail: (invalidEntries: string[]) =>
      `Some missions could not be parsed as UTC dates: ${invalidEntries.join(', ')}`,
    timelineStatusDataErrorTitle: 'Timeline data needs cleanup',
    todayLabel: 'Today',
  },
} satisfies TimelineDefinition;
