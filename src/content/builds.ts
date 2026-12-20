export type Build = {
  text?: string;
  links?: { label: string; url: string }[];
  images?: {
    file: string;
    width: number;
    height: number;
    alt: string;
    href?: string;
  }[];
};

export const builds: Record<string, Build> = {
  tigernetwork: {
    text: `a shared map

role: founding developer (march 2026 - october 2026)
client: @tigermaf1a`,
    links: [{ label: "tigernetwork.info", url: "https://tigernetwork.info" }],
  },
  "field-guide": {
    images: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => ({
      file: `${n}.png`,
      width: 1920,
      height: 1080,
      alt: `from, 1 - PT FIELD GUIDE, slide ${n} of 12`,
      href: "https://www.figma.com/deck/kT6jdBzOF3wQWnFXVmZts2",
    })),
  },
  "intro-photonics": {
    images: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
      file: `${n}.png`,
      width: 1932,
      height: 1218,
      alt: `intro to photonics, slide ${n} of 9`,
    })),
  },
  ankle: {
    text: `an intranet browser where every word is a World, with built-in creative and developer tools for users who want to build culture

role: head of infrastructure & system integrity (november 2026 - present)
client: @aleqth/ankle.website`,
    links: [{ label: "ankle.website", url: "https://ankle.website" }],
  },
  "sd-net-2-0": {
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
  },
};
