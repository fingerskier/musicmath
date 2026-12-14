# Musicmath

A composition experiment for all-fourths guitar. Start with a hand position, hear a destination, then find a short path to it.

## Play

[Open P4 guitar](https://fingerskier.github.io/musicmath/) · [Open Möbius explorer](https://fingerskier.github.io/musicmath/mobius.html)

The explorer plots all 78 unordered pitch-class pairs. For separation d from 0 to 12 and midpoint m in [0,6), plot the pair m ± d/2 modulo 12. Keep only integral pitches. Joining (6,d) to (0,12−d) identifies the same unordered pair. Drag to rotate or use the two voice selectors to audition a point.

GitHub Actions publishes the four static assets on pushes to main. For local preview run `python3 -m http.server 8000` at the repo root or open either HTML file directly.

Open index.html locally in a modern browser. No dependencies or build. Select a major key and position. Grip buttons list string range, frets from low to high, then inversion. R means root position. Use arrows to cycle grips, 1–7 to change triads and Space to listen. Click a grip to return keyboard focus after using a dropdown.

Try C major in the first position. From the initial grip press 2 → 5 → 1. On strings 5–4–3 play **8/7/7 → 10/9/7 → 10/10/9**. Hold D through the first change and G through the second. These are Dm, G and C. The separate V7 button puts the selected shape over a fixed G7 shell. Try Dm over G7 for 5, ♭7 and 9.

## Two addresses for the same music

Physical address (s,f) uses s=0 on low E, increasing toward high F. MIDI pitch = 40 + 5s + f. Moving toward a higher string by one and down five frets preserves pitch. Two strings higher and two frets higher gives an octave. These translations work anywhere they fit.

Harmonic address (degree, inversion) identifies a diatonic triad. For a close triad with ascending semitone offsets [0,a,b], its adjacent-string fret offsets are [0,a−5,b−10]. A root-position major triad always gives [0,−1,−3]. Invert by rotating the lowest pitch up an octave and measuring again.

| Position | Low E anchor degrees | C major anchor frets |
|---|---|---|
| Ionian / Locrian | 7, 1 | 7, 8 |
| Dorian | 2 | 10 |
| Phrygian / Lydian | 3, 4 | 0, 1 |
| Mixolydian | 5 | 3 |
| Aeolian | 6 | 5 |

Working convention for this prototype. Start one fret below the upper or sole anchor, wrap into 0–11 and display six frets. Shift by −1 (clamped at zero), +1 or +12. Upper windows may exceed your instrument. These are scale locations sharing a parent key. Modal tonality depends on what you hear as home.

Changing chords minimizes the sum of absolute MIDI movements between sorted voices in the window. Equal costs favor enumeration order. This can change strings. A stage version should allow a locked string set and penalize hand shifts independently.

## Composition direction

- **Harmony.** Map each unordered pair of pitch classes to the Möbius strip. Each triad produces three linked points. Retain register, voice IDs and string assignments separately. A drawn path for one pair constrains the other two through their shared notes. Start by moving one voice while holding two fixed.
- **Style.** The current V7 lenses are illustrative annotations. They leave pitch and audio unchanged. Next, let a profile specify chord function, scale choices, color tones, resolution targets and rhythmic placement. Compare B♭ bending toward B over G7 in blues with B♭ as ♯9 over G7alt in fusion. Both require extending today's diatonic palette.
- **Live mode.** Keep the current grip visible, preview the next one and highlight common fingers. Offer separate controls for harmonic tension and physical effort. Record a path, then replay it in another key or position.

Mathematical background: Dmitri Tymoczko, [Generalizing Musical Intervals](https://www.haralick.org/ML/Tymoczko_2009.pdf), Journal of Music Theory (2009).
