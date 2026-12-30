# Rendering notes
features/scene.tsx observes intersection, tab visibility and motion preference. It loads features/render.ts on demand. An orthographic camera combines a textured tessellated sheet with a second procedural, curved mesh. The vertex stage varies depth, surface coordinates and twist with time and damped pointer input. Scroll changes the opening's phase and offset.

The fragment stage derives normals from neighbouring fragments and samples the campaign texture along refracted rays. Grazing reflections, a warm environment function and highlights approximate polished glass. The study wraps the mesh into a lobed loop, varying transparency, reflections, lighting and source texture.

This is art-directed geometry with texture-space transmission. It does not solve physical cloth collisions or ray trace the room. Mobile uses fewer subdivisions and 1× DPR. Desktop caps DPR at 1.5. The loop throttles by elapsed time. Leaving view disposes geometry, materials, texture, renderer and listeners. A still remains if WebGL2 is unavailable.
