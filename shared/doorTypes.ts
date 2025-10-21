export interface DoorTypeInfo {
  id: string;
  name: string;
  category: "material" | "design" | "type";
  description: string;
  features: string[];
  applications: string[];
  priceRange?: string;
}

export const doorTypes: Record<string, DoorTypeInfo> = {
  // Materials
  "metal-doors": {
    id: "metal-doors",
    name: "Metal Doors",
    category: "material",
    description: "Durable and secure metal doors offer exceptional strength and longevity. Perfect for commercial and high-security residential applications.",
    features: [
      "Superior strength and security",
      "Fire-resistant properties",
      "Low maintenance requirements",
      "Excellent durability",
      "Weather-resistant construction"
    ],
    applications: ["Commercial buildings", "Industrial facilities", "High-security areas", "Exterior entries"],
    priceRange: "$800 - $3,000"
  },
  "wood-doors": {
    id: "wood-doors",
    name: "Wood Doors",
    category: "material",
    description: "Classic wooden doors provide timeless beauty and natural warmth. Available in various wood species and finishes to match any architectural style.",
    features: [
      "Natural beauty and warmth",
      "Customizable with stains and finishes",
      "Good insulation properties",
      "Traditional craftsmanship",
      "Can be refinished multiple times"
    ],
    applications: ["Residential homes", "Historic buildings", "Interior spaces", "Front entries"],
    priceRange: "$1,200 - $5,000"
  },
  "fiberglass-doors": {
    id: "fiberglass-doors",
    name: "Fiberglass Doors",
    category: "material",
    description: "Modern fiberglass doors combine the look of wood with superior durability and energy efficiency. Low maintenance and highly weather-resistant.",
    features: [
      "Energy efficient",
      "Low maintenance",
      "Weather and moisture resistant",
      "Can mimic wood grain appearance",
      "Resistant to denting and scratching"
    ],
    applications: ["Residential entries", "Coastal properties", "High-humidity areas", "Modern homes"],
    priceRange: "$800 - $2,500"
  },
  "glass-doors": {
    id: "glass-doors",
    name: "Glass Doors",
    category: "material",
    description: "Elegant glass doors maximize natural light and create open, airy spaces. Available in clear, frosted, or decorative glass options.",
    features: [
      "Maximizes natural light",
      "Creates visual openness",
      "Modern aesthetic appeal",
      "Available in various opacity levels",
      "Energy-efficient options available"
    ],
    applications: ["Patio entries", "Interior offices", "Modern homes", "Commercial storefronts"],
    priceRange: "$600 - $2,000"
  },
  "steel-doors": {
    id: "steel-doors",
    name: "Steel Doors",
    category: "material",
    description: "Heavy-duty steel doors provide maximum security and fire resistance. Ideal for commercial and high-security applications.",
    features: [
      "Maximum security",
      "Fire-rated options available",
      "Extremely durable",
      "Energy efficient with proper insulation",
      "Low maintenance"
    ],
    applications: ["Commercial buildings", "Security installations", "Fire-rated applications", "Industrial use"],
    priceRange: "$900 - $3,500"
  },
  "plastic-doors": {
    id: "plastic-doors",
    name: "Plastic Doors",
    category: "material",
    description: "Lightweight and economical plastic doors are perfect for utility areas and temporary installations. Moisture and weather resistant.",
    features: [
      "Economical option",
      "Moisture resistant",
      "Lightweight",
      "Easy to install",
      "Low maintenance"
    ],
    applications: ["Utility rooms", "Storage areas", "Temporary installations", "Budget projects"],
    priceRange: "$200 - $800"
  },
  "shower-doors": {
    id: "shower-doors",
    name: "Shower Doors",
    category: "material",
    description: "Specialized shower doors in glass or acrylic create modern, spa-like bathrooms. Available in frameless, semi-frameless, and framed options.",
    features: [
      "Water-tight seals",
      "Easy to clean",
      "Modern aesthetic",
      "Multiple style options",
      "Tempered safety glass"
    ],
    applications: ["Bathroom showers", "Wet rooms", "Spa installations", "Home bathrooms"],
    priceRange: "$400 - $1,500"
  },
  "vault-doors": {
    id: "vault-doors",
    name: "Vault Doors",
    category: "material",
    description: "Maximum security vault doors for protecting valuables. Heavy-duty construction with advanced locking mechanisms.",
    features: [
      "Maximum security construction",
      "Fire-resistant",
      "Advanced locking systems",
      "Tamper-proof design",
      "Custom sizing available"
    ],
    applications: ["Bank vaults", "Safe rooms", "Jewelry stores", "High-security storage"],
    priceRange: "$5,000 - $25,000+"
  },
  "security-doors": {
    id: "security-doors",
    name: "Security Doors",
    category: "material",
    description: "Reinforced security doors provide enhanced protection without sacrificing aesthetics. Features multi-point locking and impact-resistant construction.",
    features: [
      "Reinforced construction",
      "Multi-point locking systems",
      "Impact resistant",
      "Peep holes and viewers",
      "Decorative options available"
    ],
    applications: ["Residential entries", "Apartment buildings", "Commercial offices", "High-crime areas"],
    priceRange: "$1,500 - $4,000"
  },
  "blast-proof-doors": {
    id: "blast-proof-doors",
    name: "Blast-Proof Doors",
    category: "material",
    description: "Specialized blast-resistant doors engineered to withstand explosions and extreme impacts. Critical for high-security facilities.",
    features: [
      "Explosion resistant",
      "Reinforced steel construction",
      "Certified blast ratings",
      "Heavy-duty hinges",
      "Custom engineering available"
    ],
    applications: ["Government facilities", "Military installations", "Research labs", "Critical infrastructure"],
    priceRange: "$10,000 - $50,000+"
  },
  "art-glass-doors": {
    id: "art-glass-doors",
    name: "Art Glass Doors",
    category: "material",
    description: "Beautiful custom art glass doors featuring stained glass, etched designs, or decorative patterns. Each piece is a work of art.",
    features: [
      "Custom artistic designs",
      "Stained or etched glass",
      "Unique aesthetic appeal",
      "Handcrafted quality",
      "Increases home value"
    ],
    applications: ["Luxury homes", "Historic restorations", "Churches", "Custom residences"],
    priceRange: "$2,000 - $10,000+"
  },
  "wire-cellar-doors": {
    id: "wire-cellar-doors",
    name: "Wire Cellar Doors",
    category: "material",
    description: "Ventilated wire cellar doors allow airflow while providing security. Perfect for wine cellars and storage areas.",
    features: [
      "Excellent ventilation",
      "Secure construction",
      "Visibility of contents",
      "Rust-resistant materials",
      "Custom sizing"
    ],
    applications: ["Wine cellars", "Storage rooms", "Utility areas", "Basement storage"],
    priceRange: "$800 - $2,500"
  },
  "cold-storage-doors": {
    id: "cold-storage-doors",
    name: "Cold Storage Doors",
    category: "material",
    description: "Insulated doors designed for cold storage facilities. Maintains temperature while providing easy access.",
    features: [
      "High R-value insulation",
      "Temperature seals",
      "Heavy-duty construction",
      "Easy-open hardware",
      "Energy efficient"
    ],
    applications: ["Walk-in coolers", "Cold storage warehouses", "Food service", "Scientific storage"],
    priceRange: "$1,500 - $5,000"
  },
  "cold-room-doors": {
    id: "cold-room-doors",
    name: "Cold Room Doors",
    category: "material",
    description: "Specialized doors for cold rooms and freezers. Superior insulation and tight seals maintain consistent temperatures.",
    features: [
      "Superior insulation",
      "Airtight seals",
      "Safety releases",
      "Durable construction",
      "Temperature indicators"
    ],
    applications: ["Walk-in freezers", "Cold rooms", "Laboratory storage", "Food processing"],
    priceRange: "$2,000 - $6,000"
  },
  "icu-doors": {
    id: "icu-doors",
    name: "ICU Doors",
    category: "material",
    description: "Specialized hospital ICU doors with viewing windows and easy-clean surfaces. Designed for healthcare environments.",
    features: [
      "Easy-clean surfaces",
      "Vision panels",
      "Quiet operation",
      "Antimicrobial options",
      "Hands-free operation available"
    ],
    applications: ["Hospital ICUs", "Medical facilities", "Clean rooms", "Healthcare settings"],
    priceRange: "$1,500 - $4,000"
  },

  // Door Designs
  "front-doors": {
    id: "front-doors",
    name: "Front Doors",
    category: "design",
    description: "Make a lasting first impression with beautiful front entry doors. Available in numerous styles from traditional to contemporary.",
    features: [
      "Enhances curb appeal",
      "Security features",
      "Energy efficient options",
      "Wide style variety",
      "Weather-resistant"
    ],
    applications: ["Main home entry", "First impressions", "Security entrance", "Architectural statement"],
    priceRange: "$1,000 - $5,000"
  },
  "back-doors": {
    id: "back-doors",
    name: "Back Doors",
    category: "design",
    description: "Practical back entry doors combining security with convenience. Perfect for kitchen or utility room access.",
    features: [
      "Convenient access",
      "Security options",
      "Glass panel varieties",
      "Weather stripping",
      "Easy operation"
    ],
    applications: ["Kitchen entries", "Utility access", "Backyard access", "Secondary entries"],
    priceRange: "$600 - $2,500"
  },
  "side-doors": {
    id: "side-doors",
    name: "Side Doors",
    category: "design",
    description: "Side entry doors provide convenient access from driveways or side yards. Combines function with security.",
    features: [
      "Convenient placement",
      "Security features",
      "Multiple material options",
      "Weather protection",
      "Easy access"
    ],
    applications: ["Garage access", "Side yard entries", "Driveway access", "Mudroom entries"],
    priceRange: "$700 - $2,000"
  },
  "patio-doors": {
    id: "patio-doors",
    name: "Patio Doors",
    category: "design",
    description: "Beautiful patio doors connect indoor and outdoor living spaces. Available in sliding or French door configurations.",
    features: [
      "Maximizes natural light",
      "Indoor-outdoor connection",
      "Energy efficient glass",
      "Easy operation",
      "Multiple configurations"
    ],
    applications: ["Deck access", "Patio entries", "Backyard connection", "Indoor-outdoor living"],
    priceRange: "$1,200 - $4,000"
  },
  "entry-doors": {
    id: "entry-doors",
    name: "Entry Doors",
    category: "design",
    description: "Grand entry doors make a statement while providing security and energy efficiency. The focal point of your home's exterior.",
    features: [
      "Architectural focal point",
      "Enhanced security",
      "Energy Star options",
      "Custom designs available",
      "Durable construction"
    ],
    applications: ["Main entrances", "Formal entries", "Home exterior", "First impressions"],
    priceRange: "$1,500 - $6,000"
  },
  "storm-doors": {
    id: "storm-doors",
    name: "Storm Doors",
    category: "design",
    description: "Protective storm doors shield your main entry from weather while adding ventilation options and energy savings.",
    features: [
      "Weather protection",
      "Ventilation options",
      "Added insulation",
      "Screen options",
      "Protects main door"
    ],
    applications: ["Entry protection", "Energy savings", "Weather shield", "Ventilation"],
    priceRange: "$200 - $800"
  },
  "garage-doors": {
    id: "garage-doors",
    name: "Garage Doors",
    category: "design",
    description: "Functional and attractive garage doors enhance curb appeal while providing secure vehicle storage. Manual or automatic options.",
    features: [
      "Automated options",
      "Insulation available",
      "Multiple styles",
      "Security features",
      "Smart home integration"
    ],
    applications: ["Garage access", "Vehicle storage", "Workshop entry", "Home security"],
    priceRange: "$800 - $3,000"
  },
  "screen-doors": {
    id: "screen-doors",
    name: "Screen Doors",
    category: "design",
    description: "Enjoy fresh air while keeping insects out with quality screen doors. Retractable and traditional options available.",
    features: [
      "Insect protection",
      "Fresh air ventilation",
      "Retractable options",
      "Pet-resistant screens",
      "Multiple styles"
    ],
    applications: ["Entry ventilation", "Insect protection", "Fresh air access", "Seasonal use"],
    priceRange: "$150 - $600"
  },
  "saloon-doors": {
    id: "saloon-doors",
    name: "Saloon Doors",
    category: "design",
    description: "Classic swinging saloon doors add character to spaces. Perfect for restaurants, bars, or unique home applications.",
    features: [
      "Bi-directional swing",
      "Nostalgic appeal",
      "Easy passage",
      "Custom heights",
      "Decorative options"
    ],
    applications: ["Restaurants", "Bars", "Western themes", "Game rooms"],
    priceRange: "$200 - $1,000"
  },
  "barn-doors": {
    id: "barn-doors",
    name: "Barn Doors",
    category: "design",
    description: "Rustic sliding barn doors bring farmhouse charm to any space. Perfect for interior design statements or actual barn use.",
    features: [
      "Space-saving design",
      "Rustic aesthetic",
      "Sliding hardware",
      "Custom finishes",
      "Wide opening"
    ],
    applications: ["Interior design", "Barns", "Farmhouse style", "Space-saving solutions"],
    priceRange: "$400 - $2,000"
  },
  "bathtub-doors": {
    id: "bathtub-doors",
    name: "Bathtub Doors",
    category: "design",
    description: "Glass bathtub doors create a clean, modern bathroom aesthetic while containing water effectively.",
    features: [
      "Water containment",
      "Easy to clean",
      "Modern look",
      "Multiple styles",
      "Safety glass"
    ],
    applications: ["Bathtub enclosures", "Tub/shower combos", "Bathroom remodels", "Modern bathrooms"],
    priceRange: "$300 - $1,200"
  },
  "fire-doors": {
    id: "fire-doors",
    name: "Fire Doors",
    category: "design",
    description: "Life-saving fire-rated doors contain fire and smoke spread. Required in commercial buildings and recommended for home safety.",
    features: [
      "Fire-rated construction",
      "Smoke seals",
      "Self-closing hardware",
      "UL certified",
      "Life safety compliance"
    ],
    applications: ["Commercial buildings", "Apartment complexes", "Fire exits", "Safety barriers"],
    priceRange: "$500 - $2,000"
  },
  "revolving-closet-doors": {
    id: "revolving-closet-doors",
    name: "Revolving Closet Doors",
    category: "design",
    description: "Innovative revolving closet door systems maximize storage access while saving space in bedrooms and dressing areas.",
    features: [
      "Maximizes access",
      "Space-efficient",
      "Unique mechanism",
      "Custom configurations",
      "Smooth operation"
    ],
    applications: ["Walk-in closets", "Dressing rooms", "Bedroom closets", "Luxury homes"],
    priceRange: "$1,000 - $4,000"
  },
  "bedroom-doors": {
    id: "bedroom-doors",
    name: "Bedroom Doors",
    category: "design",
    description: "Interior bedroom doors provide privacy and sound dampening. Available in solid or hollow core construction.",
    features: [
      "Privacy",
      "Sound dampening options",
      "Multiple styles",
      "Easy installation",
      "Various finishes"
    ],
    applications: ["Bedroom privacy", "Interior spaces", "Home design", "Sound control"],
    priceRange: "$100 - $500"
  },
  "basement-doors": {
    id: "basement-doors",
    name: "Basement Doors",
    category: "design",
    description: "Durable basement doors withstand moisture while providing security and access to below-grade spaces.",
    features: [
      "Moisture resistant",
      "Security options",
      "Insulation available",
      "Strong construction",
      "Various styles"
    ],
    applications: ["Basement access", "Below-grade entry", "Storage areas", "Finished basements"],
    priceRange: "$200 - $1,000"
  },
  "attic-doors": {
    id: "attic-doors",
    name: "Attic Doors",
    category: "design",
    description: "Insulated attic access doors prevent heat loss while providing convenient access to attic storage spaces.",
    features: [
      "Insulated construction",
      "Energy efficient",
      "Easy access",
      "Folding ladder options",
      "Compact design"
    ],
    applications: ["Attic access", "Storage access", "Energy savings", "Space efficiency"],
    priceRange: "$150 - $600"
  },
  "pantry-doors": {
    id: "pantry-doors",
    name: "Pantry Doors",
    category: "design",
    description: "Functional pantry doors organize kitchen storage. Frosted glass or solid options available for every kitchen style.",
    features: [
      "Space organization",
      "Various styles",
      "Glass options",
      "Easy access",
      "Kitchen integration"
    ],
    applications: ["Kitchen pantries", "Butler's pantries", "Food storage", "Kitchen design"],
    priceRange: "$150 - $800"
  },
  "dog-doors": {
    id: "dog-doors",
    name: "Dog Doors",
    category: "design",
    description: "Convenient pet doors allow your furry friends freedom while maintaining security. Electronic options available for selective access.",
    features: [
      "Pet freedom",
      "Multiple sizes",
      "Electronic options",
      "Weather seals",
      "Security features"
    ],
    applications: ["Pet access", "Backyard freedom", "Convenience", "Pet care"],
    priceRange: "$50 - $500"
  },

  // Door Types
  "french-doors": {
    id: "french-doors",
    name: "French Doors",
    category: "type",
    description: "Elegant French doors with glass panels create open, light-filled spaces. Perfect for interior or exterior applications.",
    features: [
      "Classic elegance",
      "Maximum light transmission",
      "Interior or exterior use",
      "Multiple panel options",
      "Wide openings"
    ],
    applications: ["Patio access", "Room dividers", "Interior elegance", "Home offices"],
    priceRange: "$1,000 - $3,500"
  },
  "sliding-doors": {
    id: "sliding-doors",
    name: "Sliding Doors",
    category: "type",
    description: "Space-saving sliding doors glide smoothly on tracks. Ideal for closets, patios, or anywhere space is limited.",
    features: [
      "Space-saving operation",
      "Smooth gliding",
      "Large glass areas",
      "Modern aesthetic",
      "Easy operation"
    ],
    applications: ["Patio access", "Closets", "Room dividers", "Space-saving solutions"],
    priceRange: "$500 - $2,500"
  },
  "pocket-doors": {
    id: "pocket-doors",
    name: "Pocket Doors",
    category: "type",
    description: "Innovative pocket doors slide into the wall cavity, completely disappearing when open. Maximum space efficiency.",
    features: [
      "Disappears into wall",
      "Maximum space savings",
      "Clean lines",
      "Smooth operation",
      "Privacy when needed"
    ],
    applications: ["Small bathrooms", "Closets", "Space-limited areas", "Modern designs"],
    priceRange: "$400 - $1,500"
  },
  "dutch-doors": {
    id: "dutch-doors",
    name: "Dutch Doors",
    category: "type",
    description: "Charming Dutch doors split horizontally, allowing the top half to open independently. Perfect for kitchens and country homes.",
    features: [
      "Split operation",
      "Ventilation with security",
      "Charming aesthetic",
      "Two-piece design",
      "Versatile use"
    ],
    applications: ["Kitchen entries", "Country homes", "Nurseries", "Pet containment"],
    priceRange: "$600 - $2,000"
  },
  "bi-fold-doors": {
    id: "bi-fold-doors",
    name: "Bi-Fold Doors",
    category: "type",
    description: "Multi-panel bi-fold doors fold compactly to create wide openings. Popular for closets and large openings.",
    features: [
      "Compact folding",
      "Wide openings",
      "Multiple panels",
      "Space efficient",
      "Easy access"
    ],
    applications: ["Closets", "Laundry rooms", "Pantries", "Large openings"],
    priceRange: "$300 - $1,500"
  },
  "pivot-doors": {
    id: "pivot-doors",
    name: "Pivot Doors",
    category: "type",
    description: "Dramatic pivot doors rotate on a central axis, creating a stunning architectural statement. Perfect for modern designs.",
    features: [
      "Unique pivot mechanism",
      "Architectural statement",
      "Large sizes possible",
      "Modern aesthetic",
      "Smooth operation"
    ],
    applications: ["Modern homes", "Commercial entries", "Design statements", "Grand entrances"],
    priceRange: "$2,000 - $8,000"
  },
  "accordion-doors": {
    id: "accordion-doors",
    name: "Accordion Doors",
    category: "type",
    description: "Flexible accordion doors fold like an accordion to create openings of any size. Economical room dividers.",
    features: [
      "Flexible opening sizes",
      "Economical",
      "Easy installation",
      "Space division",
      "Multiple materials"
    ],
    applications: ["Room dividers", "Closets", "Temporary walls", "Budget solutions"],
    priceRange: "$100 - $600"
  },
  "revolving-doors": {
    id: "revolving-doors",
    name: "Revolving Doors",
    category: "type",
    description: "Commercial revolving doors control climate while managing high traffic. Energy efficient and impressive.",
    features: [
      "Energy efficient",
      "High traffic capacity",
      "Climate control",
      "Impressive entrance",
      "Automated options"
    ],
    applications: ["Commercial buildings", "Hotels", "Office towers", "High-traffic areas"],
    priceRange: "$10,000 - $50,000"
  },
  "tambour-doors": {
    id: "tambour-doors",
    name: "Tambour Doors",
    category: "type",
    description: "Flexible tambour doors roll up or slide around curves. Perfect for appliance garages and unique applications.",
    features: [
      "Curved sliding",
      "Compact storage",
      "Flexible slats",
      "Unique operation",
      "Space saving"
    ],
    applications: ["Appliance garages", "Cabinets", "Unique spaces", "Modern kitchens"],
    priceRange: "$200 - $1,000"
  },
  "flush-doors": {
    id: "flush-doors",
    name: "Flush Doors",
    category: "type",
    description: "Clean, minimalist flush doors feature smooth, flat surfaces. Perfect for contemporary and modern interiors.",
    features: [
      "Smooth surfaces",
      "Minimalist design",
      "Paint-ready",
      "Contemporary style",
      "Easy cleaning"
    ],
    applications: ["Modern interiors", "Contemporary homes", "Clean aesthetics", "Paintable surfaces"],
    priceRange: "$100 - $500"
  },
  "louvered-doors": {
    id: "louvered-doors",
    name: "Louvered Doors",
    category: "type",
    description: "Ventilated louvered doors allow airflow while maintaining privacy. Ideal for closets and utility spaces.",
    features: [
      "Built-in ventilation",
      "Privacy maintained",
      "Classic style",
      "Air circulation",
      "Multiple finishes"
    ],
    applications: ["Closets", "Utility rooms", "Laundry areas", "Ventilation needs"],
    priceRange: "$150 - $600"
  },
  "acoustic-doors": {
    id: "acoustic-doors",
    name: "Acoustic Doors",
    category: "type",
    description: "Soundproof acoustic doors block noise transmission. Essential for recording studios, theaters, and sound-sensitive spaces.",
    features: [
      "Sound blocking",
      "Heavy construction",
      "Specialized seals",
      "STC ratings",
      "Professional grade"
    ],
    applications: ["Recording studios", "Theaters", "Conference rooms", "Sound control"],
    priceRange: "$1,500 - $5,000"
  },
  "high-speed-doors": {
    id: "high-speed-doors",
    name: "High-Speed Doors",
    category: "type",
    description: "Industrial high-speed doors open and close rapidly for efficient workflow. Perfect for warehouses and manufacturing.",
    features: [
      "Rapid operation",
      "Energy efficient",
      "Durable construction",
      "Safety features",
      "Automated controls"
    ],
    applications: ["Warehouses", "Manufacturing", "Loading docks", "High-traffic areas"],
    priceRange: "$3,000 - $10,000"
  },
  "hidden-doors": {
    id: "hidden-doors",
    name: "Hidden Doors",
    category: "type",
    description: "Secret hidden doors disguised as bookshelves or walls. Add mystery and functionality to your home.",
    features: [
      "Concealed design",
      "Custom camouflage",
      "Secret access",
      "Unique mechanism",
      "Conversation piece"
    ],
    applications: ["Secret rooms", "Panic rooms", "Wine cellars", "Luxury homes"],
    priceRange: "$2,000 - $10,000+"
  },
  "soundproof-doors": {
    id: "soundproof-doors",
    name: "Soundproof Doors",
    category: "type",
    description: "Specialized soundproof doors eliminate noise transfer between spaces. Perfect for home theaters and music rooms.",
    features: [
      "Noise elimination",
      "Specialized construction",
      "Acoustic seals",
      "Heavy-duty build",
      "STC certified"
    ],
    applications: ["Home theaters", "Music rooms", "Studios", "Noise control"],
    priceRange: "$1,000 - $4,000"
  },
  "telescoping-doors": {
    id: "telescoping-doors",
    name: "Telescoping Doors",
    category: "type",
    description: "Multi-panel telescoping doors slide and stack compactly. Perfect for wide openings in commercial spaces.",
    features: [
      "Compact stacking",
      "Wide openings",
      "Smooth operation",
      "Space efficient",
      "Commercial grade"
    ],
    applications: ["Commercial spaces", "Conference rooms", "Wide openings", "Flexible spaces"],
    priceRange: "$2,000 - $8,000"
  },
  "airlock-doors": {
    id: "airlock-doors",
    name: "Airlock Doors",
    category: "type",
    description: "Specialized airlock door systems maintain pressure differentials and climate control. Essential for cleanrooms and labs.",
    features: [
      "Pressure control",
      "Climate separation",
      "Sequential operation",
      "Sealed construction",
      "Controlled access"
    ],
    applications: ["Laboratories", "Cleanrooms", "Medical facilities", "Controlled environments"],
    priceRange: "$5,000 - $20,000"
  }
};

export const doorCategories = {
  material: {
    title: "Doors by Material",
    description: "Choose the perfect door material for your needs - from classic wood to modern fiberglass",
    doors: Object.values(doorTypes).filter(d => d.category === "material")
  },
  design: {
    title: "Doors by Design & Location",
    description: "Find the right door for every location in your home or business",
    doors: Object.values(doorTypes).filter(d => d.category === "design")
  },
  type: {
    title: "Door Types & Mechanisms",
    description: "Explore different door operating mechanisms and styles",
    doors: Object.values(doorTypes).filter(d => d.category === "type")
  }
};
