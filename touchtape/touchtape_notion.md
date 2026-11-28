# Touch Tape

Digital tape looper by Mykyta Loginov.

Touch Tape is a digital looper device that aims to give your music loops a distinct vintage tape character. It also behaves as a little tape machine from the past.
It is inspired by the techniques and tricks that were possible with the old tape machines and the absolutely stunning “The Disintegration Loops” by William Basinski.

Download and flash with the Daisy web flasher:

touch_tape_v0.9.3.bin

## Video:
https://youtu.be/c0tNPKdhc3A

#### For feedback, please, use this thread:
https://discord.com/channels/802197755442626590/1575535209711935588

#### How to control:

!touch.jpeg

| Knob | Function |
| --- | --- |
| S30 | Tilt EQ on the device output: left darker, middle flat, right brighter.  |
| S31 | Battery: all the way left - dead, middle fresh, max over-voltage. Sets tape speed and pitch, and wow and flutter get stronger as the battery weakens. |
| S32 | Overdub aging per loop. The strength scales with the tape type (S34). At 0 (all the way to the left), overdub passes are clean copies. |
| S33 | Loop Xfade, 10 ms to 2 s. Useful to avoid clicks and pop at the start/end of the loop. |
| S34 | Tape type/quality: reel-to-reel (leftmost) to dictaphone (rightmost). |
| S35 | Drive: left 0.5×, middle 1× (the tape's own amount), right up to 4×. Right of middle it also adds the head bump (up to +9 dB low resonance). |

**P01 + S35** (hold P01 and turn S35; the knob only takes over once it passes the current value)

- Bottom switch up or center: output volume, from mute through unity to +6 dB.
- Bottom switch down: mix between the device output (left) and the dry input (right).

**Faders**

| Fader | Function |
| --- | --- |
| Left (S36) | Loop start within the recording. |
| Right (S37) | Loop length on an exponential curve, from 100 ms up to everything after the start. |

**Switches**

| Switch | Up | Center | Down |
| --- | --- | --- | --- |
| Top (S09-10): play mode | Forward | Ping-Pong | Backward |
| Bottom(S07-08): overdub mode | Aging + −1 dB per pass on old layers | Aging only | Aging only, and P01 + S35 becomes the mix |

**Pads**

| Pad | Function |
| --- | --- |
| P03 | Play / stop, toggles. |
| P10 | Record start / stop, toggles. Starting a recording ends any overdub, and recording stops by itself at 30 s. |
| P11 | Overdub start / stop, toggles. It only works once something is recorded and while not recording, and it writes only while the tape plays. |
| P01 | Hold for the S35 volume or mix job. |
| P09 | Hold to touch the tape (pressure = amount) |
| P08 | window shock (damaged tape) (pressure = amount) |
| P07 | beat repeat (pressure = amount) |
| P06 | glitch (pressure = amount) |
| P05 | phaser (pressure = amount) |
| P02 | crush (pressure = amount) |
| Others | Reserved for firmware updates. |

**LED:** on while recording or overdubbing.

// How to play it:

I’ll add a video here where I’ll try to walk you thru how I see the Touch Tape. 
At the core of it it’s a looper, so you’ll need to have something to record into it and then twist some knobs and see what happens. 
There a little trick that I particularly enjoy - your loops will degrade a little bit with each overdub. If you put a bottom switch into a middle position an hit overdub toggle the loop will degrade on its own without becoming quieter as it plays - you can control this process with two knobs S32 and S34. 
If you don’t want to record anything and just play with effects - press overdub (P11) when nothing is recorded.