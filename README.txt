VTRIXORBIT WEBSITE + APP (PWA)
1. Open index.html in a browser to test.
2. Upload ALL files to your hosting root (public_html). Must be https.
3. Enquiry form -> Google Sheet: open your sheet > Extensions > Apps Script, paste google-apps-script.gs,
   Deploy > New deployment > Web app (Execute as: Me, Access: Anyone), copy the URL,
   paste it into var SCRIPT_URL = ""; in index.html. Until set, the form opens WhatsApp.
4. App: open the https site on Android Chrome > menu > Install app / Add to Home screen.
   iPhone Safari > Share > Add to Home Screen.
5. Play Store APK (optional): enter your https site URL at pwabuilder.com and download the Android package.
