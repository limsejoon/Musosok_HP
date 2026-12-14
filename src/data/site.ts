// 사이트 공통 정보: 여기만 고치면 모든 페이지에 반영됩니다.
export const site = {
  name: "무소속연구소",
  nameEn: "Musosok Lab",
  description: "무소속연구소는 문화, 예술에 바탕을 두고 있는 다양한 분야의 구성원들로 이루어진 공동체입니다.",
  email: "hello@musosoklab.com",
  phone: "+82 02-324-5805",
  representative: "임성연",
  businessNumber: "101-10-71165",
  address: "서울특별시 마포구 와우산로 94, 홍익대학교 아트앤디자인밸리",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/musosoklab" },
    { label: "Facebook", href: "https://www.facebook.com/musosoklab" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UC1ju37f30JacRoC3b84-lrg" },
  ],
};

export const nav = [
  { label: "About us", href: "/" },
  { label: "Now", href: "/now/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Contact", href: "/contact/" },
  { label: "bac.", href: "https://www.bac.sale/", external: true },
];

// 포트폴리오 분류. 순서대로 필터 버튼에 나옵니다.
export const categories = [
  { slug: "space-design", label: "공간 디자인 Space Design" },
  { slug: "public-art", label: "공공미술 Public Art" },
  { slug: "study", label: "연구 Study" },
  { slug: "art-education", label: "예술교육 Art Education" },
  { slug: "object", label: "오브젝트 Object" },
  { slug: "exhibition", label: "전시 Exhibition" },
  { slug: "local", label: "지역문화 Local" },
  { slug: "books-goods", label: "출판 & 굿즈 Books & Goods" },
] as const;

export const categorySlugs = categories.map((c) => c.slug) as [string, ...string[]];
