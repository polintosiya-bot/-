BASTION — EDITORIAL REDESIGN

This archive keeps the original Flask structure and the original story text, roles, rules, navigation anchors, JavaScript and local images.

Files: app.py, requirements.txt, runtime.txt, templates/story.html, static/images/*, static/css/style.css.

The film-strip navigation is preserved. The new design uses Cormorant Garamond, Manrope and IBM Plex Mono from Google Fonts. Two additional atmospheric photos are embedded as Unsplash image URLs in templates/story.html; they load when the website has internet access. Existing project photos remain in static/images.

To test locally, run the project as before (Flask app). For deployment, replace the matching project files with the contents of this folder while keeping your .git and .venv folders. Do not delete .git or .venv.
