import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.jebin.retailprice",
  appName: "Retail Price Finder",
  webDir: "public",
  server: {
    url: "https://retail-price-app-c541.vercel.app",
    cleartext: false,
  },
};

export default config;