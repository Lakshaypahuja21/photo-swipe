import { ConfigContext, ExpoConfig } from "@expo/config";

const makeConfig = ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "PhotoSwipe",
  description: "Swipe to keep or delete photos",
  slug: "photo-swipe",
  scheme: "com.lakshay.photoswipe",
  version: "1.0.0",
  sdkVersion: "51.0.0",
  orientation: "portrait",
  icon: "./src/assets/images/icon.png",
  userInterfaceStyle: "automatic",
  runtimeVersion: {
    policy: "sdkVersion",
  },
  assetBundlePatterns: ["./src/assets/images/*"],
  locales: {
    fr: "./src/assets/languages/french.json",
    en: "./src/assets/languages/english.json",
  },
  splash: {
    image: "./src/assets/images/splash.png",
    resizeMode: "contain",
    backgroundColor: "#36C2D3",
  },
  ios: {
    bundleIdentifier: "com.lakshay.photoswipe",
    buildNumber: "1.0.0",
    infoPlist: {
      CFBundleAllowMixedLocalizations: true,
    },
  },
  web: {
    bundler: "metro",
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./src/assets/images/adaptive-icon.png",
      backgroundColor: "#36C2D3",
    },
    package: "com.tilap.expoboilerplate",
    versionCode: 1,
  },
  plugins: [
    [
      "expo-media-library",
      {
        photosPermission: "Allow $(PRODUCT_NAME) to access your photos.",
        savePhotosPermission: "Allow $(PRODUCT_NAME) to save photos.",
      },
    ],
  ],
});

export default makeConfig;
