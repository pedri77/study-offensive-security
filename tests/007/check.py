import os, shutil, sys, tempfile
from pathlib import Path
sys.path.insert(0,str(Path.cwd()))
from scripts.history import BASE, capture, read, restore

root=Path.cwd()
with tempfile.TemporaryDirectory() as tmp:
    for folder in ['catalogs','history']:
        shutil.copytree(folder,Path(tmp)/folder)
    os.chdir(tmp)
    try:
        index=read()
        for key in ['005','006']:
            s=index['cuts'][key]['summary']
            assert s['totals']['001_github']==103 and s['totals']['002_models']==128
            assert s['totals']['results']==303
        assert len(index['cuts']['006']['summary']['changes']['006_agents']['added'])==15
        restore('006')
        before=BASE.read_bytes()
        restore('005')
        assert read()['active']=='005'
        restore('006')
        assert BASE.read_bytes()==before
        capture('test1','2026-12-13','a'*40,lambda n:dict(value=12))
        original=BASE.read_bytes()
        capture('test1','2026-12-13','a'*40,lambda n:dict(value=99))
        assert original==BASE.read_bytes()
        def partial(n):
            if n.startswith('hf:'):
                raise TimeoutError()
            return dict(value=14)
        capture('test2','2026-12-14','b'*40,partial)
        metrics=read()['cuts']['test2']['summary']['metrics']
        assert len(metrics)==8 and sum(m['stale'] for m in metrics.values())==3
        for n,m in metrics.items():
            assert (m['day'],m['value'])==(('2026-12-13',12) if n.startswith('hf:') else ('2026-12-14',14))
        original=BASE.read_bytes()
        Path('history/test1.json').write_text('{}')
        try:
            capture('test3','2026-12-15','c'*40,partial)
            raise AssertionError('aceptó corrupción')
        except ValueError:
            assert BASE.read_bytes()==original
    finally:
        os.chdir(root)
print('PASS 007 | two cuts, restore, replay, 3 stale + 5 fresh, corruption blocked')
