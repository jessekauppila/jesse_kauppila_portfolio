"""Write Rerun recordings of Figment cubes from their public files (bricks, no seed)."""
import json, sys
import numpy as np
import rerun as rr
import rerun.blueprint as rrb

HOLE, LAYER = 16.0, 9.6  # mm
WHITE, BLACK, GROUND = (240, 240, 240), (22, 22, 22), (14, 14, 16)

def boxes(bricks, offset=(0.0, 0.0, 0.0)):
    """centres, half sizes, colours, layer index for packed bricks [w,i,j,k(,i2,j2)]."""
    c, h, col, lay = [], [], [], []
    for b in bricks:
        w, i, j, k = b[:4]
        if len(b) == 6:
            i2, j2 = b[4], b[5]
            cx, cy = (i + i2) / 2, (j + j2) / 2
            hx, hy = (HOLE if i2 != i else HOLE / 2), (HOLE if j2 != j else HOLE / 2)
        else:
            cx, cy, hx, hy = i, j, HOLE / 2, HOLE / 2
        c.append((cx * HOLE + offset[0], cy * HOLE + offset[1], k * LAYER + LAYER / 2 + offset[2]))
        h.append((hx, hy, LAYER / 2))
        col.append(WHITE if w else BLACK)
        lay.append(k)
    return np.array(c), np.array(h), np.array(col, dtype=np.uint8), np.array(lay)

def eye(n, layers, span=1.0):
    side, height = n * HOLE * span, layers * LAYER
    target = [side / 2 - HOLE / 2, n * HOLE / 2, height / 2]
    return [target[0] - 0.12 * side, -(0.9 * side + 0.75 * height), height * 0.62], target

def view3d(name, origin, n, layers, span=1.0):
    pos, target = eye(n, layers, span)
    kw = dict(origin=origin, name=name, background=rrb.Background(color=GROUND),
              line_grid=rrb.LineGrid3D(visible=False))
    try:
        return rrb.Spatial3DView(eye_controls=rrb.EyeControls3D(position=pos, look_target=target, eye_up=[0, 0, 1]), **kw)
    except Exception as e:
        print("no eye controls:", e)
        return rrb.Spatial3DView(**kw)

def build(cube, path):
    n, layers = cube["holes"], cube["layers"]
    c, h, col, lay = boxes(cube["bricks"])
    bp = rrb.Blueprint(
        rrb.Horizontal(
            view3d("Cube, front (mm)", "/cube", n, layers),
            rrb.Vertical(
                rrb.TimeSeriesView(origin="/plots/bricks", name="Bricks settled in each layer"),
                rrb.TextDocumentView(origin="/run", name="Cube"),
                row_shares=[1, 1],
            ),
            column_shares=[3, 2],
        ),
        collapse_panels=True,
    )
    rec = rr.RecordingStream("figment_cube", recording_id=f"figment-{cube['id']}")
    rec.save(path, default_blueprint=bp)
    side = n * HOLE
    rec.log("cube/box", rr.Boxes3D(centers=[[side / 2 - HOLE / 2, side / 2 - HOLE / 2, layers * LAYER / 2]],
                                   half_sizes=[[side / 2, side / 2, layers * LAYER / 2]],
                                   colors=[(70, 70, 76)], radii=0.3), static=True)
    doc = [
        f"# Cube {cube['id']}",
        "",
        "Simulated, not built. No machine and no bricks exist yet.",
        "",
        f"A box {n} holes a side and {layers} layers tall, {side:.0f} mm each way. "
        "Each step of the timeline is one shake, which settles one layer.",
        "",
        f"{cube['n_bricks']:,} bricks: {cube['n_white']:,} white, {cube['n_bricks'] - cube['n_white']:,} black.",
        "",
        "The machine's settings for this cube:",
        "",
        "`" + " ".join(cube["sentences"].split()) + "`",
    ]
    if (cube.get("mark") or {}).get("kind") == "pick":
        doc += ["", "One of the cubes I picked by eye on the rating page."]
    rec.log("run/cube", rr.TextDocument("\n".join(doc), media_type="text/markdown"), static=True)
    rec.log("plots/bricks/all", rr.SeriesLines(colors=[(200, 200, 200)], names=["bricks"]), static=True)
    rec.log("plots/bricks/white", rr.SeriesLines(colors=[(120, 170, 255)], names=["white"]), static=True)
    for k in range(layers):
        rec.set_time("shake", sequence=k + 1)
        m = lay == k
        if m.any():
            rec.log(f"cube/layers/{k:02d}", rr.Boxes3D(centers=c[m], half_sizes=h[m], colors=col[m],
                                                      fill_mode="solid"))
        rec.log("plots/bricks/all", rr.Scalars(float(m.sum())))
        rec.log("plots/bricks/white", rr.Scalars(float((m & (col[:, 0] > 128)).sum())))
    rec.flush()
    print(path, cube["n_bricks"])

def row(cubes, path):
    n, layers = cubes[0]["holes"], cubes[0]["layers"]
    views = [view3d(c["id"], f"/picks/{c['id']}", n, layers) for c in cubes]
    half = (len(views) + 1) // 2
    bp = rrb.Blueprint(rrb.Vertical(rrb.Horizontal(*views[:half]), rrb.Horizontal(*views[half:])),
                       collapse_panels=True)
    rec = rr.RecordingStream("figment_picks_grid", recording_id="figment-eight-picks")
    rec.save(path, default_blueprint=bp)
    for cube in cubes:
        c, h, col, _ = boxes(cube["bricks"])
        rec.log(f"picks/{cube['id']}", rr.Boxes3D(centers=c, half_sizes=h, colors=col, fill_mode="solid"), static=True)
    rec.flush()
    print(path, sum(c["n_bricks"] for c in cubes))

data = json.load(open(sys.argv[1]))
by_id = {c["id"]: c for c in data["cubes"]}
build(by_id[data["hero"]], sys.argv[2] + "/figment-cube-layer-by-layer.rrd")
row(data["cubes"], sys.argv[2] + "/figment-eight-picks.rrd")
