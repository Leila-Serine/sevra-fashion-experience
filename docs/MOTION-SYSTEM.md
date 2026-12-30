# Motion
The sweep and tap tokens share a decelerating curve. CSS polygon reveals fold the leading edge, and the viewer reverses its mask with direction. View timelines lift selected editorial passages where supported. Hover magnification, a local drag cursor and a magnetic link respond to deliberate input.

The viewer captures the pointer, leaves vertical touch scrolling available and changes look past 45 horizontal pixels. Lens mode reserves the gesture for inspection. Escape exits the lens. Arrow keys operate the standalone viewer unless a dialog is active.

Reduced motion suppresses CSS transitions, smooth scrolling and WebGL. The opening is server rendered with no minimum wait. A route loading boundary provides a wordmark and indeterminate progress when needed.

## Choreography

| Action | Timing | Driver |
| --- | --- | --- |
| Control feedback | 320 ms | --tap |
| Fold reveal | 950 ms | --sweep |
| Route entry away from home | 650 ms | CSS unfold mask |
| Runway portrait | 1.1 s | drape keyframes |
| Gallery camera | 125 ms time constant | elapsed-time interpolation |

The shared curve is cubic-bezier(.22,.7,.19,1). The opening moves immediately. The magnetic link translates relative to its centre. Product hover follows pointer coordinates at 1.75×, with deliberate activation for 2.1×. Touch uses buttons and horizontal swipe. There is no global smooth-scroll controller.

The 370svh gallery keeps a 100svh stage in view. Scroll distance maps to three intervals, with extra rows visible in the distance. Camera lag adds up to 14% extra perspective distance. An intersection observer stops pending work on exit. Resize and preference observers refresh measurements. Cleanup removes pointer and scroll listeners and cancels scheduled frames.

At heights up to 500px or when reduced motion is requested the gallery becomes linked stills. The stylesheet turns off transitions, the scene loader skips WebGL, and explicit product zoom stays available.

![Gallery movement](media/gallery.webp)

[Still version](media/gallery.jpg)

## Filter motion

The panel moves five pixels and scales from 98% over 220 ms while opacity resolves in 200 ms. The chevron turns with the panel. With reduced motion, the list and indicator change immediately.
