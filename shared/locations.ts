/**
 * Location Data for SEO-Optimized Location Pages
 * Montgomery County, Pennsylvania - Door Installation Services
 */

export interface LocationInfo {
  slug: string;
  name: string;
  county: string;
  state: string;
  stateAbbr: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  zipCodes: string[];
  population?: number;
  serviceAreaHighlights: string[];
  geoMeta: {
    region: string;
    metroArea: string;
    neighborhoods?: string[];
  };
  heroImage: {
    filename: string;
    alt: string;
    dominantColor: string;
  };
}

/**
 * Montgomery County, Pennsylvania Locations
 * All 76 towns with comprehensive data for SEO optimization
 */
export const montgomeryCountyLocations: LocationInfo[] = [
  {
    slug: "abington",
    name: "Abington",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1070, longitude: -75.1188 },
    zipCodes: ["19001"],
    population: 55310,
    serviceAreaHighlights: [
      "Historic residential neighborhoods",
      "Mix of colonial and modern homes",
      "Established communities with mature trees"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area",
      neighborhoods: ["Roslyn", "Noble", "Weldon"]
    },
    heroImage: {
      filename: "abington-door-quotes.jpg",
      alt: "Abington Door Quotes - Professional Door Installation",
      dominantColor: "#4A7BA7"
    }
  },
  {
    slug: "ambler",
    name: "Ambler",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1545, longitude: -75.2213 },
    zipCodes: ["19002"],
    population: 6417,
    serviceAreaHighlights: [
      "Charming borough atmosphere",
      "Victorian and colonial architecture",
      "Tree-lined streets"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "ambler-door-quotes.jpg",
      alt: "Ambler Door Quotes - Expert Door Replacement Services",
      dominantColor: "#5B8C5A"
    }
  },
  {
    slug: "ardmore",
    name: "Ardmore",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0076, longitude: -75.2877 },
    zipCodes: ["19003"],
    population: 12616,
    serviceAreaHighlights: [
      "Main Line community",
      "Mix of historic and contemporary homes",
      "Walkable downtown area"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "ardmore-door-quotes.jpg",
      alt: "Ardmore Door Quotes - Main Line Door Installation",
      dominantColor: "#7A6F5D"
    }
  },
  {
    slug: "audubon",
    name: "Audubon",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1301, longitude: -75.4312 },
    zipCodes: ["19403"],
    serviceAreaHighlights: [
      "Suburban residential area",
      "Family-oriented community",
      "Modern housing developments"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "audubon-door-quotes.jpg",
      alt: "Audubon Door Quotes - Residential Door Services",
      dominantColor: "#6B8E99"
    }
  },
  {
    slug: "bala-cynwyd",
    name: "Bala Cynwyd",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0079, longitude: -75.2335 },
    zipCodes: ["19004"],
    population: 9336,
    serviceAreaHighlights: [
      "Main Line neighborhood",
      "Upscale residential properties",
      "Close to Philadelphia"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "bala-cynwyd-door-quotes.jpg",
      alt: "Bala Cynwyd Door Quotes - Premium Door Installation",
      dominantColor: "#8B7355"
    }
  },
  {
    slug: "blue-bell",
    name: "Blue Bell",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1543, longitude: -75.2624 },
    zipCodes: ["19422"],
    population: 6067,
    serviceAreaHighlights: [
      "Affluent residential area",
      "Executive homes and estates",
      "Corporate office presence"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "blue-bell-door-quotes.jpg",
      alt: "Blue Bell Door Quotes - Luxury Door Replacement",
      dominantColor: "#5A7FA3"
    }
  },
  {
    slug: "bridgeport",
    name: "Bridgeport",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1048, longitude: -75.3446 },
    zipCodes: ["19405"],
    population: 4554,
    serviceAreaHighlights: [
      "Riverside community",
      "Historic borough character",
      "Mixed residential properties"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "bridgeport-door-quotes.jpg",
      alt: "Bridgeport Door Quotes - Affordable Door Installation",
      dominantColor: "#6D8896"
    }
  },
  {
    slug: "bryn-athyn",
    name: "Bryn Athyn",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1337, longitude: -75.0685 },
    zipCodes: ["19009"],
    population: 1375,
    serviceAreaHighlights: [
      "Historic cathedral town",
      "Unique architectural heritage",
      "Peaceful residential setting"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "bryn-athyn-door-quotes.jpg",
      alt: "Bryn Athyn Door Quotes - Historic Home Door Services",
      dominantColor: "#7B6E5C"
    }
  },
  {
    slug: "cedars",
    name: "Cedars",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0668, longitude: -75.2435 },
    zipCodes: ["19423"],
    serviceAreaHighlights: [
      "Quiet residential area",
      "Suburban setting",
      "Family homes"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "cedars-door-quotes.jpg",
      alt: "Cedars Door Quotes - Local Door Installation Experts",
      dominantColor: "#5C8366"
    }
  },
  {
    slug: "cheltenham",
    name: "Cheltenham",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0646, longitude: -75.1446 },
    zipCodes: ["19012", "19095"],
    population: 36793,
    serviceAreaHighlights: [
      "Diverse residential communities",
      "Mix of architectural styles",
      "Strong school district"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area",
      neighborhoods: ["Wyncote", "Elkins Park", "Glenside"]
    },
    heroImage: {
      filename: "cheltenham-door-quotes.jpg",
      alt: "Cheltenham Door Quotes - Professional Door Services",
      dominantColor: "#6A7B8C"
    }
  },
  {
    slug: "collegeville",
    name: "Collegeville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1859, longitude: -75.4513 },
    zipCodes: ["19426"],
    population: 5089,
    serviceAreaHighlights: [
      "College town atmosphere",
      "Historic main street",
      "Mix of student and family housing"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "collegeville-door-quotes.jpg",
      alt: "Collegeville Door Quotes - Student & Family Door Solutions",
      dominantColor: "#8B6F47"
    }
  },
  {
    slug: "colmar",
    name: "Colmar",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2687, longitude: -75.2596 },
    zipCodes: ["18915"],
    serviceAreaHighlights: [
      "Small town charm",
      "Agricultural heritage",
      "Growing residential area"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "colmar-door-quotes.jpg",
      alt: "Colmar Door Quotes - Rural Door Installation Services",
      dominantColor: "#7A8B5E"
    }
  },
  {
    slug: "conshohocken",
    name: "Conshohocken",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0787, longitude: -75.3013 },
    zipCodes: ["19428"],
    population: 8039,
    serviceAreaHighlights: [
      "Revitalized riverfront community",
      "Mix of historic and modern buildings",
      "Growing business district"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "conshohocken-door-quotes.jpg",
      alt: "Conshohocken Door Quotes - Commercial & Residential Doors",
      dominantColor: "#5D7A91"
    }
  },
  {
    slug: "creamery",
    name: "Creamery",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1865, longitude: -75.4324 },
    zipCodes: ["19430"],
    serviceAreaHighlights: [
      "Historic creamery town",
      "Suburban development",
      "Community-focused area"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "creamery-door-quotes.jpg",
      alt: "Creamery Door Quotes - Trusted Door Installation",
      dominantColor: "#8A7B6E"
    }
  },
  {
    slug: "dresher",
    name: "Dresher",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1401, longitude: -75.1557 },
    zipCodes: ["19025"],
    serviceAreaHighlights: [
      "Upscale residential community",
      "Large estate properties",
      "Wooded settings"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "dresher-door-quotes.jpg",
      alt: "Dresher Door Quotes - Estate Door Installation",
      dominantColor: "#6B8B73"
    }
  },
  {
    slug: "eagleville",
    name: "Eagleville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1562, longitude: -75.4068 },
    zipCodes: ["19403"],
    serviceAreaHighlights: [
      "Growing residential area",
      "Modern developments",
      "Convenient location"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "eagleville-door-quotes.jpg",
      alt: "Eagleville Door Quotes - Modern Door Solutions",
      dominantColor: "#7B9DAF"
    }
  },
  {
    slug: "east-greenville",
    name: "East Greenville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.4062, longitude: -75.5013 },
    zipCodes: ["18041"],
    population: 3100,
    serviceAreaHighlights: [
      "Small borough charm",
      "Historic downtown",
      "Residential neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "east-greenville-door-quotes.jpg",
      alt: "East Greenville Door Quotes - Small Town Door Services",
      dominantColor: "#6F8A5F"
    }
  },
  {
    slug: "elkins-park",
    name: "Elkins Park",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0701, longitude: -75.1257 },
    zipCodes: ["19027"],
    population: 6575,
    serviceAreaHighlights: [
      "Historic Main Line community",
      "Tree-lined streets",
      "Architectural diversity"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "elkins-park-door-quotes.jpg",
      alt: "Elkins Park Door Quotes - Historic Home Door Services",
      dominantColor: "#7D8C9A"
    }
  },
  {
    slug: "fairview-village",
    name: "Fairview Village",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2190, longitude: -75.4224 },
    zipCodes: ["19409"],
    serviceAreaHighlights: [
      "Planned community",
      "Modern amenities",
      "Family-friendly environment"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "fairview-village-door-quotes.jpg",
      alt: "Fairview Village Door Quotes - Community Door Installation",
      dominantColor: "#8AA67F"
    }
  },
  {
    slug: "flourtown",
    name: "Flourtown",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0990, longitude: -75.2099 },
    zipCodes: ["19031"],
    population: 4538,
    serviceAreaHighlights: [
      "Suburban neighborhood",
      "Family-oriented community",
      "Quality schools"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "flourtown-door-quotes.jpg",
      alt: "Flourtown Door Quotes - Family Home Door Services",
      dominantColor: "#6E8D7A"
    }
  },
  {
    slug: "fort-washington",
    name: "Fort Washington",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1365, longitude: -75.2007 },
    zipCodes: ["19034"],
    population: 3680,
    serviceAreaHighlights: [
      "Business and residential mix",
      "Historic significance",
      "Convenient commuter location"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "fort-washington-door-quotes.jpg",
      alt: "Fort Washington Door Quotes - Business & Home Door Solutions",
      dominantColor: "#5C7A92"
    }
  },
  {
    slug: "franconia",
    name: "Franconia",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3312, longitude: -75.3546 },
    zipCodes: ["18924"],
    serviceAreaHighlights: [
      "Rural character",
      "Agricultural heritage",
      "Growing residential areas"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "franconia-door-quotes.jpg",
      alt: "Franconia Door Quotes - Rural Door Installation",
      dominantColor: "#7A8B6F"
    }
  },
  {
    slug: "frederick",
    name: "Frederick",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3987, longitude: -75.4146 },
    zipCodes: ["19435"],
    serviceAreaHighlights: [
      "Small town atmosphere",
      "Historic homes",
      "Quiet residential streets"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "frederick-door-quotes.jpg",
      alt: "Frederick Door Quotes - Small Town Door Services",
      dominantColor: "#8B7E6A"
    }
  },
  {
    slug: "gilbertsville",
    name: "Gilbertsville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3157, longitude: -75.6096 },
    zipCodes: ["19525"],
    serviceAreaHighlights: [
      "Growing community",
      "Suburban development",
      "Family neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "gilbertsville-door-quotes.jpg",
      alt: "Gilbertsville Door Quotes - Suburban Door Installation",
      dominantColor: "#6D8B7E"
    }
  },
  {
    slug: "gladwyne",
    name: "Gladwyne",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0482, longitude: -75.2724 },
    zipCodes: ["19035"],
    population: 4050,
    serviceAreaHighlights: [
      "Prestigious Main Line community",
      "Luxury estates",
      "Wooded hillside settings"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "gladwyne-door-quotes.jpg",
      alt: "Gladwyne Door Quotes - Luxury Estate Door Installation",
      dominantColor: "#8A7B6D"
    }
  },
  {
    slug: "glenside",
    name: "Glenside",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1043, longitude: -75.1532 },
    zipCodes: ["19038"],
    population: 8384,
    serviceAreaHighlights: [
      "Walkable downtown area",
      "Historic neighborhoods",
      "Tree-lined streets"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "glenside-door-quotes.jpg",
      alt: "Glenside Door Quotes - Downtown Door Services",
      dominantColor: "#6E8595"
    }
  },
  {
    slug: "green-lane",
    name: "Green Lane",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3376, longitude: -75.4713 },
    zipCodes: ["18054"],
    population: 508,
    serviceAreaHighlights: [
      "Small borough charm",
      "Near Green Lane Park",
      "Peaceful setting"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "green-lane-door-quotes.jpg",
      alt: "Green Lane Door Quotes - Countryside Door Installation",
      dominantColor: "#7B9169"
    }
  },
  {
    slug: "gwynedd",
    name: "Gwynedd",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1801, longitude: -75.2396 },
    zipCodes: ["19436"],
    serviceAreaHighlights: [
      "Residential township",
      "Community parks",
      "Family-friendly area"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "gwynedd-door-quotes.jpg",
      alt: "Gwynedd Door Quotes - Township Door Services",
      dominantColor: "#6B8A7C"
    }
  },
  {
    slug: "gwynedd-valley",
    name: "Gwynedd Valley",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1751, longitude: -75.2557 },
    zipCodes: ["19437"],
    population: 3412,
    serviceAreaHighlights: [
      "Suburban community",
      "Quality schools",
      "Residential neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "gwynedd-valley-door-quotes.jpg",
      alt: "Gwynedd Valley Door Quotes - Valley Door Installation",
      dominantColor: "#7A8E82"
    }
  },
  {
    slug: "harleysville",
    name: "Harleysville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2773, longitude: -75.3863 },
    zipCodes: ["19438"],
    population: 9286,
    serviceAreaHighlights: [
      "Historic town center",
      "Mix of old and new homes",
      "Strong community spirit"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "harleysville-door-quotes.jpg",
      alt: "Harleysville Door Quotes - Historic Town Door Services",
      dominantColor: "#8B7D6B"
    }
  },
  {
    slug: "hatboro",
    name: "Hatboro",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1762, longitude: -75.1090 },
    zipCodes: ["19040"],
    population: 7393,
    serviceAreaHighlights: [
      "Charming downtown",
      "Historic architecture",
      "Community events"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "hatboro-door-quotes.jpg",
      alt: "Hatboro Door Quotes - Borough Door Installation",
      dominantColor: "#6D8693"
    }
  },
  {
    slug: "hatfield",
    name: "Hatfield",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2765, longitude: -75.2974 },
    zipCodes: ["19440"],
    population: 3290,
    serviceAreaHighlights: [
      "Small town character",
      "Growing business district",
      "Residential development"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "hatfield-door-quotes.jpg",
      alt: "Hatfield Door Quotes - Town Door Services",
      dominantColor: "#7A8B7F"
    }
  },
  {
    slug: "haverford",
    name: "Haverford",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0137, longitude: -75.3057 },
    zipCodes: ["19041"],
    population: 48491,
    serviceAreaHighlights: [
      "Prestigious Main Line location",
      "Historic college town",
      "Beautiful tree-lined streets"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "haverford-door-quotes.jpg",
      alt: "Haverford Door Quotes - Main Line Door Installation",
      dominantColor: "#8B7A68"
    }
  },
  {
    slug: "horsham",
    name: "Horsham",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1784, longitude: -75.1296 },
    zipCodes: ["19044"],
    population: 14842,
    serviceAreaHighlights: [
      "Business and residential mix",
      "Corporate headquarters",
      "Modern developments"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "horsham-door-quotes.jpg",
      alt: "Horsham Door Quotes - Corporate & Residential Doors",
      dominantColor: "#5D7B8F"
    }
  },
  {
    slug: "huntingdon-valley",
    name: "Huntingdon Valley",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1312, longitude: -75.0730 },
    zipCodes: ["19006"],
    population: 7240,
    serviceAreaHighlights: [
      "Affluent residential area",
      "Large lot properties",
      "Country club community"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "huntingdon-valley-door-quotes.jpg",
      alt: "Huntingdon Valley Door Quotes - Upscale Door Installation",
      dominantColor: "#7C8D7E"
    }
  },
  {
    slug: "jenkintown",
    name: "Jenkintown",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0962, longitude: -75.1257 },
    zipCodes: ["19046"],
    population: 4422,
    serviceAreaHighlights: [
      "Walkable downtown borough",
      "Historic architecture",
      "Easy rail access to Philadelphia"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "jenkintown-door-quotes.jpg",
      alt: "Jenkintown Door Quotes - Downtown Borough Door Services",
      dominantColor: "#6E8397"
    }
  },
  {
    slug: "king-of-prussia",
    name: "King of Prussia",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0893, longitude: -75.3799 },
    zipCodes: ["19406"],
    population: 20382,
    serviceAreaHighlights: [
      "Major retail and business hub",
      "Residential communities",
      "Growing commercial district"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "king-of-prussia-door-quotes.jpg",
      alt: "King of Prussia Door Quotes - Commercial & Home Door Services",
      dominantColor: "#5C7A92"
    }
  },
  {
    slug: "kulpsville",
    name: "Kulpsville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2418, longitude: -75.3446 },
    zipCodes: ["19443"],
    serviceAreaHighlights: [
      "Suburban neighborhood",
      "Family homes",
      "Community amenities"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "kulpsville-door-quotes.jpg",
      alt: "Kulpsville Door Quotes - Neighborhood Door Installation",
      dominantColor: "#7B8C80"
    }
  },
  {
    slug: "lafayette-hill",
    name: "Lafayette Hill",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0893, longitude: -75.2560 },
    zipCodes: ["19444"],
    population: 10226,
    serviceAreaHighlights: [
      "Hillside community",
      "Scenic views",
      "Mix of housing styles"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "lafayette-hill-door-quotes.jpg",
      alt: "Lafayette Hill Door Quotes - Hillside Door Services",
      dominantColor: "#6D8A79"
    }
  },
  {
    slug: "lansdale",
    name: "Lansdale",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2415, longitude: -75.2838 },
    zipCodes: ["19446"],
    population: 16269,
    serviceAreaHighlights: [
      "Historic downtown",
      "Rail transportation hub",
      "Diverse neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "lansdale-door-quotes.jpg",
      alt: "Lansdale Door Quotes - Historic Town Door Installation",
      dominantColor: "#8B7E6C"
    }
  },
  {
    slug: "lederach",
    name: "Lederach",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2312, longitude: -75.3185 },
    zipCodes: ["19450"],
    serviceAreaHighlights: [
      "Small community",
      "Residential area",
      "Peaceful setting"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "lederach-door-quotes.jpg",
      alt: "Lederach Door Quotes - Community Door Services",
      dominantColor: "#7A8B7D"
    }
  },
  {
    slug: "mainland",
    name: "Mainland",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2543, longitude: -75.2968 },
    zipCodes: ["19451"],
    serviceAreaHighlights: [
      "Suburban setting",
      "Residential neighborhoods",
      "Growing area"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "mainland-door-quotes.jpg",
      alt: "Mainland Door Quotes - Suburban Door Installation",
      dominantColor: "#6C8B82"
    }
  },
  {
    slug: "merion-station",
    name: "Merion Station",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0037, longitude: -75.2502 },
    zipCodes: ["19066"],
    population: 5381,
    serviceAreaHighlights: [
      "Main Line community",
      "Historic homes",
      "Rail station access"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "merion-station-door-quotes.jpg",
      alt: "Merion Station Door Quotes - Main Line Door Services",
      dominantColor: "#8B7B69"
    }
  },
  {
    slug: "mont-clare",
    name: "Mont Clare",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1437, longitude: -75.5107 },
    zipCodes: ["19453"],
    serviceAreaHighlights: [
      "Canal-side community",
      "Historic character",
      "Residential area"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "mont-clare-door-quotes.jpg",
      alt: "Mont Clare Door Quotes - Canal Side Door Installation",
      dominantColor: "#6D8895"
    }
  },
  {
    slug: "montgomeryville",
    name: "Montgomeryville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2476, longitude: -75.2446 },
    zipCodes: ["18936"],
    population: 12624,
    serviceAreaHighlights: [
      "Shopping and business district",
      "Modern developments",
      "Convenient location"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "montgomeryville-door-quotes.jpg",
      alt: "Montgomeryville Door Quotes - Modern Door Solutions",
      dominantColor: "#5D7C91"
    }
  },
  {
    slug: "narberth",
    name: "Narberth",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0087, longitude: -75.2599 },
    zipCodes: ["19072"],
    population: 4282,
    serviceAreaHighlights: [
      "Walkable downtown borough",
      "Main Line location",
      "Charming neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "narberth-door-quotes.jpg",
      alt: "Narberth Door Quotes - Downtown Door Installation",
      dominantColor: "#7B8A95"
    }
  },
  {
    slug: "norristown",
    name: "Norristown",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1215, longitude: -75.3399 },
    zipCodes: ["19401", "19403", "19404"],
    population: 34324,
    serviceAreaHighlights: [
      "County seat",
      "Historic downtown",
      "Diverse residential areas"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "norristown-door-quotes.jpg",
      alt: "Norristown Door Quotes - County Seat Door Services",
      dominantColor: "#6E8594"
    }
  },
  {
    slug: "north-wales",
    name: "North Wales",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2109, longitude: -75.2785 },
    zipCodes: ["19454"],
    population: 3229,
    serviceAreaHighlights: [
      "Small borough atmosphere",
      "Rail access",
      "Community events"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "north-wales-door-quotes.jpg",
      alt: "North Wales Door Quotes - Borough Door Installation",
      dominantColor: "#7A8C7E"
    }
  },
  {
    slug: "oaks",
    name: "Oaks",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1273, longitude: -75.4568 },
    zipCodes: ["19456"],
    serviceAreaHighlights: [
      "Business park area",
      "Growing residential",
      "Modern developments"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "oaks-door-quotes.jpg",
      alt: "Oaks Door Quotes - Business Park Door Services",
      dominantColor: "#6B8B78"
    }
  },
  {
    slug: "oreland",
    name: "Oreland",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1137, longitude: -75.1774 },
    zipCodes: ["19075"],
    population: 5678,
    serviceAreaHighlights: [
      "Suburban community",
      "Quality schools",
      "Family neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "oreland-door-quotes.jpg",
      alt: "Oreland Door Quotes - Suburban Door Installation",
      dominantColor: "#7C8D81"
    }
  },
  {
    slug: "palm",
    name: "Palm",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3201, longitude: -75.5424 },
    zipCodes: ["18070"],
    serviceAreaHighlights: [
      "Small community",
      "Residential area",
      "Quiet neighborhood"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "palm-door-quotes.jpg",
      alt: "Palm Door Quotes - Residential Door Services",
      dominantColor: "#7B8C7A"
    }
  },
  {
    slug: "pennsburg",
    name: "Pennsburg",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3901, longitude: -75.4918 },
    zipCodes: ["18073"],
    population: 3843,
    serviceAreaHighlights: [
      "Historic borough",
      "Small town charm",
      "Community-focused"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "pennsburg-door-quotes.jpg",
      alt: "Pennsburg Door Quotes - Historic Door Installation",
      dominantColor: "#8B7E6A"
    }
  },
  {
    slug: "perkiomenville",
    name: "Perkiomenville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2962, longitude: -75.4735 },
    zipCodes: ["18074"],
    serviceAreaHighlights: [
      "Rural setting",
      "Near Perkiomen Creek",
      "Natural surroundings"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "perkiomenville-door-quotes.jpg",
      alt: "Perkiomenville Door Quotes - Rural Door Services",
      dominantColor: "#7A8E6D"
    }
  },
  {
    slug: "plymouth-meeting",
    name: "Plymouth Meeting",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1085, longitude: -75.2746 },
    zipCodes: ["19462"],
    population: 6177,
    serviceAreaHighlights: [
      "Business and retail hub",
      "Residential communities",
      "Convenient location"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "plymouth-meeting-door-quotes.jpg",
      alt: "Plymouth Meeting Door Quotes - Commercial Door Installation",
      dominantColor: "#5C7A91"
    }
  },
  {
    slug: "pottstown",
    name: "Pottstown",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2454, longitude: -75.6496 },
    zipCodes: ["19464"],
    population: 22377,
    serviceAreaHighlights: [
      "Historic industrial town",
      "Revitalized downtown",
      "Diverse neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "pottstown-door-quotes.jpg",
      alt: "Pottstown Door Quotes - Industrial Town Door Services",
      dominantColor: "#6E8693"
    }
  },
  {
    slug: "red-hill",
    name: "Red Hill",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3759, longitude: -75.4818 },
    zipCodes: ["18076"],
    population: 2383,
    serviceAreaHighlights: [
      "Small borough",
      "Historic character",
      "Community spirit"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "red-hill-door-quotes.jpg",
      alt: "Red Hill Door Quotes - Small Borough Door Installation",
      dominantColor: "#8B7B6E"
    }
  },
  {
    slug: "royersford",
    name: "Royersford",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1843, longitude: -75.5377 },
    zipCodes: ["19468"],
    population: 4752,
    serviceAreaHighlights: [
      "Historic borough",
      "Canal town heritage",
      "Growing community"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "royersford-door-quotes.jpg",
      alt: "Royersford Door Quotes - Canal Town Door Services",
      dominantColor: "#6D8895"
    }
  },
  {
    slug: "salford",
    name: "Salford",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3134, longitude: -75.4013 },
    zipCodes: ["18969"],
    serviceAreaHighlights: [
      "Rural township",
      "Agricultural heritage",
      "Growing residential"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "salford-door-quotes.jpg",
      alt: "Salford Door Quotes - Township Door Installation",
      dominantColor: "#7A8B70"
    }
  },
  {
    slug: "salfordville",
    name: "Salfordville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3287, longitude: -75.3946 },
    zipCodes: ["18958"],
    serviceAreaHighlights: [
      "Small community",
      "Residential area",
      "Peaceful setting"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "salfordville-door-quotes.jpg",
      alt: "Salfordville Door Quotes - Village Door Services",
      dominantColor: "#7B8C7C"
    }
  },
  {
    slug: "sassamansville",
    name: "Sassamansville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3137, longitude: -75.5935 },
    zipCodes: ["19472"],
    serviceAreaHighlights: [
      "Rural community",
      "Farmland surroundings",
      "Quiet neighborhood"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "sassamansville-door-quotes.jpg",
      alt: "Sassamansville Door Quotes - Rural Door Installation",
      dominantColor: "#7A8D6F"
    }
  },
  {
    slug: "schwenksville",
    name: "Schwenksville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2562, longitude: -75.4635 },
    zipCodes: ["19473"],
    population: 1385,
    serviceAreaHighlights: [
      "Historic borough",
      "Small town atmosphere",
      "Community events"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "schwenksville-door-quotes.jpg",
      alt: "Schwenksville Door Quotes - Historic Borough Door Services",
      dominantColor: "#8B7D6C"
    }
  },
  {
    slug: "skippack",
    name: "Skippack",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2201, longitude: -75.4157 },
    zipCodes: ["19474"],
    serviceAreaHighlights: [
      "Shopping village",
      "Historic township",
      "Growing community"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "skippack-door-quotes.jpg",
      alt: "Skippack Door Quotes - Village Door Installation",
      dominantColor: "#6C8B80"
    }
  },
  {
    slug: "souderton",
    name: "Souderton",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3123, longitude: -75.3246 },
    zipCodes: ["18964"],
    population: 6730,
    serviceAreaHighlights: [
      "Historic borough",
      "Downtown district",
      "Family community"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "souderton-door-quotes.jpg",
      alt: "Souderton Door Quotes - Downtown Door Services",
      dominantColor: "#7B8A94"
    }
  },
  {
    slug: "spring-house",
    name: "Spring House",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1848, longitude: -75.2202 },
    zipCodes: ["19477"],
    population: 3290,
    serviceAreaHighlights: [
      "Suburban community",
      "Residential neighborhoods",
      "Quality schools"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "spring-house-door-quotes.jpg",
      alt: "Spring House Door Quotes - Suburban Door Installation",
      dominantColor: "#6D8A7B"
    }
  },
  {
    slug: "spring-mount",
    name: "Spring Mount",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2887, longitude: -75.4846 },
    zipCodes: ["19478"],
    serviceAreaHighlights: [
      "Small community",
      "Residential area",
      "Peaceful setting"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "spring-mount-door-quotes.jpg",
      alt: "Spring Mount Door Quotes - Mountain Community Door Services",
      dominantColor: "#7A8C7F"
    }
  },
  {
    slug: "sumneytown",
    name: "Sumneytown",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3301, longitude: -75.4268 },
    zipCodes: ["18084"],
    serviceAreaHighlights: [
      "Small village",
      "Historic character",
      "Quiet neighborhood"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "sumneytown-door-quotes.jpg",
      alt: "Sumneytown Door Quotes - Village Door Installation",
      dominantColor: "#8B7E6B"
    }
  },
  {
    slug: "telford",
    name: "Telford",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3221, longitude: -75.3274 },
    zipCodes: ["18969"],
    population: 4872,
    serviceAreaHighlights: [
      "Historic borough",
      "Main street shopping",
      "Community pride"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "telford-door-quotes.jpg",
      alt: "Telford Door Quotes - Main Street Door Services",
      dominantColor: "#6E8895"
    }
  },
  {
    slug: "tylersport",
    name: "Tylersport",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3690, longitude: -75.3846 },
    zipCodes: ["18971"],
    serviceAreaHighlights: [
      "Rural community",
      "Agricultural area",
      "Peaceful setting"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "tylersport-door-quotes.jpg",
      alt: "Tylersport Door Quotes - Rural Door Installation",
      dominantColor: "#7A8B6E"
    }
  },
  {
    slug: "west-point",
    name: "West Point",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1765, longitude: -75.4707 },
    zipCodes: ["19486"],
    population: 1101,
    serviceAreaHighlights: [
      "Small village",
      "Historic area",
      "Quiet community"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "west-point-door-quotes.jpg",
      alt: "West Point Door Quotes - Village Door Services",
      dominantColor: "#7C8D82"
    }
  },
  {
    slug: "willow-grove",
    name: "Willow Grove",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1440, longitude: -75.1157 },
    zipCodes: ["19090"],
    population: 15726,
    serviceAreaHighlights: [
      "Shopping destination",
      "Naval base heritage",
      "Suburban neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "willow-grove-door-quotes.jpg",
      alt: "Willow Grove Door Quotes - Shopping District Door Installation",
      dominantColor: "#5D7C90"
    }
  },
  {
    slug: "worcester",
    name: "Worcester",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.1887, longitude: -75.3613 },
    zipCodes: ["19490"],
    serviceAreaHighlights: [
      "Rural township",
      "Agricultural character",
      "Growing residential"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "worcester-door-quotes.jpg",
      alt: "Worcester Door Quotes - Township Door Services",
      dominantColor: "#7A8B70"
    }
  },
  {
    slug: "woxall",
    name: "Woxall",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.3348, longitude: -75.2946 },
    zipCodes: ["18979"],
    serviceAreaHighlights: [
      "Small community",
      "Residential area",
      "Quiet setting"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "woxall-door-quotes.jpg",
      alt: "Woxall Door Quotes - Community Door Installation",
      dominantColor: "#7B8C7D"
    }
  },
  {
    slug: "wyncote",
    name: "Wyncote",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0948, longitude: -75.1499 },
    zipCodes: ["19095"],
    population: 3044,
    serviceAreaHighlights: [
      "Historic residential area",
      "Tree-lined streets",
      "Rail access"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "wyncote-door-quotes.jpg",
      alt: "Wyncote Door Quotes - Historic Neighborhood Door Services",
      dominantColor: "#6E8597"
    }
  },
  {
    slug: "wynnewood",
    name: "Wynnewood",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.0079, longitude: -75.2768 },
    zipCodes: ["19096"],
    population: 8257,
    serviceAreaHighlights: [
      "Main Line community",
      "Shopping district",
      "Historic neighborhoods"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "wynnewood-door-quotes.jpg",
      alt: "Wynnewood Door Quotes - Main Line Door Installation",
      dominantColor: "#8B7A69"
    }
  },
  {
    slug: "zieglerville",
    name: "Zieglerville",
    county: "Montgomery County",
    state: "Pennsylvania",
    stateAbbr: "PA",
    coordinates: { latitude: 40.2637, longitude: -75.5388 },
    zipCodes: ["19492"],
    serviceAreaHighlights: [
      "Small village",
      "Rural setting",
      "Historic character"
    ],
    geoMeta: {
      region: "Southeastern Pennsylvania",
      metroArea: "Philadelphia Metro Area"
    },
    heroImage: {
      filename: "zieglerville-door-quotes.jpg",
      alt: "Zieglerville Door Quotes - Rural Village Door Services",
      dominantColor: "#7A8C6F"
    }
  }
];

/**
 * Helper: Lookup location by slug
 */
export const locationsBySlug: Record<string, LocationInfo> = montgomer

yCountyLocations.reduce((acc, loc) => {
  acc[loc.slug] = loc;
  return acc;
}, {} as Record<string, LocationInfo>);

/**
 * Helper: Build location route path
 */
export function getLocationRoute(location: LocationInfo): string {
  return `/pennsylvania/montgomery-county/${location.slug}-door-quotes`;
}

/**
 * Helper: Build location breadcrumbs
 */
export function getLocationBreadcrumbs(location: LocationInfo) {
  return [
    { label: "Home", path: "/" },
    { label: "Pennsylvania", path: "/pennsylvania" },
    { label: "Montgomery County", path: "/pennsylvania/montgomery-county" },
    { label: `${location.name} Door Quotes`, path: getLocationRoute(location) }
  ];
}
