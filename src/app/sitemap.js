
const baseUrl = "https://parveez-portfolio-cyan.vercel.app";

export default function sitemap() {
  const routes = [
    {
      path: "",
      priority: 1.0,
      changeFrequency: "weekly",
    },
    {
      path: "/about",
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      path: "/projects",
      priority: 0.9,
      changeFrequency: "weekly",
    },
    {
      path: "/skills",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      path: "/contact",
      priority: 0.8,
      changeFrequency: "monthly",
    },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
