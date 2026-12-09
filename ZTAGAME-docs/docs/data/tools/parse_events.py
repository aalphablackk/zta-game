import re, json, collections
from events_data import MG, TONES, DOMAINS

CORE_EXTRA = {
 'jb-wrong-order-angry-customer','jb-delivery-rush-hour','jb-unfair-boss','mn-unexpected-bill','mn-buying-a-car',
 'hl-panic-before-the-big-thing','hl-mental-health-day','hl-someone-collapses-nearby','fm-family-dinner-argument','fm-bereavement',
 'fr-peer-pressure-on-a-big-night','rm-first-date-conversation','rm-argument-and-make-up','rm-break-up','rv-rival-steals-your-idea',
 'rv-mentor-s-honest-critique','cr-networking-event','cr-layoff-or-contract-ends','cr-deadline-crunch','pf-songwriting-block',
 'pf-mixing-the-demo','pf-studio-time-ticking','pf-shady-producer-deal','bz-stall-opening-day','bz-cash-flow-gap',
 'sp-penalty-or-decisive-shot','sp-training-camp','st-surgery-simulation','on-online-backlash','hu-car-tuning',
 'hu-sneaker-auction-flip','wd-festival-season','wd-rainy-season','tr-missed-flight','lg-tier-gate-celebration',
 'lg-first-paycheck','hm-power-cut-at-home','mn-prize-call-scam','st-group-project-clash','hu-rap-battle'}

def slug(t): return re.sub(r'[^a-z0-9]+','-',t.lower()).strip('-')
PL=re.compile(r'^(.+?):(\d\d(?:\+\d\d)*)$')

def load():
    events=[]; errors=[]
    for code,name,intro,body in DOMAINS:
        n=0
        for raw in body.strip().splitlines():
            raw=raw.strip()
            if not raw: continue
            f=[x.strip() for x in raw.split(' | ')]
            if len(f) not in (7,8): errors.append(f"{code}: bad field count {len(f)}: {raw[:60]}"); continue
            title,trig,tone,plays,inputs,safe,lesson=f[:7]; care=f[7] if len(f)==8 else ''
            core=title.startswith('*'); title=title.lstrip('*').strip()
            n+=1; eid=f"{code}-{n:02d}"
            if tone not in TONES: errors.append(f"{eid}: tone {tone}")
            apps=[]
            for p in [x.strip() for x in plays.split(', ')]:
                m=PL.match(p)
                if not m: errors.append(f"{eid}: bad play '{p}'"); continue
                codes=[int(c) for c in m.group(2).split('+')]
                for c in codes:
                    if c not in MG: errors.append(f"{eid}: unknown MG {c}")
                apps.append({"label":m.group(1),"minigames":codes})
            if not safe or not lesson or not trig or not inputs: errors.append(f"{eid}: empty field")
            gentle=cares=''
            if care.startswith('G='): gentle=care[2:]
            elif care.startswith('C='): cares=care[2:]
            elif care: errors.append(f"{eid}: bad care '{care}'")
            events.append(dict(id=eid,slug=f"{code.lower()}-{slug(title)}",domain=code,title=title,core=core,trigger=trig,
              tone=tone,approaches=apps,inputs=[i.strip() for i in inputs.split(',')],safeOption=safe,lessonSeed=lesson,
              gentleSwap=gentle,careNote=cares))
    have={e['slug'] for e in events}
    for c in CORE_EXTRA:
        if c not in have: errors.append('core slug missing '+c)
    for e in events:
        if e['slug'] in CORE_EXTRA: e['core']=True
    ids=[e['id'] for e in events]
    if len(ids)!=len(set(ids)): errors.append('dup ids')
    sl=[e['slug'] for e in events]
    if len(sl)!=len(set(sl)): 
        d=[k for k,v in collections.Counter(sl).items() if v>1]; errors.append(f'dup slugs {d}')
    return events,errors
if __name__=='__main__':
    ev,er=load()
    print(len(ev),'events; errors:',er)
    print('core',sum(e['core'] for e in ev))
    print(collections.Counter(e['tone'] for e in ev))
    used=collections.Counter(c for e in ev for a in e['approaches'] for c in a['minigames'])
    print('MG usage',sorted(used.items())); print('unused',[m for m in MG if m not in used])
    for c,n,_,_ in DOMAINS: print(c,sum(e['domain']==c for e in ev),end='; ')
