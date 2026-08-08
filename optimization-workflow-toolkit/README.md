# Optimization and Workflow Toolkit for Unreal Engine

Companion documentation for the **[Optimization and Workflow Utility Toolkit](https://3darchstuffs.com/pages/unreal-assets)** — an Unreal Engine 5.7+ ArchViz editor utility with ~70 one-click tools for scene optimization and production workflow speed.

Built and taught by [3darchstuffs](https://www.youtube.com/@3darchstuffs) (Sunil Kumar).

## Why this toolkit exists

Large Datasmith / ArchViz imports create hundreds of static meshes. Opening each asset, changing reduction or collision, applying, saving, and closing is slow and error-prone.

This toolkit keeps optimization decisions under artist control while removing the repetitive UI work: select assets in the viewport or Content Browser, click once, move on.

## Video series

Full playlist: [OPTIMIZATION AND WORKFLOW TOOLKIT FOR UNREAL ENGINE](https://www.youtube.com/playlist?list=PLMuLOcjgsKkA)

| Part | Title | Length | Focus | Notes |
|------|-------|--------|-------|-------|
| 1 | [Part 1](https://www.youtube.com/watch?v=jW-l0jBhuCE&list=PLMuLOcjgsKkA) | 9:56 | Triangle reduction + collision | [Detailed notes](./parts/part-01.md) |
| 2 | [Part 2](https://www.youtube.com/watch?v=bR4Sf6iQejM&list=PLMuLOcjgsKkA) | 14:08 | Next tool groups | [Watch + outline](./parts/part-02.md) |
| 3 | [Part 3](https://www.youtube.com/watch?v=bmRMIchnyjA&list=PLMuLOcjgsKkA) | 13:37 | Next tool groups | [Watch + outline](./parts/part-03.md) |
| 4 | [Part 4](https://www.youtube.com/watch?v=Xy5LTwoQK0Q&list=PLMuLOcjgsKkA) | 14:12 | Next tool groups | [Watch + outline](./parts/part-04.md) |
| 5 | [Part 5](https://www.youtube.com/watch?v=lcCST5aScbE&list=PLMuLOcjgsKkA) | 11:15 | Next tool groups | [Watch + outline](./parts/part-05.md) |
| 6 | [Part 6](https://www.youtube.com/watch?v=kEnK_uL-5v8&list=PLMuLOcjgsKkA) | 13:54 | Next tool groups | [Watch + outline](./parts/part-06.md) |

## Documented tool groups (Part 1)

| Category | Buttons | What they do |
|----------|---------|--------------|
| Reduce Triangle | Reduce to 50%, Reduce to 25% | Set static mesh reduction percentage on selected meshes without opening each editor |
| Collision | Complex collision, Box collision, Remove collision | Batch-enable Use Complex as Simple, add simple box collision, or clear collision |

See [Part 1 notes](./parts/part-01.md) for production tips, Content Browser sorting workflow, and when to use box vs complex collision.

## Recommended ArchViz pass (from Part 1)

1. Import the scene (Datasmith or other pipeline).
2. In the import folder, sort static meshes by triangle count (column view).
3. Select high-poly meshes deliberately — do not reduce everything blindly.
4. Batch reduce heavy meshes to 50% (or 25% for less critical / distant assets).
5. Assign collision by intent:
   - **Complex** — floors, irregular structure, detailed blockers
   - **Box** — chairs, tables, simple props
6. Remove and re-apply collision when switching types.

Nanite can be re-enabled later; Part 1 demos reduction with Nanite off so triangle counts are visible in the mesh editor.

## Get the tool

- Store: [Unreal Assets — 3darchstuffs](https://3darchstuffs.com/pages/unreal-assets)
- Product: Optimization and Workflow Utility Toolkit for Unreal Engine 5.7+
- Related: [Datasmith Post Import Plugin](https://3darchstuffs.com/products/datasmith-import-companion-plugin-for-unreal-archviz-projects)

## LinkedIn promo pack

Copy-paste posts, Part 1 variants, Parts 2–6 templates, engagement hooks, first-comment CTAs, and a 2-week calendar:

→ [linkedin/](./linkedin/)

## Links

- YouTube: [youtube.com/@3darchstuffs](https://www.youtube.com/@3darchstuffs)
- Website: [3darchstuffs.com](https://3darchstuffs.com/)
- Academy: [courses.3darchstuffs.com](https://courses.3darchstuffs.com/)
- Optimization masterclass overview: [Optimization in Unreal Engine 5](https://3darchstuffs.com/pages/optimization-in-unreal-engine-5)
