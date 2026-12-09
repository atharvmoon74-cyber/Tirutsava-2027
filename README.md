# Tirutsava 2027 Events Page

## Run locally
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Open `index.html` with the Live Server extension.

## Current features
- Image-based parchment navigation with six independent clickable hit areas.
- The active navigation button receives a yellow fill without covering or fading its label.
- Seven working event category filters with a full yellow selected-button state.
- Twenty wanted-poster cards, including five event posters and fifteen golden parchment placeholder cards with a black-and-gold emblem and DEAD OR ALIVE ribbon.
- Event detail dialog when a poster is selected.
- Registration dialog with required name, email and event fields.
- Workshops, Proshows and Sponsors sections marked Coming Soon, with working notice buttons.
- Responsive layout for desktop and mobile.

## Registration note
The registration form is a front-end demo. It validates the fields and shows an on-page confirmation, but does not send or store registration data. Connect an approved backend/form endpoint before collecting real registrations.

## Asset structure
All artwork is in `assets/`. Navigation artwork is `navigation_bar_strip.png`. Poster templates and individual event posters are separate image files.


## Poster and image quality update
- Placeholder cards now use `wanted_gold_emblem_template_4x.jpg` instead of the grey-blue blank template.
- Event posters use the available `_hd.jpg` exports.
- The map background uses a color-graded 7680 × 4320 (`8K-sized`) upscaled derivative of the supplied 1536 × 864 source. This improves output dimensions and CSS rendering, but interpolation cannot create detail that was not in the original artwork.
- The map overlays are less opaque to retain the red map texture and contrast.
