"""Learning-record compatibility check (2026-12-11).

Compares the content on origin/main (what learners use now) with the improved packs and
checks that a learner's saved state still resolves. What the app saves (index.html,
localStorage 'sss-academy-v1'): libraryDone = lesson IDs, bankWrong and bookmarks =
question IDs, history/bankHistory = counts and domain scores, done/wrong = indexes of the
built-in 12 basic concepts in index.html (not content files). Answers of an unfinished
session live only in memory (bankRun.answers = option IDs) and are never written to storage.

Run: python3 content/improvement/tools/check_compat.py <repo> [--base origin/main]
"""
import json, os, subprocess, sys

repo = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else '.'
base_ref = sys.argv[sys.argv.index('--base') + 1] if '--base' in sys.argv else 'origin/main'
fails, info = [], []

def git_json(path):
    return json.loads(subprocess.check_output(['git', '-C', repo, 'show', f'{base_ref}:{path}']))
def disk(path):
    return json.load(open(os.path.join(repo, path), encoding='utf-8'))
def unwrap(d, k):
    return d[k] if isinstance(d, dict) else d

def app_load_bank(qs, label):
    """Same checks as loadBank() in index.html."""
    if not isinstance(qs, list) or len(qs) < 55: fails.append(f'{label}: fewer than 55 questions')
    for q in qs:
        o = q.get('options')
        if not q.get('id') or not isinstance(o, list) or len(o) != 4 \
           or sum(1 for x in o if x.get('correct')) != 1 \
           or not any(x['id'] == q['answer'] and x.get('correct') for x in o):
            fails.append(f'{label}: {q.get("id")} fails the app bank check')
        if sorted(x['id'] for x in o) != ['A', 'B', 'C', 'D']: fails.append(f'{label}: {q["id"]} option ids')
        if not q.get('lessonIds') or q.get('domainId') not in ('D1', 'D2', 'D3', 'D4'): fails.append(f'{label}: {q["id"]} lessonIds/domainId')

def app_load_library(ls, label):
    """Same checks as loadLibrary() in index.html, plus fields libraryLesson() reads."""
    if not ls or any(not l.get('id') or not l.get('title') or not l.get('explanationKo') for l in ls) \
       or len({l['id'] for l in ls}) != len(ls):
        fails.append(f'{label}: fails the app library check')
    for l in ls:
        for k in ('titleKo', 'summaryEn', 'domainId', 'difficulty', 'estimatedMinutes', 'order'):
            if k not in l: fails.append(f'{label}: {l["id"]} missing {k}')

base_L = unwrap(git_json('content/lessons.json'), 'lessons')
base_Q = unwrap(git_json('content/questions.json'), 'questions')
base_G = git_json('content/glossary.json')['terms']
order = lambda ls: [l['id'] for l in sorted(ls, key=lambda l: l['order'])]

packs = {
    'content (live files)': (unwrap(disk('content/lessons.json'), 'lessons'), unwrap(disk('content/questions.json'), 'questions')),
    'improvement/v2': (unwrap(disk('content/improvement/v2/lessons.json'), 'lessons'), unwrap(disk('content/improvement/v2/questions.json'), 'questions')),
}
for label, (L, Q) in packs.items():
    app_load_library(L, label); app_load_bank(Q, label)
    if order(L) != order(base_L): fails.append(f'{label}: lesson order/IDs differ from {base_ref}')
    if [l['id'] for l in L] != [l['id'] for l in base_L]: fails.append(f'{label}: lesson array order differs')
    if {q['id'] for q in Q} != {q['id'] for q in base_Q}: fails.append(f'{label}: question ID set differs')
    bq = {q['id']: q for q in base_Q}
    moved = sum(1 for q in Q if q['answer'] != bq[q['id']]['answer'])
    dom = sum(1 for q in Q if q['domainId'] != bq[q['id']]['domainId'])
    if dom: fails.append(f'{label}: {dom} questions changed domain')
    lids = {l['id'] for l in L}
    if any(set(q['lessonIds']) - lids for q in Q): fails.append(f'{label}: question points to unknown lesson')
    info.append(f'{label}: {len(L)} lessons, {len(Q)} questions; same IDs and lesson order as {base_ref}; '
                f'{moved} answer letters differ (safe: storage keeps question IDs, not letters)')

# a learner who has touched everything
saved = {'libraryDone': [l['id'] for l in base_L], 'bankWrong': [q['id'] for q in base_Q], 'bookmarks': [q['id'] for q in base_Q]}
for label, (L, Q) in packs.items():
    lids, qids = {l['id'] for l in L}, {q['id'] for q in Q}
    lost = [x for x in saved['libraryDone'] if x not in lids] + [x for x in saved['bankWrong'] + saved['bookmarks'] if x not in qids]
    if lost: fails.append(f'{label}: saved IDs no longer resolve: {lost[:5]}')
    info.append(f'{label}: simulated saved state (libraryDone {len(saved["libraryDone"])}, bankWrong/bookmarks {len(saved["bankWrong"])}) resolves 100%')

# mock pack is separate and must not collide with practice IDs
MQ = unwrap(disk('content/improvement/mock/questions.mock.json'), 'questions')
app_load_bank(MQ, 'mock')
clash = {q['id'] for q in MQ} & {q['id'] for q in base_Q}
if clash: fails.append(f'mock IDs collide with practice: {sorted(clash)[:5]}')
info.append(f'mock: {len(MQ)} questions, passes the app bank check, no ID collision with practice')

# practice-extra pack (4차): IDs continue the practice numbering, never reuse a practice or mock ID,
# pass the same per-question bank check, and keep the app's ID pattern (Q-D[1-4]-ddd)
import re
XP = 'content/improvement/practice-extra/questions.extra.json'
if os.path.exists(os.path.join(repo, XP)):
    XQ = unwrap(disk(XP), 'questions')
    app_load_bank(XQ, 'practice-extra')
    xclash = {q['id'] for q in XQ} & ({q['id'] for q in base_Q} | {q['id'] for q in MQ})
    if xclash: fails.append(f'practice-extra IDs collide with practice/mock: {sorted(xclash)[:5]}')
    bad = [q['id'] for q in XQ if not re.fullmatch(r'Q-D[1-4]-\d{3}', q['id'])]
    if bad: fails.append(f'practice-extra IDs outside the app pattern: {bad[:5]}')
    info.append(f'practice-extra: {len(XQ)} questions, passes the app bank check, no ID collision, IDs match Q-D[1-4]-ddd')

# M1/M2 are live on main (content/associate-v2/questions.mock.json, integrated by the Technical Lead from PR #15).
# The app keys unsubmitted mock drafts by a hash of id, stem, stemKo, answer and options, so list the M1/M2
# questions whose hashed fields differ from the live copy (fallback: the PR #15 branch).
mock_base = sys.argv[sys.argv.index('--mock-base') + 1] if '--mock-base' in sys.argv else base_ref
def live_mock(ref):
    for path in ('content/associate-v2/questions.mock.json', 'content/improvement/mock/questions.mock.json'):
        try:
            return path, unwrap(json.loads(subprocess.check_output(['git', '-C', repo, 'show', f'{ref}:{path}'], stderr=subprocess.DEVNULL)), 'questions')
        except subprocess.CalledProcessError:
            continue
    raise subprocess.CalledProcessError(1, 'git show')
try:
    try:
        path, oldq = live_mock(mock_base)
    except subprocess.CalledProcessError:
        mock_base = 'origin/feature/associate-content-improvement'
        path, oldq = live_mock(mock_base)
    old = {q['id']: q for q in oldq}
    key = lambda q: json.dumps([q['stem'], q['stemKo'], q['answer'], [(o['id'], o['text'], o['textKo'], o.get('correct')) for o in q['options']]], ensure_ascii=False)
    diff = sorted(q['id'] for q in MQ if q['id'] in old and q['id'][:5] in ('QM-01', 'QM-02') and key(q) != key(old[q['id']]))
    info.append(f'M1/M2 vs {mock_base}:{path}: {len(diff)} question(s) with changed draft-hash fields {diff} (unsubmitted drafts of these restart)')
except subprocess.CalledProcessError:
    info.append(f'M1/M2 draft-hash comparison skipped ({mock_base} not available)')

# glossary: every 1.0.0 term keeps id, term, ko and displayKo
G = {t['id']: t for t in disk('content/glossary.json')['terms']}
for t in base_G:
    n = G.get(t['id'])
    if not n or any(n.get(k) != t.get(k) for k in ('term', 'ko', 'displayKo', 'avoidKo')):
        fails.append(f'glossary: {t["id"]} changed or missing')
info.append(f'glossary: {len(base_G)} existing terms unchanged in id/term/ko/displayKo/avoidKo; {len(G) - len(base_G)} added')

# operational files must be untouched
changed = subprocess.check_output(['git', '-C', repo, 'diff', '--name-only', f'{base_ref}...HEAD']).decode().split()
ops = [f for f in changed if f in ('index.html', 'data.js', 'sw.js', 'manifest.json', 'pwa.js', 'cloud-config.js', 'account-sync.js') or not (f.startswith('content/') or f.startswith('resources/'))]
if ops: fails.append(f'files outside content/ and resources/ changed: {ops}')
info.append(f'{len(changed)} files changed vs {base_ref}, all under content/ or resources/')

for x in info: print('OK  ', x)
for x in fails: print('FAIL', x)
print('compat:', 'PASS' if not fails else f'FAIL ({len(fails)})')
sys.exit(1 if fails else 0)
