import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://musosoklab.com",
  // 워드프레스와 같은 주소 형식(/portfolio/이름/)을 유지합니다.
  trailingSlash: "always",
});
