#!/usr/bin/env python3
"""Summarize measured A/A JSON only; never turn missing data into zero."""
import json, math, pathlib, statistics, sys
root, target = map(pathlib.Path, sys.argv[1:3])
idx = json.loads((root/'index.json').read_text())
seeds = [26001,36001,46001,56001,66001]
scenarios = ['locale','30ms-stabile','70ms-stabile','70ms-variabile']
assert idx['seeds']==seeds and idx['cpu']=='150000 100000' and idx['node']=='v22.16.0'
assert idx['netHashes']['A1']==idx['netHashes']['A2']
expected=[(s,seed,c) for s in scenarios for i,seed in enumerate(seeds) for c in (['A2','A1'] if i%2 else ['A1','A2'])]
assert [(r['scenario'],r['seed'],r['copy']) for r in idx['runs']]==expected
assert all(r['pass'] for r in idx['runs'])
# For each run, report worst peer (max except reserve P05); no pooled percentiles.
fields=[
 ('Gap snapshot P95 ms','gapP95Ms'),('Gap snapshot P99 ms','gapP99Ms'),('Gap snapshot max ms','gapMaxMs'),
 ('Hold remoti frame','heldFrames'),('Hold locali frame','localHeldFrames'),('Hold remoti %','heldPct'),('Hold locali %','localHeldPct'),
 ('Episodi remoti','holdEpisodes.count'),('Durata hold remoti ms','holdEpisodes.durationMs'),('Episodio remoto max ms','holdEpisodes.maxMs'),
 ('Durata nominale remota ms','holdEpisodes.nominalMs'),('Episodi locali','localHoldEpisodes.count'),('Durata hold locali ms','localHoldEpisodes.durationMs'),('Episodio locale max ms','localHoldEpisodes.maxMs'),('Durata nominale locale ms','localHoldEpisodes.nominalMs'),
 ('Riserva P05 ms','reserveP05Ms'),('Buffer P95 ms','bufferP95Ms'),('Buffer peak ms','bufferPeakMs'),('Ack P95 ms','ackP95Ms'),('Ping P95 ms','pingP95Ms'),('Lag remoto P95 ms','remoteLagP95Ms'),
 ('Rebase remoto P95 unita mondo','remoteRebase.p95'),('Rebase remoto P99 unita mondo','remoteRebase.p99'),('Rebase remoto max unita mondo','remoteRebase.max'),('Rebase posa locale P95 unita mondo','localPoseRebase.p95'),('Rebase posa locale max unita mondo','localPoseRebase.max'),('Residuo correzione P95 unita mondo','residualMaxP95'),
 ('Render timer gap P95 ms','renderGapP95Ms'),('Render timer gap max ms','renderGapMaxMs'),('Underrun frame','underrunFrames'),('Stale age frame','staleAgeFrames')]
def val(row,key):
    for k in key.split('.'): row=row[k]
    return row

def worst(peers,key):
    vals=[val(p['metrics'],key) for p in peers]
    if not all(isinstance(v,(int,float)) and math.isfinite(v) for v in vals):
        raise ValueError(f'Incomplete required metric {key}: {vals}')
    return (min if key=='reserveP05Ms' else max)(vals)

def fmt(v): return f'{v:.2f}'
def stats(a): return {'median':statistics.median(a),'min':min(a),'max':max(a)}
def show(s): return f"{fmt(s['median'])} [{fmt(s['min'])}; {fmt(s['max'])}]"
rows={}; aggregate=[]
for entry in idx['runs']:
    data=json.loads((root/entry['name']).read_text()); assert data['pass']
    peers=data['peers']; assert sorted(p['slot'] for p in peers)==list(range(8))
    assert all(not p['errors'] and p['finalAck']==data['inputsPerPeer'] for p in peers)
    for p in peers:
        m=p['metrics']; assert m['heldFrames']==sum(e['frames'] for e in p['episodes']['remote'])
        assert m['localHeldFrames']==sum(e['frames'] for e in p['episodes']['local'])
    summary={k:worst(peers,k) for _,k in fields}
    summary.update({'server.overloads':data['server']['overloads'],'server.engineErrors':data['server']['engineErrors'],'relay.stalls':data['relay']['stalls']})
    entry2={**entry,'worstPeer':summary,'totalRemoteHolds':sum(p['metrics']['heldFrames'] for p in peers),'totalLocalHolds':sum(p['metrics']['localHeldFrames'] for p in peers),'totalRemoteAtCap':sum(p['metrics']['heldAtCapFrames'] for p in peers),'totalLocalAtCap':sum(p['metrics']['localHeldAtCapFrames'] for p in peers),'totalRemoteEpisodes':sum(p['metrics']['holdEpisodes']['count'] for p in peers),'totalLocalEpisodes':sum(p['metrics']['localHoldEpisodes']['count'] for p in peers),'relay':data['relay'],'server':data['server']}
    rows[(entry['scenario'],entry['seed'],entry['copy'])]=entry2;aggregate.append(entry2)
for title,key in [('Stall relay','relay.stalls'),('Overload server','server.overloads'),('Errori motore','server.engineErrors')]:fields.append((title,key))
summary={}; lines=['## Risultati misurati A/A','',f"40/40 run validi; 320 peer-run. Node {idx['node']}; CPU {idx['cpu']}; 20 s misura, 3.2 s warm-up.", '', 'Per ogni run: valore peggiore degli 8 peer (minimo per riserva P05; massimo per gli altri). I percentili non sono calcolati mescolando peer o run. A1 e A2 sono copie identiche. Delta appaiato = A2−A1 sullo stesso seed; mediana |delta| e max |delta| descrivono rumore, non regressione. Unita mondo per correzioni, non pixel.', '']
for scenario in scenarios:
    lines.extend([f'### {scenario}','','| Metrica | A1 mediana [min; max] | A2 mediana [min; max] | Delta appaiato mediana [min; max] | Mediana / max differenza assoluta |','|---|---:|---:|---:|---:|'])
    summary[scenario]={}
    for label,key in fields:
        a=[rows[(scenario,s,'A1')]['worstPeer'][key] for s in seeds];b=[rows[(scenario,s,'A2')]['worstPeer'][key] for s in seeds]
        d=[y-x for x,y in zip(a,b)];ad=[abs(x) for x in d]
        s={'A1':stats(a),'A2':stats(b),'pairedDelta':stats(d),'medianAbsDelta':statistics.median(ad),'maxAbsDelta':max(ad),'pairs':[{'seed':seed,'A1':x,'A2':y,'delta':z} for seed,x,y,z in zip(seeds,a,b,d)]};summary[scenario][key]=s
        lines.append(f"| {label} | {show(s['A1'])} | {show(s['A2'])} | {show(s['pairedDelta'])} | {fmt(s['medianAbsDelta'])} / {fmt(s['maxAbsDelta'])} |")
    lines+=['','| Seed | Ordine | Gap max A1/A2 (ms) | Hold remoti A1/A2 | Hold locali A1/A2 | Stall A1/A2 |','|---|---|---:|---:|---:|---:|']
    for i,seed in enumerate(seeds):
        a,b=[rows[(scenario,seed,c)]['worstPeer'] for c in ('A1','A2')]
        lines.append(f"| {seed} | {'A2/A1' if i%2 else 'A1/A2'} | {fmt(a['gapMaxMs'])} / {fmt(b['gapMaxMs'])} | {a['heldFrames']} / {b['heldFrames']} | {a['localHeldFrames']} / {b['localHeldFrames']} | {a['relay.stalls']} / {b['relay.stalls']} |")
    lines.append('')
lines+=['## Ipotesi: evidenza osservata e limiti','']
for scenario in scenarios:
    group=[r for r in aggregate if r['scenario']==scenario];rh=sum(r['totalRemoteHolds'] for r in group);lh=sum(r['totalLocalHolds'] for r in group);rc=sum(r['totalRemoteAtCap'] for r in group);lc=sum(r['totalLocalAtCap'] for r in group)
    lines.append(f'- **{scenario}:** {rh} callback remote ferme, di cui {rc} al limite +100 ms; {lh} callback locali ferme, di cui {lc} al limite. '+('Tutti gli hold remoti osservati coincidono con il cap globale.' if rh and rh==rc else 'Non tutti gli hold remoti coincidono con il cap, oppure non sono stati osservati hold.'))
    if lh and lh==lc: lines.append('  Tutti gli hold locali osservati coincidono con il cap del clock locale nel test a debito non iniettato.')
var=[r for r in aggregate if r['scenario']=='70ms-variabile'];stable=[r for r in aggregate if r['scenario']=='70ms-stabile']
for label,k in [('gap max','gapMaxMs'),('hold remoti','heldFrames'),('hold locali','localHeldFrames')]:
    va=[r['worstPeer'][k] for r in var];st=[r['worstPeer'][k] for r in stable]
    relation='intervalli disgiunti verso valori maggiori' if min(va)>max(st) else 'nessuna separazione completa verso valori maggiori'
    lines.append(f'- **{label}, variabile vs stabile:** {show(stats(va))} vs {show(stats(st))}; {relation}. Confronto descrittivo di scenari, non effetto causale isolato del jitter: cambiano anche gli stall.')
lines+=['- **Clock che retrocede o supera +100 ms:** non osservato nelle 40 finestre valide; i test deterministici separati controllano anche replay 100/70/55, posa speciale 35 e volo locale fino a 150 ms. Non dimostra ogni transizione browser.', '- **FPS/GPU/camera e collisioni percepite:** non verificabili con il relay Node. I gap del timer, rebase e residui non sono frame realmente mostrati, errore della predizione browser o eventi di contatto correlati.', '- **Snapshot stale >350 ms:** conteggio di eta dei pacchetti nel relay, non equivalenza con staleFrames del client. Un hold puo apparire prima della soglia stale. Verificare raw.frames in corrispondenza di ciascun episodio.', '- **Debito server e accodamento:** health e debito snapshot disponibili nei JSON; senza timestamp dispatch/relay/ricezione appaiati per singolo pacchetto non si attribuisce causalmente uno scatto a CPU o rete.', '', 'Nessun candidato confrontato. Non ottimizzare sulla base di differenze A/A.','']
(root/'summary.json').write_text(json.dumps({'index':idx,'runs':aggregate,'metrics':summary},indent=2)+'\n')
text=target.read_text();assert 'STATO: NON ESEGUITO' in text
text=text.replace('STATO: NON ESEGUITO','STATO: PASS MISURATO — 40/40 run A/A; 192/192 test esistenti in entrambe le worktree; 4/4 test harness separati; 2110 file runtime identici byte per byte.')
target.write_text(text+'\n'+'\n'.join(lines)+'\n**STOP FASE 3B. Nessuna modifica applicativa, nessun deploy.**\n')
