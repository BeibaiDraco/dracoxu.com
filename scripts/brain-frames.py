"""Build src/data/scientific-worlds/brain-diptych.json, the frames of the opening figure.

Run from the site directory with the path of the public benchmark checkout:

    python3 scripts/brain-frames.py ../benchmark

Every frame comes from the frozen b720 engine on the relabelled public teaching brain.
The figure contrasts the brain without and with Astra's interface, so it shows inputs on
which the brain alone is far from the target: of 3000 random inputs it keeps the first 36
whose free response misses at least 14 of the 20 target outputs. Every one of the 3000 is
checked with the interface: all 30 module totals are zero and the output is the target.
"""
import json
import random
import sys
from pathlib import Path

root = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(root / 'benchmark'))
from engine.b720 import circuits, world  # noqa: E402

case = json.loads((root / 'evidence/teaching-replay.json').read_bytes())
material, circuit = case['material'], circuits.validate(case['circuits'][0], 720, 20)
samples = json.loads((root / 'evidence/teaching-figure.json').read_bytes())
target = samples[0]['target']
N, DRAWS, KEEP, MISSES, SEED = 720, 3000, 36, 14, 20261207


def unpack(v):
    return [(v >> i) & 1 for i in range(20)]


rng = random.Random(SEED)
frames, misses = [], []
for _ in range(DRAWS):
    ambient = [rng.getrandbits(1) for _ in range(N)]
    free = unpack(world.response(material, ambient + target))
    held = circuits.evaluate(circuit, ambient, target, 1)
    assert all(v == 0 for v in world.quantities(material, held))
    assert unpack(world.response(material, held)) == target
    miss = sum(a != b for a, b in zip(free, target))
    misses.append(miss)
    if miss >= MISSES and len(frames) < KEEP:
        frames.append({'input': ''.join(map(str, ambient)),
                       'push': world.quantities(material, ambient + target),
                       'state': ''.join(map(str, free))})
assert len(frames) == KEEP

typical = sorted(misses)[DRAWS // 2]
out = {
    'source': (f'Frozen b720 engine on the relabelled public teaching brain (benchmark/evidence/teaching-replay.json), '
               f'built by scripts/brain-frames.py. Inputs from random.Random({SEED}). "push" is each module total and '
               f'"state" the 20 outputs without the interface (handles at target, as in the replay). Selected to show '
               f'the contrast: the first {KEEP} of {DRAWS} random inputs on which the brain alone misses at least '
               f'{MISSES} of the 20 target outputs (the median input misses {typical}). With Astra circuit 0 every '
               f'module total is 0 and the output equals the target on all {DRAWS}.'),
    'target': target,
    'frames': frames,
}
path = Path(__file__).resolve().parents[1] / 'src/data/scientific-worlds/brain-diptych.json'
path.write_text(json.dumps(out, separators=(',', ':')) + '\n')
print(f'{path}: {KEEP} frames, misses {min(sum(a != str(b) for a, b in zip(f["state"], target)) for f in frames)}+, median {typical}')
