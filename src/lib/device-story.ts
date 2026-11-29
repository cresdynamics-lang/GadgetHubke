/**
 * Section headings and lines for the Mac and iPad product pages ("feel" sections).
 * Each model on sale has its own copy, so no two pages read the same; older models
 * fall back to copy built from their own data. Facts follow Apple's published specs.
 */
import type { MacModel } from "./mac/models";
import type { IpadModel } from "./ipad/models";

export type StoryLine = { h: string; p: string };

export type MacStory = {
  thin: StoryLine;
  display: StoryLine;
  keyboard: StoryLine;
  performance: StoryLine;
  battery: StoryLine;
  camera: StoryLine;
  ports: StoryLine;
  colour: StoryLine;
};

export type IpadStory = {
  thin: StoryLine;
  display: StoryLine;
  pencil: StoryLine;
  performance: StoryLine;
  camera: StoryLine;
  battery: StoryLine;
  ports: StoryLine;
  colour: StoryLine;
};

const MAC: Record<string, Partial<MacStory>> = {
  "macbook-neo-13": {
    thin: { h: "A real MacBook, at the lowest price.", p: "1.23 kg in an aluminium body, light enough for a school bag every day." },
    display: { h: "A sharp 13-inch screen for school and work.", p: "2408 × 1506 at 219 pixels per inch and 500 nits: clear text for long reading and notes." },
    performance: { h: "A18 Pro: quick for everyday work.", p: "The A18 Pro chip handles browsing, Google Docs, Office, Zoom and streaming with ease, and there is no fan, so it is silent. Choose a MacBook Air for heavier photo or video work." },
    battery: { h: "Through a full school day.", p: "Apple rates it at up to 16 hours of video and 11 hours of web browsing. It charges over USB-C." },
    camera: { h: "Ready for online classes.", p: "Built-in camera, mics and speakers for calls, lectures and meetings." },
    keyboard: { h: "A full-size keyboard and trackpad.", p: "Comfortable for long essays, reports and spreadsheets." },
    ports: { h: "Two USB-C ports and a headphone jack.", p: "One USB 3 port that also charges and drives a monitor, and one USB 2 port." },
    colour: { h: "Four colours.", p: "Silver, Blush, Citrus or Indigo. Tell us which you want and we confirm stock on WhatsApp." },
  },
  "macbook-air-13-m5": {
    thin: { h: "1.13 cm thin. 1.23 kg.", p: "The 13-inch Air goes in any bag, every day, without you noticing it is there." },
    display: { h: "A bright 13.6-inch Liquid Retina screen.", p: "2560 × 1664 at 224 pixels per inch, 500 nits and a billion colours, with True Tone that adjusts to the room." },
    performance: { h: "M5: fast, and completely silent.", p: "A 10-core CPU and 16GB memory as standard: Office, dozens of browser tabs, Zoom and photo editing all at once. There is no fan, so it never makes a sound." },
    battery: { h: "All day, then the evening too.", p: "Apple rates it at up to 18 hours of video and 15 hours of web browsing, from a 53.8 Wh battery. MagSafe 3 charging." },
    camera: { h: "You look good on every call.", p: "12MP Center Stage camera keeps you in frame, with Desk View to show papers on the desk, four speakers and three mics." },
    ports: { h: "MagSafe, two Thunderbolt ports.", p: "MagSafe 3 charging frees both Thunderbolt 4 ports. Drives up to two external displays." },
    colour: { h: "Four finishes.", p: "Sky Blue, Silver, Starlight or Midnight." },
  },
  "macbook-air-15-m5": {
    thin: { h: "A 15-inch screen at 1.51 kg.", p: "1.15 cm thin: the big-screen Air still slides into a normal laptop bag." },
    display: { h: "15.3 inches for two windows side by side.", p: "2880 × 1864 at 224 pixels per inch and 500 nits: a spreadsheet and an email next to each other, both readable." },
    performance: { h: "M5 in a bigger body. Still silent.", p: "10-core CPU, 10-core GPU and 16GB memory as standard. Fanless, so long workdays stay quiet." },
    battery: { h: "The biggest Air battery.", p: "A 66.5 Wh battery rated at up to 18 hours of video and 15 hours of web browsing. MagSafe 3 charging." },
    camera: { h: "Six speakers with real bass.", p: "12MP Center Stage camera with Desk View, and a six-speaker system with force-cancelling woofers for films and calls." },
    ports: { h: "MagSafe and two Thunderbolt ports.", p: "Runs two external displays with the built-in screen still on: three screens for spreadsheet and finance work." },
    colour: { h: "Four finishes.", p: "Sky Blue, Silver, Starlight or Midnight." },
  },
  "macbook-pro-14-m5": {
    thin: { h: "A Pro you can carry.", p: "1.55 kg with a fan, HDMI and an SD slot built in: everything for a shoot or a client meeting in one bag." },
    display: { h: "Liquid Retina XDR: the Pro screen.", p: "14.2 inches, 1,000 nits full-screen and 1,600 nits peak HDR, with 120Hz ProMotion. Nano-texture glass is an option for bright offices." },
    performance: { h: "M5 with a fan for long jobs.", p: "10-core CPU and 10-core GPU with the active cooling the Air does not have, so 4K exports and long builds keep full speed." },
    battery: { h: "Up to 24 hours.", p: "Apple rates it at up to 24 hours of video streaming. MagSafe 3 charging." },
    camera: { h: "Studio sound in a laptop.", p: "12MP Center Stage camera with Desk View, six speakers with force-cancelling woofers and studio-quality mics." },
    ports: { h: "No dongles.", p: "Three Thunderbolt 4 ports, HDMI, an SDXC card slot, MagSafe 3 and a headphone jack. Up to two external displays." },
    colour: { h: "Space Black or Silver.", p: "Space Black resists fingerprints; Silver is the classic Pro." },
  },
  "macbook-pro-14-m5-pro": {
    thin: { h: "M5 Pro power, 14-inch size.", p: "For people who edit, build or render on the move." },
    display: { h: "Liquid Retina XDR.", p: "14.2 inches, 1,000 nits full-screen, 1,600 nits peak HDR and 120Hz ProMotion." },
    performance: { h: "18-core CPU. 20-core GPU.", p: "M5 Pro for 4K and 8K timelines, large code builds and 3D, with cooling for hours of full load." },
    battery: { h: "Up to 24 hours.", p: "Apple rates it at up to 24 hours of video streaming. MagSafe 3 fast charging." },
    camera: { h: "Studio sound in a laptop.", p: "12MP Center Stage camera with Desk View and six speakers." },
    ports: { h: "Thunderbolt 5.", p: "Three Thunderbolt 5 ports, HDMI, an SDXC card slot, MagSafe 3 and a headphone jack." },
    colour: { h: "Space Black or Silver.", p: "Two Pro finishes." },
  },
  "macbook-pro-16-m5-pro": {
    thin: { h: "The biggest MacBook screen.", p: "16.2 inches and 2.14 kg: built for the desk and the studio, still portable for the shoot." },
    display: { h: "16.2-inch Liquid Retina XDR.", p: "3456 × 2234, 1,000 nits full-screen, 1,600 nits peak HDR and 120Hz ProMotion. The screen colourists and photographers grade on." },
    performance: { h: "18-core CPU. 20-core GPU.", p: "M5 Pro, with the largest cooling system in a MacBook so long renders, exports and simulations hold full speed." },
    battery: { h: "Up to 24 hours.", p: "Apple rates it at up to 24 hours of video streaming. MagSafe 3 fast charging." },
    camera: { h: "Six speakers, studio mics.", p: "12MP Center Stage camera with Desk View, six speakers with force-cancelling woofers and Spatial Audio." },
    ports: { h: "Thunderbolt 5 everywhere.", p: "Three Thunderbolt 5 ports, HDMI, an SDXC card slot, MagSafe 3 and a headphone jack." },
    colour: { h: "Space Black or Silver.", p: "Two Pro finishes." },
  },
};

function macDefaults(m: MacModel, thicknessMm: number): MacStory {
  const pro = m.family === "Pro";
  const nits = m.display.peakHdrNits
    ? `${m.display.brightnessNits} nits full-screen and ${m.display.peakHdrNits} nits peak HDR`
    : `${m.display.brightnessNits} nits`;
  return {
    thin: {
      h: pro ? `${m.screenInches}-inch Pro, ${m.weightKg} kg.` : `About ${thicknessMm} mm thin, ${m.weightKg} kg.`,
      p: pro ? "Built for long work sessions, with a fan for sustained speed." : "Light enough to carry every day.",
    },
    display: {
      h: `${m.display.diagonal}-inch ${m.display.panel}.`,
      p: `${m.display.resolution} at ${m.display.ppi} pixels per inch and ${nits}${m.display.promotion ? ", with 120Hz ProMotion" : ""}.`,
    },
    keyboard: { h: "Backlit keyboard and Touch ID.", p: "A large Force Touch trackpad and Touch ID to unlock and pay." },
    performance: {
      h: `${m.chip}${m.cpuCores && !/confirm/i.test(m.cpuCores) ? `, ${m.cpuCores} CPU` : ""}.`,
      p: m.fanless ? "No fan, so it is silent under any load." : "Active cooling keeps full speed through long exports and builds.",
    },
    battery: {
      h: `Up to ${m.batteryVideoHours} hours of video.`,
      p: `Apple's rating for a new battery${m.batteryWebHours ? `; up to ${m.batteryWebHours} hours of web browsing` : ""}. ${m.magsafe ? "MagSafe 3 charging." : "Charges over USB-C."}`,
    },
    camera: { h: "Ready for the meeting.", p: `${m.camera}. ${m.speakers}.` },
    ports: { h: "Ports.", p: m.ports.join(", ") + "." },
    colour: { h: "Pick a finish.", p: "" },
  };
}

export function macStory(m: MacModel, thicknessMm: number): MacStory {
  const base = macDefaults(m, thicknessMm);
  return { ...base, ...(MAC[m.id] ?? {}), keyboard: MAC[m.id]?.keyboard ?? base.keyboard };
}

const IPAD: Record<string, Partial<IpadStory>> = {
  "ipad-a16": {
    thin: { h: "Light enough for a school bag.", p: "7 mm thin and 477 g, in Blue, Pink, Yellow or Silver." },
    display: { h: "An 11-inch Liquid Retina screen.", p: "2360 × 1640 at 264 pixels per inch and 500 nits, with True Tone: easy on the eyes for homework and long videos." },
    pencil: { h: "Notes and drawing with Apple Pencil.", p: "Works with Apple Pencil (USB-C) and Apple Pencil (1st generation). Try it here with your mouse or finger." },
    performance: { h: "A16: smooth for homework and games.", p: "Quick for apps, browsing, Zoom classes and most games. It does not run Apple Intelligence; the iPad Air does." },
    camera: { h: "Calls in landscape.", p: "12MP Center Stage front camera on the long edge, so you stay centred on video calls, and landscape stereo speakers." },
    battery: { h: "A full day of classes.", p: "Apple rates it at up to 10 hours of web browsing or video on Wi-Fi. USB-C charging." },
    ports: { h: "USB-C, Wi-Fi 6.", p: "Charges and connects over USB-C. Cellular models take a SIM or eSIM." },
    colour: { h: "Four colours.", p: "Blue, Pink, Yellow or Silver." },
  },
  "ipad-air-11-m4": {
    thin: { h: "6.1 mm. 464 g.", p: "Light enough to hold for a whole lecture or a long book." },
    display: { h: "11-inch Liquid Retina.", p: "2360 × 1640 at 264 pixels per inch, 500 nits, P3 wide colour and an anti-reflective coating." },
    pencil: { h: "Made for Apple Pencil Pro.", p: "Squeeze, barrel roll and hover with Apple Pencil Pro, or use Apple Pencil (USB-C). Try the canvas below." },
    performance: { h: "M4 with 12GB memory.", p: "An 8-core CPU and 9-core GPU: split-screen study, Procreate, LumaFusion and Apple Intelligence without slowing down." },
    camera: { h: "Calls in landscape.", p: "12MP Center Stage front camera on the long edge and landscape stereo speakers." },
    battery: { h: "Up to 10 hours.", p: "Apple rates it at up to 10 hours of web browsing or video on Wi-Fi. USB-C charging." },
    ports: { h: "USB-C and Wi-Fi 7.", p: "Fast USB-C for drives and displays. Cellular models support 5G." },
    colour: { h: "Four finishes.", p: "Blue, Purple, Starlight or Space Gray." },
  },
  "ipad-air-13-m4": {
    thin: { h: "13 inches at 6.1 mm.", p: "A laptop-sized screen that is still thin and light enough to hold." },
    display: { h: "13-inch Liquid Retina, 600 nits.", p: "Brighter than the 11-inch Air: room for two apps side by side, full sheet music or a big drawing canvas." },
    pencil: { h: "A bigger canvas for Apple Pencil Pro.", p: "Works with Apple Pencil Pro and Apple Pencil (USB-C). Try the canvas below." },
    performance: { h: "M4 with 12GB memory.", p: "An 8-core CPU and 9-core GPU for multitasking, drawing, editing and Apple Intelligence." },
    camera: { h: "Fuller sound.", p: "12MP Center Stage front camera on the long edge and landscape stereo speakers with deeper bass than the 11-inch." },
    battery: { h: "Up to 10 hours.", p: "Apple rates it at up to 10 hours of web browsing or video on Wi-Fi. USB-C charging." },
    ports: { h: "USB-C and Wi-Fi 7.", p: "Fast USB-C for drives and displays. Cellular models support 5G." },
    colour: { h: "Four finishes.", p: "Blue, Purple, Starlight or Space Gray." },
  },
  "ipad-mini-a17-pro": {
    thin: { h: "293 g. One hand.", p: "6.3 mm thin and small enough for a jacket pocket or a cockpit." },
    display: { h: "8.3-inch Liquid Retina.", p: "2266 × 1488 at 326 pixels per inch: the sharpest iPad screen, ideal for reading and maps." },
    pencil: { h: "Apple Pencil Pro on the smallest iPad.", p: "Notes and sketches anywhere. Try the canvas below." },
    performance: { h: "A17 Pro with 8GB memory.", p: "The chip from iPhone 15 Pro: fast games, video editing and Apple Intelligence in the smallest iPad." },
    camera: { h: "Calls and scans on the go.", p: "12MP Center Stage front camera and a 12MP rear camera that scans documents. Landscape stereo speakers." },
    battery: { h: "Up to 10 hours.", p: "Apple rates it at up to 10 hours of web browsing or video on Wi-Fi. USB-C charging." },
    ports: { h: "USB-C and 5G.", p: "USB-C charging and data. Cellular models support 5G with eSIM." },
    colour: { h: "Four finishes.", p: "Blue, Purple, Starlight or Space Gray." },
  },
  "ipad-pro-11-m5": {
    thin: { h: "5.3 mm. 444 g.", p: "The most powerful iPad is also one of the thinnest Apple products." },
    display: { h: "Ultra Retina XDR: tandem OLED.", p: "1,000 nits full-screen and 1,600 nits peak HDR, true blacks and 120Hz ProMotion on an 11-inch screen." },
    pencil: { h: "Apple Pencil Pro.", p: "Hover, squeeze and barrel roll with Apple Pencil Pro. Try the canvas below." },
    performance: { h: "M5: the fastest iPad chip.", p: "9-core CPU on 256GB and 512GB (10-core on 1TB and 2TB) and a 10-core GPU, with 12GB memory (16GB on 1TB and 2TB)." },
    camera: { h: "Four speakers, four mics.", p: "12MP Center Stage front camera on the long edge, 12MP rear camera with LiDAR and a four-speaker system." },
    battery: { h: "Up to 10 hours.", p: "Apple rates it at up to 10 hours of web browsing or video on Wi-Fi. Fast charging over USB-C." },
    ports: { h: "Thunderbolt and Wi-Fi 7.", p: "Thunderbolt / USB 4 for fast drives and external displays. Cellular models support 5G." },
    colour: { h: "Space Black or Silver.", p: "Two Pro finishes." },
  },
  "ipad-pro-13-m5": {
    thin: { h: "5.1 mm. The thinnest Apple product.", p: "A 13-inch OLED canvas at 579 g." },
    display: { h: "13-inch Ultra Retina XDR.", p: "Tandem OLED with 1,000 nits full-screen, 1,600 nits peak HDR and 120Hz ProMotion. Nano-texture glass is an option on 1TB and 2TB." },
    pencil: { h: "The biggest canvas for Apple Pencil Pro.", p: "Hover, squeeze and barrel roll. Try the canvas below." },
    performance: { h: "M5: the fastest iPad chip.", p: "9-core CPU on 256GB and 512GB (10-core on 1TB and 2TB) and a 10-core GPU, with 12GB memory (16GB on 1TB and 2TB)." },
    camera: { h: "Four speakers, four mics.", p: "12MP Center Stage front camera on the long edge, 12MP rear camera with LiDAR and a four-speaker system." },
    battery: { h: "Up to 10 hours.", p: "Apple rates it at up to 10 hours of web browsing or video on Wi-Fi. Fast charging over USB-C." },
    ports: { h: "Thunderbolt and Wi-Fi 7.", p: "Thunderbolt / USB 4 for fast drives and external displays. Cellular models support 5G." },
    colour: { h: "Space Black or Silver.", p: "Two Pro finishes." },
  },
};

function ipadDefaults(m: IpadModel, thicknessMm: number): IpadStory {
  const nits = m.display.peakHdrNits
    ? `${m.display.brightnessNits} nits full-screen and ${m.display.peakHdrNits} nits peak HDR`
    : `${m.display.brightnessNits} nits`;
  return {
    thin: { h: `About ${thicknessMm} mm thin.`, p: `${m.weightG} g (Wi-Fi model).` },
    display: { h: `${m.display.diagonal}-inch ${m.display.panel}.`, p: `${m.display.resolution} at ${m.display.ppi} pixels per inch and ${nits}.` },
    pencil: { h: "Draw something.", p: "Try the canvas with your mouse or finger." },
    performance: { h: `${m.chip} chip.`, p: `${m.cpuCores} CPU and ${m.gpuCores} GPU, with ${m.memoryGb.join(" or ")}GB memory.` },
    camera: { h: "Stay in frame.", p: `${m.frontCamera} front camera. Rear: ${m.rearCamera}.` },
    battery: { h: `Up to ${m.batteryHours} hours.`, p: `Apple rates it at up to ${m.batteryHours} hours of web browsing or video on Wi-Fi.` },
    ports: { h: "USB-C.", p: "Charging and data over USB-C." },
    colour: { h: "Pick a finish.", p: "" },
  };
}

export function ipadStory(m: IpadModel, thicknessMm: number): IpadStory {
  return { ...ipadDefaults(m, thicknessMm), ...(IPAD[m.id] ?? {}) };
}

type Faq = { q: string; a: string };

/** Questions buyers ask about each model on sale, shown before the general Mac / iPad questions. */
const MAC_FAQ: Record<string, Faq[]> = {
  "macbook-neo-13": [
    { q: "Is the MacBook Neo good for students?", a: "Yes, for school and university work: Google Docs, Word, research, Zoom classes and streaming. It weighs 1.23 kg and Apple rates the battery at up to 16 hours of video." },
    { q: "MacBook Neo or MacBook Air M5?", a: "The Neo is the lower-priced MacBook with the A18 Pro chip and 8GB memory. The MacBook Air M5 has 16GB memory, MagSafe charging, two Thunderbolt ports and runs two external displays, so choose the Air for photo editing, coding or heavy multitasking." },
    { q: "How much memory does the MacBook Neo have?", a: "8GB unified memory, with 256GB or 512GB storage. Memory cannot be upgraded later, so pick the storage you need now." },
    { q: "Does the MacBook Neo have MagSafe?", a: "No. It charges over its USB-C port; it has one USB 3 port, one USB 2 port and a headphone jack." },
  ],
  "macbook-air-13-m5": [
    { q: "Is the MacBook Air 13″ M5 good for students?", a: "It is the MacBook most students should buy: 1.23 kg, silent with no fan, 16GB memory and up to 18 hours of video on one charge. It runs Office, Google Docs, Zoom, Canva and photo editing easily." },
    { q: "MacBook Air 13″ or 15″ M5?", a: "Same M5 chip and the same battery rating. The 15-inch has a 15.3-inch screen and six speakers and weighs 1.51 kg; the 13-inch is 1.23 kg and costs less. Pick 13-inch if you carry it every day." },
    { q: "MacBook Air M5 or MacBook Neo?", a: "The Air has the M5 chip, 16GB memory, MagSafe, two Thunderbolt 4 ports and support for two external displays. The Neo is cheaper with the A18 Pro chip and 8GB, fine for schoolwork and browsing." },
    { q: "Can the MacBook Air 13″ M5 run two monitors?", a: "Yes, it supports up to two external displays over its Thunderbolt ports." },
  ],
  "macbook-air-15-m5": [
    { q: "Who should buy the 15-inch MacBook Air?", a: "Anyone who works in spreadsheets, documents side by side or watches a lot of video and wants a big screen without the weight and price of a MacBook Pro." },
    { q: "MacBook Air 15″ or 13″ M5?", a: "Same M5 chip and battery rating. The 15-inch adds a 15.3-inch screen and six speakers with deeper bass, at 1.51 kg against 1.23 kg." },
    { q: "MacBook Air 15″ or MacBook Pro 14″?", a: "The Pro has the brighter Liquid Retina XDR screen with 120Hz ProMotion, a fan for long exports, HDMI and an SD slot, and up to 24 hours of video. The Air is fanless, lighter and costs less." },
    { q: "Can it run external monitors?", a: "Yes, up to two external displays with the built-in screen still on." },
  ],
  "macbook-pro-14-m5": [
    { q: "MacBook Pro 14″ M5 or MacBook Air M5?", a: "Choose the Pro for its Liquid Retina XDR screen (1,000 nits, 120Hz), a fan that keeps full speed in long exports, HDMI and SD slot, and up to 24 hours of video. Choose the Air if you mainly do office work and want it lighter and cheaper." },
    { q: "M5 or M5 Pro?", a: "The M5 (10-core CPU, 10-core GPU) handles photo editing, 4K video and coding well. The M5 Pro (18-core CPU, 20-core GPU) is for 8K timelines, 3D and very large builds." },
    { q: "Does it have HDMI and an SD card slot?", a: "Yes: three Thunderbolt 4 ports, HDMI, an SDXC card slot, MagSafe 3 and a headphone jack." },
    { q: "How long does the battery last?", a: "Apple rates it at up to 24 hours of video streaming. Real use varies with brightness and apps." },
  ],
  "macbook-pro-14-m5-pro": [
    { q: "Who is the 14″ M5 Pro for?", a: "Video editors, 3D artists and developers who need M5 Pro speed but carry the laptop every day." },
    { q: "14″ or 16″ M5 Pro?", a: "Same chip. The 16-inch has the bigger screen and weighs 2.14 kg; the 14-inch is easier to carry." },
    { q: "What ports does it have?", a: "Three Thunderbolt 5 ports, HDMI, an SDXC card slot, MagSafe 3 and a headphone jack." },
  ],
  "macbook-pro-16-m5-pro": [
    { q: "Who is the 16″ MacBook Pro for?", a: "Editors, colourists, music producers and engineers who work at a desk for hours and want the largest MacBook screen with M5 Pro speed." },
    { q: "16″ or 14″ M5 Pro?", a: "Same M5 Pro chip (18-core CPU, 20-core GPU). The 16-inch has a 16.2-inch screen and more room for cooling; the 14-inch is lighter to carry." },
    { q: "How long does the battery last?", a: "Apple rates the M5 Pro 16-inch at up to 24 hours of video streaming." },
    { q: "What ports does it have?", a: "Three Thunderbolt 5 ports, HDMI, an SDXC card slot, MagSafe 3 and a headphone jack." },
  ],
};

const IPAD_FAQ: Record<string, Faq[]> = {
  "ipad-a16": [
    { q: "Is the iPad (A16) good for students and children?", a: "Yes. It handles homework, notes, reading, Zoom classes and games, and it is the lowest-priced new iPad, starting at 128GB." },
    { q: "Which Apple Pencil works with the iPad (A16)?", a: "Apple Pencil (USB-C) and Apple Pencil (1st generation). Apple Pencil Pro needs an iPad Air, iPad mini or iPad Pro." },
    { q: "Does the iPad (A16) run Apple Intelligence?", a: "No. For Apple Intelligence choose the iPad Air M4 or iPad mini (A17 Pro)." },
    { q: "Which keyboard fits it?", a: "The Magic Keyboard Folio for iPad (A16)." },
  ],
  "ipad-air-11-m4": [
    { q: "iPad Air or iPad Pro?", a: "The iPad Air M4 has a bright Liquid Retina screen and does everything most people need, for much less. The iPad Pro adds the OLED Ultra Retina XDR screen with 120Hz, the M5 chip, four speakers and Thunderbolt." },
    { q: "Is the iPad Air good for drawing?", a: "Yes. It works with Apple Pencil Pro and runs Procreate, Fresco and note apps smoothly on the M4 chip." },
    { q: "iPad Air 11″ or 13″?", a: "Same chip. The 11-inch is lighter at 464 g and easier to hold; the 13-inch gives more room for two apps or a big canvas." },
    { q: "Does it run Apple Intelligence?", a: "Yes, with the M4 chip and 12GB memory." },
  ],
  "ipad-air-13-m4": [
    { q: "iPad Air 13″ or iPad Pro 13″?", a: "The Air gives a 13-inch screen and the M4 chip for much less. The Pro adds the tandem OLED screen with 120Hz ProMotion, the M5 chip, four speakers and a thinner 5.1 mm body." },
    { q: "Is the 13-inch iPad Air too big?", a: "It is laptop-sized and best on a desk or lap. If you hold it in your hands for long, the 11-inch is lighter." },
    { q: "Does it work with Apple Pencil Pro?", a: "Yes, Apple Pencil Pro and Apple Pencil (USB-C)." },
  ],
  "ipad-mini-a17-pro": [
    { q: "Who is the iPad mini for?", a: "Readers, travellers, pilots, doctors and students who want a full iPad they can hold in one hand." },
    { q: "Does the iPad mini work with Apple Pencil Pro?", a: "Yes, Apple Pencil Pro and Apple Pencil (USB-C)." },
    { q: "Does it run Apple Intelligence?", a: "Yes, with the A17 Pro chip and 8GB memory." },
    { q: "How big is the screen?", a: "8.3 inches, at 293 g." },
  ],
  "ipad-pro-11-m5": [
    { q: "iPad Pro M5 or iPad Air M4?", a: "Choose the Pro for the tandem OLED screen with 120Hz ProMotion, the M5 chip, four speakers, Thunderbolt and Face ID. The Air M4 is the better value for notes, study and everyday drawing." },
    { q: "How much memory does the iPad Pro M5 have?", a: "12GB on 256GB and 512GB models, 16GB on 1TB and 2TB." },
    { q: "Can it replace a laptop?", a: "For many people, yes, with the Magic Keyboard for iPad Pro: Office, email, browsing, photo and video editing all run well." },
    { q: "Is there a nano-texture option?", a: "Yes, on 1TB and 2TB models. Ask us which we have in stock." },
  ],
  "ipad-pro-13-m5": [
    { q: "Who is the 13-inch iPad Pro for?", a: "Illustrators, architects, video editors and anyone using an iPad as their main computer." },
    { q: "iPad Pro 13″ or 11″?", a: "Same M5 chip and screen technology. The 13-inch gives a bigger canvas at 579 g; the 11-inch is easier to carry." },
    { q: "How much memory does it have?", a: "12GB on 256GB and 512GB models, 16GB on 1TB and 2TB." },
    { q: "Is there a nano-texture option?", a: "Yes, on 1TB and 2TB models. Ask us which we have in stock." },
  ],
};

/** This model's own questions first, then the general ones that still apply, up to ten in total. */
export function modelFaq(id: string, general: Faq[]): Faq[] {
  const own = MAC_FAQ[id] ?? IPAD_FAQ[id] ?? [];
  const isNewModel = own.length > 0;
  const skip = isNewModel ? /older M1|Is 8 GB enough/i : /^$/;
  return [...own, ...general.filter((f) => !skip.test(f.q))].slice(0, 10);
}

/** Watch questions built from each model's own specs, shown before the general Watch questions. */
export function watchModelFaq(
  m: {
    name: string;
    family: string;
    generation: string;
    defaultCaseMm: number;
    batteryHours: number | null;
    lowPowerHours: number | null;
    waterM: number;
    cellularAvailable: boolean;
    chip: string | null;
  },
  general: Faq[],
): Faq[] {
  const own: Faq[] = [];
  if (m.batteryHours) {
    own.push({
      q: `How long does the ${m.name} battery last?`,
      a: `Apple rates it at up to ${m.batteryHours} hours of normal use${m.lowPowerHours ? `, and up to ${m.lowPowerHours} hours in Low Power Mode` : ""}. Real use depends on workouts, screen and cellular.`,
    });
  }
  if (m.family === "Series" || m.family === "SE") {
    const other = m.defaultCaseMm <= 42 ? "larger" : "smaller";
    own.push({
      q: `Which size: ${m.defaultCaseMm} mm or the ${other} ${m.generation}?`,
      a: m.defaultCaseMm <= 42
        ? `The ${m.defaultCaseMm} mm case is lighter and suits slimmer wrists. The larger size has a bigger screen that is easier to read and type on.`
        : `The ${m.defaultCaseMm} mm case has the bigger screen, easier to read during workouts. The smaller size is lighter and suits slimmer wrists.`,
    });
  }
  if (m.family === "Ultra") {
    own.push({
      q: `Is the ${m.name} good for swimming, diving and hiking?`,
      a: `Yes. It is water resistant to ${m.waterM} m with a depth gauge for recreational dives, and has the Action button, a siren and dual-frequency GPS for trails.`,
    });
  }
  if (m.cellularAvailable) {
    own.push({
      q: `Does the ${m.name} work without my iPhone?`,
      a: "The GPS + Cellular model can make calls, send messages and stream music without your iPhone nearby, once your network activates the watch's eSIM. Ask us which Kenyan networks support it.",
    });
  }
  own.push({
    q: `Is the ${m.name} genuine, with warranty?`,
    a: "Yes. Gadget Hub is an Apple Authorised Reseller: new watches are sealed with the serial number on your invoice and a 1-year warranty.",
  });
  return [...own, ...general].slice(0, 10);
}
