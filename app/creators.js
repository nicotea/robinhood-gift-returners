const creators = [
  {
    id: 'drift', name: 'Big Drift', handle: 'bigdrift', kind: 'Snowmen',
    city: 'Oslo', temp: -4, mass: 84, sheet: 'men-a', column: 0,
    art: 'Snowman with sculpted snow abs, an orange scarf and flexed branch arms',
    teaser: 'Branch day', caption: 'Two sets of log curls and the scarf barely survived.',
    locked: 'The stocking stuffer', reveal: 'Scarf off. Branches out. The carrot came gift-wrapped.'
  },
  {
    id: 'frostina', name: 'Frostina', handle: 'frostina', kind: 'Snowwomen',
    city: 'Geneva', temp: 1, mass: 42, sheet: 'women-a', column: 0,
    art: 'Snowwoman with lavender earmuffs and purple sunglasses outside a snowy chalet',
    teaser: 'Chalet fit check', caption: 'One degree above freezing and I still look like this.',
    locked: 'The earmuff reveal', reveal: 'Lavender earmuffs off. Pinecone earrings on.'
  },
  {
    id: 'birch', name: 'Birch Vice', handle: 'birchvice', kind: 'Snowmen',
    city: 'Berlin', temp: 0, mass: 54, sheet: 'men-a', column: 2, afterDark: true,
    art: 'Snowman in goggles and a black buckled coat trimmed with evergreen sprigs and bells',
    teaser: 'Dress code: black ice', caption: 'Leave your skis at the door. Keep the jingle bells on.',
    locked: 'The naughty list', reveal: 'Coat checked. Jingle-bell harness on. Two stockings swinging from a candy cane.'
  },
  {
    id: 'rime', name: 'Madame Rime', handle: 'madamerime', kind: 'Snowwomen',
    city: 'Montréal', temp: -7, mass: 91, sheet: 'women-a', column: 1, afterDark: true,
    art: 'Snowwoman in a red-trimmed black cape holding a candy-striped crop beside a gift box of carrots',
    teaser: 'Madame’s house rules', caption: 'Wipe your boots. Stockings hang from the crop this year.',
    locked: 'The midnight fitting', reveal: 'Cape off. Red harness on. The candy-striped crop came with two tiny stockings.'
  },
  {
    id: 'slush', name: 'Slush Daddy', handle: 'slushdaddy', kind: 'Snowmen',
    city: 'Zürich', temp: -1, mass: 69, sheet: 'men-a', column: 1,
    art: 'Snowman with sculpted snow abs, blue ski goggles and thick branch arms',
    teaser: 'Goggles after dark', caption: 'The vest stays open until the lift closes.',
    locked: 'What’s under the ski bib?', reveal: 'Vest off, goggles on, and one outrageously large carrot tied up with a bow.'
  },
  {
    id: 'holly', name: 'Holly Hush', handle: 'hollyhush', kind: 'Snowwomen',
    city: 'Edinburgh', temp: 2, mass: 36, sheet: 'women-a', column: 2,
    art: 'Snowwoman in a green bonnet and fringed winter shawl beside snowy evergreens',
    teaser: 'Evergreen evening', caption: 'I said one ornament. The tree said accessorize.',
    locked: 'Under the fringe', reveal: 'I lost the shawl and took two ornaments as earrings.'
  },
  {
    id: 'aspen', name: 'Aspen Flex', handle: 'aspenflex', kind: 'Snowmen',
    city: 'Aspen', temp: -8, mass: 96, sheet: 'men-a', column: 3,
    art: 'Snowman in a gold knit cap and cream ski parka in an aspen grove',
    teaser: 'First chair, best light', caption: 'The jacket is for the lift. The branches are for the camera.',
    locked: 'Parka off', reveal: 'The lifts are still running and the branches are warmed up.'
  },
  {
    id: 'ivy', name: 'Ivy Glacier', handle: 'ivyglacier', kind: 'Snowwomen',
    city: 'Tromsø', temp: -6, mass: 88, sheet: 'women-a', column: 3,
    art: 'Snowwoman in sapphire winter layers under the northern lights',
    teaser: 'Meet me by the lake', caption: 'The aurora showed up before my ride did.',
    locked: 'Hood down', reveal: 'Sapphire hood down. Crystal earrings out where the aurora can see them.'
  },
  {
    id: 'coal', name: 'Coal Cassidy', handle: 'coalcassidy', kind: 'Snowmen',
    city: 'Jackson', temp: -3, mass: 77, sheet: 'winter-royalty', column: 0,
    art: 'Snowman in a black cowboy hat and a burgundy poncho at a snowy ranch',
    teaser: 'High noon, low temperature', caption: 'The last one to the cabin shovels the porch.',
    locked: 'Poncho at the post', reveal: 'I left the poncho on the hitching post. The hat stays.'
  },
  {
    id: 'coco', name: 'Coco Flurry', handle: 'cocoflurry', kind: 'Snowwomen',
    city: 'Dubai', temp: 26, mass: 9, sheet: 'night-at-the-lodge', column: 0,
    art: 'Snowwoman with copper glasses and a faux-fur bolero at an indoor ski lodge',
    teaser: 'Indoor snow only', caption: 'The moment I step through those doors, it’s over.',
    locked: 'Bolero by the door', reveal: 'The bolero can wait here. The copper shades are coming with me.'
  },
  {
    id: 'powder', name: 'Powder Princess', handle: 'powderprincess', kind: 'Snowwomen',
    city: 'Reykjavík', temp: -2, mass: 73, sheet: 'winter-royalty', column: 1,
    art: 'Snowwoman with flowing white curls, a silver crown and a mint cape over a jeweled teal bodice at an ice castle',
    teaser: 'An audience with royalty', caption: 'I accept curtsies and well-packed snowballs.',
    locked: 'Royal cloak drop', reveal: 'The cape goes. The crown stays. Court is in session.'
  },
  {
    id: 'neve', name: 'Neve Noir', handle: 'nevenoir', kind: 'Snowmen',
    city: 'Chamonix', temp: -3, mass: 79, sheet: 'night-at-the-lodge', column: 1,
    art: 'Snowman with coal stubble in a black beret and houndstooth scarf at a nighttime chalet',
    teaser: 'The late sitting', caption: 'A table by the window, please. I like to watch the snow.',
    locked: 'Beret at an angle', reveal: 'I lost the oversized scarf. The beret is officially off-center.'
  },
  {
    id: 'jack', name: 'Jack Frostbite', handle: 'jackfrostbite', kind: 'Snowmen',
    city: 'Sapporo', temp: -5, mass: 86, sheet: 'winter-royalty', column: 2,
    art: 'Snowman in a red ski patrol jacket at a mountain station',
    teaser: 'Last patrol', caption: 'Everyone off the mountain by six. I’ve got plans.',
    locked: 'Off duty', reveal: 'The patrol jacket is off. Whoever left the red wristband can come get it.'
  },
  {
    id: 'lumi', name: 'Lumi Lush', handle: 'lumilush', kind: 'Snowwomen',
    city: 'Helsinki', temp: -4, mass: 83, sheet: 'night-at-the-lodge', column: 2,
    art: 'Snowwoman in a pink fuzzy shrug and cyan visor outside a neon arcade',
    teaser: 'High score at the lodge', caption: 'They said three initials only. I put ICE.',
    locked: 'After the last token', reveal: 'The pink shrug is off. The cyan visor is part of the high-score look.'
  }
];
