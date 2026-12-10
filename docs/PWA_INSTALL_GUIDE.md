# PWA installation and updates

Preview only. Public QR code encodes https://academy.sssrobotics.com/ (not local preview). QR generated locally, decoded to exact URL with OpenCV. No external QR service or tracking.

- iOS/iPadOS: Safari sharing / Add to Home Screen; Open as Web App if available. No simulated native prompt.
- Chromium: retain beforeinstallprompt only when emitted; prompt only on user click; fall back to manual guide. Standalone detection hides home prompt; dismiss preference independent from learning storage. Footer guide remains available.
- Update: service worker v8 precaches guide script and QR. Waiting update notice asks users to finish learning and close all app windows/tabs. No forced skipWaiting, cache deletion from UI or auto reload. Reload action after controller change guards active practice/exam. Existing open sessions are not guaranteed immune to another tab's manual browser actions. No push notifications.
- Test real Android Chrome and iOS Safari: install, dismiss, standalone, QR scan, offline, upgrade from old version while practice is active, records retained. Browser events vary; native prompts not guaranteed.
- Store distribution is future planning only: evaluate native wrapper or native application and store review requirements after beta feedback.

References: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Trigger_install_prompt ; https://support.apple.com/guide/iphone/iphea86e5236/ios ; https://web.dev/learn/pwa/update
