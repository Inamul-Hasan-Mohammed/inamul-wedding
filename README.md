# Royal Ivory

This is a standalone static invitation. The main page is for both events and the walima folder is for the reception only. No login, tracking, visitor names or server-side processing is used.

## Private review

Open index.html or walima/index.html in a browser. To serve over HTTP, run `python -m http.server 8102 --bind 127.0.0.1` inside this folder if the local preview is no longer running. Visit http://127.0.0.1:8102/ and http://127.0.0.1:8102/walima/. Local WhatsApp drafts include the address instead of a private URL.

Tap the cover or press Enter to open. Use the chapter menu, dots or arrows, or scroll. Opening the envelope starts the repeating recitation. Pause it with the speaker or return to the envelope to stop it. The speaker and Quran chapter control the same recording. The first chapter advances after 12 seconds, independently of audio. Manual swipes pause the tour. It stops at the closing dua. Use the play/pause control beside the speaker to resume or pause scrolling. Reduced motion uses instant chapter changes without animated scrolling. The date panel accepts taps, swipes and keyboard activation. Reduced motion follows the device preference.

## Published site

The invitation is hosted in the inamul-wedding repository. In Settings → Pages choose Deploy from a branch, main, / (root). The two HTML files include absolute Open Graph artwork URLs for https://inamul-hasan-mohammed.github.io/inamul-wedding/ and must be updated if publishing elsewhere. Check the public link previews after deployment. Both versions will be public. The Walima URL is a distinct invitation, not an access restriction.

## Content and assets

- Edit the two HTML pages for family wording. Shared event data and program logic are in invite.js. Calendar downloads use UTC converted from India time and omit an end time. Confirm any desired duration before saving in a calendar app. The countdown switches at the scheduled start. Hijri dates follow the family's printed calendar convention.
- Directions search Google Maps using the supplied venue address. Verify the destination on a phone before sharing.
- The two downloadable cards and two preview images in assets are static exports. Regenerate them after copy or date changes.
- Arabic and translation excerpt from Surah Ar-Rum 30:21, The Clear Quran, Dr. Mustafa Khattab (https://quran.com/30/21). Recitation by Mishari Rashid Alafasy (https://verses.quran.com/Alafasy/mp3/030021.mp3).
- The floral artwork and cover were generated for this design. Local Amiri, Cormorant Garamond, Pinyon Script and Newsreader font licenses are included in assets.
