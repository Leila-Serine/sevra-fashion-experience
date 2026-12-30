# Rendering notes
features/scene.tsx observes intersection, tab visibility and motion preference. It loads features/render.ts on demand. An orthographic camera combines a textured tessellated sheet with a second procedural, curved mesh. The vertex stage varies depth, surface coordinates and twist with time and damped pointer input. Scroll changes the opening's phase and offset.

The fragment stage derives normals from neighbouring fragments and samples the campaign texture along refracted rays. Grazing reflections, a warm environment function and highlights approximate polished glass. The study wraps the mesh into a lobed loop, varying transparency, reflections, lighting and source texture.

This is art-directed geometry with texture-space transmission. It does not solve physical cloth collisions or ray trace the room. Mobile uses fewer subdivisions and 1× DPR. Desktop caps DPR at 1.5. The loop throttles by elapsed time. Leaving view disposes geometry, materials, texture, renderer and listeners. A still remains if WebGL2 is unavailable.

## Two real-time compositions

The camera spans −1 to 1 on both axes at z = 5. Desktop cloth uses 96 × 56 subdivisions. The ribbon uses 170 × 56 and drops to 80 × 24 below 800px. Mode −1 bends the ribbon across the opening. Modes 0–5 wrap it into a periodic loop. Satin broadens the highlight, Organza lowers opacity, Glass favours transmission, Bronze favours reflection and Light lifts brightness. Silk provides the starting balance.

The renderer uploads a detached image from the browser-selected currentSrc. Its intrinsic dimensions keep WebGL mip levels independent of responsive layout. A source load listener handles new selections. Deferring the first draw until a texture is available prevents an empty canvas from covering the still.

Desktop draws are spaced by at least 25 ms and small-screen draws by 40 ms. The pointer approaches its target through interpolation. Section offset feeds a scroll uniform. Each material switch releases the previous instance.

![Glass surface](media/glass.jpg)

## Spatial gallery

The third scene uses CSS perspective and DOM links. A sticky viewport projects rows around an origin at 50% by 44%. Each depth step is 82% of the eye distance. Light bars, gradients, plinths and mirrored masked images give the panels a location in space. Inactive rows are inert. This approach keeps the direct links usable without another GPU scene.

![Camera between rows](media/depth.jpg)
