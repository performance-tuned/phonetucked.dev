export type Shot = {
  file: string;
  href?: string;
  width: number;
  height: number;
  alt: string;
};

export type Build = {
  readme: string;
  links: { label: string; url: string }[];
  shots: Shot[];
  wide?: boolean;
  repo?: string;
  embed?: string;
};

export const builds: Record<string, Build> = {
  tigernetwork: {
    readme: `# tigernetwork

a shared map

role: founding developer (march 2026 - october 2026)
client: @tigermaf1a`,
    links: [{ label: "tigernetwork.info", url: "https://tigernetwork.info" }],
    shots: [
      {
        file: "shot-5.jpeg",
        width: 3292,
        height: 2068,
        alt: "tigernetwork canvas, filled",
      },
    ],
  },
  "field-guide": {
    readme: "",
    links: [],
    wide: true,
    embed:
      "https://embed.figma.com/deck/kT6jdBzOF3wQWnFXVmZts2?embed-host=phonetucked.dev&footer=false&theme=dark",
    shots: [
      {
        file: "collage.png",
        href: "https://www.figma.com/deck/kT6jdBzOF3wQWnFXVmZts2",
        width: 5760,
        height: 4320,
        alt: "from, 1/PT FIELD GUIDE",
      },
    ],
  },
  ankle: {
    readme: `# ANKLE

an intranet browser where every word is a World, with built-in creative and developer tools for users who want to build culture

role: head of infrastructure & system integrity (november 2026 - present)
client: @aleqth/ankle.website`,
    links: [{ label: "ankle.website", url: "https://ankle.website" }],
    shots: [
      {
        file: "profile.png",
        width: 3419,
        height: 2052,
        alt: "1 - PT profile on ankle.website",
      },
    ],
  },
  "sd-net-2-0": {
    readme: `# sd - net 2.0

full-size USB SD card reader > triangular, four layers > a single Genesys Logic GL823K with a USB-A plug soldered straight to the board > no cable

rev 2.0 is certified open source hardware by the Open Source Hardware Association > UID US002843 > certified 2026 - 08 - 07

CERN-OHL-S-2.0 / CC-BY-SA-4.0 / GPL-3.0

| spec | rev 2.0 |
| controller | Genesys Logic GL823K, SSOP-16, LCSC C284879 |
| board | 116.12 × 64.98 mm, 4 layers, 1.6 mm, ENIG |
| finish | black soldermask, white legend |
| placements | 13, of which 12 SMT and 1 through-hole |
| interface | USB 2.0 high speed, SD 4-bit mode |

boards are exclusively given away > not sold.

!!shoutout to PCBWay who sponsored the rev 2.0 run > five boards, fabricated and assembled!!

## specifications

**supply**
5 V from VBUS, that's it. VDD and VDDA come off the chip's own regulator. card power is switched separately so inrush stays off the USB rail.

**land patterns**
KiCad has no footprint for any of the three parts > SD-006M (SD slot) > AM90 (USB) > Everlight 12-215SYGC/S530-E2/TR8 (LED). i drew all three from the datasheets, 3D models too. every value is in [\`docs/LAND-PATTERNS.md\`](docs/LAND-PATTERNS.md). the board hangs 75 mm off a USB port, so the plug's shell tabs sit in plated slots

**outline**
isosceles > symmetric about the axis the apex arc and all three connectors sit on > both sides 70.175 mm at 48.007 degrees

## currently

design is DRC clean.
0 violations and 0 unconnected
measured 3.38 V on the supply

**first run never powered**
the files were missing the USB notch, the plug can't seat. fixed in the repo, not fabbed yet.
status in [\`docs/STATUS.md\`](docs/STATUS.md)

**do not run \`Tools > Update Footprints from Library\` in the PCB editor. KiCad stores pad angles absolutely & \`U1\` sits at 270 degrees > updating from the library strips those angles and shorts the part**

created by 1 - PT.`,
    repo: "https://github.com/performance-tuned/sd-net-2.0/blob/HEAD/",
    links: [
      {
        label: "github.com/performance-tuned/sd-net-2.0",
        url: "https://github.com/performance-tuned/sd-net-2.0",
      },
      {
        label: "OSHWA US002843",
        url: "https://certification.oshwa.org/us002843.html",
      },
      { label: "PCBWay", url: "https://www.pcbway.com/" },
    ],
    shots: [
      {
        file: "schematic.png",
        width: 3766,
        height: 2512,
        alt: "sd - net 2.0 schematic",
      },
    ],
  },
};
