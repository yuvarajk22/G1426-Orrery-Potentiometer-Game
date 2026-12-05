# Orrery Potentiometer (G1426)

A 2D resource management game built with HTML5 Canvas and plain JavaScript. No build step: open `index.html`.
 
## Goal
Keep each crystal in the green zone until its bar fills, before time or charge runs out.
  
## Controls   
| Action | Input |
|---|---|
| Slide the potentiometer | A / D, left / right arrows, or drag the knob |
| Switch beam (level 2) | W / S, up / down arrows, or Tab |
| Pause / restart | P / R |
| Pick level | 1 / 2 |
| Start / continue | Enter or click |

## Mechanics
- **Voltage division:** left motor = knob × 12 V, right motor = the rest.
- **Beam:** the voltage split and the arm's load set the tilt; the crystal rolls under simplified gravity.
- **Retrograde:** arms periodically reverse, and sliding then costs triple charge.
- **Level 1:** one beam with a calm opening. **Level 2:** two beams, stronger and faster arms, less time.

## Test
`node tests/playthrough.js`
