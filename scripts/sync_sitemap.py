import datetime, json, os, urllib.request

USER = "official-Arvind"
TODAY = datetime.date.today().isoformat()
BASE = "https://official-arvind.github.io"

req = urllib.request.Request(
    f"https://api.github.com/users/{USER}/repos?per_page=100&type=owner",
    headers={"User-Agent": "official-Arvind-seo-sync", "Accept": "application/vnd.github+json"}
)
with urllib.request.urlopen(req, timeout=20) as resp:
    repos = json.loads(resp.read().decode("utf-8"))

urls = [f"{BASE}/"]
# Include any repo with GitHub Pages enabled
for r in sorted(repos, key=lambda x: (-x.get("stargazers_count", 0), x["name"].lower())):
    if r.get("private") or r["name"] in (USER, f"{USER}.github.io"):
        continue
    if r.get("has_pages"):
        u = f"{BASE}/{r['name']}/"
        if u not in urls:
            urls.append(u)

# Include all /projects/<slug>/ static pages
proj_root = "projects"
if os.path.isdir(proj_root):
    for slug in sorted(os.listdir(proj_root)):
        if os.path.isfile(os.path.join(proj_root, slug, "index.html")):
            u = f"{BASE}/projects/{slug}/"
            if u not in urls:
                urls.append(u)

lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for i, u in enumerate(urls):
    prio = "1.0" if i == 0 else "0.85"
    lines.append(f"  <url><loc>{u}</loc><lastmod>{TODAY}</lastmod><changefreq>weekly</changefreq><priority>{prio}</priority></url>")
lines.append("</urlset>\n")

with open("sitemap.xml", "w", encoding="utf-8") as f:
    f.write("\n".join(lines))
print(f"Synced {len(urls)} URLs to sitemap.xml")
