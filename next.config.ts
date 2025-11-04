import type { NextConfig } from "next";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

const nextConfig: NextConfig = {
  // async redirects() {
  //   return [
  //     {
  //       source: '/',
  //       destination: '/users',
  //       permanent: true, // Use 308 for permanent, 307 for temporary
  //     }
  //   ];
  // },
};

export default withFlowbiteReact(nextConfig);