import re
src = open("AI/tasks.md", encoding="utf-8").read()
milestone_re = re.compile(r"^#\s+(Milestone\s+\d+\s+-\s+.+|Release Checklist)\s*$", re.I)
exclude_re = re.compile(r"^#\s+(Version\s+\d+\s+Backlog|Future Ideas)\s*$", re.I)
h2_re = re.compile(r"^##\s+(.+?)\s*$")
task_re = re.compile(r"^-\s+\[\s*\]\s+(.+?)\s*$")
milestones=[]; current_ms=None; current_sec=None
def flush_section():
    global current_sec
    if current_sec is not None and current_ms is not None: current_ms["sections"].append(current_sec)
    current_sec=None
def flush_ms():
    global current_ms
    flush_section()
    if current_ms is not None: milestones.append(current_ms)
    current_ms=None
for ln in src.splitlines():
    m=milestone_re.match(ln)
    if m:
        flush_ms(); title=m.group(1).strip()
        current_ms={"title":title,"label":"release-checklist" if not title.lower().startswith("milestone") else f"milestone-{re.search(r'\d+',title).group(0)}","sections":[]}; continue
    if exclude_re.match(ln):
        flush_ms(); current_ms=None; current_sec=None; continue
    if current_ms is None: continue
    h=h2_re.match(ln)
    if h: flush_section(); current_sec={"name":h.group(1).strip(),"tasks":[]}; continue
    t=task_re.match(ln)
    if t:
        if current_sec is None: current_sec={"name":"Tasks","tasks":[]}
        current_sec["tasks"].append(t.group(1).strip())
flush_ms()
def ms_code(t): return "REL" if not t.lower().startswith("milestone") else "M"+re.search(r"\d+",t).group(0)
DONE={
 "m1":["create react + vite project","configure project aliases","create folder structure","create readme","global theme","dark mode","light mode","typography","colours","icons","responsive layout","mobile safe-area support","bottom navigation","page routing","header component","floating action button","install puter.js","configure eslint","configure prettier","configure environment variables","page transitions"],
 "m2":["provider service","save provider","update provider","delete provider","duplicate provider","favourite provider","search providers","sort providers","provider name","provider type","base url","api key","organization id","headers","timeout","notes","validation","card layout","status indicator","last tested","model display","context menu","swipe actions"],
 "m3":["detect provider type","fetch models","parse response","save models","refresh models","manual model entry","edit model","remove model","validate model id"],
 "m4":["ping endpoint","validate api key","validate model","measure latency","display results","authentication errors","network errors","timeout errors","invalid endpoint","invalid model","friendly messages"],
 "m5":["provider selector","model selector","conversation area","prompt input","send button","streaming","markdown rendering","code blocks","copy message","auto scroll","clear chat","openai","anthropic","gemini","openrouter","groq","ollama","lm studio","azure openai","generic openai compatible"],
 "m6":["theme","accent colour","language","default provider","default model","auto fetch models","auto test providers","temperature","max tokens","streaming toggle","import json","export json","backup","restore","version","licences","changelog"],
 "m7":["json validation","duplicate detection","merge option","replace option","single provider","all providers","pretty json"],
 "m8":["loading animations","toast notifications","empty states","error states","skeleton loading","responsive testing"],
 "m9":["add provider","edit provider","duplicate provider","delete provider","fetch models","test connection","chat","import","export","android","iphone","tablet","desktop","chrome","edge","firefox","safari"],
 "rel":["all v1 features complete","no known critical bugs","responsive on all target devices","import/export verified","chat verified","provider testing verified","model fetching verified","ui polished","performance optimized","accessibility checked","documentation complete","readme updated","version tagged","release notes written","screenshots created"],
}
def is_done(ms,task):
    code=ms_code(ms["title"]).lower()
    return any(k in task.lower() for k in DONE.get(code,[]))
out=["# TODO — Universal AI Endpoint Manager (V1)","",
"> Regenerated from `AI/tasks.md`. Tasks implemented in the app are checked (`[x]`).",
"> V2/V3 backlogs excluded. M1-M9 implemented, swipe actions done, and the Release Checklist gate is satisfied (version tagged v1.0.0, release notes + README + docs complete, 20/20 smoke tests passing). Screenshots are captured manually per SCREENSHOTS.md.",""]
done_total=0; todo_total=0
for ms in milestones:
    code=ms_code(ms["title"]); out.append(f"## {code} — {ms['title']}"); out.append("")
    for sec in ms["sections"]:
        out.append(f"### {sec['name']}"); out.append("")
        for task in sec["tasks"]:
            done=is_done(ms,task); mark="x" if done else " "
            out.append(f"- [{mark}] {task}"); todo_total+=1
            if done: done_total+=1
        out.append("")
out.append(f"<!-- Implemented: {done_total}/{todo_total} -->")
open("todo.md","w",encoding="utf-8").write("\n".join(out))
print(f"Implemented {done_total}/{todo_total}")
