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

The client uses `https://neupgroup.com/mail` by default. Set `EXPO_PUBLIC_API_BASE_URL` to override that base URL. It loads inbox items from `GET /bridge/api.v1/mails` and sends through `POST /bridge/api.v1/mails`. The mobile reader renders the saved HTML body, with a plain-text fallback for older cached messages. Neup Mail also provides `GET /bridge/api.v1/mails/[id]` for loading an individual message, `PATCH /bridge/api.v1/emails/[identifier]` with `{ "read": true }` to mark a message as read, and `DELETE /bridge/api.v1/emails/[identifier]` to delete it. The Expo client calls these endpoints when opening or deleting messages.

For a physical device, use a host name or LAN address the device can reach; `localhost` points to the device itself.

## Native builds

This app currently uses Expo Go compatible libraries. For a standalone native build, install EAS CLI and run `eas build --platform ios` or `eas build --platform android` from this folder.
