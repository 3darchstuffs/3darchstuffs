# Part 1 — Triangle Reduction & Collision

**Video:** [Optimization and Workflow Toolkit for Unreal Engine (Part 1)](https://www.youtube.com/watch?v=jW-l0jBhuCE&list=PLMuLOcjgsKkA) (9:56)

**Source:** Tutorial series by 3darchstuffs — first of six videos covering ~70 toolkit buttons.

## Interface

The utility is a single editor panel. Each button runs one focused task on the current selection (viewport actors and/or Content Browser assets). Hover tooltips describe the action (for example: “reduce the selected mesh triangle count by 50%”).

## Tools covered

### Reduce Triangle — 50%

- **Action:** Sets reduction on selected static meshes so triangle count targets ~50% of the original.
- **Manual equivalent:** Open mesh (`Ctrl+E`) → Reduction settings → type 50 → Apply → Close. Repeated per mesh.
- **Toolkit flow:** Select mesh(es) in the viewport or Content Browser → click **Reduce to 50%**.

**Example from the video:** A mesh around ~15k tris dropped to ~7.1–7.8k; a ~300k mesh dropped to ~156k at 50%.

### Reduce Triangle — 25%

- Same workflow as 50%, targeting 25% of original triangles.
- Useful for background props or meshes that remain over-detailed after a 50% pass.
- Can be applied after a 50% pass when you intentionally want a deeper cut.

### Complex collision

- **Action:** Enables **Use Complex as Simple** on selected static meshes (search `comp` in the mesh editor to verify).
- **Manual equivalent:** Open each mesh → Collision → Use Complex as Simple.
- **Use for:** Floors, irregular architecture, detailed blockers where a box is wrong.

### Box collision

- **Action:** Adds simple box collision so the player cannot pass through simple props.
- **Demo:** Walking through a table without collision → select table → **Box** → collision blocks movement.
- **Use for:** Chairs, tables, and other compact rectangular props.

### Remove collision

- Clears collision setup so you can switch types quickly (for example remove box, then apply complex).
- Select meshes → **Remove collision** → apply the collision type you actually need.

## Production workflow tips (from the video)

### Do not reduce blindly

Sort and decide by triangle budget:

1. Open the Datasmith/import folder in the Content Browser.
2. Switch to a column layout that shows triangle counts.
3. Sort meshes by triangle count (high → low).
4. Multi-select only the meshes that need reduction (for example everything above ~100k tris).
5. Click **Reduce to 50%** (or 25%) once for the batch.

### Collision policy

| Intent | Prefer |
|--------|--------|
| Walkable / irregular solids | Complex |
| Simple furniture & props | Box |
| Wrong type already applied | Remove → re-apply |

Do **not** enable box or complex on every object. Keep artist control; use the buttons for speed, not autopilot.

### Nanite note

Part 1 demos with Nanite disabled on static meshes so reduction percentages and triangle counts are easy to inspect in the mesh editor. Nanite can be batch-enabled later with other toolkit actions (covered in later parts of the series).

## Why these five buttons matter

For large ArchViz scenes, the cost is not “knowing” reduction or collision — it is repeating open → find setting → apply → save → close hundreds of times. These tools collapse that loop to **select → click**, while leaving judgment (which meshes, which percentage, which collision) with the artist.

## Next

Continue with [Part 2](./part-02.md) in the playlist.
