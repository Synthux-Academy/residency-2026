# Touch PING

Touch PING is a percussive filter bank for the Synthux Simple Touch 2, by Hudson Kwantes.

Seven resonant filter voices, each with its own step sequencer, for experimental percussion, polymetric rhythms and spectral processing. Audio at the input can be gated through the filters.

Made during Cohort #02 of the Synthux Residency 2026.

## Manual

[`TOUCH_PING_MANUAL.pdf`](TOUCH_PING_MANUAL.pdf) is a one-page manual with the faceplate layout and every control. The tables below summarise it.

## Install

1. Download [`touch_ping_v1.bin`](https://github.com/Synthux-Academy/residency-2026/raw/main/touch-ping/touch_ping_v1.bin).
2. Flash it with the [Daisy Web Programmer](https://flash.daisy.audio/) in Chrome or Edge. Step-by-step instructions are in the [repository README](../README.md#flashing-firmwares-to-simple-touch-2-daisy-seed).

## Video

[Video on YouTube](https://youtu.be/0TXS0SkmjlY)

## Controls

### Sound

| Control | Function |
| --- | --- |
| S30: Frequency | Frequency distribution of the seven resonant voices. |
| S31: Mix | Blend of internal filter pings (INT) and external spectral gating (EXT). |
| S32: Ping decay | Decay of all filter pings: CCW short plucks, CW long sustains. |
| S36: Character (left fader) | Spread of modulation effects across the filters: thumps, noise and glitches. |

With nothing plugged into the input, Mix (S31) lowers the internal volume.

### Sequencing and rhythm

| Control | Function |
| --- | --- |
| S33: Trig repeat | Density of trigger repeats within the delay time, 1 to 8. |
| S34: Trig delay | Delay time for trigger repeats, synced to the tempo from 1/32 to 1/4. Off at CCW. |
| S35: Length | Step length of all seven sequencers, 1 to 16 steps. |
| S37: Tilt (right fader) | Spread of step lengths across the voices, for instant polymetric rhythms. |

### Switches

| Switch | Up | Center | Down |
| --- | --- | --- | --- |
| S09/S10: transport | Record (non-destructive overdub) | Play | Stop |
| S07/S08: performance mode | Hold pads to unmute voices | No effect | Hold pads to mute voices |

### Pads

| Pad | Function |
| --- | --- |
| P00: Clear | Hold and touch a voice pad to erase its rhythm. |
| P01: Reset | Hold 2 s to reset the instrument. |
| P02: Shift | Not assigned yet. Ideas for a shift function are welcome. |
| P03 to P09: Voices | The seven filter voices. |
| P10: Click | Click track on or off, to help recording. |
| P11: Tap tempo | Sets the tempo, 40 to 240 BPM. The LED shows the tempo. |
