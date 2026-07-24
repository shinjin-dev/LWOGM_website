# Mindanao Map Customization Guide

## Quick Overview
The Mindanao map in your website displays church locations with an interactive SVG map. Everything is editable and requires **no external APIs** — it's all self-contained.

---

## 1. Adding or Editing Churches

### Edit `js/data.js`

#### Add a New Daughter Church
```javascript
const daughterChurches = [
  // ... existing churches ...
  { 
    id: "dc-05", 
    name: "Living Word of God Ministries", 
    address: "City Name, Province, Philippines", 
    pastor: "Pastor Name", 
    description: "Brief description of this church location.",
    image: null, 
    lat: 7.123456,     // ← Your church's latitude
    lng: 126.123456,   // ← Your church's longitude
    kind: "daughter" 
  }
];
```

**How to get coordinates:**
- Go to [Google Maps](https://maps.google.com)
- Search for your church location or address
- Right-click → **Copy coordinates** (format: `7.123456, 126.123456`)
- Paste into `lat` and `lng` fields

#### Edit Mother Church
Update the `motherChurch` object at the top of `data.js`:
```javascript
const motherChurch = {
  id: "mother-church",
  name: "Living Word of God Ministries",
  type: "Mother Church",
  address: "Your Mother Church Address",
  pastor: "Your Pastor's Name",
  description: "Description of the mother church.",
  image: null,
  lat: 7.467238914201871,   // Update these with actual coordinates
  lng: 125.82963481780905,
  kind: "mother"
};
```

---

## 2. Customizing the Mindanao Map Outline

### Edit `js/map.js` — Mindanao SVG Path

The map outline is defined in the SVG `<path>` element. Currently it's a **simplified shape**. You can:

#### Option A: Use a More Accurate Outline
Replace the `d` attribute in the mindanaoOutline path. Here's a **more detailed Mindanao outline**:

```javascript
mindanaoOutline.setAttribute("d", `
  M 180 120 L 220 110 L 260 100 L 310 95 L 340 110 L 360 130 L 375 115 L 390 125
  L 410 110 L 430 140 L 450 135 L 470 160 L 490 150 L 510 190 L 530 180 L 545 220
  L 555 260 L 560 300 L 550 340 L 530 360 L 520 385 L 500 400 L 475 410 L 455 400
  L 440 425 L 420 430 L 400 445 L 380 440 L 360 455 L 340 450 L 320 465 L 280 455
  L 250 470 L 220 460 L 190 470 L 160 450 L 140 420 L 125 390 L 110 350 L 105 310
  L 115 270 L 120 230 L 130 190 L 140 160 L 160 140 L 180 120 Z
`);
```

#### Option B: Customize the Path Yourself
The path uses **SVG commands** (easier than you might think):
- `M x y` = **Move** to starting point
- `L x y` = **Line** to point (coordinates: 0–1000 pixels)
- `Z` = **Close** the shape

Example: To add a peninsula or adjust the coastline, insert new `L` commands with updated coordinates.

**Tip:** Use an online [SVG Path Editor](https://yqnn.github.io/svg-path-editor/) to visualize and edit the shape visually.

---

## 3. Map Display Colors

### Edit `css/tokens.css`

The map uses these colors — update them to match your brand:

```css
:root {
  --color-green:      #C8DC00;  /* Daughter church pins */
  --color-red:        #DC143C;  /* Mother church pin */
  --color-surface:    #FFFFFF;  /* Map background */
  --color-bg-alt:     #F1ECDF;  /* Map canvas bg */
  --color-line:       #E4DFD0;  /* Map outline stroke */
  --color-ink:        #1E211C;  /* Text on map labels */
}
```

---

## 4. Adjusting the Coordinate Projection

The map automatically scales all churches to fit the Mindanao region. The projection is defined in `js/map.js`:

```javascript
function projectMindanao(lat, lng) {
  const minLat = 5.0, maxLat = 9.6;      // Mindanao latitude range
  const minLng = 123.0, maxLng = 127.0;  // Mindanao longitude range
  
  const x = ((lng - minLng) / (maxLng - minLng)) * (VIEW_W * 0.8) + (VIEW_W * 0.1);
  const y = ((maxLat - lat) / (maxLat - minLat)) * (VIEW_H * 0.8) + (VIEW_H * 0.1);
  return { x, y };
}
```

**If your churches fall outside these bounds**, adjust `minLat`, `maxLat`, `minLng`, `maxLng` to match your coverage area.

---

## 5. Pin Styling

### Mother Church Pin
- **Color:** Red (`var(--color-red)`)
- **Size:** Larger (radius 10px)
- **Label:** "MOTHER CHURCH" appears above
- **Effect:** Pulse animation (optional)

### Daughter Church Pins
- **Color:** Lime green (`var(--color-green)`)
- **Size:** Smaller (radius 7px)
- **Label:** None

**To customize pin behavior**, edit the pins section in `js/map.js` (around line 65–100).

---

## 6. Hover/Click Behavior

When visitors **click a pin**:
1. An **info card** appears showing church details
2. Card displays: Name, Address, Type/Pastor, Description
3. Close with Esc key or by clicking outside

To customize the card, edit the `showCard()` function in `js/map.js`.

---

## 7. Practical Example: Adding Your 6th Church

### Step 1: Get coordinates from Google Maps
Search: "San Fernando, Bukidnon Philippines" → Copy coordinates

### Step 2: Add to `js/data.js`
```javascript
const daughterChurches = [
  // ... existing 4 churches ...
  { 
    id: "dc-05", 
    name: "Living Word of God Ministries", 
    address: "San Fernando, Bukidnon, Philippines", 
    pastor: "[Pastor Name]", 
    description: "Serving the community of San Fernando.", 
    image: null, 
    lat: 7.5678, 
    lng: 124.5678, 
    kind: "daughter" 
  }
];
```

### Step 3: Test in browser
Refresh the page — your new pin appears automatically! 🎉

---

## 8. Troubleshooting

| Issue | Solution |
|-------|----------|
| Pins appear outside map | Check lat/lng coordinates are correct; adjust `minLat/maxLat/minLng/maxLng` |
| Map outline looks wrong | Use the more detailed SVG path (Option B above) or adjust individual path points |
| Info card not showing | Check browser console for errors; ensure `data.js` loads before `map.js` |
| Colors not changing | Clear browser cache (Ctrl+Shift+Delete) |

---

## 9. Advanced: Real Map Integration

If you want a **real map provider** later (Google Maps, Leaflet, MapBox):
1. Replace the SVG outline with an embedded map widget
2. Keep the `allChurches` array in `data.js` unchanged
3. Update `map.js` to render pins using the new provider's API
4. The rest of your site logic stays the same!

---

**Questions?** All pin data is in `js/data.js` — keep it updated as your ministry grows! 🙏
