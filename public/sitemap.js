
const baseUrl = "https://parveez-portfolio-cyan.vercel.app";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/projects",
    "/skills",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
