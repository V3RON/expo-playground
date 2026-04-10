import { androidPlatform, androidEmulator } from "@react-native-harness/platform-android";
import { applePlatform, appleSimulator } from "@react-native-harness/platform-apple";

export default {
  entryPoint: 'expo-router/entry',
  appRegistryComponentName: 'main',

  runners: [
    androidPlatform({
      name: 'pixel_8_pro',
      device: androidEmulator('Pixel_8_Pro_API_35', {
        apiLevel: 35,
        profile: 'pixel_8_pro',
        diskSize: '1G',
        heapSize: '1G',
      }),
      bundleId: 'com.aitwar.expoplayground',
    }),
    applePlatform({
      name: 'iphone-17-pro',
      device: appleSimulator('iPhone 17 Pro', '26.2'),
      bundleId: 'com.aitwar.expoplayground',
    }),
  ],
  defaultRunner: 'pixel_8_pro',
};
