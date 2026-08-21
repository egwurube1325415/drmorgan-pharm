# Dr. Morgan McCoy — Static Website

This is a simple static website for Dr. Morgan McCoy, PharmD. It includes a Home, About, Services, and Contact page (single-page nav).

How to preview locally:

1. Open `index.html` in your browser directly, or run a simple HTTP server:

```bash
# macOS / Python 3
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

The provided profile photo can be used as `assets/morgan.jpeg` (preferred) — the site will try `assets/morgan.jpeg` first and fall back to the existing `assets/morgan.jpg` or the placeholder at `assets/placeholder-profile.png`.

Contact form uses a `mailto:` action (no backend). To enable a working form endpoint, provide instructions or credentials for a server or form service.
