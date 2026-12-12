// Copy. Portraits come from portraits/<sheet>.webp: public looks on the top row, reveals below.
export const creators = [
  {
    id: 'drift', name: 'Big Drift', handle: 'bigdrift', kind: 'Snowmen',
    city: 'Oslo', lat: 59.91, lon: 10.75, temp: -4, mass: 84, override: null,
    sheet: 'men-a', column: 0, likes: 2841, ago: '2h',
    bio: 'Oslo’s heaviest lifter. Branch day every morning, scarf optional by noon.',
    art: 'Snowman with sculpted snow abs, an orange scarf and flexed branch arms',
    teaser: 'Branch day', caption: 'Two sets of log curls and the scarf barely survived.',
    locked: 'The stocking stuffer', reveal: 'Scarf off. Branches out. The carrot came gift-wrapped.'
  },
  {
    id: 'frostina', name: 'Frostina', handle: 'frostina', kind: 'Snowwomen',
    city: 'Geneva', lat: 46.20, lon: 6.14, temp: 1, mass: 42, override: null,
    sheet: 'women-a', column: 0, likes: 1932, ago: '5h',
    bio: 'Chalet girl. Earmuffs on, standards high. Posting until the thaw takes me.',
    art: 'Snowwoman with lavender earmuffs and purple sunglasses outside a snowy chalet',
    teaser: 'Chalet fit check', caption: 'One degree above freezing and I still look like this.',
    locked: 'The earmuff reveal', reveal: 'Lavender earmuffs off. Pinecone earrings on.'
  },
  {
    id: 'birch', name: 'Birch Vice', handle: 'birchvice', kind: 'Snowmen',
    city: 'Berlin', lat: 52.52, lon: 13.40, temp: 0, mass: 54, override: null,
    sheet: 'men-a', column: 2, mirrorPortrait: true, afterDark: true, likes: 3377, ago: '1h',
    bio: 'Berlin nights, black ice dress code. The bouncer checks your carrot at the door.',
    art: 'Snowman in goggles and a black buckled coat trimmed with evergreen sprigs and bells',
    teaser: 'Dress code: black ice', caption: 'Leave your skis at the door. Keep the jingle bells on.',
    locked: 'The naughty list', reveal: 'Coat checked. Jingle-bell harness on. Two stockings swinging from a candy cane.'
  },
  {
    id: 'rime', name: 'Madame Rime', handle: 'madamerime', kind: 'Snowwomen',
    city: 'Montréal', lat: 45.50, lon: -73.57, temp: -7, mass: 91, override: null,
    sheet: 'women-a', column: 1, afterDark: true, likes: 3108, ago: '4h',
    bio: 'House rules apply. Boots off, stockings up, and nobody touches the crop.',
    art: 'Snowwoman in a red-trimmed black cape holding a candy-striped crop beside a gift box of carrots',
    teaser: 'Madame’s house rules', caption: 'Wipe your boots. Stockings hang from the crop this year.',
    locked: 'The midnight fitting', reveal: 'Cape off. Red harness on. The candy-striped crop came with two tiny stockings.'
  },
  {
    id: 'coco', name: 'Coco Flurry', handle: 'cocoflurry', kind: 'Snowwomen',
    city: 'Dubai', lat: 25.20, lon: 55.27, temp: 26, mass: 0, override: null,
    sheet: 'night-at-the-lodge', column: 0, likes: 4011, ago: '3d',
    bio: 'Moved to Dubai for the vibes. In hindsight, a choice.',
    art: 'Snowwoman with copper glasses and a faux-fur bolero at an indoor ski lodge',
    teaser: 'Indoor snow only', caption: 'The moment I step through those doors, it’s over.',
    locked: 'Bolero by the door', reveal: 'The bolero can wait here. The copper shades are coming with me.'
  },
  {
    id: 'slush', name: 'Slush Daddy', handle: 'slushdaddy', kind: 'Snowmen',
    city: 'Zürich', lat: 47.38, lon: 8.54, temp: -1, mass: 69, override: null,
    sheet: 'men-a', column: 1, mirrorPortrait: true, likes: 2210, ago: '9h',
    bio: 'Après-ski royalty. Goggle collector. The vest stays open until the lift closes.',
    art: 'Snowman with sculpted snow abs, blue ski goggles and thick branch arms',
    teaser: 'Goggles after dark', caption: 'The vest stays open until the lift closes.',
    locked: 'What’s under the ski bib?', reveal: 'Vest off, goggles on, and one outrageously large carrot tied up with a bow.'
  },
  {
    id: 'holly', name: 'Holly Hush', handle: 'hollyhush', kind: 'Snowwomen',
    city: 'Edinburgh', lat: 55.95, lon: -3.19, temp: 2, mass: 36, override: null,
    sheet: 'women-a', column: 2, likes: 1564, ago: '6h',
    bio: 'Evergreen enthusiast. Will accessorize with whatever the tree is wearing.',
    art: 'Snowwoman in a green bonnet and fringed winter shawl beside snowy evergreens',
    teaser: 'Evergreen evening', caption: 'I said one ornament. The tree said accessorize.',
    locked: 'Under the fringe', reveal: 'I lost the shawl and took two ornaments as earrings.'
  },
  {
    id: 'aspen', name: 'Aspen Flex', handle: 'aspenflex', kind: 'Snowmen',
    city: 'Aspen', lat: 39.19, lon: -106.82, temp: -8, mass: 96, override: null,
    sheet: 'men-a', column: 3, likes: 2675, ago: '7h',
    bio: 'First chair, every chair. Golden hour is a personality.',
    art: 'Snowman in a gold knit cap and cream ski parka in an aspen grove',
    teaser: 'First chair, best light', caption: 'The jacket is for the lift. The branches are for the camera.',
    locked: 'Parka off', reveal: 'The lifts are still running and the branches are warmed up.'
  },
  {
    id: 'ivy', name: 'Ivy Glacier', handle: 'ivyglacier', kind: 'Snowwomen',
    city: 'Tromsø', lat: 69.65, lon: 18.96, temp: -6, mass: 88, override: null,
    sheet: 'women-a', column: 3, likes: 2489, ago: '11h',
    bio: 'Arctic born. The northern lights are my ring light.',
    art: 'Snowwoman in sapphire winter layers under the northern lights',
    teaser: 'Meet me by the lake', caption: 'The aurora showed up before my ride did.',
    locked: 'Hood down', reveal: 'Sapphire hood down. Crystal earrings out where the aurora can see them.'
  },
  {
    id: 'coal', name: 'Coal Cassidy', handle: 'coalcassidy', kind: 'Snowmen',
    city: 'Jackson', lat: 43.48, lon: -110.76, temp: -3, mass: 77, override: null,
    sheet: 'winter-royalty', column: 0, likes: 1847, ago: '1d',
    bio: 'Ranch hand, part-time outlaw. The hat never comes off.',
    art: 'Snowman in a black cowboy hat and a burgundy poncho at a snowy ranch',
    teaser: 'High noon, low temperature', caption: 'The last one to the cabin shovels the porch.',
    locked: 'Poncho at the post', reveal: 'I left the poncho on the hitching post. The hat stays.'
  },
  {
    id: 'powder', name: 'Powder Princess', handle: 'powderprincess', kind: 'Snowwomen',
    city: 'Reykjavík', lat: 64.15, lon: -21.94, temp: -2, mass: 73, override: null,
    sheet: 'winter-royalty', column: 1, likes: 2950, ago: '8h',
    bio: 'Ice castle resident. Accepting curtsies and well-packed snowballs.',
    art: 'Snowwoman with flowing white curls, a silver crown and a mint cape over a jeweled teal bodice at an ice castle',
    teaser: 'An audience with royalty', caption: 'I accept curtsies and well-packed snowballs.',
    locked: 'Royal cloak drop', reveal: 'The cape goes. The crown stays. Court is in session.'
  },
  {
    id: 'neve', name: 'Neve Noir', handle: 'nevenoir', kind: 'Snowmen',
    city: 'Chamonix', lat: 45.92, lon: 6.87, temp: -3, mass: 79, override: null,
    sheet: 'night-at-the-lodge', column: 1, mirrorPortrait: true, likes: 1722, ago: '12h',
    bio: 'Window tables only. I like to watch the snow fall on everyone else.',
    art: 'Snowman with coal stubble in a black beret and houndstooth scarf at a nighttime chalet',
    teaser: 'The late sitting', caption: 'A table by the window, please. I like to watch the snow.',
    locked: 'Beret at an angle', reveal: 'I lost the oversized scarf. The beret is officially off-center.'
  },
  {
    id: 'jack', name: 'Jack Frostbite', handle: 'jackfrostbite', kind: 'Snowmen',
    city: 'Sapporo', lat: 43.06, lon: 141.35, temp: -5, mass: 86, override: null,
    sheet: 'winter-royalty', column: 2, likes: 2134, ago: '2d',
    bio: 'Ski patrol by day. Off the mountain by six.',
    art: 'Snowman in a red ski patrol jacket at a mountain station',
    teaser: 'Last patrol', caption: 'Everyone off the mountain by six. I’ve got plans.',
    locked: 'Off duty', reveal: 'The patrol jacket is off. Whoever left the red wristband can come get it.'
  },
  {
    id: 'lumi', name: 'Lumi Lush', handle: 'lumilush', kind: 'Snowwomen',
    city: 'Helsinki', lat: 60.17, lon: 24.94, temp: -4, mass: 83, override: null,
    sheet: 'night-at-the-lodge', column: 2, likes: 2398, ago: '10h',
    bio: 'Arcade champion of the lodge. Initials: ICE.',
    art: 'Snowwoman in a pink fuzzy shrug and cyan visor outside a neon arcade',
    teaser: 'High score at the lodge', caption: 'They said three initials only. I put ICE.',
    locked: 'After the last token', reveal: 'The pink shrug is off. The cyan visor is part of the high-score look.'
  }
];

export const mediaPosts = [
  { creator: 'drift', type: 'video', src: 'assets/video/lakeshore.mp4', poster: 'assets/img/lakeshore.jpg', text: 'Cooling down by the lake after branch day.' },
  { creator: 'frostina', type: 'animation', src: 'assets/anim/snowball.json', text: 'One more snowball before the chalet closes.' }
];
