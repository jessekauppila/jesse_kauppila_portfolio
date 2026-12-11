import json, sys, yaml
from figment.site import bake, cubes, numbers
from figment.shake import library
picks = yaml.safe_load(open("configs/site_picks.yaml"))
eng = bake.open_readonly(library.DEFAULT_PATH)
standing = numbers.standings(eng)
out = []
for cid in picks["featured"]:
    f = cubes.cube_file(eng, cid, standing.get(cid))
    out.append(f)
    print(cid, f["n_bricks"], f["n_white"], f["holes"], f["layers"], f["sentences"], (f["mark"] or {}).get("kind"))
json.dump({"hero": picks["hero"], "cubes": out}, open(sys.argv[1], "w"))
