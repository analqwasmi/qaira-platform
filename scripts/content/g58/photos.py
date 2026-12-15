"""Real photographs for the grades 5–8 lessons, from Wikimedia Commons (free licences), with their credits.

    python3 scripts/content/g58/photos.py search "Amman citadel" [n]     # list candidate files
    python3 scripts/content/g58/photos.py get NAME "File:Some photo.jpg"  # save public/lessons/photos/NAME.jpg (1600 px)
    python3 scripts/content/g58/photos.py sheet NAME1 NAME2 …            # a contact sheet /tmp/sheet.jpg to look at them

Credits (author, licence, source page) go to public/lessons/photos/credits.json and are shown small on the photo."""
import io, json, os, re, subprocess, sys, urllib.parse

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
DIR = os.path.join(ROOT, "public/lessons/photos")
CRED = os.path.join(DIR, "credits.json")
API = "https://commons.wikimedia.org/w/api.php"
UA = "QairaLessonBuilder/1.0 (https://qaira-platform.vercel.app/)"


def get(url):
    r = subprocess.run(["curl", "-sS", "-m", "60", "-L", "-A", UA, url], capture_output=True)
    return r.stdout


def api(**p):
    import time
    p.update(format="json")
    for k in range(4):
        b = get(API + "?" + urllib.parse.urlencode(p))
        try: return json.loads(b)
        except ValueError: time.sleep(2 + k * 3)
    raise SystemExit("commons api failed")


def search(q, n=12):
    r = api(action="query", generator="search", gsrsearch=f"filetype:bitmap {q}", gsrnamespace=6, gsrlimit=n, prop="imageinfo", iiprop="size|url")
    for p in sorted((r.get("query") or {}).get("pages", {}).values(), key=lambda x: x.get("index", 0)):
        ii = p["imageinfo"][0]
        print(f'{ii["width"]}x{ii["height"]}  {p["title"]}')


def cat(c, n=30):
    """files in a Commons category (no search engine needed): Category:Kaaba, Category:Queen Alia International Airport"""
    r = api(action="query", generator="categorymembers", gcmtitle="Category:" + c.replace("Category:", ""), gcmtype="file|subcat", gcmlimit=n, prop="imageinfo", iiprop="size")
    for p in (r.get("query") or {}).get("pages", {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        print(f'{ii.get("width", "")}x{ii.get("height", "")}  {p["title"]}')


def clean(h):
    import html
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", h or ""))).strip()


def fetch(name, title):
    os.makedirs(DIR, exist_ok=True)
    r = api(action="query", titles=title, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1600)
    p = next(iter(r["query"]["pages"].values()))
    ii = p["imageinfo"][0]
    md = ii.get("extmetadata", {})
    artist = clean(md.get("Artist", {}).get("value"))[:60]
    lic = clean(md.get("LicenseShortName", {}).get("value"))
    # a standard thumbnail width on upload.wikimedia.org (originals are rate-limited; thumb.wikimedia.org is not allowed)
    url = ii["url"].split("?")[0]
    w = 1280 if ii.get("width", 0) > 1280 else 0
    if w and not url.lower().endswith((".svg", ".tif", ".tiff")):
        a, b = url.split("/wikipedia/commons/", 1)
        url = f"{a}/wikipedia/commons/thumb/{b}/{w}px-{b.split('/')[-1]}"
    import time
    for k in range(4):
        data = get(url)
        if data[:2] == b"\xff\xd8" or data[:4] == b"\x89PNG": break
        time.sleep(3 + 4 * k)
    from PIL import Image
    im = Image.open(io.BytesIO(data)).convert("RGB")
    if im.width > 1600: im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    im.save(os.path.join(DIR, name + ".jpg"), quality=82)
    cred = json.load(open(CRED)) if os.path.exists(CRED) else {}
    cred[name] = dict(credit=f"{artist or 'Wikimedia Commons'} · {lic} · Wikimedia Commons".strip(" ·"), source=ii.get("descriptionurl", ""), title=title)
    json.dump(cred, open(CRED, "w"), ensure_ascii=False, indent=1, sort_keys=True)
    print(name, im.size, cred[name]["credit"])


def sheet(names):
    from PIL import Image, ImageDraw
    names = [n for n in names if os.path.exists(os.path.join(DIR, n + ".jpg"))]
    ims = [Image.open(os.path.join(DIR, n + ".jpg")) for n in names]
    W = 400
    rows = (len(ims) + 3) // 4
    out = Image.new("RGB", (W * min(4, len(ims)), rows * 260), "white")
    for i, im in enumerate(ims):
        t = im.copy(); t.thumbnail((W - 6, 230))
        out.paste(t, ((i % 4) * W + 3, (i // 4) * 260 + 3))
        ImageDraw.Draw(out).text(((i % 4) * W + 6, (i // 4) * 260 + 238), names[i], fill="black")
    out.save("/tmp/sheet.jpg", quality=70)
    print("/tmp/sheet.jpg")


# ---------------------------------------------------------------- the same without the API (when it answers "too many requests")
WEB = "https://commons.wikimedia.org/wiki/"


def _page(title):
    import html as H
    return H.unescape(get(WEB + urllib.parse.quote(title.replace(" ", "_"))).decode("utf8", "replace"))


def webcat(c, n=40):
    """files of a category read from its web page: one line per JPEG, with its size"""
    s = _page(c[2:] if c.startswith("G:") else "Category:" + c.replace("Category:", ""))   # G:Ursus maritimus = a gallery page
    seen = []
    for f, w, h in re.findall(r'<a href="/wiki/(File:[^"]+)" class="mw-file-description"[^>]*><img[^>]*data-file-width="(\d+)" data-file-height="(\d+)"', s):
        f = urllib.parse.unquote(f).replace("_", " ")
        if f not in [x[0] for x in seen] and f.lower().endswith((".jpg", ".jpeg")): seen.append((f, w, h))
    for f, w, h in seen[:n]: print(f"{w}x{h}  {f}")
    return seen[:n]


def upload_url(title, w=None):
    import hashlib
    n = title.replace("File:", "").replace(" ", "_")
    h = hashlib.md5(n.encode()).hexdigest()
    q = urllib.parse.quote(n)
    base = "https://upload.wikimedia.org/wikipedia/commons/"
    return f"{base}thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}" if w else f"{base}{h[0]}/{h[:2]}/{q}"


def webfetch(name, title):
    """fetch a file and its credit from the web pages (no API)"""
    import time
    from PIL import Image
    s = _page(title if title.startswith("File:") else "File:" + title)
    m = re.search(r'id="fileinfotpl_aut"[^>]*>.*?</td>\s*<td[^>]*>(.*?)</td>', s, re.S)
    artist = clean(re.sub(r"<style.*?</style>", "", m.group(1), flags=re.S))[:60] if m else ""
    lic = (re.findall(r'class="licensetpl_short"[^>]*>(.*?)<', s) or [""])[0].strip()
    m = re.search(r'data-file-width="(\d+)"', s)
    for url in [upload_url(title, 1280), upload_url(title)]:
        for k in range(3):
            data = get(url)
            if data[:2] == b"\xff\xd8" or data[:4] == b"\x89PNG": break
            time.sleep(2 + 3 * k)
        else: continue
        break
    im = Image.open(io.BytesIO(data)).convert("RGB")
    if im.width > 1600: im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    im.save(os.path.join(DIR, name + ".jpg"), quality=82)
    cred = json.load(open(CRED)) if os.path.exists(CRED) else {}
    cred[name] = dict(credit=f"{artist or 'Wikimedia Commons'} · {lic} · Wikimedia Commons".replace(" ·  ·", " ·").strip(" ·"), source=WEB + urllib.parse.quote(title.replace(" ", "_")), title=title)
    json.dump(cred, open(CRED, "w"), ensure_ascii=False, indent=1, sort_keys=True)
    print(name, im.size, cred[name]["credit"])


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "search": search(a[1], int(a[2]) if len(a) > 2 else 12)
    elif a[0] == "cat": cat(a[1], int(a[2]) if len(a) > 2 else 30)
    elif a[0] == "get": fetch(a[1], a[2])
    elif a[0] == "sheet": sheet(a[1:])
    elif a[0] == "webcat": webcat(a[1], int(a[2]) if len(a) > 2 else 40)
    elif a[0] == "webget": webfetch(a[1], a[2])
