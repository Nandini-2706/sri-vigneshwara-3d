export type SampleCategory =
  | 'All'
  | 'Devotional & Wall Art'
  | 'Human Dolls & Keychains'
  | 'Decor & Organizers'
  | 'Toys & Gifts';

export interface SampleItem {
  id: string;
  title: string;
  category: Exclude<SampleCategory, 'All'>;
  image: string;
  imagePosition?: 'center' | 'top';
  tagline: string;
  description: string;
  previewType: string;
  highlights: string[];
}

export interface ExtraCreationIdea {
  title: string;
  category: string;
  description: string;
}

export const SAMPLE_ITEMS: SampleItem[] = [
  {
    id: 'adiyogi-shiva-trishul',
    title: 'Adiyogi / Lord Shiva 3D Bust with Trishul',
    category: 'Devotional & Wall Art',
    image: './images/adiyogi-shiva-trishul.jpg',
    imagePosition: 'top',
    tagline: 'Matte black Adiyogi bust with golden trident & crescent moon',
    description:
      'Serene matte-black 3D-printed Adiyogi sculpture paired with a metallic golden Trishul, damaru, crescent moon, and cobra accents on a circular display pedestal.',
    previewType: '2D Concept Picture + 3D Bust Preview',
    highlights: ['Golden Trishul & crescent', 'Smooth matte charcoal finish', 'Pooja & studio centerpiece'],
  },
  {
    id: 'lord-krishna-wall-mount',
    title: 'Lord Krishna 3D Wall Mount',
    category: 'Devotional & Wall Art',
    image: './images/krishna-wall-frame.jpg',
    imagePosition: 'top',
    tagline: 'Framed 3D relief with peacock feather & golden flute',
    description:
      'Finely sculpted 3D Lord Krishna relief framed in a detailed matte black border with saffron drape, pearl ornaments, and golden flute — crafted to elevate pooja rooms and living spaces.',
    previewType: '2D Picture Proof + 3D Wall Relief Preview',
    highlights: ['Carved frame finish', 'Detailed jewelry & flute', 'Custom frame sizes'],
  },
  {
    id: 'krishna-led-wall-lamp',
    title: 'Backlit Krishna Wall Lamp Mount',
    category: 'Devotional & Wall Art',
    image: './images/krishna-led-wall.jpg',
    imagePosition: 'center',
    tagline: 'Circular matte silhouette with warm golden LED halo',
    description:
      'Modern minimalist circular wall mount featuring Lord Krishna playing the flute against a softly illuminated warm-gold textured halo — ideal for bedrooms, hallways, and gifts.',
    previewType: '2D Silhouette Layout + 3D Mount Preview',
    highlights: ['Warm LED backlighting', 'Sleek matte black ring', 'Ready to wall-mount'],
  },
  {
    id: 'radha-krishna-led',
    title: 'Backlit Radha Krishna Wall Art',
    category: 'Devotional & Wall Art',
    image: './images/radha-krishna-led.jpg',
    imagePosition: 'center',
    tagline: 'Glowing circular cutout wall piece',
    description:
      'Precision-cut Radha Krishna circular wall art with soft ambient backlighting that highlights every drape, flute, and peacock-feather detail in gentle warm light.',
    previewType: '2D Cutout Proof + 3D Frame Preview',
    highlights: ['Warm ambient glow', 'Intricate silhouette cutout', 'Custom diameter sizes'],
  },
  {
    id: 'radha-krishna-staircase',
    title: 'Radha Krishna Staircase 3D Wall Decor',
    category: 'Devotional & Wall Art',
    image: './images/radha-krishna-staircase.jpg',
    imagePosition: 'center',
    tagline: '3D floating steps with door lamp & miniature idols',
    description:
      'Charming 3D wall diorama showing young Radha and Krishna on floating golden-railed steps with a glowing lantern doorway and miniature potted plants.',
    previewType: '2D Concept Picture + 3D Diorama Preview',
    highlights: ['3D floating staircase', 'Warm lantern detail', 'Hand-finished figures'],
  },
  {
    id: 'radha-krishna-wall-collection',
    title: 'Radha Krishna Floating Shelf & Wall Sets',
    category: 'Devotional & Wall Art',
    image: './images/radha-krishna-wall-collection.jpg',
    imagePosition: 'center',
    tagline: 'Wall-mounted shelf & staircase combos',
    description:
      'Custom 3D devotional wall-mount sets combining seated flute-playing Krishna, Radha, calf figurines, wooden-style door accents, and illuminated wall brackets.',
    previewType: '2D Layout + 3D Wall Set Preview',
    highlights: ['Multiple wall themes', 'Custom character poses', 'Lightweight wall mounting'],
  },
  {
    id: 'hanuman-meditating-idol',
    title: 'Meditating Lord Hanuman 3D Idol',
    category: 'Devotional & Wall Art',
    image: './images/hanuman-meditating-idol.jpg',
    imagePosition: 'top',
    tagline: 'Detailed matte black meditative Hanuman with gada',
    description:
      'Intricately sculpted 3D Lord Hanuman idol seated in calm meditation with rudraksha-style garlands, sacred tilak, and carved mace resting beside a textured base.',
    previewType: '2D Sculpt Preview + 3D Print',
    highlights: ['Fine anatomical carving', 'Carved base & gada', 'Altar & home temple size'],
  },
  {
    id: 'hanuman-car-dashboard',
    title: 'Car Dashboard Hanuman 3D Idol',
    category: 'Devotional & Wall Art',
    image: './images/hanuman-car-dashboard.jpg',
    imagePosition: 'top',
    tagline: 'Compact dashboard edition with open scriptures',
    description:
      'Compact matte-black Hanuman 3D idol with flowing tail halo and open holy book in front — proportioned cleanly to sit securely on car dashboards and study desks.',
    previewType: '2D Size Check + 3D Mini Preview',
    highlights: ['Dashboard-friendly footprint', 'Sturdy flat stone base', 'Heat-tolerant finish'],
  },
  {
    id: 'balaji-car-dashboard',
    title: 'Lord Venkateswara (Balaji) Dashboard Idol',
    category: 'Devotional & Wall Art',
    image: './images/balaji-car-dashboard.jpg',
    imagePosition: 'top',
    tagline: 'Intricate Tirupati Balaji bust with Shankha & Chakra',
    description:
      'Finely detailed matte-black Lord Venkateswara 3D idol complete with ornate crown, sacred namam, Shankha (conch), and Chakra — crafted for car dashboards and pooja shelves.',
    previewType: '2D Portrait Proof + 3D Print',
    highlights: ['Shankha & Chakra detail', 'Compact round pedestal', 'Ideal car & house gift'],
  },
  {
    id: 'human-bust-half-body',
    title: 'Human 3D Portrait Bust (Half Body)',
    category: 'Human Dolls & Keychains',
    image: './images/human-bust-half-body.jpg',
    imagePosition: 'top',
    tagline: 'Lifelike half-body 3D bust sculpted from photos',
    description:
      'High-resolution 3D-printed human portrait bust capturing facial likeness, traditional turban folds, expressions, and buttoned attire mounted on a classic architectural plinth.',
    previewType: '2D Portrait Check + 3D Sculpt Preview',
    highlights: ['High facial likeness', 'Half-body museum bust', 'Custom pedestal base'],
  },
  {
    id: 'human-full-body-doll',
    title: 'Custom Human 3D Doll (Full Body)',
    category: 'Human Dolls & Keychains',
    image: './images/human-full-body-doll.jpg',
    imagePosition: 'top',
    tagline: 'Lifelike personalized full-body 3D figurine from photos',
    description:
      'Turn any personal photograph into a detailed full-body 3D human doll — capturing facial expression, hairstyle, outfit pattern, and pose on a sturdy display plinth.',
    previewType: '2D Portrait Check + 3D Full-Body Sculpt',
    highlights: ['Half & full-body options', 'Custom outfit & pose', 'Ideal birthday & wedding gift'],
  },
  {
    id: 'custom-car-milestone-diorama',
    title: 'Custom Person & Vehicle Milestone Diorama',
    category: 'Human Dolls & Keychains',
    image: './images/custom-car-milestone-diorama.jpg',
    imagePosition: 'center',
    tagline: 'Personalized figurine + custom car with number plate & quote',
    description:
      'One-of-a-kind 3D milestone diorama pairing a custom human figurine alongside an exact miniature replica of their car (including custom license plate) on an engraved quote plinth.',
    previewType: '2D Concept Mockup + 3D Diorama Preview',
    highlights: ['Custom car & number plate', 'Engraved milestone message', 'Anniversary & 50th birthday gift'],
  },
  {
    id: 'einstein-bust',
    title: 'Albert Einstein 3D Bust (E = mc²)',
    category: 'Human Dolls & Keychains',
    image: './images/einstein-bust.jpg',
    imagePosition: 'top',
    tagline: 'Collector portrait bust with engraved formula plinth',
    description:
      'Ultra-detailed matte-grey 3D-printed Albert Einstein bust showcasing realistic hair strands, sweater knit texture, and a crisp E = mc² pedestal for teachers, students, and studios.',
    previewType: '2D Reference + 3D Bust Print',
    highlights: ['Crisp knit & facial detail', 'Engraved E = mc² base', 'Ideal study & educator gift'],
  },
  {
    id: 'charlie-chaplin-figurine',
    title: 'Charlie Chaplin 3D Stylized Figurine',
    category: 'Human Dolls & Keychains',
    image: './images/charlie-chaplin-figurine.jpg',
    imagePosition: 'top',
    tagline: 'Classic cinema icon with bowler hat & bamboo cane',
    description:
      'Full-color stylized 3D-printed Charlie Chaplin figurine featuring the iconic bowler hat, mustache, suit, cane, and textured cobblestone display base.',
    previewType: '2D Character Mockup + 3D Print',
    highlights: ['Classic cinema collectible', 'Cobblestone display base', 'Full-color finish'],
  },
  {
    id: 'couple-miniature-keychain',
    title: 'Custom Couple Miniature 3D Keychain',
    category: 'Human Dolls & Keychains',
    image: './images/couple-keychain.jpg',
    imagePosition: 'top',
    tagline: 'Pocket-sized personalized 3D couple keychains',
    description:
      'Adorable custom 3D couple figurines crafted directly from your photos and attached to durable metal keyrings with optional floral or name charms.',
    previewType: '2D Character Mockup + 3D Keychain Preview',
    highlights: ['Custom outfits & likeness', 'Single or couple sets', 'Durable keyring hardware'],
  },
  {
    id: 'white-chibi-doll',
    title: 'Custom Chibi Dolls & Unpainted 3D Models',
    category: 'Human Dolls & Keychains',
    image: './images/white-chibi-doll.jpg',
    imagePosition: 'top',
    tagline: 'Minimal matte white 3D figurines & DIY sculpts',
    description:
      'Clean matte-white 3D-printed chibi dolls and human figures — display them in minimalist monochrome style or customize with your own paint finish.',
    previewType: '2D Sketch + 3D Model Preview',
    highlights: ['Crisp 3D layer detail', 'Display plinth included', 'Paint-ready matte finish'],
  },
  {
    id: 'climber-wall-planters',
    title: 'Climbing Figure Wall Planters',
    category: 'Decor & Organizers',
    image: './images/climber-wall-planters.jpg',
    imagePosition: 'center',
    tagline: 'Simple decorative 3D wall planters for succulents',
    description:
      'Playful matte-white 3D-printed climbing figures holding mini succulent pots along the wall — a fresh, modern accent for living rooms, balconies, and offices.',
    previewType: '2D Arrangement + 3D Planter Preview',
    highlights: ['Simple modern decor', 'Multi-piece wall sets', 'Lightweight & easy mount'],
  },
  {
    id: 'abstract-thinker-decor',
    title: 'Modern Abstract Thinker Sculpture',
    category: 'Decor & Organizers',
    image: './images/abstract-thinker-decor.jpg',
    imagePosition: 'top',
    tagline: 'Textured stone-finish minimalist desk sculpture',
    description:
      'Contemporary 3D-printed thinker sculpture with a tactile stone-grain finish — an understated decorative piece for study tables, bookshelves, and studio desks.',
    previewType: '2D Silhouette + 3D Texture Preview',
    highlights: ['Stone-textured finish', 'Minimalist table accent', 'Custom size options'],
  },
  {
    id: 'ballerina-holder',
    title: 'Silhouette Jewelry & Key Hanging Stand',
    category: 'Decor & Organizers',
    image: './images/ballerina-holder.jpg',
    imagePosition: 'center',
    tagline: 'Elegant 3D organizer for chains, bracelets & keys',
    description:
      'Matte-black 3D-printed dancer silhouette stand designed to neatly hang necklaces, bracelets, or everyday keys on your dressing table or entryway console.',
    previewType: '2D Profile + 3D Stand Preview',
    highlights: ['Tangle-free hanging', 'Weighted stable base', 'Custom silhouettes available'],
  },
  {
    id: 'hand-pen-stand',
    title: '3D Hand Pen Stand & Desk Organizer',
    category: 'Decor & Organizers',
    image: './images/hand-pen-stand.jpg',
    imagePosition: 'center',
    tagline: 'Quirky sculpted desk organizer for pens & pencils',
    description:
      'Creative 3D-printed hand-shaped pen holder sculpted to grip and organize pens, markers, and pencils on your study desk or studio counter.',
    previewType: '2D Concept + 3D Desk Preview',
    highlights: ['Unique conversation piece', 'Custom colors & poses', 'Sturdy desk grip'],
  },
  {
    id: 'archer-incense-holder',
    title: '3D Archer Incense Holder',
    category: 'Decor & Organizers',
    image: './images/archer-incense-holder.jpg',
    imagePosition: 'center',
    tagline: 'Hooded warrior figurine holding incense stick as arrow',
    description:
      'Detailed charcoal-black 3D-printed archer sculpture mounted on an ornate ash-catching tray, where your incense stick slots right into the bow like a drawn arrow.',
    previewType: '2D Reference + 3D Tray Preview',
    highlights: ['Built-in ash tray', 'Intricate Celtic-style base', 'Heat-safe incense slot'],
  },
  {
    id: 'book-nerd-bookmark',
    title: '3D Book Nerd Glasses Bookmark',
    category: 'Decor & Organizers',
    image: './images/book-nerd-bookmark.jpg',
    imagePosition: 'center',
    tagline: 'Custom two-tone 3D bookmark with tassel',
    description:
      'Crisp gold-and-black 3D-printed glasses bookmark reading "BOOK NERD" with a woven tassel — custom quotes, names, and shapes can be printed for book lovers.',
    previewType: '2D Typography Proof + 3D Bookmark',
    highlights: ['Custom text & colors', 'Slim page-friendly thickness', 'Great return gift'],
  },
  {
    id: 'butterfly-bookmarks',
    title: '3D Butterfly Page-Clip Bookmarks',
    category: 'Decor & Organizers',
    image: './images/butterfly-bookmarks.jpg',
    imagePosition: 'center',
    tagline: 'Colorful clip-on 3D outline bookmarks',
    description:
      'Lightweight pink and purple 3D-printed butterfly bookmarks designed to slip neatly onto book corners without creasing pages.',
    previewType: '2D Outline Proof + 3D Print',
    highlights: ['Custom animal & floral shapes', 'Any color combination', 'Durable & flexible'],
  },
  {
    id: '3d-printer-car-model',
    title: 'Custom 3D Printed Car & Precision Models',
    category: 'Decor & Organizers',
    image: './images/3d-printer-car.jpg',
    imagePosition: 'center',
    tagline: 'Layer-by-layer 3D machine fabrication of any vehicle or model',
    description:
      'Watch ideas come into the real world — from miniature cars with spoked wheels and custom houses to prototypes, every detail is built layer by layer on our 3D machine.',
    previewType: '2D Blueprint + 3D Machine Print',
    highlights: ['Precision layered build', 'Custom vehicle & house models', 'Made from your idea or photo'],
  },
  {
    id: 'sitting-heart-toy',
    title: 'Articulated 3D Sitting Heart Buddy',
    category: 'Toys & Gifts',
    image: './images/sitting-heart-toy.jpg',
    imagePosition: 'center',
    tagline: 'Cute shelf-sitter heart with movable jointed legs',
    description:
      'Playful bright-red 3D-printed heart character featuring articulated swinging legs and outstretched arms — made to perch cheerfully on monitor edges, shelves, and desks.',
    previewType: '2D Character Picture + 3D Articulated Print',
    highlights: ['Movable jointed legs', 'Great Valentine & desk gift', 'Multiple colors available'],
  },
  {
    id: 'cute-duck-car-ornaments',
    title: 'Cute Duck Car & Screen Ornaments',
    category: 'Toys & Gifts',
    image: './images/cute-duck-car-ornaments.jpg',
    imagePosition: 'center',
    tagline: 'Playful 3D mini ducks for car screens & monitors',
    description:
      'Set of adorable 3D-printed white ducklings in lounging, sitting, and peeking poses that clip or perch cleanly on car infotainment screens, dashboards, and laptops.',
    previewType: '2D Pose Set + 3D Miniatures',
    highlights: ['Multi-pose trio', 'Car screen & monitor friendly', 'Lightweight & durable'],
  },
  {
    id: 'cute-bee-toy',
    title: '3D Printed Cute Bee Toy',
    category: 'Toys & Gifts',
    image: './images/cute-bee-toy.jpg',
    imagePosition: 'center',
    tagline: 'Textured wings & playful desk buddy',
    description:
      'Charming matte-yellow 3D-printed bee figurine featuring delicate wing textures, rounded antennae, and smooth kid-friendly edges for gifting or desk display.',
    previewType: '2D Toy Picture + 3D Print Preview',
    highlights: ['Textured wing detail', 'Smooth safe edges', 'Custom colors available'],
  },
  {
    id: 'cute-penguin-toy',
    title: '3D Printed Cute Penguin Toy',
    category: 'Toys & Gifts',
    image: './images/cute-penguin-toy.jpg',
    imagePosition: 'center',
    tagline: 'Multi-color rounded penguin figurine',
    description:
      'Adorable multi-color 3D-printed penguin toy in crisp black, white, and warm orange finish — perfect for kids rooms, nursery shelves, and return gifts.',
    previewType: '2D Color Mockup + 3D Print Preview',
    highlights: ['Multi-color finish', 'Cute rounded design', 'Ideal kids gift'],
  },
];

export const MORE_CUSTOM_CREATIONS: ExtraCreationIdea[] = [
  {
    title: 'Radha Krishna in a Cradle Swinging',
    category: 'Devotional',
    description: 'Delicate 3D Radha Krishna idol seated inside an ornamental swinging jhula cradle.',
  },
  {
    title: 'Temple Dolls & Vinayaka Dolls',
    category: 'Devotional',
    description: 'Traditional South Indian dancing temple dolls and sacred Vinayaka idols for pooja & golu.',
  },
  {
    title: 'Taj Mahal & Architectural Models',
    category: 'Iconic Sculptures',
    description: 'Pure-white miniature Taj Mahal architectural models and custom dream house scale replicas.',
  },
  {
    title: 'Pawan Kalyan 3D Idol (OG Movie with Sword)',
    category: 'Cinema Collectibles',
    description: 'Signature trench-coat OG Movie collector 3D figurine holding a katana sword on a display base.',
  },
  {
    title: 'Batman, Superman, Marvel & DC',
    category: 'Superheroes',
    description: 'Custom 3D busts, full figures, and wall emblems of your favorite Marvel and DC heroes.',
  },
  {
    title: 'Dora, Heidi, Teddy Bear & Kids Toys',
    category: 'Kids & Cartoons',
    description: 'Animated favorites like Dora & Heidi alongside textured 3D teddy bears and custom toys.',
  },
  {
    title: 'Lithophanes (Black & Brown Frames)',
    category: 'Photo Frames',
    description: 'Backlit 3D photo lithophane frames available in sleek matte Black and warm Brown frames.',
  },
  {
    title: 'Phone Stands, Name Plates & Key Hangings',
    category: 'Home & Utility',
    description: 'Ergonomic desk phone stands, raised 3D home/office name plates, and wall key hanging racks.',
  },
  {
    title: '3D Chessboards & Personalized Water Bottles',
    category: 'Custom Projects',
    description: 'Custom-themed 3D chess sets and personalized 3D-sleeved or name-embossed water bottles.',
  },
];

export const CAPABILITIES_TAGS = [
  'Lord Krishna Wall Mount',
  'Radha Krishna Swinging Cradle',
  'Adiyogi, Hanuman & Balaji Idols',
  'Temple & Vinayaka Dolls',
  'Human 3D Idols (Half & Full Body)',
  'Pawan Kalyan OG 3D Idol',
  'Batman, Superman, Marvel & DC',
  'Dora, Heidi, Teddy Bear & Toys',
  'Lithophanes (Black & Brown Frames)',
  'Custom Bookmarks & Car Dioramas',
  'Phone Stands, Name Plates & Key Hangings',
  'Taj Mahal & Miniature Houses',
];
