export const location = {
  metadataTitle: "오시는 길",
  metadataDescription: "오큐브 서울·안양·대구 사옥의 주소와 연락처, 위치 지도를 안내합니다.",
  hero: {
    eyebrow: "Locations",
    title: "오시는 길",
    description:
      "서울·안양·대구 사옥의 주소와 연락처를 안내합니다.\n방문할 사업장의 위치와 지도를 아래에서 확인해 주세요.",
    imageAlt: "유리 외벽의 현대적인 건축물",
    scroll: "SCROLL",
  },
  sectionTitle: "LOCATION",
  offices: [
    {
      name: "오큐브 서울",
      mapAlt: "오큐브 서울 위치 지도",
      details: [
        { label: "A.", value: "서울특별시 강서구 강서로 56가길 141, 케이엠빌딩 3층" },
        { label: "P.", value: "02-6927-8067" },
        { label: "F.", value: "02-3663-5332" },
        { label: "M.", value: "070-4010-5704" },
      ],
    },
    {
      name: "오큐브 안양(사옥)",
      mapAlt: "오큐브 안양(사옥) 위치 지도",
      details: [
        {
          label: "A.",
          value: "경기도 안양시 동안구 LS로 142\n금정역SKV1 CENTER 722·723·710호",
        },
        { label: "P.", value: "070-4010-5725" },
        { label: "F.", value: "070-4334-5332" },
        { label: "M.", value: "manager@ocube.co.kr" },
      ],
    },
    {
      name: "오큐브 대구(사옥)",
      mapAlt: "오큐브 대구(사옥) 위치 지도",
      details: [
        { label: "A.", value: "대구광역시 수성구 알파시티1로 31길 18" },
        { label: "P.", value: "053-313-5333" },
        { label: "F.", value: "053-313-5332" },
        { label: "M.", value: "manager@ocube.co.kr" },
      ],
    },
  ],
  backToTop: "맨 위로",
} as const;
