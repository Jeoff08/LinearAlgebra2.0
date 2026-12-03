const topic = {
  id: "math-and-music",
  title: "Math and Music",
  summary:
    "Music is deeply mathematical: pitch frequencies double every octave, consonant intervals follow simple whole-number ratios, and rhythm relies on fractions and modular counting.",
  details: `
From Pythagoras's discovery of vibrating string ratios in ancient Greece to modern digital audio synthesis, music and mathematics share an intimate bond across pitch, harmony, tuning, and rhythm.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FREQUENCY, OCTAVES, AND PYTHAGOREAN RATIOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Musical pitch is determined by the frequency of a sound wave, measured in Hertz (Hz, cycles per second). Standard concert A (A4) is tuned to 440 Hz.

• Octave (2 : 1 ratio): Doubling a frequency raises the pitch by one octave; halving it lowers the pitch by one octave.
  - A5 = 440 × 2 = 880 Hz
  - A3 = 440 ÷ 2 = 220 Hz

Pythagoras discovered that the most consonant (pleasant-sounding) musical intervals correspond to simple whole-number ratios of string lengths or frequencies:
• Octave: 2 : 1
• Perfect Fifth: 3 : 2
• Perfect Fourth: 4 : 3
• Major Third: 5 : 4

Worked Example 1:
Starting from C4 ≈ 261.6 Hz, find the frequency of a Pure (Just) Perfect Fifth above it (G4) using the 3 : 2 ratio.
Step 1: Multiply by 3/2:
  261.6 × 1.5 = 392.4 Hz.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EQUAL TEMPERAMENT TUNING (THE 12TH ROOT OF 2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In Western music, an octave is divided into 12 equal semitones (half steps) so that instruments like pianos can play in any key without sounding out of tune. Because octaves double frequency, each semitone must multiply the frequency by the SAME constant factor r such that:
  r^12 = 2   =>   r = 2^(1/12) ≈ 1.059463

Frequency of any note n semitones away from A4 (440 Hz):
  f(n) = 440 × 2^(n / 12)

Worked Example 2:
Find the frequency of C5 (3 semitones above A4 = 440 Hz) in Equal Temperament.
Step 1: Substitute n = 3:
  f(3) = 440 × 2^(3 / 12) = 440 × 2^(1/4) ≈ 440 × 1.1892 ≈ 523.25 Hz.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RHYTHM, TIME SIGNATURES, AND TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Rhythm as Fractions: A whole note = 1, half note = 1/2, quarter note = 1/4, eighth note = 1/8, sixteenth note = 1/16.
• A Time Signature (like 4/4 or 3/4) acts like a fraction telling how many beats fill each measure (e.g., 3/4 time holds three 1/4 notes per measure, or six 1/8 notes).
• Polyrhythms (like 3 against 2) use Least Common Multiples (LCM(3, 2) = 6) to align two simultaneous beat patterns.
• Melodic Transformations: Composers like Bach used geometric transformations on musical staves:
  - Transposition = Translation (shifting pitch up/down)
  - Inversion = Vertical Reflection (turning upward intervals downward)
  - Retrograde = Horizontal Reflection (playing the melody backward)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Doubling a sound wave's frequency raises its pitch by one octave (2 : 1 ratio).
• Consonant intervals correspond to simple frequency ratios (3:2 fifth, 4:3 fourth).
• Equal temperament divides the octave into 12 geometric steps, each multiplying frequency by 2^(1/12) ≈ 1.05946.
• Musical rhythm uses fractions and LCMs, while melodies can be transformed via translations and reflections.
`,
  examples: [
    "Middle A (A4) = 440 Hz, A5 = 880 Hz, A6 = 1,760 Hz, and A2 = 110 Hz.",
    "In 4/4 time, 1 half note + 1 quarter note + 2 eighth notes = 1/2 + 1/4 + 2(1/8) = 1 full measure.",
    "An equal-tempered perfect fifth (7 semitones) has ratio 2^(7/12) ≈ 1.4983, remarkably close to the pure 3/2 = 1.5000.",
    "A 3-against-4 polyrhythm aligns every LCM(3, 4) = 12 subdivisions.",
    "Doubling a string's tension or halving its vibrating length raises the pitch by an octave.",
  ],
};

export default topic;
