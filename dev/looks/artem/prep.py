import json, sys, runpy
from pathlib import Path
CAS = Path(sys.argv[1]); OUT = Path(sys.argv[2])
sys.path.insert(0, str(CAS / 'kit')); import anim
anim.render = lambda work, out: print('prepared', work)
anim.sheet = lambda *a, **k: None
specs = {
 'graph': {"label": "Followers", "values": [1.2, 2.1, 3.4, 5, 9, 24, 51, 78, 100], "labels": ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep"], "final": 100000},
 'map-route': {"destination": "Iron Yard Gym", "minutes": 9, "distance": 2.8},
}
for s in ['graph','minimalistic-graphics','dan-koe','kurzgesagt','map-route','breakdown','low-poly','minecraft']:
    d = OUT / s; d.mkdir(parents=True, exist_ok=True)
    (d / 'spec.json').write_text(json.dumps(specs.get(s, {})))
    sys.argv = ['build.py', str(d / 'spec.json')]
    runpy.run_path(str(CAS / 'skills' / s / 'build.py'), run_name='__main__')
