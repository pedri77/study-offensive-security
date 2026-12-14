"""Reproduce the F016 baseline with a full Git checkout."""
import hashlib
import json
import subprocess
from collections import Counter
from pathlib import Path

REF = 'c3c96c089242550d9db79b856a680238427005aa'


def audit(read):
    def get(path):
        return json.loads(read(path))

    def cat(key):
        return get('catalogs/' + key + '.json')

    def counts(values):
        return dict(Counter(str(x) if x is not None else 'unknown' for x in values))

    keys = '001_github 002_models 002_datasets 002_spaces 002_papers 003_frontier 004_models'.split()
    collections = {k: cat(k) for k in keys}
    gh, hf, _, _, _, _, derived = collections.values()
    bench = cat('005_benchmarks')
    results = [r for b in bench for r in b['results']]
    history = get('history/index.json')
    sources = cat('000C_sources')
    manifests = {'api': get('data/v1/latest.json')['inputs'],
                 'quarter': get('reports/F013.json')['sha256']}
    return {
        'commit': REF,
        'rows': sum(map(len, collections.values())),
        'inventory': {k: len(v) for k, v in collections.items()},
        'duplicate_ids': {k: [i for i, n in Counter(
            str(r.get('github_id', r.get('id'))).strip().casefold() for r in v
        ).items() if n > 1] for k, v in collections.items()},
        'dates': {k: counts(r.get('observed_on') for r in v) for k, v in collections.items()},
        'shared_models': sorted({r['id'].casefold() for r in hf} &
                                {r['id'].casefold() for r in derived}),
        'organizations': len({r['owner'].casefold() for r in gh if r['owner_type']=='Organization'}),
        'domains': counts(r['domain_candidate'] for r in gh),
        'missing_license': [r['id'] for r in hf if not r['license']],
        'revision': sum(bool(r['revision_short']) for r in hf),
        'lineage': counts(r['status'] for r in cat('004_lineage')),
        'agents': len(cat('006_agents')),
        'vendors': len(cat('F011_vendors')),
        'levels': counts(b['level'] for b in bench),
        'missing_n': [b['id'] for b in bench if b['n'] is None],
        'result_count': len(results),
        'match': counts(r['match'] for r in results),
        'unresolved': sum(not r['canonical'] for r in results),
        'source_reviews': counts(r['reviewed_on'] for r in sources),
        'scheduled': counts(r['scheduled'] for r in sources),
        'active': history['active'],
        'cuts': {k: v['summary']['totals'] for k, v in history['cuts'].items()},
        'hashes': {k: {'checked': len(m), 'mismatch': [
            p for p, h in m.items() if hashlib.sha256(read(p)).hexdigest() != h
        ]} for k, m in manifests.items()}
    }


if __name__ == '__main__':
    data = audit(lambda p: subprocess.check_output(['git', 'show', REF + ':' + p]))
    if data != json.loads(Path('reports/F016_audit.json').read_bytes()):
        raise SystemExit('F016 baseline mismatch')
    print('F016 OK', REF)
