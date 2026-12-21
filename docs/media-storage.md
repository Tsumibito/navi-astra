# Images in Navi

The public URL stays at `/media/<name>`. The Pages Function maps that name through
`src/data/geography/r2-photos.json` to an immutable SHA-256 object in the
`navi-site` bucket. The matching byte lengths live in `r2-photo-sizes.json`.
Encyclopedia dimensions and format are measured from the staged bytes and tied to the same digest in `r2-figures.json`. All three indexes are versioned. The GeoJSON map and other non-image files stay in Git.

## Editorial workflow

1. Place only the edited or new variants under `public/media/`. For a replacement,
   fetch the exact original first if necessary. The command checks SHA-256 and
   size, and refuses to overwrite an existing file.

   ```sh
   dotenvx run -q -f .env.production -- npm run fetch:media -- encyclopedia/anchor-alarm-640.webp
   ```

2. Check rights, attribution, responsive widths and alt text. Save original
   source material separately. Run the authenticated staging command.

   ```sh
   dotenvx run -q -f .env.production -- npm run stage:media
   ```

   Staging merges only present files, checks uploads by reading them back, and
   preserves all absent paths. Removing a local file never deletes an R2 object.
   Review the manifest diffs and commit them with references and credits.
   Never force-add ignored binaries. Keep old keys for rollback.

3. Build and test offline. The validator checks HTML paths against the index
   and verifies the digest and size of any local image. Development and preview
   servers fall back to the public site for registered images. For unpublished
   variants keep a local file until publication. Offline previews need a copy
   of the specific images being reviewed.

4. Use the normal production release. The catalogue staging connection checks
   every indexed R2 key and byte size. The live smoke test checks sample bytes.
   Remove local edits only after verifying the indexed version and backup.

## Recovery

Roll back the manifests together with the matching content. Objects are
immutable. If an object is lost, restore the matching bytes from the external
backup or the historical Git revision and verify the digest before restoring
the object to the original key. Never regenerate the manifest from an empty
checkout. Historical worktrees using sparse checkout can restore their original
media with `git sparse-checkout disable` where no other sparse rules are needed.
