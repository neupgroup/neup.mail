# Neup Mail mobile client

Expo Router app for iOS and Android. The inbox, message reader, starring, archive, reply, forwarding, and compose flows work with local sample content. Messages are cached on device.

## Run

```sh
cd @expoapp
npm install
npm start
```

Scan the QR code with Expo Go, or run `npm run ios` / `npm run android` with the corresponding simulator or device available.

## Connect to Neup Mail

Create `.env` from `.env.example` and set `EXPO_PUBLIC_API_BASE_URL` to the reachable HTTPS origin of the Neup Mail server. The mobile client expects `GET /bridge/api.v1/mobile/messages` and `POST /bridge/api.v1/mobile/send`. The current web app does not expose these mobile endpoints yet, so the client uses its offline sample inbox until those routes are implemented. Sending requires the API.

For a physical device, use a host name or LAN address the device can reach; `localhost` points to the device itself.

## Native builds

This app currently uses Expo Go compatible libraries. For a standalone native build, install EAS CLI and run `eas build --platform ios` or `eas build --platform android` from this folder.
