const topic = {
  id: "math-and-music",
  title: "Math and Music",
  summary:
    "Music is deeply mathematical: pitch frequencies double every octave, consonant intervals follow simple whole-number ratios, and rhythm relies on fractions and modular counting.",
  details: `
From Pythagoras's discovery of vibrating string ratios in ancient Greece to modern digital audio synthesis, music and mathematics share an intimate bond across pitch, harmony, tuning, and rhythm. The connection is not a metaphor it is physical. A musical tone is a sound wave, and frequency (cycles per second) is the quantity that determines pitch. The relationships between pitches, the ratios that sound consonant, the equal division of the octave on a piano, and the fractional structure of rhythm are all mathematical facts that can be derived, measured, and computed.

The bond runs in both directions. Mathematics explains why certain combinations of notes sound pleasant (simple frequency ratios) and why others sound harsh (complex ratios). It explains why a piano can play in every key (equal temperament, which slightly detunes every interval to make the octave divide evenly). It explains why some rhythms feel "in sync" and others feel "cross" (least common multiples). And it explains why composers like Bach could use geometric transformations translation, reflection, retrograde as compositional devices. The topic is a tour of these connections, from the physics of a vibrating string to the structure of a fugue.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FREQUENCY, OCTAVES, AND PYTHAGOREAN RATIOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Musical pitch is determined by the frequency of a sound wave, measured in Hertz (Hz, cycles per second). Standard concert A (A4) is tuned to 440 Hz. The frequency is the physical quantity it is what an oscilloscope measures and pitch is the perceptual quantity it is what the ear hears. The two are related monotonically (higher frequency = higher pitch), but the relationship is logarithmic (equal pitch steps correspond to equal frequency ratios, not equal frequency differences).

• Octave (2 : 1 ratio): Doubling a frequency raises the pitch by one octave; halving it lowers the pitch by one octave.
  - A5 = 440 × 2 = 880 Hz
  - A3 = 440 ÷ 2 = 220 Hz

The octave is worth understanding as the most fundamental interval in music. Two notes an octave apart sound like "the same note" in different registers a phenomenon that is universal across cultures and is rooted in the physics of the harmonic series (the second harmonic of a tone is one octave above the fundamental). The 2:1 ratio is the simplest possible frequency ratio, and it is the anchor for all other pitch relationships.

Pythagoras discovered that the most consonant (pleasant-sounding) musical intervals correspond to simple whole-number ratios of string lengths or frequencies:
• Octave: 2 : 1
• Perfect Fifth: 3 : 2
• Perfect Fourth: 4 : 3
• Major Third: 5 : 4

The Pythagorean discovery is worth understanding as the origin of the math-music connection. Pythagoras (or his school) noticed that when a string is divided in simple ratios, the resulting intervals sound consonant. A string of length L sounds a note; a string of length L/2 sounds an octave higher (2:1); a string of length 2L/3 sounds a perfect fifth above the original (3:2); a string of length 3L/4 sounds a perfect fourth (4:3). The ratios are the same whether you measure string lengths or frequencies (because frequency is inversely proportional to length), and the simpler the ratio, the more consonant the interval.

The physical explanation is worth understanding because it explains why the ratios matter. A vibrating string produces not just one frequency (the fundamental) but a whole series of harmonics: 1f, 2f, 3f, 4f, ... (where f is the fundamental frequency). When two notes are played together, their harmonics overlap. If the frequency ratio is simple (like 2:1 or 3:2), many harmonics coincide, and the combined sound is smooth and consonant. If the ratio is complex (like 16:15), few harmonics coincide, and the sound is rough and dissonant. This is the mathematical basis of consonance and dissonance.

Worked Example 1 (Perfect fifth above C4):
Starting from C4 ≈ 261.6 Hz, find the frequency of a Pure (Just) Perfect Fifth above it (G4) using the 3:2 ratio.
- Multiply by 3/2: 261.6 × 1.5 = 392.4 Hz.
- Conclusion: the pure fifth above C4 is 392.4 Hz.

The example is the standard Pythagorean ratio computation. The frequency is multiplied by the ratio, and the result is the frequency of the interval. The example is worth studying because it is the most basic application of the ratios, and because the pure fifth (392.4 Hz) differs slightly from the equal-tempered fifth (391.99 Hz) a difference that matters for tuning.

Worked Example 2 (Octave computations):
Starting from A4 = 440 Hz, find the frequencies of A5, A6, A3, and A2.
- A5 = 440 × 2 = 880 Hz.
- A6 = 880 × 2 = 1,760 Hz.
- A3 = 440 ÷ 2 = 220 Hz.
- A2 = 220 ÷ 2 = 110 Hz.
- Conclusion: each octave doubles (going up) or halves (going down) the frequency.

The example shows the octave computation in both directions. The frequencies form a geometric sequence (110, 220, 440, 880, 1760, ...) with common ratio 2. The example is worth studying because the octave is the anchor for all pitch calculations, and because the geometric sequence is the simplest example of exponential growth in music.

Worked Example 3 (Pure fourth):
Starting from G4 = 392.4 Hz, find the frequency of a pure perfect fourth above it (C5) using the 4:3 ratio.
- Multiply by 4/3: 392.4 × (4/3) = 392.4 × 1.333... = 523.2 Hz.
- Conclusion: the pure fourth above G4 is 523.2 Hz.

The example shows the 4:3 ratio in action. The perfect fourth is the inversion of the perfect fifth (a fifth up plus a fourth up equals an octave: 3/2 × 4/3 = 2). The example is worth studying because it shows the relationship between the fifth and fourth, and because the result (523.2 Hz) is close to the equal-tempered C5 (523.25 Hz).

Worked Example 4 (Major third):
Starting from C4 = 261.6 Hz, find the frequency of a pure major third above it (E4) using the 5:4 ratio.
- Multiply by 5/4: 261.6 × 1.25 = 327.0 Hz.
- Conclusion: the pure major third above C4 is 327.0 Hz.

The example shows the 5:4 ratio for the major third. The major third is the first ratio that involves the number 5, and it is the interval that distinguishes the major triad (4:5:6) from the minor triad (10:12:15). The example is worth studying because the major third is the building block of the major chord, and because the pure third (327.0 Hz) differs noticeably from the equal-tempered third (329.6 Hz) a difference that is audible to trained ears.

Worked Example 5 (Building a major triad):
A major triad is built from the ratios 4:5:6. If the root is C4 = 261.6 Hz, find the frequencies of the third and fifth.
- Third = 261.6 × (5/4) = 327.0 Hz.
- Fifth = 261.6 × (6/4) = 261.6 × 1.5 = 392.4 Hz.
- Conclusion: the C major triad is 261.6 Hz, 327.0 Hz, 392.4 Hz.

The example shows the major triad as a ratio structure. The three notes are in the ratio 4:5:6, which is the simplest three-note ratio. The example is worth studying because the major triad is the most fundamental chord in Western music, and because the ratio structure explains why it sounds "stable" and "resolved."

Worked Example 6 (Minor triad):
A minor triad is built from the ratios 10:12:15. If the root is A3 = 220 Hz, find the frequencies of the third and fifth.
- Third = 220 × (12/10) = 220 × 1.2 = 264 Hz.
- Fifth = 220 × (15/10) = 220 × 1.5 = 330 Hz.
- Conclusion: the A minor triad is 220 Hz, 264 Hz, 330 Hz.

The example shows the minor triad as a ratio structure. The ratios are 10:12:15, which is more complex than the major triad's 4:5:6, and this complexity is part of why the minor triad sounds "sadder" or "less resolved." The example is worth studying because it contrasts with the major triad, and because the ratio difference explains the emotional difference.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EQUAL TEMPERAMENT TUNING (THE 12TH ROOT OF 2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In Western music, an octave is divided into 12 equal semitones (half steps) so that instruments like pianos can play in any key without sounding out of tune. Because octaves double frequency, each semitone must multiply the frequency by the SAME constant factor r such that:

  r¹² = 2   =>   r = 2^(1/12) ≈ 1.059463

Frequency of any note n semitones away from A4 (440 Hz):

  f(n) = 440 × 2^(n / 12)

Equal temperament is worth understanding as a compromise. The pure ratios (2:1, 3:2, 4:3, 5:4) cannot all be simultaneously satisfied in a 12-note scale if you tune a piano to pure fifths, the octaves will be slightly off, and if you tune to pure octaves, the fifths will be slightly off. This is the "Pythagorean comma," the small discrepancy that accumulates when you stack pure fifths. Equal temperament resolves the problem by making every semitone the same ratio (2^(1/12)), which slightly detunes every interval but makes all keys equally usable. The compromise is the reason a piano can modulate from C major to F# major without retuning.

The 12th root of 2 is worth understanding as the "unit" of equal temperament. Each semitone multiplies the frequency by r ≈ 1.059463, so 12 semitones multiply by r¹² = 2 (an octave), 7 semitones multiply by r⁷ ≈ 1.4983 (a fifth), and 4 semitones multiply by r⁴ ≈ 1.2599 (a major third). The equal-tempered fifth (1.4983) is very close to the pure fifth (1.5), which is why it sounds almost consonant; the equal-tempered third (1.2599) is farther from the pure third (1.25), which is why it sounds slightly "beating" or "wobbly" to trained ears.

The formula f(n) = 440 × 2^(n/12) is worth understanding as a "pitch calculator." Given the number of semitones from A4, the formula gives the frequency. The reference point (A4 = 440 Hz) is a standard, and all other notes are defined relative to it. The formula is used in tuning apps, in digital audio synthesis, and in the design of musical instruments.

The cents system is worth understanding as a finer measure of tuning. A cent is 1/100 of a semitone, so 1200 cents = 1 octave. The cent is defined so that equal pitch intervals are equal in cents, which makes it a logarithmic measure of pitch. The difference between a pure fifth (701.955 cents) and an equal-tempered fifth (700 cents) is about 2 cents barely audible. The difference between a pure third (386.314 cents) and an equal-tempered third (400 cents) is about 14 cents clearly audible.

Worked Example 7 (Frequency of C5):
Find the frequency of C5 (3 semitones above A4 = 440 Hz) in Equal Temperament.
- Substitute n = 3: f(3) = 440 × 2^(3/12) = 440 × 2^(1/4) ≈ 440 × 1.1892 ≈ 523.25 Hz.
- Conclusion: C5 is about 523.25 Hz.

The example is the standard equal-temperament computation. The formula gives the frequency directly, and the result (523.25 Hz) is the standard value for C5. The example is worth studying because it shows the formula in action, and because the computation involves a fractional exponent.

Worked Example 8 (Frequency of G4):
Find the frequency of G4 (10 semitones above A4, or −2 semitones if going down).
- Using n = −2: f(−2) = 440 × 2^(−2/12) = 440 × 2^(−1/6) ≈ 440 × 0.8909 ≈ 392.00 Hz.
- Conclusion: G4 is about 392.00 Hz.

The example shows the formula with a negative exponent. The note G4 is 2 semitones below A4, so n = −2, and the formula gives the frequency. The example is worth studying because the negative exponent is a common source of confusion, and because the result (392.00 Hz) is close to the pure fifth (392.4 Hz) a difference of about 0.4 Hz.

Worked Example 9 (Comparing pure and equal-tempered fifths):
Compare the pure fifth (3:2) and the equal-tempered fifth (7 semitones) above A4 = 440 Hz.
- Pure fifth: 440 × 1.5 = 660.0 Hz.
- Equal-tempered fifth: 440 × 2^(7/12) ≈ 440 × 1.4983 ≈ 659.26 Hz.
- Difference: 660.0 − 659.26 = 0.74 Hz.
- Conclusion: the equal-tempered fifth is about 0.74 Hz flatter than the pure fifth.

The example shows the tiny difference between pure and equal-tempered fifths. The difference is about 2 cents, which is barely audible. The example is worth studying because it quantifies the compromise of equal temperament, and because the small difference explains why equal temperament is acceptable for most listeners.

Worked Example 10 (Comparing pure and equal-tempered thirds):
Compare the pure major third (5:4) and the equal-tempered major third (4 semitones) above A4 = 440 Hz.
- Pure third: 440 × 1.25 = 550.0 Hz.
- Equal-tempered third: 440 × 2^(4/12) ≈ 440 × 1.2599 ≈ 554.37 Hz.
- Difference: 554.37 − 550.0 = 4.37 Hz.
- Conclusion: the equal-tempered third is about 4.37 Hz sharper than the pure third.

The example shows the larger difference for thirds. The difference is about 14 cents, which is audible to trained ears (it produces a "beating" effect when the pure and equal-tempered thirds are played together). The example is worth studying because the third is the interval where equal temperament's compromise is most noticeable, and because the beating effect is a well-known phenomenon in tuning.

Worked Example 11 (Frequency of a note using the formula):
Find the frequency of F#5, which is 6 semitones above A4 = 440 Hz.
- f(6) = 440 × 2^(6/12) = 440 × 2^(1/2) = 440 × √2 ≈ 440 × 1.4142 ≈ 622.25 Hz.
- Conclusion: F#5 is about 622.25 Hz.

The example shows the formula with a half-integer exponent. The note F#5 is exactly a tritone (6 semitones) above A4, and the frequency ratio is √2. The example is worth studying because the tritone is the most dissonant interval in Western music, and because the √2 ratio is the "equal division" of the octave.

Worked Example 12 (Finding the number of semitones):
A note has frequency 880 Hz. How many semitones above A4 (440 Hz) is it?
- Solve 880 = 440 × 2^(n/12), so 2 = 2^(n/12), so n/12 = 1, so n = 12.
- Conclusion: 880 Hz is 12 semitones (one octave) above A4, which is A5.

The example shows the reverse computation. Given a frequency, the number of semitones is found by solving the formula for n. The example is worth studying because the reverse computation is common in tuning and in music analysis.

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

The rhythm-as-fractions idea is worth understanding as the basis of musical notation. Every note value is a fraction of a whole note, and the fractions add up to fill a measure. A measure in 4/4 time has a total duration of 1 (a whole note), and the notes in the measure must sum to 1. This is why a half note (1/2) plus two quarter notes (1/4 + 1/4) fills a measure, and why a dotted half note (3/4) plus a quarter note (1/4) also fills a measure. The fractions are not a metaphor they are the literal arithmetic of musical time.

The time-signature-as-fraction idea is worth understanding as a notational convention. The top number is the number of beats per measure, and the bottom number is the note value that gets one beat. In 4/4 time, there are 4 beats per measure, and the quarter note gets one beat. In 3/4 time, there are 3 beats, and the quarter note gets one beat (so a measure is 3/4 of a whole note). In 6/8 time, there are 6 beats, and the eighth note gets one beat (so a measure is 6/8 = 3/4 of a whole note). The fraction notation is exact, and it makes the arithmetic of rhythm transparent.

Polyrhythms are worth understanding as the LCM of simultaneous patterns. A "3 against 2" polyrhythm has one voice playing 3 beats per cycle and another playing 2 beats per cycle. The patterns align every LCM(3, 2) = 6 subdivisions. A "3 against 4" polyrhythm aligns every LCM(3, 4) = 12 subdivisions. The LCM is the length of the repeating cycle, and it is the mathematical structure that makes the polyrhythm "work."

Melodic transformations are worth understanding as the geometric operations of music. Transposition shifts every note up or down by the same interval (a translation of the pitch axis). Inversion turns every upward interval into a downward interval (a reflection across a horizontal axis). Retrograde plays the melody backward (a reflection across a vertical axis). Bach used these transformations extensively in his fugues and canons, and the result is a musical structure that is also a geometric structure.

Worked Example 13 (Filling a measure in 4/4 time):
Fill a 4/4 measure with a half note, a quarter note, and two eighth notes. Does it fill the measure?
- Half note = 1/2. Quarter note = 1/4. Two eighth notes = 2 × 1/8 = 1/4.
- Sum = 1/2 + 1/4 + 1/4 = 1.
- Conclusion: yes, the notes fill the measure exactly.

The example shows the fraction arithmetic of rhythm. The note values are fractions, and their sum is the measure's total duration. The example is worth studying because it is the simplest rhythm calculation, and because the fractions must sum to exactly 1 for the measure to be complete.

Worked Example 14 (Filling a measure in 3/4 time):
Fill a 3/4 measure with a dotted quarter note and three eighth notes. Does it fill the measure?
- Dotted quarter = 1/4 + 1/8 = 3/8. Three eighth notes = 3 × 1/8 = 3/8.
- Sum = 3/8 + 3/8 = 6/8 = 3/4.
- Conclusion: yes, the notes fill the measure exactly.

The example shows the arithmetic in 3/4 time. The measure's total duration is 3/4 (three quarter notes), and the note values sum to 3/4. The example is worth studying because the dotted note is a common source of confusion (a dotted quarter is 3/8, not 1/4), and because the arithmetic must be done in the correct time signature.

Worked Example 15 (Polyrhythm alignment):
A 3-against-4 polyrhythm has one voice playing 3 beats per cycle and another playing 4 beats per cycle. How many subdivisions are in one cycle?
- LCM(3, 4) = 12 subdivisions.
- Conclusion: the patterns align every 12 subdivisions.

The example shows the LCM computation for a polyrhythm. The two patterns have periods 3 and 4, and their common period is 12. The example is worth studying because polyrhythms are common in jazz, African music, and contemporary classical music, and because the LCM is the mathematical key to their structure.

Worked Example 16 (Polyrhythm with 3 against 2):
A 3-against-2 polyrhythm has one voice playing 3 beats per cycle and another playing 2 beats per cycle. How many subdivisions are in one cycle, and where do the beats fall?
- LCM(3, 2) = 6 subdivisions.
- Voice 1 (3 beats) falls on subdivisions 0, 2, 4.
- Voice 2 (2 beats) falls on subdivisions 0, 3.
- The beats coincide on subdivision 0 (the start) and align again at subdivision 6 (the next cycle).
- Conclusion: the patterns align every 6 subdivisions, with one coincident beat per cycle.

The example shows the full structure of a 3-against-2 polyrhythm. The beats are at positions 0, 2, 4 (voice 1) and 0, 3 (voice 2), and the patterns align at 0 and 6. The example is worth studying because the 3-against-2 polyrhythm is the most common polyrhythm in Western music, and because the subdivision structure is easy to visualize.

Worked Example 17 (Transposition):
A melody consists of the notes C4, E4, G4 (a C major triad). Transpose it up a major third (4 semitones).
- C4 + 4 semitones = E4.
- E4 + 4 semitones = G#4.
- G4 + 4 semitones = B4.
- Conclusion: the transposed melody is E4, G#4, B4 (an E major triad).

The example shows transposition as a translation. Every note is shifted by the same interval, and the result is a new melody with the same shape but a different pitch level. The example is worth studying because transposition is the most common melodic transformation, and because the result (an E major triad) is a familiar chord.

Worked Example 18 (Inversion):
A melody consists of the notes C4, D4, E4 (an ascending major second followed by a major second). Invert it around C4.
- C4 stays C4.
- D4 (2 semitones above C4) becomes B3 (2 semitones below C4).
- E4 (4 semitones above C4) becomes A3 (4 semitones below C4).
- Conclusion: the inverted melody is C4, B3, A3 (a descending major second followed by a major second).

The example shows inversion as a vertical reflection. The upward intervals become downward intervals, and the melody's shape is mirrored. The example is worth studying because inversion is a standard compositional device (especially in Bach's music), and because the reflection is exact.

Worked Example 19 (Retrograde):
A melody consists of the notes C4, E4, G4, E4. Play it in retrograde.
- Reverse the order: E4, G4, E4, C4.
- Conclusion: the retrograde melody is E4, G4, E4, C4.

The example shows retrograde as a horizontal reflection. The melody is played backward, and the result is a new melody with the same notes in reverse order. The example is worth studying because retrograde is a simple but effective transformation, and because it is used in canons and fugues.

Worked Example 20 (Combining transformations):
A melody is C4, D4, E4, F4. Apply retrograde, then inversion (around C4).
- Retrograde: F4, E4, D4, C4.
- Inversion around C4: F4 (5 semitones above C4) becomes G3 (5 semitones below C4); E4 (4 above) becomes A3 (4 below); D4 (2 above) becomes B3 (2 below); C4 stays C4.
- Conclusion: the combined transformation gives G3, A3, B3, C4.

The example shows the composition of transformations. Retrograde and inversion can be combined, and the result is a new melody that is related to the original by two geometric operations. The example is worth studying because Bach often used combined transformations, and because the composition of operations is a group-theoretic idea.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE HARMONIC SERIES AND CONSONANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The harmonic series is the sequence of frequencies produced by a vibrating string (or any resonant object): f, 2f, 3f, 4f, 5f, ... where f is the fundamental frequency. The harmonics are the physical basis of timbre (the "color" of a sound) and of consonance (why some intervals sound pleasant).

• The first harmonic (f) is the fundamental the pitch you hear as "the note."
• The second harmonic (2f) is one octave above the fundamental.
• The third harmonic (3f) is a perfect fifth above the second harmonic (so a twelfth above the fundamental).
• The fourth harmonic (4f) is two octaves above the fundamental.
• The fifth harmonic (5f) is a major third above the fourth harmonic (so two octaves plus a major third above the fundamental).

The harmonic series is worth understanding as the "natural" basis of musical intervals. The intervals that sound consonant (octave, fifth, fourth, major third) are exactly the intervals between low harmonics: 2:1 (octave), 3:2 (fifth), 4:3 (fourth), 5:4 (major third). This is not a coincidence the ear recognizes these intervals as consonant because their harmonics overlap extensively. The harmonic series is the physical reason the Pythagorean ratios work.

The connection to timbre is worth understanding as the reason different instruments sound different. A violin and a flute playing the same note (same fundamental frequency) sound different because their harmonic spectra differ the violin has strong upper harmonics, while the flute has a weaker upper harmonic content. The fundamental is the same, but the "recipe" of harmonics is different, and the ear perceives this as a different timbre.

Worked Example 21 (Harmonic series of A4):
The fundamental is A4 = 440 Hz. List the first six harmonics.
- 1st: 440 Hz (A4).
- 2nd: 880 Hz (A5, one octave up).
- 3rd: 1,320 Hz (E6, a fifth above A5).
- 4th: 1,760 Hz (A6, two octaves up).
- 5th: 2,200 Hz (C#7, a major third above A6).
- 6th: 2,640 Hz (E7, a fifth above A6).
- Conclusion: the harmonics follow the integer multiples of 440 Hz.

The example shows the harmonic series in action. The harmonics are integer multiples of the fundamental, and the intervals between them are the consonant intervals. The example is worth studying because it connects the abstract ratios to concrete frequencies, and because the harmonic series is the physical basis of the topic.

Worked Example 22 (Consonance from harmonic overlap):
Compare the harmonic overlap of a perfect fifth (3:2) and a major seventh (15:8).
- Perfect fifth: the harmonics of the upper note (3f, 6f, 9f, ...) overlap with the harmonics of the lower note (2f, 4f, 6f, ...) at 6f, 12f, ... (every 6th harmonic).
- Major seventh: the harmonics overlap at 120f, 240f, ... (every 120th harmonic), which is much less frequent.
- Conclusion: the perfect fifth is more consonant because its harmonics overlap more often.

The example shows the harmonic basis of consonance. The simpler the ratio, the more often the harmonics coincide, and the smoother the combined sound. The example is worth studying because it explains why the Pythagorean ratios sound consonant, and because it connects the arithmetic of ratios to the physics of sound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MATH AND MUSIC IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The connections between mathematics and music extend far beyond the topics in this section.

• Digital audio: Modern music is recorded, stored, and played back digitally. The sampling theorem (Nyquist-Shannon) says that a continuous sound wave can be perfectly reconstructed from discrete samples if the sampling rate is at least twice the highest frequency. CD audio uses a 44,100 Hz sampling rate, which is more than twice the highest audible frequency (about 20,000 Hz).

• Fourier analysis: Any sound wave can be decomposed into a sum of sine waves (its frequency spectrum). The Fourier transform is the mathematical tool that performs this decomposition, and it is the basis for audio compression (MP3), noise cancellation, and music synthesis.

• Musical set theory: Twentieth-century composers (e.g., Schoenberg, Webern) used mathematical set theory to organize atonal music. The twelve pitch classes are treated as a set, and transformations (transposition, inversion) are group operations on the set.

• Algorithmic composition: Computers can generate music using mathematical rules (fractals, cellular automata, Markov chains, neural networks). The results range from simple generated melodies to sophisticated compositions.

• Tuning systems: Beyond equal temperament, there are many tuning systems (just intonation, Pythagorean tuning, meantone temperament, well temperament), each with its own mathematical structure and its own compromises.

• Rhythm and number theory: Polyrhythms, syncopation, and complex meters (like 7/8 or 5/4) involve number-theoretic ideas (LCM, GCD, prime factorizations).

The variety of connections is worth emphasizing because it shows that the math-music relationship is not a single idea but a family of ideas. Each mathematical concept (ratio, exponential, logarithm, Fourier transform, set theory) has its own musical application, and the topics in this section are a representative sample.

Worked Example 23 (Sampling rate):
Why does CD audio use a 44,100 Hz sampling rate?
- The highest frequency humans can hear is about 20,000 Hz.
- The Nyquist-Shannon sampling theorem says the sampling rate must be at least twice the highest frequency.
- 2 × 20,000 = 40,000 Hz, so 44,100 Hz provides a comfortable margin.
- Conclusion: the 44,100 Hz rate is chosen to capture the full audible range.

The example shows the sampling theorem in a real application. The sampling rate is determined by the highest frequency to be captured, and the 44,100 Hz rate is a standard that balances quality and file size. The example is worth studying because it connects the math to a technology everyone uses.

Worked Example 24 (Fourier decomposition):
A complex sound wave is the sum of three sine waves at 440 Hz, 880 Hz, and 1,320 Hz. What are the frequencies in its spectrum?
- The Fourier transform decomposes the wave into its component frequencies: 440 Hz, 880 Hz, 1,320 Hz.
- These are the first three harmonics of 440 Hz.
- Conclusion: the spectrum shows the harmonics, and the timbre is determined by their relative amplitudes.

The example shows the Fourier decomposition. The complex wave is a sum of sines, and the transform reveals the component frequencies. The example is worth studying because Fourier analysis is the mathematical foundation of digital audio, and because the harmonics are the physical basis of timbre.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing ratios with differences or misapplying the equal-temperament formula.

• Confusing frequency ratios with frequency differences. An octave is a 2:1 ratio, not a fixed frequency difference. The difference between A4 (440 Hz) and A5 (880 Hz) is 440 Hz, but the difference between A5 (880 Hz) and A6 (1,760 Hz) is 880 Hz the difference changes, but the ratio stays 2:1.

• Using the wrong direction for the ratio. Going up an octave multiplies by 2; going down divides by 2. Mixing up the direction produces a wrong frequency.

• Confusing pure (just) intervals with equal-tempered intervals. A pure fifth is 3:2 = 1.5; an equal-tempered fifth is 2^(7/12) ≈ 1.4983. The two are close but not identical, and using the wrong one produces a slightly wrong frequency.

• Using the wrong number of semitones. The formula f(n) = 440 × 2^(n/12) requires n to be the number of semitones from A4, with positive n for notes above A4 and negative n for notes below. Miscounting the semitones produces a wrong frequency.

• Forgetting the reference frequency. The equal-temperament formula is anchored to A4 = 440 Hz. If the reference is different (some orchestras tune to 442 Hz or 443 Hz), the formula must be adjusted.

• Misapplying the 12th-root-of-2 relationship. Each semitone multiplies by 2^(1/12), not by 1/12 or by 12. The exponent is 1/12, and the factor is about 1.059463.

• Forgetting that cents are logarithmic. A cent is 1/100 of a semitone, and 1200 cents = 1 octave. The cent scale is logarithmic, so equal cent differences correspond to equal pitch ratios, not equal frequency differences.

• Confusing rhythm fractions with time signatures. A quarter note is 1/4 of a whole note, but a 3/4 time signature means 3 quarter notes per measure, not 3/4 of a whole note per measure (though the two are numerically related). The fraction of a note and the fraction of a measure are different concepts.

• Forgetting the LCM for polyrhythms. The alignment of two patterns with periods m and n is LCM(m, n), not m × n (unless m and n are coprime). Using the product overestimates the alignment period.

• Confusing transposition with inversion. Transposition shifts every note by the same interval (a translation); inversion turns upward intervals into downward intervals (a reflection). The two operations are different, and applying the wrong one produces a different melody.

• Assuming equal temperament is "exactly in tune." Equal temperament slightly detunes every interval except the octave. The pure fifth is 1.5, the equal-tempered fifth is 1.4983, and the difference is about 2 cents. The tuning is a compromise, not an exact match to the pure ratios.

• Forgetting that the harmonic series starts at the fundamental. The first harmonic is the fundamental (f), not the first overtone (2f). Some authors use "overtone" numbering (first overtone = 2f) and others use "harmonic" numbering (first harmonic = f), and mixing them up shifts the indices by one.

Every one of these errors disappears if the ratios are used consistently (multiply for up, divide for down), the reference frequency is kept explicit, and the distinction between pure and equal-tempered intervals is kept clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Doubling a sound wave's frequency raises its pitch by one octave (2:1 ratio). Halving lowers it by one octave.

• Consonant intervals correspond to simple frequency ratios: octave 2:1, perfect fifth 3:2, perfect fourth 4:3, major third 5:4. The simpler the ratio, the more the harmonics overlap, and the more consonant the interval sounds.

• The harmonic series (f, 2f, 3f, 4f, ...) is the physical basis of timbre and consonance. The intervals between low harmonics are the consonant intervals.

• Equal temperament divides the octave into 12 geometric steps, each multiplying frequency by 2^(1/12) ≈ 1.05946. The formula f(n) = 440 × 2^(n/12) gives the frequency of any note n semitones from A4.

• Equal temperament is a compromise: it slightly detunes every interval (except the octave) to make all keys playable on a fixed-pitch instrument. The pure fifth is 1.5, the equal-tempered fifth is about 1.4983 (a difference of about 2 cents).

• A cent is 1/100 of a semitone, and 1200 cents = 1 octave. The cent is a logarithmic measure of pitch, used for fine tuning.

• Musical rhythm uses fractions: whole note = 1, half = 1/2, quarter = 1/4, eighth = 1/8. The notes in a measure must sum to the measure's total duration (e.g., 1 for 4/4 time, 3/4 for 3/4 time).

• Polyrhythms use least common multiples: a 3-against-2 polyrhythm aligns every LCM(3, 2) = 6 subdivisions; a 3-against-4 aligns every 12.

• Melodic transformations are geometric operations: transposition (translation), inversion (vertical reflection), retrograde (horizontal reflection). Bach used these extensively in his fugues and canons.

• The sampling theorem (Nyquist-Shannon) says a sound wave can be perfectly reconstructed from samples at twice the highest frequency. CD audio uses 44,100 Hz, which covers the audible range (up to about 20,000 Hz).

• Fourier analysis decomposes a sound wave into its component frequencies (its spectrum). The spectrum determines the timbre, and the Fourier transform is the basis for audio compression and synthesis.

• The math-music connection spans pitch (ratios, exponentials), harmony (harmonic series, consonance), rhythm (fractions, LCM), and composition (transformations, algorithmic composition).

• Mathematics explains why music sounds the way it does: the ratios of frequencies determine consonance, the harmonic series determines timbre, and the equal division of the octave determines the scale.

• The Pythagorean ratios (2:1, 3:2, 4:3, 5:4) are the foundation of Western harmony, and the equal-tempered scale is the practical compromise that makes fixed-pitch instruments possible.
`,
  examples: [
    "Middle A (A4) = 440 Hz, A5 = 880 Hz, A6 = 1,760 Hz, and A2 = 110 Hz.",
    "In 4/4 time, 1 half note + 1 quarter note + 2 eighth notes = 1/2 + 1/4 + 2(1/8) = 1 full measure.",
    "An equal-tempered perfect fifth (7 semitones) has ratio 2^(7/12) ≈ 1.4983, remarkably close to the pure 3/2 = 1.5000.",
    "A 3-against-4 polyrhythm aligns every LCM(3, 4) = 12 subdivisions.",
    "Doubling a string's tension or halving its vibrating length raises the pitch by an octave.",
    "A pure perfect fifth above C4 (261.6 Hz) is 261.6 × 1.5 = 392.4 Hz.",
    "A pure major third above C4 (261.6 Hz) is 261.6 × 1.25 = 327.0 Hz.",
    "A major triad has frequencies in the ratio 4:5:6; a minor triad has frequencies in the ratio 10:12:15.",
    "C5 is 3 semitones above A4 (440 Hz), so its frequency is 440 × 2^(3/12) ≈ 523.25 Hz.",
    "G4 is 2 semitones below A4, so its frequency is 440 × 2^(-2/12) ≈ 392.00 Hz.",
    "The pure fifth above A4 is 440 × 1.5 = 660.0 Hz; the equal-tempered fifth is 440 × 2^(7/12) ≈ 659.26 Hz, a difference of about 0.74 Hz.",
    "The pure major third above A4 is 440 × 1.25 = 550.0 Hz; the equal-tempered third is 440 × 2^(4/12) ≈ 554.37 Hz, a difference of about 4.37 Hz.",
    "F#5 is 6 semitones above A4, so its frequency is 440 × 2^(6/12) = 440√2 ≈ 622.25 Hz.",
    "A note at 880 Hz is 12 semitones (one octave) above A4 (440 Hz).",
    "A 4/4 measure filled with a half note (1/2), a quarter note (1/4), and two eighth notes (2 × 1/8 = 1/4) sums to 1, so the measure is complete.",
    "A 3/4 measure filled with a dotted quarter (3/8) and three eighth notes (3/8) sums to 6/8 = 3/4, so the measure is complete.",
    "A 3-against-2 polyrhythm aligns every LCM(3, 2) = 6 subdivisions; the 3-beat voice falls on 0, 2, 4 and the 2-beat voice on 0, 3.",
    "Transposing C4-E4-G4 up a major third gives E4-G#4-B4.",
    "Inverting C4-D4-E4 around C4 gives C4-B3-A3 (upward intervals become downward).",
    "The retrograde of C4-E4-G4-E4 is E4-G4-E4-C4.",
    "Applying retrograde then inversion to C4-D4-E4-F4 gives G3-A3-B3-C4.",
    "The harmonic series of A4 (440 Hz) is 440, 880, 1320, 1760, 2200, 2640 Hz (the first six harmonics).",
    "The perfect fifth (3:2) has more harmonic overlap than the major seventh (15:8), which is why the fifth sounds more consonant.",
    "CD audio uses a 44,100 Hz sampling rate, which is more than twice the highest audible frequency (about 20,000 Hz), satisfying the Nyquist-Shannon sampling theorem.",
    "A complex sound wave at 440, 880, and 1320 Hz has a Fourier spectrum showing those three frequencies, which are the first three harmonics of 440 Hz.",
    "Equal temperament detunes the perfect fifth by about 2 cents (from 701.955 cents to 700 cents) and the major third by about 14 cents (from 386.314 cents to 400 cents).",
  ],
};

export default topic;