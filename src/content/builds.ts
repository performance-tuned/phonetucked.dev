export type Slide = {
  name?: string;
  text?: string;
  full?: boolean;
  links?: { label: string; url: string }[];
  image: {
    file: string;
    width: number;
    height: number;
    alt: string;
    href?: string;
  };
};

export const builds: Record<string, Slide[]> = {
  tigernetwork: [
    {
      name: "tigernetwork",
      text: `a shared map

role: founding developer (march 2026 - october 2026)
client: @tigermaf1a`,
      links: [{ label: "tigernetwork.info", url: "https://tigernetwork.info" }],
      image: {
        file: "shot-5.jpeg",
        width: 3292,
        height: 2068,
        alt: "tigernetwork canvas, filled",
      },
    },
  ],
  "field-guide": [
    {
      name: "from, 1/PT FIELD GUIDE",
      full: true,
      links: [
        {
          label: "deck",
          url: "https://www.figma.com/deck/kT6jdBzOF3wQWnFXVmZts2",
        },
      ],
      image: {
        file: "collage.png",
        width: 5760,
        height: 4320,
        alt: "from, 1/PT FIELD GUIDE",
        href: "https://www.figma.com/deck/kT6jdBzOF3wQWnFXVmZts2",
      },
    },
  ],
  ankle: [
    {
      name: "ANKLE",
      text: `an intranet browser where every word is a World, with built-in creative and developer tools for users who want to build culture

role: head of infrastructure & system integrity (november 2026 - present)
client: @aleqth/ankle.website`,
      links: [{ label: "ankle.website", url: "https://ankle.website" }],
      image: {
        file: "profile.png",
        width: 3419,
        height: 2052,
        alt: "1 - PT profile on ankle.website",
      },
    },
  ],
  "sd-net-2-0": [
    {
      name: "sd - net 2.5",
      text: `presently: rev 2.5

full-size USB SD card reader > triangular, four layers > a single Genesys Logic GL823K with a USB-A plug soldered straight to the board > no cable

rev 2.0 is certified open source hardware by the Open Source Hardware Association > UID US002843 > certified 2026 - 08 - 07. rev 2.5 to be certified upon fabrication`,
      links: [
        {
          label: "github",
          url: "https://github.com/performance-tuned/sd-net-2.0",
        },
        {
          label: "OSHWA US002843",
          url: "https://certification.oshwa.org/us002843.html",
        },
        {
          label: "interactive BOM",
          url: "https://htmlpreview.github.io/?https://github.com/performance-tuned/sd-net-2.0/blob/main/fab/v2.5-kicad/ibom.html",
        },
        { label: "PCBWay", url: "https://www.pcbway.com/" },
      ],
      image: {
        file: "sd-net-2.5-board.png",
        width: 1976,
        height: 1114,
        alt: "sd - net 2.5 board",
      },
    },
    {
      full: true,
      image: {
        file: "sd-net-2.5-schematic-white.png",
        width: 5615,
        height: 3970,
        alt: "sd - net 2.5 schematic",
      },
    },
  ],
};
