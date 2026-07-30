import localFont from "next/font/local";

export const nohemi = localFont({
  src: [
    {
      path: "./Nohemi-Font/Nohemi-Regular-BF6438cc579d934.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Nohemi-Font/Nohemi-Medium-BF6438cc57ddecd.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "./Nohemi-Font/Nohemi-SemiBold-BF6438cc57db2ff.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "./Nohemi-Font/Nohemi-Bold-BF6438cc577b524.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-nohemi",
  display: "swap",
});

export const eina = localFont({
  src: [
    {
      path: "./Eina-Font/Eina/Eina01-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Eina-Font/Eina/Eina01-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./Eina-Font/Eina/Eina01-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-eina",
  display: "swap",
});
