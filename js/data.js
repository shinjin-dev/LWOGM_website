/* ==========================================================================
   CHURCH LOCATION DATA
   --------------------------------------------------------------------------
   Edit this file to add, remove, or update churches. Each entry becomes a
   pin on the interactive map and a card in the info panel.

   To add a new daughter church: copy an object inside `daughterChurches`,
   paste it as a new entry, then update the fields. lat/lng accept any
   real-world decimal coordinates (e.g. from Google Maps "copy coordinates").
   ========================================================================== */

const motherChurch = {
  id: "mother-church",
  name: "Living Word of God Ministries",
  type: "Mother Church",
  address: "Tagum, Davao del Norte, Philippines",
  pastor: "[Pastor / Overseer Name Placeholder]",
  description: "The Mother Church of Living Word of God Ministries, rooted in Davao del Norte and serving as the spiritual heart of our growing family of churches across Mindanao.",
  image: null,
  lat: 7.467238914201871,
  lng: 125.82963481780905,
  kind: "mother"
};

/* Mindanao daughter churches — Living Word of God Ministries locations */
const daughterChurches = [
  { id: "dc-01", name: "Living Word of God Ministries", address: "Santo Tomas, Davao del Norte, Philippines", pastor: "[Pastor Placeholder]", description: "Serving the community of Santo Tomas with faith and dedication.", image: null, lat: 7.560477009730122, lng: 125.62264401905999, kind: "daughter" },
  { id: "dc-02", name: "Living Word of God Ministries", address: "Compostela, Davao de Oro, Philippines", pastor: "[Pastor Placeholder]", description: "Bringing the Word to the people of Compostela.", image: null, lat: 7.681288761171705, lng: 126.18618876966386, kind: "daughter" },
  { id: "dc-03", name: "Living Word of God Ministries", address: "Claver, Surigao del Norte, Philippines", pastor: "[Pastor Placeholder]", description: "Extending our ministry to northern Mindanao.", image: null, lat: 9.574982816686147, lng: 125.73522281939763, kind: "daughter" },
  { id: "dc-04", name: "Living Word of God Ministries", address: "Maragusan (San Mariano), Davao de Oro, Philippines", pastor: "[Pastor Placeholder]", description: "Spreading God's Word in the Maragusan area.", image: null, lat: 7.321805861679834, lng: 126.15330968567669, kind: "daughter" }
];

/* All churches combined, tagged, for the map layer */
const allChurches = [
  { ...motherChurch, kind: "mother" },
  ...daughterChurches.map(c => ({ ...c, kind: "daughter" }))
];
