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
    readme: `# sd - net 2.5

![sd - net 2.0 in helping hands](/sd-net-2-0/helping-hands.png)

presently: rev 2.5

full-size USB SD card reader > triangular, four layers > a single Genesys Logic GL823K with a USB-A plug soldered straight to the board > no cable

rev 2.0 is certified open source hardware by the Open Source Hardware Association > UID [US002843](https://certification.oshwa.org/us002843.html) > certified 2026 - 08 - 07. rev 2.5 to be certified upon fabrication

## interactive BOM

[\`fab/v2.5-kicad/ibom.html\`](https://htmlpreview.github.io/?https://github.com/performance-tuned/sd-net-2.0/blob/main/fab/v2.5-kicad/ibom.html)

![sd - net 2.5 interactive BOM](/sd-net-2-0/ibom.jpg)`,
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
        file: "sd-net-2.5-schematic.png",
        width: 5615,
        height: 3970,
        alt: "sd - net 2.5 schematic",
      },
    ],
  },
};
