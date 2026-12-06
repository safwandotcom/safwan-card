# Podcast

How to add an episode:

1. Put the audio file in `podcast/audio/` (e.g. `podcast/audio/ep01.mp3`).
   MP3 or M4A works everywhere. Keep files under ~50 MB for GitHub.
2. Add an entry to the top of `podcast/episodes.json` (newest first):

```json
[
  {
    "title": "Episode title",
    "date": "2026-12-06",
    "summary": "One or two lines about the episode.",
    "src": "podcast/audio/ep01.mp3"
  }
]
```

3. Commit + push. Vercel deploys it and the homepage "Listen" section shows it.

With an empty list the section shows "First episode coming soon."
