import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { navy: "#071426", navy2: "#102A4C", blue: "#1677FF", cyan: "#00C8FF", bg: "#F4F7FB", ink: "#101828", mute: "#667085" } } },
} satisfies Config;
