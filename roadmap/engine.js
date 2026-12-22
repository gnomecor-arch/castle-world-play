/* The PS1-style toolkit the valley is built with: painted 32 px textures (ported from the game's geo.gd),
   one jittery shader, a mesh batcher, borrowed models and people. No page logic in here. */
window.Psx = (() => {
  const T = THREE;
  // ---------------------------------------------------------------- random numbers that never change between visits
  const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const lerp = (a, b, t) => a + (b - a) * t;
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), u = smooth(0, 1, x - xi), v = smooth(0, 1, y - yi);
    return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
  }
  // ---------------------------------------------------------------- textures
  const paint = {
    stone(x, y, n) { const row = y >> 3, off = row % 2 ? 8 : 0; if (y % 8 === 0 || (x + off) % 16 === 0) return [.36, .34, .31]; const k = .88 + .1 * Math.sin(((x + off) >> 4) * 7 + row * 3); return [.62 * k + n(.05), .6 * k + n(.05), .55 * k + n(.05)]; },
    cobble(x, y, n) { const e = (x + ((y / 6) | 0) * 3) % 7 === 0 || y % 6 === 0, v = (.55 + n(.08)) * (e ? .6 : 1); return [v * .95, v * .93, v * .88]; },
    plank(x, y, n) { let v = .55 + .07 * Math.sin(y * .9 + (x >> 3) * 2) + n(.03); if (x % 8 === 0) v *= .55; if ((y + (x >> 3) * 11) % 29 === 0) v *= .7; return [v * .95, v * .68, v * .42]; },
    bark(x, y, n) { const v = .42 + .12 * Math.sin(x * 1.7 + n(.6)) + n(.05); return [v * .75, v * .58, v * .42]; },
    leaves(x, y, n) { const v = .5 + n(.2); return [v * .6, v * .85, v * .42]; },
    ground(x, y, n) { const v = .9 + n(.11); return [v, v, v]; },
    rock(x, y, n) { let v = .58 + n(.09); if ((x * 3 + y * 5) % 23 === 0) v *= .6; return [v, v * .98, v * .95]; },
    roof(x, y, n) { const row = y >> 2, off = row % 2 ? 3 : 0; let v = .5 + n(.05); if (y % 4 === 3 || (x + off) % 6 === 0) v *= .6; return [v * .8, v * .42, v * .32]; },
    slate(x, y, n) { const row = y >> 2, off = row % 2 ? 3 : 0; let v = .5 + n(.05); if (y % 4 === 3 || (x + off) % 6 === 0) v *= .6; return [v * .55, v * .62, v * .8]; },
    thatch(x, y, n) { let v = .6 + .15 * Math.sin(x * 2.3 + y * .3) + n(.06); if (y % 8 === 7) v *= .7; return [v * .85, v * .72, v * .42]; },
    plaster(x, y, n) { const v = .82 + n(.05); return [v, v * .96, v * .86]; },
    metal(x, y, n) { let v = .5 + n(.05); if ((x % 16 === 2 || x % 16 === 13) && (y % 16 === 2 || y % 16 === 13)) v = .75; return [v, v, v * 1.05]; },
    cloth(x, y, n) { const v = .82 + ((x + y) % 2 ? 0 : .08) + n(.03); return [v, v, v]; },
    wool(x, y, n) { const v = .7 + .16 * Math.sin(x * 1.1 + 2 * Math.sin(y * .7)) + n(.09); return [v, v * .97, v * .9]; },
    water(x, y, n) { const v = .66 + .07 * Math.sin(y * TAU / 8 + 1.2 * Math.sin(x * TAU / 32) + .8 * Math.sin(x * TAU / 16)) * (.5 + .5 * Math.sin(x * TAU / 32 + y * TAU / 32)) + n(.07); return [v * .42, v * .66, v * .78]; },
    ember(x, y, n) { const v = .8 + .13 * Math.sin(x * .8 + 2 * Math.sin(y * .4)) + n(.07); return [v, v * v * .95, v * v * v * .7]; },
    flat(x, y, n) { const v = .95 + n(.04); return [v, v, v]; }
  };
  const texs = {};
  function canvasTex(c) { const t = new T.CanvasTexture(c); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.wrapS = t.wrapT = T.RepeatWrapping; return t; }
  function tex(kind) {
    if (texs[kind]) return texs[kind];
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const g = c.getContext('2d'), im = g.createImageData(32, 32), r = rng(kind.length * 977 + kind.charCodeAt(0) * 31), n = (a) => (r() * 2 - 1) * a;
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const p = paint[kind](x, y, n), i = (y * 32 + x) * 4; for (let k = 0; k < 3; k++) im.data[i + k] = Math.max(0, Math.min(255, p[k] * 255)); im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0);
    return texs[kind] = canvasTex(c);
  }
  // ---------------------------------------------------------------- the one shader
  const FIRES = 12;
  const shared = {
    snap: {value: new T.Vector2(320, 180)}, time: {value: 0}, night: {value: 0}, mist: {value: new T.Vector2(118, 178)},
    sunDir: {value: new T.Vector3(-.55, .62, .56).normalize()}, sunCol: {value: new T.Color()}, skyCol: {value: new T.Color()}, gndCol: {value: new T.Color()}, fogCol: {value: new T.Color()},
    fires: {value: Array.from({length: FIRES}, () => new T.Vector4(0, -999, 0, 1))}
  };
  const VS = `
    #include <common>
    #include <skinning_pars_vertex>
    uniform vec2 snap; uniform vec3 sunDir, sunCol, skyCol, gndCol; uniform float night, time, sway, ghost; uniform vec2 scroll, mist; uniform vec4 fires[${FIRES}];
    varying vec2 vUv; varying vec3 vCol; varying vec3 vLit; varying float vFog; varying float vH;
    void main() {
      vec3 transformed = position; vec3 objectNormal = normal;
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      #include <skinning_vertex>
      mat4 M = modelMatrix;
      vCol = vec3(1.0);
      #ifdef USE_INSTANCING
        M = modelMatrix * instanceMatrix;
      #endif
      #ifdef USE_INSTANCING_COLOR
        vCol *= instanceColor;
      #endif
      #ifdef USE_COLOR
        vCol *= color.rgb;
      #endif
      vec4 w = M * vec4(transformed, 1.0);
      w.x += sway * sin(time * 1.3 + w.x * .3 + w.z * .2) * max(transformed.y, 0.0);
      w.y += ghost * .25 * sin(time * .9 + w.x * .15);
      vec3 n = normalize(mat3(M) * objectNormal);
      vLit = sunCol * max(dot(n, sunDir), 0.0) + mix(gndCol, skyCol, n.y * .5 + .5);
      for (int i = 0; i < ${FIRES}; i++) { vec3 d = fires[i].xyz - w.xyz; float a = max(0.0, 1.0 - length(d) / fires[i].w); vLit += vec3(1.5, .82, .36) * a * a * (.35 + .65 * max(dot(n, normalize(d)), 0.0)) * (.25 + night); }
      vUv = uv + scroll * time;
      vH = w.y;
      vFog = smoothstep(mist.x, mist.y, length(w.xz)) ;
      vec4 clip = projectionMatrix * viewMatrix * w;
      if (clip.w > 0.0) { vec3 q = clip.xyz / clip.w; q.xy = floor(q.xy * snap + .5) / snap; clip.xyz = q * clip.w; }
      gl_Position = clip;
    }`;
  const BAYER = `float bayer(vec2 p) { ivec2 i = ivec2(mod(p, 4.0)); int k = i.x + i.y * 4; float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return (m[k] + .5) / 16.0; }`;
  const FS = `
    uniform sampler2D map; uniform vec3 tint, fogCol; uniform float glow, ghost, night, time, solid;
    varying vec2 vUv; varying vec3 vCol; varying vec3 vLit; varying float vFog; varying float vH;
    ${BAYER}
    void main() {
      vec3 t = texture2D(map, vUv).rgb * tint * vCol;
      vec3 c = t * mix(vLit, vec3(1.0), clamp(glow * (.45 + .55 * night), 0.0, 1.0)) + t * glow * night * .35;
      if (ghost > 0.0) {
        float l = dot(c, vec3(.35, .5, .15));
        c = mix(c, mix(vec3(.34, .24, .62), vec3(.93, .86, 1.0), clamp(l * 1.35, 0.0, 1.0)), .72 * ghost);
        float shimmer = .07 * sin(vH * 1.4 - time * 1.6);
        if (bayer(gl_FragCoord.xy) > solid + shimmer) discard;
      }
      gl_FragColor = vec4(mix(c, fogCol, vFog), 1.0);
    }`;
  const mats = {};
  function mat(kind, o = {}) {
    const key = kind + JSON.stringify({...o, map: 0});
    if (mats[key]) return mats[key];
    const m = new T.ShaderMaterial({vertexShader: VS, fragmentShader: FS, vertexColors: o.vc !== false, side: o.double ? T.DoubleSide : T.FrontSide,
      uniforms: {...shared, map: {value: o.map || tex(kind)}, tint: {value: new T.Color(...(o.tint || [1, 1, 1]))}, glow: {value: o.glow || 0}, ghost: {value: +(o.ghost || 0)}, solid: {value: o.solid || .56}, sway: {value: o.sway || 0}, scroll: {value: new T.Vector2(...(o.scroll || [0, 0]))}}});
    return mats[key] = m;
  }
  // ---------------------------------------------------------------- batcher: many simple shapes, a few meshes
  class Batch {
    constructor(ghost) { this.sets = {}; this.m = new T.Matrix4(); this.stack = []; this.ghost = ghost; }
    at(x, y, z, ry, fn, s = 1, rx = 0, rz = 0) {
      this.stack.push(this.m.clone());
      this.m.multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new T.Vector3(s, s, s)));
      fn(this); this.m = this.stack.pop(); return this;
    }
    set(k) { return this.sets[k] ||= {p: [], n: [], c: [], u: []}; }
    tri(k, pts, col, nrm, uvs, shade) {
      const s = this.set(k), v = pts.map(p => new T.Vector3(...p));
      const fn = nrm ? null : new T.Vector3().subVectors(v[1], v[0]).cross(new T.Vector3().subVectors(v[2], v[0])).normalize();
      const nm = new T.Matrix3().getNormalMatrix(this.m);
      for (let i = 0; i < 3; i++) {
        const n = nrm ? new T.Vector3(...nrm[i]) : fn, a = fn || new T.Vector3(...nrm[0]), P = v[i];
        const ax = Math.abs(a.x), ay = Math.abs(a.y), az = Math.abs(a.z);
        const uv = uvs ? uvs[i] : ay >= ax && ay >= az ? [P.x * .5, P.z * .5] : ax >= az ? [P.z * .5, P.y * .5] : [P.x * .5, P.y * .5];
        const w = P.clone().applyMatrix4(this.m), q = n.clone().applyMatrix3(nm).normalize(), k2 = shade ? shade[i] : 1;
        s.p.push(w.x, w.y, w.z); s.n.push(q.x, q.y, q.z); s.u.push(uv[0], uv[1]); s.c.push(col[0] * k2, col[1] * k2, col[2] * k2);
      }
    }
    quad(k, a, b, c, d, col = W, uv, sh) { this.tri(k, [a, b, c], col, null, uv && [uv[0], uv[1], uv[2]], sh && [sh[0], sh[1], sh[2]]); this.tri(k, [a, c, d], col, null, uv && [uv[0], uv[2], uv[3]], sh && [sh[0], sh[2], sh[3]]); return this; }
    /** x,z centre; y the underside */
    box(k, x, y, z, w, h, d, col = W, foot = .84) {
      const X = x - w / 2, Y = y, Z = z - d / 2, U = x + w / 2, V = y + h, Q = z + d / 2, s = [foot, foot, 1, 1];
      this.quad(k, [X, Y, Q], [U, Y, Q], [U, V, Q], [X, V, Q], col, 0, s); this.quad(k, [U, Y, Z], [X, Y, Z], [X, V, Z], [U, V, Z], col, 0, s);
      this.quad(k, [U, Y, Q], [U, Y, Z], [U, V, Z], [U, V, Q], col, 0, s); this.quad(k, [X, Y, Z], [X, Y, Q], [X, V, Q], [X, V, Z], col, 0, s);
      this.quad(k, [X, V, Q], [U, V, Q], [U, V, Z], [X, V, Z], col); this.quad(k, [X, Y, Z], [U, Y, Z], [U, Y, Q], [X, Y, Q], col, 0, [.6, .6, .6, .6]);
      return this;
    }
    /** gabled roof, ridge along x */
    gable(k, x, y, z, w, h, d, col = W, end) {
      const X = x - w / 2, U = x + w / 2, Z = z - d / 2, Q = z + d / 2, V = y + h, L = Math.hypot(h, d / 2) * .5, t = .22;
      this.quad(k, [X, y, Q], [U, y, Q], [U, V, z], [X, V, z], col, [[X * .5, 0], [U * .5, 0], [U * .5, L], [X * .5, L]]);
      this.quad(k, [U, y, Z], [X, y, Z], [X, V, z], [U, V, z], col, [[U * .5, 0], [X * .5, 0], [X * .5, L], [U * .5, L]]);
      const e = end || k; this.tri(e, [[U, y, Q], [U, y, Z], [U, V, z]], col); this.tri(e, [[X, y, Z], [X, y, Q], [X, V, z]], col);
      this.quad(k, [X, y, Z], [U, y, Z], [U, y, Q], [X, y, Q], [col[0] * .5, col[1] * .5, col[2] * .5]);
      this.box('plank', x, V - t / 2, z, w + .1, t, t, [.6, .55, .5]);
      return this;
    }
    cyl(k, x, y, z, r0, r1, h, n = 8, col = W, o = {}) {
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU + (o.turn || 0), b = (i + 1) / n * TAU + (o.turn || 0), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), sl = (r0 - r1) / h;
        const A = [x + ca * r0, y, z + sa * r0], B = [x + cb * r0, y, z + sb * r0], C = [x + cb * r1, y + h, z + sb * r1], D = [x + ca * r1, y + h, z + sa * r1];
        const na = [ca, sl, sa], nb = [cb, sl, sb], u0 = i / n * r0 * 3.1, u1 = (i + 1) / n * r0 * 3.1, f = o.foot ?? .86;
        this.tri(k, [B, A, D], col, [nb, na, na], [[u1, 0], [u0, 0], [u0, h * .5]], [f, f, 1]); this.tri(k, [B, D, C], col, [nb, na, nb], [[u1, 0], [u0, h * .5], [u1, h * .5]], [f, 1, 1]);
        if (o.inside) { const dk = [col[0] * .45, col[1] * .45, col[2] * .45], q = o.inside; const s = (p, r) => [x + (p[0] - x) * r, p[1], z + (p[2] - z) * r]; this.quad(k, s(A, q), s(B, q), s(C, q), s(D, q), dk); this.quad(k, A, B, s(B, q), s(A, q), col); }
        if (r1 > .02 && !o.open) this.tri(k, [[x, y + h, z], C, D], col);
        if (o.base) this.tri(k, [[x, y, z], A, B], col, null, null, [.6, .6, .6]);
      }
      return this;
    }
    beam(k, a, b, t, col = W, t2) {
      const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length(), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      this.stack.push(this.m.clone()); this.m.multiply(new T.Matrix4().compose(A, q, new T.Vector3(1, 1, 1)));
      this.box(k, 0, 0, 0, t, L, t2 || t, col, 1); this.m = this.stack.pop(); return this;
    }
    /** a round beam from a to b, thick r0 to r1 */
    rod(k, a, b, r0, r1, col = W, n = 7) {
      const A = new T.Vector3(...a), d = new T.Vector3(...b).sub(A), L = d.length(), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      this.stack.push(this.m.clone()); this.m.multiply(new T.Matrix4().compose(A, q, new T.Vector3(1, 1, 1)));
      this.cyl(k, 0, 0, 0, r0, r1, L, n, col, {base: true, foot: 1}); this.m = this.stack.pop(); return this;
    }
    /** lumpy ball: rocks, wool, bushes, creatures */
    blob(k, x, y, z, rx, ry, rz, col = W, o = {}) {
      const nu = o.n || 8, nv = Math.max(4, Math.round(nu * .7)), r = rng(((x * 13.7 + y * 7.1 + z * 3.3) * 100) | 0), P = [], j = o.rough ?? .16;
      for (let v = 0; v <= nv; v++) { const row = [], f = v / nv * Math.PI; const pole = 1 + (r() - .5) * j;
        for (let u = 0; u < nu; u++) { const a = u / nu * TAU + v * .35, q = v === 0 || v === nv ? pole : 1 + (r() - .5) * 2 * j, s = Math.sin(f); row.push([x + Math.cos(a) * s * rx * q, y - Math.cos(f) * ry * q, z + Math.sin(a) * s * rz * q]); } P.push(row); }
      const N = (p) => [(p[0] - x) / rx, (p[1] - y) / ry, (p[2] - z) / rz], S = (p) => .72 + .28 * smooth(-1, .4, (p[1] - y) / ry);
      for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) { const a = P[v][u], b = P[v][(u + 1) % nu], c = P[v + 1][(u + 1) % nu], d = P[v + 1][u];
        for (const t of [[a, c, b], [a, d, c]]) { if (t[0] === t[1]) continue; const uv = t.map(p => [Math.atan2(p[2] - z, p[0] - x) * rx * .5, p[1] * .5]); if (Math.max(...uv.map(q => q[0])) - Math.min(...uv.map(q => q[0])) > rx) for (const q of uv) if (q[0] < 0) q[0] += Math.PI * rx; this.tri(k, t, col, o.flat ? null : t.map(N), uv, t.map(S)); } }
      return this;
    }
    build(parent, opts = {}) {
      const out = [];
      for (const k in this.sets) {
        const s = this.sets[k], g = new T.BufferGeometry(); if (!s.p.length) continue;
        g.setAttribute('position', new T.Float32BufferAttribute(s.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(s.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(s.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(s.c, 3));
        const [kind, glow] = k.split('*'); const m = new T.Mesh(g, typeof opts.mat === 'function' ? opts.mat(k) : mat(kind, {glow: glow ? +glow : 0, ghost: this.ghost, double: opts.double, ...(opts.mat || {})}));
        parent?.add(m); out.push(m);
      }
      return out;
    }
  }
  const W = [1, 1, 1], TAU = Math.PI * 2;
  // ---------------------------------------------------------------- borrowed models
  const glb = {}, pics = {};
  async function loadModels(names) {
    const M = window.VALLEY_MODELS, L = new T.GLTFLoader();
    await Promise.all([...Object.entries(M.tex).map(([k, src]) => new Promise(ok => { const i = new Image(); i.onload = () => { const t = new T.CanvasTexture(i); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.flipY = false; t.wrapS = t.wrapT = T.RepeatWrapping; pics[k] = t; ok(); }; i.onerror = ok; i.src = src; })),
      ...(names || Object.keys(M.glb)).map(k => new Promise((ok, no) => { const b = atob(M.glb[k]), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); L.parse(a.buffer, '', g => { glb[k] = g; ok(); }, no); }))]);
  }
  // the borrowed props come in candy colours; these are the valley's own
  const PAINT = {grass: [.36, .52, .2], leafsFall: [.86, .46, .16], woodBark: [.42, .3, .2], woodInner: [.78, .64, .36], woodDark: [.34, .24, .16], colorRed: [.74, .2, .17], colorYellow: [.93, .74, .25], colorPurple: [.56, .42, .72], stone: [.62, .6, .56], stoneDark: [.48, .46, .43]};
  const srgb = (v) => Math.pow(v, 1 / 2.2);
  function dress(o, ghost, pick) {
    o.traverse(m => { if (!m.isMesh) return; m.frustumCulled = false; const src = m.material, n = src.name || '', p = pick && pick(m, n);
      if (p === false) { m.visible = false; return; }
      const key = {ghost, vc: false, ...(p || {})};
      if (!p) { if (n === 'colormap') { m.material = texMat('colormap', {...key, tint: [.68, .7, .64]}); return; } key.tint = PAINT[n] || [srgb(src.color.r), srgb(src.color.g), srgb(src.color.b)].map(v => Math.min(1.1, v)); }
      m.material = p && p.pic ? texMat(p.pic, {ghost, vc: false, tint: p.tint}) : mat('flat', key); });
    return o;
  }
  const texMats = {};
  function texMat(pic, o) { const key = pic + JSON.stringify(o); return texMats[key] ||= mat('flat', {...o, map: pics[pic], pic}); }
  function prop(name, ghost) { const o = glb[name].scene.clone(true); return dress(o, ghost); }
  /** Posing a skeleton is the dearest thing on the page, so: one skeleton per body, and folk far from the eye move ten times a second, not sixty. */
  const eye = new T.Vector3(), spot = new T.Vector3();
  function rig(g, mx) {
    const list = []; g.traverse(m => { if (!m.isSkinnedMesh) return; const same = list.find(k => k.bones.length === m.skeleton.bones.length && k.bones.every((b, i) => b === m.skeleton.bones[i]) && k.boneInverses.every((b, i) => b.equals(m.skeleton.boneInverses[i]))); if (same) m.skeleton = same; else list.push(m.skeleton); });
    let fresh = true, owed = Math.random() * .1; const all = T.Object3D.prototype.updateMatrixWorld;
    g.updateMatrixWorld = function () { if (fresh) all.call(this, true); };
    for (const k of list) { const up = k.update.bind(k); k.update = () => { if (fresh) up(); }; }
    g.userData.act = (dt) => { owed += dt; if (g.parent && !g.parent.visible) { fresh = false; return; } fresh = owed >= (spot.setFromMatrixPosition(g.matrixWorld).distanceTo(eye) > 75 ? .1 : 0); if (fresh) { mx.update(Math.min(owed, .5)); owed = 0; } };
  }
  /** one of the game's own people */
  function person(o = {}) {
    const g = new T.Group(), s = T.cloneSkinned(glb.person.scene), robe = /robe|habit|dress/.test(o.outfit || ''), keep = o.female ? 'BodyF' : 'BodyM';
    s.traverse(m => { let p = m, tag = ''; while (p && !tag) { if (/^(Body[MF]|Robe)/.test(p.name)) tag = p.name.slice(0, 5); p = p.parent; } if (m.isMesh) m.userData.tag = tag; });
    const skin = o.skin || [.94, .76, .64];
    dress(s, o.ghost, (m, n) => { const t = m.userData.tag; if (t === 'Robe' ? !robe : t !== keep) return false; const head = /^Face/.test(n); if (o.only !== undefined && !(o.only === 'head' && head)) return false; return head ? {pic: o.face || 'face_01', tint: o.faceTint} : /^Hands/.test(n) ? {pic: 'hands', tint: skin} : {pic: 'outfit_' + (o.outfit || 'peasant_tunic'), tint: o.tint || [1.5, 1.45, 1.4]}; });
    g.add(s);
    const bones = {}; s.traverse(b => { if (b.isBone) bones[b.name] = b; });
    for (const [n, c] of [[o.hair, o.hairCol || [.3, .2, .13]], [o.beard, o.hairCol || [.3, .2, .13]], [o.hood && 'hood', o.hood]]) if (n) {
      const h = T.cloneSkinned(glb[n].scene); let mesh; h.traverse(m => { if (m.isSkinnedMesh) mesh = m; });
      const sk = mesh.skeleton.clone(); sk.bones = mesh.skeleton.bones.map(b => bones[b.name] || b); mesh.bind(sk, mesh.bindMatrix); mesh.material = texMat(n === 'hood' ? 'hairtex_cloth' : 'hairtex_strands', {ghost: o.ghost, vc: true, tint: c}); mesh.frustumCulled = false; s.add(mesh);
    }
    const mx = new T.AnimationMixer(s), play = (n) => { const c = glb.person.animations.find(a => a.name === n); const a = mx.clipAction(c); a.time = Math.random() * c.duration; a.play(); return a; };
    play(o.anim || 'Idle_Loop'); g.userData = {mixer: mx, bones, rest: {}}; s.traverse(m => { if (m.isSkinnedMesh) m.skeleton.bones.forEach((b, i) => { g.userData.rest[b.name] ||= m.skeleton.boneInverses[i]; }); });
    g.scale.set(o.wide || 1, o.tall || 1, o.wide || 1); rig(g, mx);
    return g;
  }
  /** Hang a modelled part on a bone. Draw it where it sits on a body standing arms out, hips at 0, soles at -.94, facing +z. */
  function wear(p, bone, draw, ghost) {
    const b = new Batch(ghost), m = new T.Group(); draw(b); b.build(m, {double: true}); m.matrixAutoUpdate = false; m.matrix.copy(p.userData.rest[bone]); p.userData.bones[bone].add(m); return m;
  }
  function beast(name, anim = 'Idle', tint, ghost) {
    const s = T.cloneSkinned(glb[name].scene); dress(s, ghost);
    const mx = new T.AnimationMixer(s), c = glb[name].animations.find(a => a.name === anim), g = new T.Group(); mx.clipAction(c).play(); mx.setTime(Math.random() * 3); g.add(s); g.userData = {mixer: mx}; rig(g, mx); return g;
  }
  return {eye, T, rng, hash, smooth, lerp, noise, tex, mat, shared, Batch, loadModels, prop, person, wear, beast, BAYER, TAU, canvasTex, FIRES};
})();
