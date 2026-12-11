# Figment recordings

How `public/recordings/figment-*.rrd` were made. Two steps, because the
Figment environment and the site's viewer use different Rerun versions.

1. From the Figment repo root, with its own environment, write the public
   data of the cubes named in `configs/site_picks.yaml`. The library is opened
   read-only and no seed is written:

       .venv/bin/python <this folder>/dump.py /tmp/cubes.json

2. With an environment that has `rerun-sdk` 0.44.0 (the version of
   `@rerun-io/web-viewer` in `package.json`), write the recordings:

       python export.py /tmp/cubes.json ../../public/recordings
