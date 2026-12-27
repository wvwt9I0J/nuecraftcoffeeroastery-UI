import os, math, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None

WS = r"C:\Users\DENİZ\Desktop\BDY company işler ve belgeler\UI tasarımlar örnek\nuecraftcoffeeroastery-UI"
NUE = os.path.join(WS, "nue-coffe", "nue-coffe")
PIN = os.path.join(WS, "pinterest foto")
KOLAJ = os.path.join(WS, "kolaj tarzı")
OUT = os.path.join(WS, "web", "public", "media")
SCRATCH = r"C:\Users\DENİZ\.gemini\antigravity\brain\e785b15b-30ee-46a9-967b-64a609939d19\scratch"

for sub in ["brand", "hero", "scene", "mascots", "coffees", "vinyl", "collage"]:
    os.makedirs(os.path.join(OUT, sub), exist_ok=True)
os.makedirs(SCRATCH, exist_ok=True)

PARCHMENT = np.array([232, 220, 200], dtype=np.float32)

def save_webp(img, rel_path, quality=88, max_side=None):
    if max_side and max(img.size) > max_side:
        s = max_side / float(max(img.size))
        img = img.resize((max(1, int(img.width * s)), max(1, int(img.height * s))), Image.Resampling.LANCZOS)
    p = os.path.join(OUT, rel_path)
    img.save(p, "WEBP", quality=quality, method=5)
    print(f"SAVED {rel_path:40s} {img.width:4d}x{img.height:<4d} {os.path.getsize(p)/1024:6.1f} KB")
    return p

def load_downscaled(path, size=(1400, 1400)):
    im = Image.open(path).convert("RGBA")
    return im.resize(size, Image.Resampling.LANCZOS) if im.size != size else im

def crop_tight(im, pad=14):
    bb = im.getbbox()
    if not bb:
        return im
    return im.crop((max(0, bb[0]-pad), max(0, bb[1]-pad), min(im.width, bb[2]+pad), min(im.height, bb[3]+pad)))

def add_sticker_outline(rgba, stroke_px=11, color=(250, 246, 238, 252)):
    pad = stroke_px + 20
    canvas = Image.new("RGBA", (rgba.width + pad*2, rgba.height + pad*2), (0, 0, 0, 0))
    alpha = np.array(rgba.split()[3], dtype=np.uint8)
    mask = np.zeros((canvas.height, canvas.width), dtype=np.uint8)
    mask[pad:pad+rgba.height, pad:pad+rgba.width] = alpha
    k_close = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (stroke_px*3+1, stroke_px*3+1))
    closed = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, k_close)
    contours, _ = cv2.findContours((closed > 40).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    filled = np.zeros_like(mask)
    cv2.drawContours(filled, contours, -1, 255, thickness=cv2.FILLED)
    k_dil = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (stroke_px*2+1, stroke_px*2+1))
    dilated = ndimage.gaussian_filter(cv2.dilate(filled, k_dil, iterations=1).astype(np.float32), 1.4)
    shadow_a = ndimage.gaussian_filter(np.roll(dilated, 8, axis=0), 10) * 0.28
    sh = Image.fromarray(np.dstack([np.full_like(mask,34), np.full_like(mask,16), np.full_like(mask,20), np.clip(shadow_a,0,255).astype(np.uint8)]), "RGBA")
    bg = Image.fromarray(np.dstack([np.full_like(mask,color[0]), np.full_like(mask,color[1]), np.full_like(mask,color[2]), np.clip(dilated*(color[3]/255.0),0,255).astype(np.uint8)]), "RGBA")
    out = Image.alpha_composite(sh, bg)
    out.paste(rgba, (pad, pad), rgba)
    return crop_tight(out, pad=6)

print("=== 1. ALIGNING SCENE 1 LAYERS ===")
STAGE = 1400
bordo_dir = os.path.join(NUE, "ana ilustrasyon", "bordo")
full_img = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo.png"), (STAGE, STAGE))
full_alpha = np.array(full_img.split()[3], dtype=np.float32) / 255.0

def find_best_placement(master_a, piece_rgba, scale_range=(0.82, 1.12), steps=31, region=None):
    p_tight = crop_tight(piece_rgba, pad=2)
    pa_orig = np.array(p_tight.split()[3], dtype=np.float32) / 255.0
    m_small = cv2.resize(master_a, (700, 700), interpolation=cv2.INTER_AREA)
    rx0, ry0 = 0, 0
    if region:
        rx0, ry0, rx1, ry1 = [int(v*700) for v in region]
        search_m = m_small[ry0:ry1, rx0:rx1]
    else:
        search_m = m_small
    best = (-1.0, 1.0, 0, 0)
    for sc in np.linspace(scale_range[0], scale_range[1], steps):
        tw, th = max(8, int(p_tight.width*sc*0.5)), max(8, int(p_tight.height*sc*0.5))
        if tw >= search_m.shape[1] or th >= search_m.shape[0]:
            continue
        res = cv2.matchTemplate(search_m, cv2.resize(pa_orig, (tw, th), interpolation=cv2.INTER_AREA), cv2.TM_CCOEFF_NORMED)
        _, mv, _, ml = cv2.minMaxLoc(res)
        if mv > best[0]:
            best = (mv, sc, (ml[0]+rx0)*2, (ml[1]+ry0)*2)
    _, c_sc, cx, cy = best
    bf = (-1.0, c_sc, cx, cy)
    for sc in np.linspace(max(0.4, c_sc-0.03), c_sc+0.03, 13):
        tw, th = max(8, int(p_tight.width*sc)), max(8, int(p_tight.height*sc))
        x0, y0 = max(0, cx-28), max(0, cy-28)
        x1, y1 = min(STAGE, cx+tw+28), min(STAGE, cy+th+28)
        if x1-x0 <= tw or y1-y0 <= th:
            continue
        res = cv2.matchTemplate(master_a[y0:y1, x0:x1], cv2.resize(pa_orig, (tw, th), interpolation=cv2.INTER_AREA), cv2.TM_CCOEFF_NORMED)
        _, mv, _, ml = cv2.minMaxLoc(res)
        if mv > bf[0]:
            bf = (mv, sc, x0+ml[0], y0+ml[1])
    score, sc, fx, fy = bf
    placed = Image.new("RGBA", (STAGE, STAGE), (0, 0, 0, 0))
    rz = p_tight.resize((int(p_tight.width*sc), int(p_tight.height*sc)), Image.Resampling.LANCZOS)
    placed.paste(rz, (fx, fy), rz)
    return placed, score, sc, fx, fy

def align_tam_to_docked(placed_docked, raw_tam, hint_scale):
    dock_a = np.array(placed_docked.split()[3], dtype=np.float32) / 255.0
    t_tight = crop_tight(raw_tam, pad=2)
    t_head = t_tight.crop((0, 0, t_tight.width, int(t_tight.height * 0.56)))
    th_a = np.array(t_head.split()[3], dtype=np.float32) / 255.0
    best = (-1.0, hint_scale, 0, 0)
    for sc in np.linspace(hint_scale*0.86, hint_scale*1.14, 29):
        tw, th = max(8, int(t_head.width*sc)), max(8, int(t_head.height*sc))
        if tw >= STAGE or th >= STAGE:
            continue
        res = cv2.matchTemplate(dock_a, cv2.resize(th_a, (tw, th), interpolation=cv2.INTER_AREA), cv2.TM_CCOEFF_NORMED)
        _, mv, _, ml = cv2.minMaxLoc(res)
        if mv > best[0]:
            best = (mv, sc, ml[0], ml[1])
    score, sc, fx, fy = best
    placed = Image.new("RGBA", (STAGE, STAGE), (0, 0, 0, 0))
    rz = t_tight.resize((int(t_tight.width*sc), int(t_tight.height*sc)), Image.Resampling.LANCZOS)
    placed.paste(rz, (fx, fy), rz)
    return placed, score, sc, fx, fy

raw_ekip = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo-ekipman.png"), (STAGE, STAGE))
raw_u = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo-u.png"), (STAGE, STAGE))
raw_u_tam = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo-u-tam.png"), (STAGE, STAGE))
raw_n = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo-n.png"), (STAGE, STAGE))
raw_n_tam = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo-n-tam.png"), (STAGE, STAGE))
raw_e = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo-e.png"), (STAGE, STAGE))
raw_e_tam = load_downscaled(os.path.join(bordo_dir, "ana-sahne-bordo-e-tam.png"), (STAGE, STAGE))

placed_ekip, sc_ek, k_ek, x_ek, y_ek = find_best_placement(full_alpha, raw_ekip, (0.85, 1.08), 25)
placed_u, sc_u, k_u, x_u, y_u = find_best_placement(full_alpha, raw_u, (0.85, 1.15), 25, (0.20, 0.0, 0.80, 0.65))
placed_n, sc_n, k_n, x_n, y_n = find_best_placement(full_alpha, raw_n, (0.85, 1.15), 25, (0.0, 0.05, 0.55, 0.94))
placed_e, sc_e, k_e, x_e, y_e = find_best_placement(full_alpha, raw_e, (0.85, 1.15), 25, (0.48, 0.10, 1.0, 0.95))
placed_u_tam, s1, k1, _, _ = align_tam_to_docked(placed_u, raw_u_tam, k_u)
placed_n_tam, s2, k2, _, _ = align_tam_to_docked(placed_n, raw_n_tam, k_n)
placed_e_tam, s3, k3, _, _ = align_tam_to_docked(placed_e, raw_e_tam, k_e)
print(f"SCORES ekip={sc_ek:.3f} u={sc_u:.3f}/{s1:.3f} n={sc_n:.3f}/{s2:.3f} e={sc_e:.3f}/{s3:.3f}")

mbb = full_img.getbbox()
cb = (max(0, mbb[0]-20), max(0, mbb[1]-20), min(STAGE, mbb[2]+20), min(STAGE, mbb[3]+20))
for nm, im in [
    ("scene/ana-sahne-full.webp", full_img),
    ("scene/ana-sahne-ekipman.webp", placed_ekip),
    ("scene/ana-sahne-u-docked.webp", placed_u),
    ("scene/ana-sahne-u-tam.webp", placed_u_tam),
    ("scene/ana-sahne-n-docked.webp", placed_n),
    ("scene/ana-sahne-n-tam.webp", placed_n_tam),
    ("scene/ana-sahne-e-docked.webp", placed_e),
    ("scene/ana-sahne-e-tam.webp", placed_e_tam),
]:
    save_webp(im.crop(cb), nm, quality=90, max_side=1200)

comp = Image.new("RGBA", full_img.crop(cb).size, (250, 246, 238, 255))
for lay in [placed_u, placed_n, placed_e, placed_ekip]:
    comp = Image.alpha_composite(comp, lay.crop(cb))
orig_bg = Image.alpha_composite(Image.new("RGBA", comp.size, (250, 246, 238, 255)), full_img.crop(cb))
ver = Image.new("RGB", (comp.width*2, comp.height), (250, 246, 238))
ver.paste(orig_bg.convert("RGB"), (0, 0))
ver.paste(comp.convert("RGB"), (comp.width, 0))
ver.thumbnail((1200, 600), Image.Resampling.LANCZOS)
ver.save(os.path.join(SCRATCH, "verify_scene1_alignment.jpg"), quality=88)

print("=== 2. BRAND LOGOS & MASCOTS ===")
logo_beyaz = crop_tight(load_downscaled(os.path.join(NUE, "logo", "nue-logo-beyaz.png"), (1400, 1400)), 14)
logo_bordo = crop_tight(load_downscaled(os.path.join(NUE, "logo", "nue-logo-bordo.png"), (1400, 1400)), 14)
save_webp(logo_beyaz, "brand/nue-logo-beyaz.webp", quality=92, max_side=1000)
save_webp(logo_bordo, "brand/nue-logo-bordo.webp", quality=92, max_side=1000)

hero_filtre_w = crop_tight(load_downscaled(os.path.join(NUE, "diger ilustrasyonlar", "beyaz", "diger-ilustrasyon-beyaz-filtre.png"), (1400, 1400)), 12)
save_webp(hero_filtre_w, "hero/diger-ilustrasyon-beyaz-filtre.webp", quality=92, max_side=1100)

diger_b = os.path.join(NUE, "diger ilustrasyonlar", "bordo")
diger_w = os.path.join(NUE, "diger ilustrasyonlar", "beyaz")
for mname, mimg in [
    ("mascot-n-tam", crop_tight(raw_n_tam, 12)),
    ("mascot-u-tam", crop_tight(raw_u_tam, 12)),
    ("mascot-e-tam", crop_tight(raw_e_tam, 12)),
    ("mascot-diger-n", crop_tight(load_downscaled(os.path.join(diger_b, "diger-ilustrasyon-bordo-n.png"), (1200, 1200)), 12)),
    ("mascot-diger-u", crop_tight(load_downscaled(os.path.join(diger_b, "diger-ilustrasyon-bordo-u.png"), (1200, 1200)), 12)),
    ("mascot-diger-3", crop_tight(load_downscaled(os.path.join(diger_b, "diger-ilustrasyon-bordo-3.png"), (1200, 1200)), 12)),
    ("mascot-diger-filtre", crop_tight(load_downscaled(os.path.join(diger_b, "diger-ilustrasyon-bordo-filtre.png"), (1200, 1200)), 12)),
]:
    save_webp(mimg, f"mascots/{mname}.webp", quality=90, max_side=820)
    ms = mimg.copy(); ms.thumbnail((700, 700), Image.Resampling.LANCZOS)
    save_webp(add_sticker_outline(ms, stroke_px=11), f"mascots/{mname}-sticker.webp", quality=90, max_side=740)

for wn, fn in [("diger-beyaz-3", "diger-ilustrasyon-beyaz-3.png"), ("diger-beyaz-n", "diger-ilustrasyon-beyaz-n.png"), ("diger-beyaz-u", "diger-ilustrasyon-beyaz-u.png")]:
    save_webp(crop_tight(load_downscaled(os.path.join(diger_w, fn), (1100, 1100)), 12), f"mascots/{wn}.webp", quality=90, max_side=820)

print("=== 3. SPLITTING COFFEE BEAN ALONG CREASE ===")
br = np.array(Image.open(os.path.join(PIN, "kahve çekirdeği", "kahveçekirdeği detaylı.jpg")).convert("RGB"), dtype=np.uint8)
bhsv = cv2.cvtColor(br, cv2.COLOR_RGB2HSV)
bg_cand = ((bhsv[:, :, 1] < 24) & (bhsv[:, :, 2] > 178)).astype(np.uint8) * 255
_, lbls = cv2.connectedComponents(bg_cand, connectivity=4)
bl = set(np.unique(lbls[0, :])) | set(np.unique(lbls[-1, :])) | set(np.unique(lbls[:, 0])) | set(np.unique(lbls[:, -1]))
bl.discard(0)
fg_mask = (~np.isin(lbls, list(bl))).astype(np.uint8) * 255
_, fg_l, st, _ = cv2.connectedComponentsWithStats(fg_mask, connectivity=8)
bmask = (fg_l == (1 + np.argmax(st[1:, cv2.CC_STAT_AREA]))).astype(np.uint8) * 255
bmask = cv2.erode(bmask, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
balpha = np.clip(ndimage.gaussian_filter(bmask.astype(np.float32), 1.2), 0, 255).astype(np.uint8)
bean_rgba = crop_tight(Image.fromarray(np.dstack([br, balpha]), "RGBA"), 8)
save_webp(bean_rgba, "hero/bean-whole.webp", quality=92, max_side=900)

ba = np.array(bean_rgba, dtype=np.uint8)
bh, bw = ba.shape[:2]
gray = cv2.cvtColor(ba[:, :, :3], cv2.COLOR_RGB2GRAY).astype(np.float32)
seam_x = np.full(bh, bw * 0.49, dtype=np.float32)
x_min, x_max = int(bw * 0.36), int(bw * 0.62)
xs_r = np.arange(x_min, x_max, dtype=np.float32)
for y in range(bh):
    if np.sum(ba[y, x_min:x_max, 3] > 128) < 10:
        continue
    seam_x[y] = x_min + int(np.argmin(gray[y, x_min:x_max] + 0.35 * np.abs(xs_r - bw * 0.49)))
seam_x = ndimage.gaussian_filter1d(seam_x, sigma=18)
xx = np.arange(bw, dtype=np.float32)[None, :]
left_arr = ba.copy(); left_arr[:, :, 3] = np.clip(ba[:, :, 3] * np.clip((seam_x[:, None] - xx + 1.5)/2.0, 0, 1), 0, 255).astype(np.uint8)
right_arr = ba.copy(); right_arr[:, :, 3] = np.clip(ba[:, :, 3] * np.clip((xx - seam_x[:, None] + 1.5)/2.0, 0, 1), 0, 255).astype(np.uint8)
save_webp(Image.fromarray(left_arr, "RGBA"), "hero/bean-left.webp", quality=92, max_side=900)
save_webp(Image.fromarray(right_arr, "RGBA"), "hero/bean-right.webp", quality=92, max_side=900)

wb = np.array(Image.open(os.path.join(PIN, "kahve çekirdeği", "damarlıgölgekahve.jpg")).convert("L"), dtype=np.float32)
wba = np.clip((235.0 - wb) * 1.4, 0, 255).astype(np.uint8)
for tn, col in [("bean-stamp-bordo", (120,44,56)), ("bean-stamp-cream", (250,246,238)), ("bean-stamp-gold", (184,146,90))]:
    save_webp(crop_tight(Image.fromarray(np.dstack([np.full_like(wba,col[0]), np.full_like(wba,col[1]), np.full_like(wba,col[2]), wba]), "RGBA"), 8), f"collage/{tn}.webp", quality=88, max_side=460)

print("=== 4. COFFEE POUCHES (FRONT & BACK) ===")
def cutout_pouch(path):
    arr = np.array(Image.open(path).convert("RGB"), dtype=np.uint8)
    hsv = cv2.cvtColor(arr, cv2.COLOR_RGB2HSV)
    wc = ((arr[:,:,0]>243)&(arr[:,:,1]>243)&(arr[:,:,2]>243)&(hsv[:,:,1]<14)).astype(np.uint8)*255
    _, ll = cv2.connectedComponents(wc, connectivity=4)
    bl2 = set(np.unique(ll[0,:]))|set(np.unique(ll[-1,:]))|set(np.unique(ll[:,0]))|set(np.unique(ll[:,-1]))
    bl2.discard(0)
    fg = cv2.morphologyEx((~np.isin(ll, list(bl2))).astype(np.uint8)*255, cv2.MORPH_CLOSE, np.ones((5,5), np.uint8))
    al = np.clip(ndimage.gaussian_filter(fg.astype(np.float32), 1.0), 0, 255).astype(np.uint8)
    return crop_tight(Image.fromarray(np.dstack([arr, al]), "RGBA"), 10)

for cname, rel in [
    ("turk-on", r"kahveler\turkkahvesi\nue-turkkahvesi-on.png"), ("turk-arka", r"kahveler\turkkahvesi\nue-turkkahvesi-arka.png"),
    ("espresso-on", r"kahveler\espresso\nue-espresso-on.png"), ("espresso-arka", r"kahveler\espresso\nue-espresso-arka.png"),
    ("filtre-on", r"kahveler\filtre\nue-filtrekahve-on.png"), ("filtre-arka", r"kahveler\filtre\nue-filtrekahve-arka.png"),
    ("dibek-on", r"kahveler\dibek\nue-dibekkahvesi-on.png"), ("dibek-arka", r"kahveler\dibek\nue-dibekkahvesi-arka.png"),
]:
    save_webp(cutout_pouch(os.path.join(NUE, rel)), f"coffees/{cname}.webp", quality=92, max_side=920)

print("=== 5. CRIMSON VINYL RECORD ===")
V = 1100; vc = V / 2.0
yy, xx = np.mgrid[0:V, 0:V].astype(np.float32)
dx, dy = xx - vc, yy - vc
rr = np.sqrt(dx*dx + dy*dy); ang = np.arctan2(dy, dx)
R_OUT, R_LBL, R_HOLE = 528.0, 178.0, 15.0
groove = 0.50*np.sin(rr*1.85) + 0.30*np.sin(rr*3.70+0.8) + 0.20*np.sin(rr*0.65)
tgap = sum(np.exp(-((rr - r0)/3.2)**2) for r0 in (245.0, 325.0, 405.0, 485.0))
sheen = np.clip(np.exp(-((np.sin(ang-0.68))/0.24)**2)*0.72 + np.exp(-((np.sin(ang+0.92))/0.36)**2)*0.28, 0, 1)
rim = np.exp(-((rr - (R_OUT - 6.0))/5.0)**2)*0.55
lum = (0.42 + 0.14*groove*(1-0.6*tgap) + 0.52*sheen + 0.22*rim - 0.18*tgap) * (0.78 + 0.22*np.sin((rr-R_LBL)/(R_OUT-R_LBL)*math.pi))
disc_a = np.clip((R_OUT-rr)*1.4, 0, 1) * np.clip((rr-R_HOLE)*1.5, 0, 1)
vinyl_img = Image.fromarray(np.dstack([
    np.clip(148*lum + 95*sheen, 0, 255),
    np.clip(16*lum + 34*(sheen**1.8), 0, 255),
    np.clip(24*lum + 28*(sheen**1.8), 0, 255),
    disc_a*255.0
]).astype(np.uint8), "RGBA")
vd = ImageDraw.Draw(vinyl_img)
vd.ellipse([vc-R_LBL, vc-R_LBL, vc+R_LBL, vc+R_LBL], fill=(248,241,229,255), outline=(184,146,90,240), width=5)
vd.ellipse([vc-R_LBL+16, vc-R_LBL+16, vc+R_LBL-16, vc+R_LBL-16], outline=(120,44,56,200), width=2)
for deg in range(0, 360, 10):
    a_r = math.radians(deg); r0 = R_LBL-24 if deg%30==0 else R_LBL-19; r1 = R_LBL-11
    vd.line([(vc+math.cos(a_r)*r0, vc+math.sin(a_r)*r0), (vc+math.cos(a_r)*r1, vc+math.sin(a_r)*r1)], fill=(184,146,90,210), width=2 if deg%30==0 else 1)
llogo = logo_bordo.copy(); llogo.thumbnail((190, 95), Image.Resampling.LANCZOS)
vinyl_img.paste(llogo, (int(vc - llogo.width/2), int(vc - 108)), llogo)
vd.ellipse([vc-34, vc-34, vc+34, vc+34], fill=(120,44,56,255), outline=(184,146,90,235), width=3)
va = np.array(vinyl_img); va[:,:,3] = (va[:,:,3]*np.clip((rr-R_HOLE)*1.5, 0, 1)).astype(np.uint8)
save_webp(Image.fromarray(va, "RGBA"), "vinyl/crimson-vinyl.webp", quality=92, max_side=960)

print("=== 6. COLLAGE & GREEK ARCHITECTURAL ELEMENTS ===")
k1 = Image.open(os.path.join(KOLAJ, "985e9b01144adb72d7721099f59f5c53.jpg")).convert("RGB")
w1, h1 = k1.size
sr = np.array(k1.crop((0, int(h1*0.06), int(w1*0.44), int(h1*0.34))), dtype=np.uint8)
shsv = cv2.cvtColor(sr, cv2.COLOR_RGB2HSV)
dist_bg = np.linalg.norm(sr.astype(np.float32) - np.array([177,108,86], dtype=np.float32), axis=2)
sun_fg = ((dist_bg > 38) & (shsv[:,:,2] > 110)).astype(np.uint8)*255
n_s, slbl, sstat, _ = cv2.connectedComponentsWithStats(sun_fg, connectivity=8)
if n_s > 1:
    tl = slbl[sun_fg.shape[0]//2, sun_fg.shape[1]//2] or (1 + np.argmax(sstat[1:, cv2.CC_STAT_AREA]))
    sm = (slbl == tl).astype(np.uint8)*255
    cnts, _ = cv2.findContours(sm, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    fs = np.zeros_like(sm); cv2.drawContours(fs, cnts, -1, 255, cv2.FILLED)
    save_webp(crop_tight(Image.fromarray(np.dstack([sr, np.clip(ndimage.gaussian_filter(fs.astype(np.float32),1.0),0,255).astype(np.uint8)]), "RGBA"), 6), "collage/greek-sun.webp", quality=90, max_side=460)

k2 = Image.open(os.path.join(KOLAJ, "026c744f4caaec1b06229e582c3fe22c.jpg")).convert("RGB")
w2, h2 = k2.size
cr = np.array(k2.crop((0, int(h2*0.56), int(w2*0.50), h2)), dtype=np.uint8)
chsv = cv2.cvtColor(cr, cv2.COLOR_RGB2HSV); cg = cv2.cvtColor(cr, cv2.COLOR_RGB2GRAY)
icf = cv2.dilate(cv2.morphologyEx(((cg>170)&(chsv[:,:,1]<105)).astype(np.uint8)*255, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))), cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
n_c, clbl, cstat, _ = cv2.connectedComponentsWithStats(icf, connectivity=8)
if n_c > 1:
    cm = (clbl == (1 + np.argmax(cstat[1:, cv2.CC_STAT_AREA]))).astype(np.uint8)*255
    cloud_im = crop_tight(Image.fromarray(np.dstack([cr, np.clip(ndimage.gaussian_filter(cm.astype(np.float32),1.4),0,255).astype(np.uint8)]), "RGBA"), 4)
    save_webp(cloud_im, "collage/greek-cloud-left.webp", quality=90, max_side=560)
    save_webp(ImageOps.mirror(cloud_im), "collage/greek-cloud-right.webp", quality=90, max_side=560)

def make_torn_card(img_path, out_rel, max_side=620, tint_warm=0.11):
    im = Image.open(img_path).convert("RGB"); im.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)
    arr = np.clip(np.array(im, dtype=np.float32)*(1-tint_warm) + PARCHMENT*tint_warm, 0, 255).astype(np.uint8)
    h, w = arr.shape[:2]; rng = np.random.default_rng(abs(hash(out_rel))%10000); pad = 12
    te = pad + ndimage.gaussian_filter1d(rng.normal(0, 4.5, w), 5)
    be = h - pad + ndimage.gaussian_filter1d(rng.normal(0, 4.5, w), 5)
    le = pad + ndimage.gaussian_filter1d(rng.normal(0, 4.5, h), 5)
    re = w - pad + ndimage.gaussian_filter1d(rng.normal(0, 4.5, h), 5)
    ym, xm = np.mgrid[0:h, 0:w].astype(np.float32)
    m = np.clip(ndimage.gaussian_filter(((ym>=te[None,:])&(ym<=be[None,:])&(xm>=le[:,None])&(xm<=re[:,None])).astype(np.float32)*255, 0.9), 0, 255).astype(np.uint8)
    save_webp(Image.fromarray(np.dstack([arr, m]), "RGBA"), out_rel, quality=88)

make_torn_card(os.path.join(PIN, "kahvekedi.jpg"), "collage/poster-kahvekedi.webp")
make_torn_card(os.path.join(PIN, "espresssoslogan.jpg"), "collage/poster-espresso.webp")

def build_greek_column(tone="parchment"):
    W, H = 340, 1180
    col = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(col)
    if tone == "parchment":
        cb, ch, cs, ci = (228,215,194,255), (246,238,224,255), (182,162,138,255), (120,44,56,125)
    else:
        cb, ch, cs, ci = (145,58,70,255), (176,82,94,255), (86,24,35,255), (250,246,238,115)
    d.rectangle([38,28,W-38,66], fill=cb, outline=ci, width=2); d.rectangle([52,66,W-52,86], fill=cs, outline=ci, width=2)
    for cx_v in (76, W-76):
        d.ellipse([cx_v-48,76,cx_v+48,172], fill=cb, outline=ci, width=3)
        d.ellipse([cx_v-34,90,cx_v+34,158], fill=ch, outline=ci, width=2)
        d.ellipse([cx_v-18,106,cx_v+18,142], fill=cs, outline=ci, width=2)
        d.ellipse([cx_v-7,117,cx_v+7,131], fill=ci)
    d.rectangle([82,86,W-82,160], fill=cb, outline=ci, width=2)
    for ex in range(96, W-104, 26): d.ellipse([ex,104,ex+18,144], fill=ch, outline=ci, width=2)
    d.rounded_rectangle([72,160,W-72,184], radius=8, fill=ch, outline=ci, width=2)
    d.rectangle([80,184,W-80,200], fill=cs, outline=ci, width=2)
    arr = np.array(col, dtype=np.uint8)
    for y in range(200, 1045):
        t = (y-200)/845.0; hw = 88 + 11*t + 3*math.sin(t*math.pi)
        xl, xr = int(W/2-hw), int(W/2+hw)
        u = (np.arange(xl, xr, dtype=np.float32)-xl)/max(1.0, xr-xl)
        sh = np.clip((0.72+0.28*np.sin(u*math.pi))*(0.78+0.26*np.abs(np.sin(u*7*math.pi))), 0.35, 1.15)
        for ch_i in range(3):
            arr[y, xl:xr, ch_i] = np.clip(cs[ch_i]*(1-sh*0.75) + ch[ch_i]*(sh*0.75), 0, 255).astype(np.uint8)
        arr[y, xl:xr, 3] = 255
    col = Image.fromarray(arr, "RGBA"); d = ImageDraw.Draw(col)
    for fi in range(8):
        u = fi/7.0; d.line([(int(W/2-88+u*176), 208), (int(W/2-99+u*198), 1037)], fill=ci, width=2 if fi in (0,7) else 1)
    d.rounded_rectangle([62,1045,W-62,1076], radius=10, fill=ch, outline=ci, width=2)
    d.rectangle([70,1076,W-70,1098], fill=cs, outline=ci, width=2)
    d.rounded_rectangle([48,1098,W-48,1130], radius=12, fill=cb, outline=ci, width=2)
    d.rectangle([32,1130,W-32,1164], fill=cs, outline=ci, width=2)
    a2 = np.array(col, dtype=np.float32); a2[:,:,:3] = np.clip(a2[:,:,:3] + np.random.default_rng(77).normal(0, 5.5, (H,W,1)), 0, 255)
    return Image.fromarray(a2.astype(np.uint8), "RGBA")

save_webp(build_greek_column("parchment"), "collage/greek-column-cream.webp", quality=90, max_side=980)
save_webp(build_greek_column("bordo"), "collage/greek-column-bordo.webp", quality=90, max_side=980)

sheet = Image.new("RGB", (1200, 620), (120, 44, 56))
bl = Image.open(os.path.join(OUT, "hero/bean-left.webp")).convert("RGBA"); bl.thumbnail((280,360))
br2 = Image.open(os.path.join(OUT, "hero/bean-right.webp")).convert("RGBA"); br2.thumbnail((280,360))
sheet.paste(bl, (35,120), bl); sheet.paste(br2, (95,120), br2)
vn = Image.open(os.path.join(OUT, "vinyl/crimson-vinyl.webp")).convert("RGBA"); vn.thumbnail((360,360))
sheet.paste(vn, (410,120), vn)
pk = Image.open(os.path.join(OUT, "coffees/turk-on.webp")).convert("RGBA"); pk.thumbnail((260,340))
sheet.paste(pk, (860,150), pk)
sn = Image.open(os.path.join(OUT, "mascots/mascot-n-tam-sticker.webp")).convert("RGBA"); sn.thumbnail((150,220))
sheet.paste(sn, (790,90), sn)
se = Image.open(os.path.join(OUT, "mascots/mascot-e-tam-sticker.webp")).convert("RGBA"); se.thumbnail((150,220))
sheet.paste(se, (1010,270), se)
sheet.save(os.path.join(SCRATCH, "verify_hero_vinyl_stickers.jpg"), quality=88)
print("ALL ASSETS BUILT SUCCESSFULLY!")
