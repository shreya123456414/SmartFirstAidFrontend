import nextPWA from "next-pwa";

const withPWA = nextPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
});

const nextConfig = {
  reactStrictMode: true,

  // 👇 THIS disables Turbopack conflict
  turbopack: {},
};

export default withPWA(nextConfig);