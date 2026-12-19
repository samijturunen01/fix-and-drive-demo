/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos from the git-ignored
 * source-assets/facebook-raw/ to source-assets/original/ with descriptive names, blurring licence
 * plates and other personal data first (Prompt.md §2 and §8). Sources: docs/ASSET_PROVENANCE.md.
 */
export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    // fixdrive.fi front page photo, enlarged 2× (Real-ESRGAN). The customer car's plate area and the
    // dealer plate frame (its tiny text warps in the enlargement) are blurred.
    { from: 'fixdrive-site-workshop-2x.jpg', to: 'site/korjaamo-nostin.jpg', blur: [[1580, 624, 2250, 850]] },
    // Facebook post 06/2025: a tyre set the workshop sold (RADAR 235/60R18). No personal data.
    { from: 'fixdrive-fb-017.jpg', to: 'facebook/rengas-235-60r18.jpg' },
  ],
}
