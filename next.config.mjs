// /** @type {import('next').NextConfig} */
// const nextConfig = { reactStrictMode: true };
// export default nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  //basePath: "/out",

  images: {
    unoptimized: true,
  },

  reactStrictMode: true,
  trailingSlash: true,
};

export default nextConfig;