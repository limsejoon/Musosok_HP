import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categorySlugs } from "./data/site";

// 포트폴리오 1개 = src/content/portfolio/<주소이름>/ 폴더 1개
//   index.md  : 제목, 날짜, 분류, 본문
//   cover.jpg : 목록에 보이는 대표 사진
//   그 외 사진 : gallery 목록에 파일 이름을 적으면 상세 페이지에 순서대로 나옵니다.
const portfolio = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/portfolio", generateId: ({ entry }) => entry.split("/")[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      categories: z.array(z.enum(categorySlugs)).default([]),
      cover: image().optional(),
      gallery: z.array(image()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { portfolio };
