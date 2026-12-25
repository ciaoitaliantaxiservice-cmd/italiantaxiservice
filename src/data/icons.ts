/**
 * The icons the site uses, by role. Each maps to one Lucide icon in
 * src/components/Icon.tsx, and only these are imported.
 *
 * The union lives here rather than in the component because .ts modules
 * (the content files) import it without pulling in React.
 */
export type IconName =
  | 'check' //        hero checklist
  | 'tag' //          price / get a quote
  | 'map-pin' //      locations, local knowledge
  | 'car' //          vehicles, city-to-city
  | 'clock' //        time, driver days
  | 'plane' //        airport transfers
  | 'shield-check' // reliability
  | 'messages' //     one contact for the whole booking
  | 'mail' //         email
  | 'menu' //         mobile menu button, closed
  | 'close' //        mobile menu button, open (Lucide x)
  | 'chevron-down' // FAQ open/closed marker
  | 'chevron-left' // carousel: previous
  | 'chevron-right' // carousel: next
  | 'users' //        vehicle: passengers
  | 'luggage' //      vehicle: suitcases
  | 'home' // header: home
  | 'book-open' // blog
  | 'star' // hotel star rating
  | 'wifi' // vehicle: Wi-Fi
  | 'air-vent' // vehicle: air conditioning
  | 'baby' // vehicle: child seat
  | 'armchair' // vehicle: comfort level
  | 'landmark' // history / sights
  | 'utensils' // food
  | 'palette' // art
  | 'church' // religion
  | 'play' // video placeholder
  | 'train' // railway station
  | 'ship' // cruise port
  | 'route' // intercity route
  | 'calendar' // date
  | 'hotel' // hotels
  | 'arrow-right' // card link arrow
  | 'timer' // punctual
  | 'shopping-bag' // outlets, shopping
  | 'mountain' // lakes and mountains
  | 'briefcase' // business travel
  | 'building' // trade fairs, business district
  | 'shirt' // fashion
  | 'plus' // accordion: closed
  | 'plane-landing' // arrivals airport
  | 'shield-alert' // restricted traffic zone
  | 'footprints' // pedestrian streets
  | 'signpost' // drop-off point
  | 'wine' // wine country
  | 'gem' // leather and gold
  | 'scissors' // artisan workshops
  // Venice page
  | 'bridge' // bridges with steps
  | 'waves' // the lagoon, acqua alta
  | 'sailboat' // boats, gondola
  | 'flame' // Murano glass furnaces
  | 'umbrella' // the Lido beach
  | 'sun' // weather: sunny
  | 'cloud' // weather: cloudy
  | 'cloud-sun' // weather: mixed
  | 'cloud-fog' // weather: fog
  | 'cloud-rain' // weather: rain
  | 'drama' // Carnival masks
  | 'ticket' // access fee, ticketed sights
  | 'external-link' // link to another site, new tab
  // Naples and Amalfi Coast pages
  | 'anchor' // piers, cruise port
  | 'castle' // UNESCO old town, castles
  | 'parking' // parking on the coast road
  | 'citrus' // lemon season
  | 'flag' // end of a day plan
  | 'pizza' // street food
  | 'tree-pine' // nativity market season
  | 'thermometer' // temperatures
  | 'arrow-left' // back a step
  // Homepage instant quote
  | 'minus' // passenger stepper: fewer
  | 'arrow-up-down' // swap pickup and destination
  | 'send' // send the quote request
  | 'trending-up'; // homepage: "We're growing"
