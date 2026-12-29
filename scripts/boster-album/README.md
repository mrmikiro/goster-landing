# Animated album on the public bōster poster

Source of truth: the app at `mrmikiro/goster@797655de8673f75952c9bc00a60ba0875eaece67`.
The six stage-04 portraits reuse `TamagosterArt` (with eyes-only mode and the album's real sticker/SVG renderer), and the three common portraits reuse `TamagosterAvatarArt` with the same basic-body mapping as the album. The public adapter does not use any API, authentication, app state or clinical data.

`album.tsx` is the small public-page adapter. The static page stays readable without JS, honors reduced motion and pauses ornaments when outside the viewport. The exact approved shared texture is copied from `frontend/src/assets/tamagoster-stickers.png` (Git blob `bfde82ed41268d5eea47b6b07f80ddd3de898dc3`). It is not a re-rendered asset.

To reproduce the generated `boster/album.js`, `boster/album.css` and texture: use an app frontend checkout at the pinned commit with dependencies installed (React 18.3.1 and esbuild; no app environment variables needed). Run `build.sh /absolute/path/to/goster/frontend` from the landing checkout. Review any intentional update to the source revision and check the mobile rendering before publishing.
