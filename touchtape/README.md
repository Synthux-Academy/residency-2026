# TouchTape

TouchTape is a digital tape looper for the Synthux Simple Touch 2, by Mykyta Loginov.

It gives loops a vintage tape character and behaves like a little tape machine from the past. It is inspired by the tricks that old tape machines made possible and by William Basinski's *The Disintegration Loops*.

Made during Cohort #02 of the Synthux Residency 2026.

## Install

1. Download [`touch_tape_v0.9.3.bin`](https://github.com/Synthux-Academy/residency-2026/raw/main/touchtape/touch_tape_v0.9.3.bin).
2. Flash it with the [Daisy Web Programmer](https://flash.daisy.audio/) in Chrome or Edge. Step-by-step instructions are in the [repository README](../README.md#flashing-firmwares-to-simple-touch-2-daisy-seed).

## Video and feedback

- [Video on YouTube](https://www.youtube.com/watch?v=c0tNPKdhc3A)
- [Feedback thread on Discord](https://discord.com/channels/802197755442626590/1575535209711935588)

## Controls

<img src="image.png" alt="Simple Touch 2 control IDs" width="300">

### Knobs

| Knob | Function |
| --- | --- |
| S30 | Tilt EQ on the device output: left darker, middle flat, right brighter. |
| S31 | Battery: left dead, middle fresh, right over-voltage. Sets tape speed and pitch. |
| S32 | Overdub aging per pass. Fully left: overdub passes are clean copies. |
| S33 | Loop crossfade, 10 ms to 2 s. Avoids clicks at the loop start and end. |
| S34 | Tape type: reel-to-reel (left) to dictaphone (right). |
| S35 | Drive: left 0.5×, middle 1×, right up to 4×. |

Wow and flutter get stronger as the battery (S31) weakens. The strength of overdub aging (S32) scales with the tape type (S34). At the middle position, drive (S35) is the tape's own amount. Right of the middle it also adds a head bump of up to +9 dB low resonance.

**P01 + S35:** hold P01 and turn S35. The knob takes over only once it passes the current value.

- Bottom switch up or center: output volume, from mute through unity to +6 dB.
- Bottom switch down: mix between the device output (left) and the dry input (right).

### Faders

| Fader | Function |
| --- | --- |
| S36 (left) | Loop start within the recording. |
| S37 (right) | Loop length on an exponential curve, from 100 ms to everything after the start. |

### Switches

| Switch | Up | Center | Down |
| --- | --- | --- | --- |
| Top (S09/S10): play mode | Forward | Ping-pong | Backward |
| Bottom (S07/S08): overdub mode | Aging, and old layers drop 1 dB per pass | Aging only | Aging only, and P01 + S35 sets the mix |

### Pads

| Pad | Function |
| --- | --- |
| P03 | Play / stop (toggle). |
| P10 | Record start / stop (toggle). Recording stops by itself at 30 s. |
| P11 | Overdub start / stop (toggle). Writes only while the tape plays. |
| P01 | Hold for the S35 volume or mix control. |
| P09 | Touch the tape. Pressure sets the amount. |
| P08 | Window shock (damaged tape). Pressure sets the amount. |
| P07 | Beat repeat. Pressure sets the amount. |
| P06 | Glitch. Pressure sets the amount. |
| P05 | Phaser. Pressure sets the amount. |
| P02 | Crush. Pressure sets the amount. |
| P00, P04 | Reserved for firmware updates. |

Starting a recording ends any overdub. Overdub works once something is recorded, and not while recording.

**LED:** on while recording or overdubbing.

## How to play

At its core TouchTape is a looper: record something into it, then turn the knobs and listen.

Loops degrade a little with each overdub. Set the bottom switch to the middle and start an overdub (P11): the loop keeps degrading as it plays, without getting quieter. S32 and S34 shape how it degrades.

To play with the effects without recording anything, press overdub (P11) while nothing is recorded.
