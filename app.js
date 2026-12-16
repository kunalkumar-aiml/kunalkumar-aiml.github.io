// Resume buttons appear only when the PDF exists
document.querySelectorAll('a.r').forEach(a => fetch(a.getAttribute('href'), {method: 'HEAD'}).then(r => a.hidden = !r.ok).catch(() => {}));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!still && matchMedia('(pointer: fine)').matches) document.querySelectorAll('.tilt').forEach(el => {
  el.onpointermove = e => { const r = el.getBoundingClientRect(), k = el.classList.contains('p') ? 4 : 10;
    el.style.setProperty('--y', ((e.clientX - r.left) / r.width - .5) * k + 'deg');
    el.style.setProperty('--x', (.5 - (e.clientY - r.top) / r.height) * k + 'deg'); };
  el.onpointerleave = () => { el.style.setProperty('--x', '0deg'); el.style.setProperty('--y', '0deg'); };
});
// WebGL hero: wireframe solids and particles; the page works without it
try {
  const c = document.getElementById('gl'), R = new THREE.WebGLRenderer({canvas: c, alpha: true, antialias: true});
  R.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 12;
  const solids = [[new THREE.IcosahedronGeometry(3.6, 1), 0x3b82f6, 4, 0], [new THREE.BoxGeometry(1.4, 1.4, 1.4), 0x22d3ee, -6, 3], [new THREE.OctahedronGeometry(1), 0x8b5cf6, -1, -3.5]]
    .map(([g, color, x, y]) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color, wireframe: true, transparent: true, opacity: .25})); m.position.set(x, y, -2); S.add(m); return m; });
  const pts = new Float32Array((innerWidth < 800 ? 250 : 700) * 3).map(() => (Math.random() - .5) * 24);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const dots = new THREE.Points(g, new THREE.PointsMaterial({color: 0x7dd3fc, size: .04})); S.add(dots);
  let seen = true; new IntersectionObserver(([e]) => seen = e.isIntersecting).observe(c);
  const draw = t => {
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.floor(w * R.getPixelRatio())) { R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (seen) { solids.forEach((m, i) => m.rotation.set(t / 9000 * (i + 1), t / 7000, 0)); dots.rotation.y = t / 40000; R.render(S, cam); }
    if (!still) requestAnimationFrame(draw);
  };
  draw(0);
} catch (e) {}
