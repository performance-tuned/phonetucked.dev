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
    text: `A shared map

Role: Founding Developer (March 2026 - October 2026)
Client: @tigermaf1a`,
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
      alt: `Intro to Photonics, slide ${n} of 9`,
    })),
  },
  ankle: {
    text: `An intranet browser where every word is a World, with built-in creative and developer tools for users who want to build culture

Role: Head of Infrastructure & System Integrity (November 2026 - Present)
Client: @aleqth/ankle.website`,
    links: [{ label: "ankle.website", url: "https://ankle.website" }],
  },
  "sd-net-2-0": {
    text: `Presently: Rev 2.5

Full-size USB SD card reader > Triangular, four layers > A single Genesys Logic GL823K with a USB-A plug soldered straight to the board > No cable

Rev 2.0 is certified open source hardware by the Open Source Hardware Association > UID US002843 > Certified 2026 - 08 - 07. Rev 2.5 to be certified upon fabrication`,
    links: [
      {
        label: "GitHub",
        url: "https://github.com/performance-tuned/sd-net-2.0",
      },
      {
        label: "OSHWA US002843",
        url: "https://certification.oshwa.org/us002843.html",
      },
      {
        label: "Interactive BOM",
        url: "https://htmlpreview.github.io/?https://github.com/performance-tuned/sd-net-2.0/blob/main/fab/v2.5-kicad/ibom.html",
      },
      { label: "PCBWay", url: "https://www.pcbway.com/" },
    ],
  },
};
