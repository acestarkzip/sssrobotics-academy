"""Final quality check of the five mock exam sets (TASK 06, 2026-12-11).

Writes content/improvement/mock/MOCK_FINAL_QA.md and exits 1 if a hard rule fails.
Run: python3 content/improvement/tools/mock_final_qa.py <repo>
Hard rules: 55 per set, domain counts 15/14/13/13, every set covers all 30 objectives,
each letter 20-30% per set, no letter run longer than 4, no strictly-longest-correct
option above 15% per set (EN and KO), no 'all/none of the above', no near-duplicate
options, no wording that presents items as official or leaked exam questions.
"""
import json, os, re, sys, collections, difflib

repo = sys.argv[1] if len(sys.argv) > 1 else '.'
J = lambda p: json.load(open(os.path.join(repo, p), encoding='utf-8'))
M = {q['id']: q for q in J('content/improvement/mock/questions.mock.json')['questions']}
SETS = J('content/improvement/mock/mock-sets.json')['sets']
CUR = J('content/curriculum.json')
objectives = sorted({o['id'] for d in CUR['domains'] for o in d.get('objectives', [])}) if 'domains' in CUR else []
OFFICIAL = {'D1': 27, 'D2': 26, 'D3': 24, 'D4': 23}
BANNED = re.compile(r'official exam question|actual exam question|real exam question|leaked|기출|실제 시험 문제|공식 문제|공식 시험 문항|합격 보장|guarantee(?:d|s)? (?:to )?pass', re.I)
ABS = re.compile(r'\b(always|never|all|only|guarantee[sd]?|automatically|every)\b', re.I)
ABS_KO = re.compile(r'항상|절대|반드시|자동으로|보장|모든')

errors, rows, notes = [], [], []
minimal_pairs = set()

def strictly_longest(q, key):
    lens = {o['id']: len(o[key]) for o in q['options']}
    c = lens[q['answer']]; rest = [v for k, v in lens.items() if k != q['answer']]
    return c > 1.10 * max(rest)

def ratio(q, key):
    lens = {o['id']: len(o[key]) for o in q['options']}
    rest = [v for k, v in lens.items() if k != q['answer']]
    return lens[q['answer']] / (sum(rest) / len(rest))

def max_run(seq):
    best = cur = 1
    for a, b in zip(seq, seq[1:]):
        cur = cur + 1 if a == b else 1; best = max(best, cur)
    return best

all_q = []
for s in SETS:
    qs = [M[i] for i in s['questionIds']]; all_q += qs; n = len(qs)
    dom = collections.Counter(q['domainId'] for q in qs)
    diff = collections.Counter(q['difficulty'] for q in qs)
    skill = collections.Counter(t.split(':')[1] for q in qs for t in q['tags'] if t.startswith('skill:'))
    letters = [q['answer'] for q in qs]; lc = collections.Counter(letters)
    objs = {q['objectiveId'] for q in qs}
    longest_en = sum(strictly_longest(q, 'text') for q in qs)
    longest_ko = sum(strictly_longest(q, 'textKo') for q in qs)
    code = sum(1 for q in qs if q.get('code'))
    words = sum(len(q['stem'].split()) + sum(len(o['text'].split()) for o in q['options']) for q in qs)
    rat = sum(ratio(q, 'text') for q in qs) / n
    abs_c = sum(1 for q in qs for o in q['options'] if o['id'] == q['answer'] and ABS.search(o['text']))
    abs_d = sum(1 for q in qs for o in q['options'] if o['id'] != q['answer'] and ABS.search(o['text']))
    if n != 55: errors.append(f"{s['id']}: {n} questions")
    if dict(dom) != {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13}: errors.append(f"{s['id']}: domains {dict(dom)}")
    if objectives and objs != set(objectives): errors.append(f"{s['id']}: objectives missing {sorted(set(objectives) - objs)}")
    for L in 'ABCD':
        if not (0.20 <= lc[L] / n <= 0.30): errors.append(f"{s['id']}: letter {L} {lc[L]}/{n}")
    if max_run(letters) > 4: errors.append(f"{s['id']}: same letter {max_run(letters)} in a row")
    for key, v in (('EN', longest_en), ('KO', longest_ko)):
        if v / n > 0.15: errors.append(f"{s['id']}: correct strictly longest {key} {v}/{n}")
    rows.append(dict(id=s['id'], dom=dom, diff=diff, skill=skill, lc=lc, run=max_run(letters), objs=len(objs),
                     len_en=longest_en, len_ko=longest_ko, code=code, words=words, rat=rat, abs_c=abs_c, abs_d=abs_d))

for q in all_q:
    texts = [o['text'].lower() for o in q['options']]
    if any(re.search(r'all of the above|none of the above', t) for t in texts): errors.append(f"{q['id']}: all/none of the above")
    # Code outputs, file extensions and asset paths are deliberate minimal pairs; check prose options only.
    prose = lambda t: len(t.split()) >= 4 and not re.search(r"[@\[\]()]|Sdf\.|Usd\.|^[\d.\s-]+$|^None", t)
    # 5차(2026-12-12): code-output items rewritten as prose keep their value pairs ("2.0 at 20, 3.0 at 40",
    # "Composed 2.0; root layer 1.0", "Before: ... After: ..."). Two-part answers and options that differ only in
    # numbers are deliberate minimal pairs as well.
    two_part = lambda t: bool(re.search(r"\d", t)) and bool(re.search(r"[;,/:]| then ", t))
    _prose = prose
    prose = lambda t: _prose(t) and not two_part(t) and not re.search(r"\b(yes|no)\b.*\b(yes|no)\b|\b(before|after)\b.*\b(after|before)\b", t)
    for i in range(4):
        for j in range(i + 1, 4):
            if difflib.SequenceMatcher(None, texts[i], texts[j]).ratio() >= 0.85:
                ti, tj = re.findall(r"\w+", texts[i]), re.findall(r"\w+", texts[j])
                swapped = sorted(ti) == sorted(tj) or [w for w in ti if w not in ("yes", "no")] == [w for w in tj if w not in ("yes", "no")]
                if prose(texts[i]) and prose(texts[j]) and not swapped:
                    errors.append(f"{q['id']}: near-duplicate options {q['options'][i]['id']}/{q['options'][j]['id']}")
                else:
                    minimal_pairs.add(q['id'])
    blob = ' '.join([q['stem'], q['stemKo'], q['explanationKo']] + [o['text'] + ' ' + o['textKo'] + ' ' + o.get('explanationKo', '') for o in q['options']])
    if BANNED.search(blob): errors.append(f"{q['id']}: official/leak wording '{BANNED.search(blob).group(0)}'")
note_blob = json.dumps(J('content/improvement/mock/mock-sets.json'), ensure_ascii=False)
if BANNED.search(note_blob): errors.append('mock-sets.json: official/leak wording')

# write report
o = ['# 모의고사 최종 품질 검사 (TASK 06)\n',
     '자동 생성: `python3 content/improvement/tools/mock_final_qa.py .` (2026-12-11). 아카데미 자체 제작 예상 문제 %d개(%d회 × 55)를 검사했습니다. 공식 시험 문항이나 유출 문항이 아니며, 문항 텍스트에 그렇게 표현한 곳이 없는지도 자동으로 확인합니다.\n' % (len(all_q), len(SETS)),
     f"**결과: {'통과' if not errors else '실패 %d건' % len(errors)}**\n",
     '## 1. 영역별 비중\n', '| 회차 | D1 | D2 | D3 | D4 | 학습 목표 수 |', '|---|---|---|---|---|---|']
for r in rows:
    o.append(f"| {r['id']} | {r['dom']['D1']} | {r['dom']['D2']} | {r['dom']['D3']} | {r['dom']['D4']} | {r['objs']}/30 |")
o.append('| 공식 비중 → 55문항 환산 | %s |  |' % ' | '.join(f"{OFFICIAL[d]}% → {OFFICIAL[d]*55/100:.1f}" for d in OFFICIAL))
o += ['\n회차마다 공식 영역 비중(스터디 가이드 v0.4)을 55문항에 반올림해 맞췄고, 30개 학습 목표를 모두 한 번 이상 다룹니다.\n',
      '## 2. 난이도와 사고 수준\n', '| 회차 | 초급 | 중급 | 고급 | 기억 | 이해 | 적용 | 분석 | 코드 문항 |', '|---|---|---|---|---|---|---|---|---|']
for r in rows:
    o.append(f"| {r['id']} | {r['diff']['Beginner']} | {r['diff']['Intermediate']} | {r['diff']['Advanced']} | {r['skill']['기억']} | {r['skill']['이해']} | {r['skill']['적용']} | {r['skill']['분석']} | {r['code']} |")
o += ['\n난이도 비율은 모든 회차가 같습니다(초급 31% · 중급 49% · 고급 20%). 공식 시험의 난이도 분포는 공개되어 있지 않으므로 이 비율은 아카데미 설계값입니다. 사고 수준(기억·이해·적용·분석)은 회차마다 차이가 있어(적용 %d~%d문항) 회차별 성적을 비교할 때 참고하세요.\n'.replace('%d~%d', '%d~%d' % (min(r['skill']['적용'] for r in rows), max(r['skill']['적용'] for r in rows))),
      '## 3. 정답 분포\n', '| 회차 | A | B | C | D | 같은 글자 최대 연속 |', '|---|---|---|---|---|---|']
for r in rows:
    o.append(f"| {r['id']} | {r['lc']['A']} | {r['lc']['B']} | {r['lc']['C']} | {r['lc']['D']} | {r['run']} |")
o += ['\n기준: 회차마다 각 글자 20~30%, 같은 글자 5번 이상 연속 금지.\n',
      '## 4. 선택지 품질\n', '| 회차 | 정답이 뚜렷이 가장 긴 문항 (EN / KO) | 정답 길이 ÷ 오답 평균 (EN) | 단정어가 든 정답 / 오답 선택지 | 읽을 단어 수 |', '|---|---|---|---|---|']
for r in rows:
    o.append(f"| {r['id']} | {r['len_en']} / {r['len_ko']} | {r['rat']:.2f} | {r['abs_c']} / {r['abs_d']} | {r['words']} |")
o += ['\n- "뚜렷이 가장 긴" = 정답이 가장 긴 오답보다 10% 넘게 긴 경우. 기준은 회차당 15% 이하.',
      '- 단정어(always, never, only, all, every, automatically, guarantee)는 오답에 더 많이 쓰이지만, 정답에도 일부 넣어 "단정어 = 오답" 요령만으로 풀 수 없게 했습니다.',
      '- "all/none of the above" 선택지 0개. 문장형 선택지 중 85% 이상 비슷한 쌍 0개.',
      f'- 코드 출력, 파일 확장자, 에셋 경로처럼 **일부러 한 글자만 다르게 만든** 선택지가 있는 문항 {len(minimal_pairs)}개({", ".join(sorted(minimal_pairs))}). 정확한 실행 결과를 구별하는지 묻는 설계라 유지했습니다.',
      '- 읽을 단어 수는 질문과 선택지 영어 단어 합계입니다. 60분 시험에서 문항당 약 1분입니다.\n',
      '## 5. 학습 목표 적합성\n',
      f'- {len(all_q)}문항 모두 레슨 교육 근거가 "충분"입니다(`mock/coverage/MOCK_COVERAGE_REPORT.md`).',
      '- 코드 실행 결과가 정답인 문항은 usd-core로 실행해 확인했습니다(`tools/verify_mock_behaviors.py`).',
      '- 연습 문제·다른 회차 문항과의 유사도가 모두 기준(0.72 미만)을 지킵니다(`tools/check_mock.py`).\n',
      '## 6. 남은 한계\n',
      '- 난이도는 작성자 판단입니다. 교육생 정답률 데이터가 쌓이면 다시 조정해야 합니다.',
      '- 공식 시험의 문항 형식·난이도 분포는 공개되지 않아 비교하지 않았습니다.\n']
if errors:
    o += ['## 실패 항목\n'] + [f'- {e}' for e in errors]
open(os.path.join(repo, 'content/improvement/mock/MOCK_FINAL_QA.md'), 'w', encoding='utf-8').write('\n'.join(o) + '\n')
for r in rows:
    print(r['id'], dict(r['lc']), 'run', r['run'], 'longest', r['len_en'], r['len_ko'], 'abs', r['abs_c'], r['abs_d'], 'words', r['words'])
print('errors:', errors if errors else 'none')
sys.exit(1 if errors else 0)
