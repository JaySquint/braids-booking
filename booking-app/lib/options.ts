// Everything the partner may want to reword lives in this one file.
// The styles, sizes and lengths were checked with her in December 2026.

// The product's name, not her business name.
export const BUSINESS_NAME = "Braid Up";

// She asked for this one. A custom look is hard to describe, so it needs an
// inspo pic.
export const CUSTOM_STYLE = "Custom";

export const STYLES = [
  { name: "Box braids", strands: 4, twisted: false },
  { name: "Knotless braids", strands: 6, twisted: false },
  { name: "Cornrows", strands: 8, twisted: false },
  { name: "Twists", strands: 5, twisted: true },
  { name: CUSTOM_STYLE, strands: 5, twisted: false, mixed: true },
];

export const SIZES = ["Small", "Medium", "Large", "Not sure"];

export const LENGTHS = ["Shoulder", "Mid-back", "Waist", "Not sure"];

// From discovery: she always asks who supplies the hair, and charges more when
// it's her.
export const HAIR = ["Bringing my own", "Need it supplied (costs extra)"];

// From discovery: she asks whether hair will arrive like this. If it won't,
// she plans a longer appointment.
export const PREP = [
  "Washed",
  "Detangled",
  "Stretched",
  "Free of oils and butters",
];
