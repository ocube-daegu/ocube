export const location = {
  metadataTitle: "Locations",
  metadataDescription:
    "Addresses, contact details, and maps for OCUBE offices in Seoul, Anyang, and Daegu.",
  hero: {
    eyebrow: "Locations",
    title: "Locations",
    description:
      "Addresses and contact details for our Seoul, Anyang and Daegu offices.\nFind the office you are visiting, and its map, below.",
    imageAlt: "Modern building with a glass facade",
    scroll: "SCROLL",
  },
  sectionTitle: "LOCATION",
  offices: [
    {
      name: "OCUBE Seoul",
      mapAlt: "Map showing OCUBE Seoul",
      details: [
        {
          label: "A.",
          value: "3F, KM Building, 141 Gangseo-ro 56ga-gil, Gangseo-gu, Seoul, Korea",
        },
        { label: "P.", value: "+82-2-6927-8067" },
        { label: "F.", value: "+82-2-3663-5332" },
        { label: "M.", value: "070-4010-5704" },
      ],
    },
    {
      name: "OCUBE Anyang",
      mapAlt: "Map showing OCUBE Anyang",
      details: [
        {
          label: "A.",
          value:
            "142 LS-ro, Dongan-gu, Anyang, Gyeonggi-do, Korea\n#710, #722–723, Geumjeong Station SKV1 Center",
        },
        { label: "P.", value: "070-4010-5725" },
        { label: "F.", value: "070-4334-5332" },
        { label: "M.", value: "manager@ocube.co.kr" },
      ],
    },
    {
      name: "OCUBE Daegu",
      mapAlt: "Map showing OCUBE Daegu",
      details: [
        {
          label: "A.",
          value: "18, Alpha City 1-ro 31-gil, Suseong-gu, Daegu, Korea",
        },
        { label: "P.", value: "+82-53-313-5333" },
        { label: "F.", value: "+82-53-313-5332" },
        { label: "M.", value: "manager@ocube.co.kr" },
      ],
    },
  ],
  backToTop: "Back to top",
} as const;
