#!/usr/bin/env python3
"""Refresh only the generated appendix from recorded NextAgora round files."""
import argparse
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit
import unicodedata


def tex(text):
    table = {'&':r'\&','%':r'\%','$':r'\$','#':r'\#','_':r'\_','{':r'\{','}':r'\}',
             '\\':r'\textbackslash{}','~':r'\textasciitilde{}','^':r'\textasciicircum{}',
             '×':r'\ensuremath{\times}','→':r'\ensuremath{\rightarrow}','’':"'",'“':'"','”':'"','·':'-','–':'--','—':'---',
             'ı':'i','İ':'I'}
    return ''.join(table.get(c, c if ord(c)<128 else
                   unicodedata.normalize('NFKD',c).encode('ascii','ignore').decode() or '?') for c in text)


def field(data, label):
    rows=re.findall(r'^- \*\*'+re.escape(label)+r':\*\* (.+)$',data,re.M)
    if len(rows)!=1: raise ValueError(f'expected exactly one field: {label}')
    plain=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',rows[0]).replace('**','').replace('`','')
    return tex(plain)


def public_sources(*texts):
    out=set()
    for t in texts:
        for url in re.findall(r'\]\((https://[^\s)]+)\)',t):
            u=urlsplit(url)
            if u.netloc!='github.com' or not re.fullmatch(
                r'/human-centered-computing/(?:nextagora|nextdeveloper)/(?:blob|tree)/[0-9a-f]{40}/[A-Za-z0-9./_-]+',u.path):
                continue
            if u.query or u.fragment or '..' in u.path or '%' in url: continue
            out.add(url)
    return sorted(out)


def compile_trace(topic):
    rounds=sorted(((int(p.name[5:]),p) for p in (topic/'rands').iterdir()
                  if p.is_dir() and re.fullmatch(r'rand-[0-9]{4}',p.name) and int(p.name[5:])>0))
    if not rounds or [i for i,_ in rounds]!=list(range(1,len(rounds)+1)):
        raise ValueError('missing or nonconsecutive round folders')
    statuses=json.loads((topic/'article/round-status.json').read_text(encoding='utf-8'))
    if set(statuses)!={str(i) for i,_ in rounds} or set(statuses.values())-{'recorded','open'}:
        raise ValueError('round-status.json must explicitly cover all round folders')
    out=['% Generated deterministically by refresh-rounds.py; do not edit.',
         r'\appendix',r'\section{Trace of documented design rounds}',
         'This trace records publicly documented directions, not participant results, publication approval, or a selected design.']
    for i,p in rounds:
        resolution=(p/'RESOLVE.md').read_text(encoding='utf-8')
        evidence=(p/'EVIDENCE.md').read_text(encoding='utf-8')
        references=(p/'evidence/reference/README.md').read_text(encoding='utf-8')
        decision=field(resolution,'Decision / next direction')
        if statuses[str(i)]=='open':
            out.extend(['',rf'\subsection{{R{i:02d}: Open design work}}',
                        'This round is explicitly still in progress and is not counted as a completed result.'])
            continue
        out.extend(['',rf'\subsection{{R{i:02d}}}',
                    r'\textbf{Recorded direction.} '+decision+r'\par',
                    r'\textbf{Evidence type.} '+field(evidence,'Evidence type and record')+r'\par',
                    r'\textbf{Limit.} '+field(evidence,'Weakness / limitation')+r'\par',
                    r'\textbf{Open question.} '+field(resolution,'Next question')+r'\par'])
        for url in public_sources(evidence,references):
            out.append(r'\url{'+url+'}'+r'\par')
    return '\n'.join(out)+'\n'


def main():
    p=argparse.ArgumentParser()
    p.add_argument('--check',action='store_true',help='fail if the checked-in appendix is stale')
    p.add_argument('--topic',type=Path,default=Path(__file__).resolve().parents[1])
    args=p.parse_args()
    try:
        expected=compile_trace(args.topic)
        destination=args.topic/'article/round-trace.tex'
        if args.check:
            if destination.read_text(encoding='utf-8')!=expected:
                sys.exit('Stale round trace. Run python3 article/refresh-rounds.py from the topic directory.')
        else:
            destination.write_text(expected,encoding='utf-8')
    except (OSError,ValueError) as e:
        sys.exit(str(e))


if __name__=='__main__':
    main()
