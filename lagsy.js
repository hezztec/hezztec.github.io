/* Живая Лагси на сайте.

   Ролик mp4 хранит её в двух половинах: слева цвет на чёрном, справа силуэт белым. Здесь они
   складываются в прозрачную картинку, поэтому она стоит на любом фоне и на айфоне тоже.
   Ролик не пошёл (экономия заряда, старый браузер) — на месте остаётся обычная картинка.

   const girl = createLagsy(canvas, { onLive, onLost });
   girl.loop('video/idle.mp4');                    // покой по кругу
   girl.play('video/wave.mp4').then(...)            // один раз, потом назад к покою */
window.createLagsy = (canvas, { onLive, onLost } = {}) => {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const VERTEX = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FRAGMENT = `precision mediump float;varying vec2 v;uniform sampler2D now,was;uniform float k;
    vec4 cut(sampler2D t){vec2 q=vec2(clamp(v.x,.002,.998)*.5,v.y);float a=clamp((texture2D(t,q+vec2(.5,0.)).r-.04)/.92,0.,1.);return vec4(min(texture2D(t,q).rgb,vec3(a)),a);}
    void main(){gl_FragColor=k<1.?mix(cut(was),cut(now),k):cut(now);}`;
  let at = {}, textures = [];
  function build() {
    const program = gl.createProgram();
    for (const [kind, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    at = Object.fromEntries(['now', 'was', 'k'].map(n => [n, gl.getUniformLocation(program, n)]));
    textures = [0, 1].map(() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [name, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return t; });
    return true;
  }
  if (!build()) return null;

  const FADE = 180, shelf = new Map();
  let now = null, next = null, home = '', swapped = -1e9, shown = false, seen = true, handle = 0, last = -1, finish = null, nudged = 0;

  function take(url) {
    if (shelf.has(url)) return shelf.get(url);
    const video = document.createElement('video');
    Object.assign(video, { muted: true, playsInline: true, preload: 'auto', src: url });
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    video.style.cssText = 'position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none;left:0;top:0';
    canvas.after(video);                                    // Safari не крутит ролик, которого нет на странице
    shelf.set(url, video);
    return video;
  }
  function start(url, loop) {
    const video = take(url);
    video.loop = loop; next = video;
    if (video.currentTime > 0) video.currentTime = 0;
    wake();
    return video.play().catch(error => { if (next === video) next = null; throw error; });
  }
  function draw(time) {
    handle = 0;
    // Меняем ролик, только когда у нового есть кадр: до этого живёт старый.
    if (next && next.readyState >= 2 && !next.seeking) {
      textures.reverse(); swapped = shown ? time : -1e9; if (now && now !== next) { now.pause(); if (now.loop) now.currentTime = 0; } now = next; next = null; last = -1;
    }
    if (now && now.readyState >= 2 && now.currentTime !== last) {
      last = now.currentTime;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, textures[0]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, now);
    }
    if (now && now.paused && !now.ended && !next && time - nudged > 700) { nudged = time; now.play().catch(() => {}); }   // браузер сам остановил
    if (now) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, textures[0]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, textures[1]);
      gl.uniform1i(at.now, 0); gl.uniform1i(at.was, 1); gl.uniform1f(at.k, Math.min(1, (time - swapped) / FADE));
      gl.viewport(0, 0, canvas.width, canvas.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!shown && last >= 0) { shown = true; onLive?.(); }
      if (finish && now.ended) { const done = finish; finish = null; done(true); }
    }
    if (seen) wake();
  }
  function wake() { if (!handle && seen) handle = requestAnimationFrame(draw); }

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); seen = false; onLost?.(); });
  // За краем экрана не тратим заряд.
  const watch = new IntersectionObserver(([one]) => {
    seen = one.isIntersecting;
    if (seen) { (next || now)?.play().catch(() => {}); wake(); } else { now?.pause(); }
  }, { rootMargin: '80px' });
  watch.observe(canvas);

  return {
    prepare: take,
    loop(url) { home = url; return start(url, true); },
    async play(url) {
      finish?.(false);
      await start(url, false);
      const whole = await new Promise(done => { finish = done; });
      if (whole && home) await start(home, true).catch(() => {});      // не дали — замрёт в спокойной позе
      return whole;
    },
  };
};
