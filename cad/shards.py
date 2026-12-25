"""Runs a script again in N separate FreeCADCmd processes. OpenCASCADE is threaded, so forking it can deadlock."""
import os, pickle, subprocess, tempfile
N = max(1, min(8, (os.cpu_count() or 2) - 2, int(os.environ.get("SHARDS", 8))))
ID = int(os.environ['SHARD']) if 'SHARD' in os.environ else None
def run(script, timeout=600):
    with tempfile.TemporaryDirectory() as tmp:
        ps = [subprocess.Popen(['FreeCADCmd', script], env={**os.environ, 'SHARD': str(i), 'SHARD_OUT': f'{tmp}/{i}'}, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL) for i in range(N)]
        try:
            for i, p in enumerate(ps):
                if p.wait(timeout): raise RuntimeError(f'shard {i} of {script} failed')
        finally:
            for p in ps:
                if p.poll() is None: p.kill()
        return [x for i in range(N) for x in pickle.load(open(f'{tmp}/{i}', 'rb'))]
def save(rows):
    with open(os.environ['SHARD_OUT'], 'wb') as f: pickle.dump(rows, f)
