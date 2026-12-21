// Where Sky Soft's clients are, for the clients section (ClientsSimple.jsx and ClientsDotted.jsx).
// The company has more than 60,000 clients. The page groups the places by region and never
// says that some of them have fewer clients.

// Most clients first
export const TIERS = [
  'main', // Egypt and Saudi Arabia: most of the clients
  'region', // the rest of the Arab world
  'far', // outside the Middle East
];

//   lon, lat  the pin; for 'main' places, near the edge of the country the name sits against
//   label     where the name sits around the pin: center | up | down | left | right
//             (map directions, so they stay put in Arabic)
//   sm        the same, on phones; none hides the name there, and the key under the map
//             names the place instead (the Gulf is too small on a phone for every name)
//   dot       a region place too small to see filled in, so it keeps a dot (Bahrain)
export const PLACES = [
  { id: 'eg', tier: 'main', lon: 26.5, lat: 24, label: 'down', sm: 'down' },
  { id: 'sa', tier: 'main', lon: 45, lat: 16, label: 'down', sm: 'down' },
  // the rest of the Arab world, west to east
  { id: 'ly', tier: 'region', lon: 17.5, lat: 27, label: 'center', sm: 'center' },
  { id: 'jo', tier: 'region', lon: 36, lat: 31.1, label: 'up', sm: 'up' },
  { id: 'bh', tier: 'region', lon: 50.55, lat: 26.05, label: 'up', sm: 'none', dot: true },
  { id: 'qa', tier: 'region', lon: 51.6, lat: 25.9, label: 'right', sm: 'none' },
  { id: 'ae', tier: 'region', lon: 54.3, lat: 23.5, label: 'down', sm: 'up' },
  { id: 'om', tier: 'region', lon: 59.5, lat: 21, label: 'right', sm: 'center' },
  { id: 'br', tier: 'far', lon: -51.5, lat: -11, label: 'right', sm: 'right' },
  { id: 'gw', tier: 'far', lon: -15.1, lat: 12, label: 'left', sm: 'left' },
  // which Congo was not said: this spot on the river sits between Brazzaville and Kinshasa
  { id: 'cg', tier: 'far', lon: 15.3, lat: -4.3, label: 'right', sm: 'right' },
];

// The head office in Hadayek El Ahram, Giza: Egypt and Saudi Arabia glow out from here on the dotted map
export const HQ = { lon: 31.1, lat: 29.97 };

// What phones show of the dotted map: the part of the world from Brazil to the Gulf
export const PHONE_VIEW = { west: -62, east: 64, north: 44, south: -36 };
