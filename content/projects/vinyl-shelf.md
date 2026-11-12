---
title: Vinyl Shelf
tagline: My Spotify library as a tactile 3D record shelf.
order: 1
kind: personal
icon: i-lucide-disc-3
stack:
  frontend: [Vue 3, TypeScript, Inertia, Tailwind CSS, GSAP]
  backend: [Laravel]
  data: [MariaDB]
  testing: [ESLint, Prettier, Laravel Pint]
  integrations: [Spotify API]
cover: /images/projects/vinyl-shelf/01-shelf.png
gallery:
  - { src: /images/projects/vinyl-shelf/01-shelf.png, alt: "Record shelf with Back to Black by Amy Winehouse pulled forward, its blue artwork casting a matching glow" }
  - { src: /images/projects/vinyl-shelf/02-pulled.png, alt: "channel ORANGE by Frank Ocean pulled from the shelf, with an orange glow taken from its cover" }
  - { src: /images/projects/vinyl-shelf/03-mobile.png, alt: "Vinyl Shelf on a phone, with channel ORANGE selected above the shelf", mobile: true }
  - { src: /images/projects/vinyl-shelf/04-tracklist.png, alt: "Rumours by Fleetwood Mac flipped over to show its tracklist on the back of the sleeve" }
  - { src: /images/projects/vinyl-shelf/05-add-record.png, alt: "Add a record dialog searching Spotify for Hounds of Love, listing matching albums with their artwork" }
repo: https://github.com/milliedarc/vinyl-shelf
---

## The problem

Streaming apps can be quite underwhelming for an audiophile. I missed browsing a physical shelf/book: spotting a spine, pulling a record out and turning it over to read the tracklist. I wanted to replicate this nostalgic feeling and mix it with modern tech!

## What I built

Vinyl Shelf turns a Spotify album library into a virtual record shelf. You can keep it in sync with your Spotify library in real time, and albums stand as spines whose colours come from their artwork. You can pull one out, slide the disc from its sleeve, flip it for the tracklist and start playback on any of your Spotify devices.

Shelf tools (search, jump to artist, filters, sort and shelf management) keep a big library easy to get around.

## Tech stack

::project-stack
::

## Technical highlights

- **Palette extraction with GD.** Each album's dominant colours are worked out on the server from its artwork, then used to tint the spine and the glow behind the record.
- **GSAP animations that feel physical.** Pulling, sliding and flipping records use easing and timing tuned to feel like real objects, not UI transitions.
- **Keyboard and touch navigation.** The shelf can be browsed with arrow keys as well as by swiping on a phone.
- **Two Spotify auth flows.** OAuth for the signed-in user's library and playback, and a client-credentials flow for searching the catalogue when adding albums.

## Under the hood

Behind the shelf is a music catalogue that fills itself from Spotify and MusicBrainz, and the work is in keeping that fast and polite to both APIs.

::data-model
---
entities:
  - name: Artist
    fields: [Spotify and MusicBrainz IDs, Genres]
    has: [Album]
  - name: Album
    fields: [Spotify ID, Cover, Spine colour and palette]
    has: [Track, ShelfItem]
  - name: Track
    fields: [Disc and track number, Duration]
  - name: ShelfItem
    fields: [Joins a user to an album, Position on the shelf, Favourited, Genre]
  - name: User
    fields: [Email, Spotify ID]
    has: [ShelfItem, ConnectedAccount]
  - name: ConnectedAccount
    fields: [Provider, Encrypted tokens, Needs reconnecting]
---
::

- **A shared catalogue under a personal shelf.** Artists, albums, and tracks are stored once, and each user's shelf is a join table that adds the album's position, favourite, and genre. Albums are matched on their Spotify ID, then on artist and title, because Spotify sometimes lists the same release under several IDs for regional variants and reissues.
- **Colour work happens once per album.** A spine colour is taken from the cover the first time an album is imported, and a fuller palette is backfilled by a console command. Both are stored on the album, so the work is never repeated however many shelves it's on, and until they exist the shelf uses a curated placeholder colour.
- **Library imports run in the background, one at a time.** Importing a large library means fetching and colour-extracting every cover, so it runs as a queued job that's unique per user. Progress is written to the cache for the shelf to poll, and it expires if the worker goes quiet, so a crashed import never looks stuck.
- **Polite to MusicBrainz.** Genres come from MusicBrainz, which allows about one request per second. A job looks up 20 artists, pausing just over a second between each, then queues itself again until none are left. Only one batch can wait in the queue at a time, and if MusicBrainz errors or is unreachable, the job tries again a minute later.
- **Tokens are encrypted at rest, and lost access is visible.** Spotify tokens are encrypted in the database and refreshed shortly before they expire. If Spotify revokes access, the account is flagged and the app asks the user to reconnect instead of quietly failing.

Here's the import job, with its doc comments shortened:

```php [app/Jobs/ImportSpotifyLibrary.php]
class ImportSpotifyLibrary implements ShouldBeUnique, ShouldQueue
{
    use Queueable;

    // Large libraries fetch and colour-extract every cover,
    // so allow well beyond the worker's 60 second default
    public int $timeout = 300;

    // Release the unique lock even if the job never finished
    public int $uniqueFor = 600;

    public function __construct(public User $user) {}

    // One import per user at a time
    public function uniqueId(): string
    {
        return (string) $this->user->id;
    }

    public function handle(SpotifyLibraryImporter $importer): void
    {
        $importer->import($this->user);
    }

    public function failed(?Throwable $exception): void
    {
        (new ShelfSyncProgress)->markFailed($this->user);
    }
}
```

## What I'd do next

- Integrate Tidal OAuth for alternative login and album fetching (in progress)
