// Everything the partner may want to reword lives in this one file.
// PLACEHOLDERS: confirm the styles, sizes and lengths with her first.

// Use her real business name only after she says it can be public.
export const BUSINESS_NAME = "Braids by appointment";

export const STYLES = [
  { name: "Box braids", strands: 4, twisted: false },
  { name: "Knotless braids", strands: 6, twisted: false },
  { name: "Cornrows", strands: 8, twisted: false },
  { name: "Twists", strands: 5, twisted: true },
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
