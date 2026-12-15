import React, { useEffect, useMemo, useRef, useState } from 'react'

/*
 * CritterTrail — a strip between sections where little original pixel
 * creatures wander along a neon "ground" line.
 *   • they walk, stop to idle, turn around, and emote
 *   • move the cursor close and they scamper away (once, then they get used to you)
 *   • click / tap one and it hops and says something
 *   • ~1 in 12 spawns as a rare "shiny" colour variant
 * The animation loop only runs while the strip is on screen and is skipped
 * entirely for prefers-reduced-motion.
 */

const PX = 4 // screen pixels per sprite pixel

// Sprites face RIGHT. '.' = transparent; other chars index the palette.
const SPECIES = {
  bytepup: {
    name: 'Bytepup',
    speed: 34,
    stepPx: 7,
    body: [
      '........kk...kk.',
      '.......kbak.kabk',
      '.......kaaakaaak',
      'kk.....kaaaaaaak',
      'kak...kaaewaaewk',
      '.kak..kaaeeaaeek',
      '..kakkkacaaaacak',
      '...kaaaakaaaaak.',
      '...kaaaaakkkkk..',
      '...kbaaaaaaaak..',
      '...kbbaaaaaabk..',
      '....kkkkkkkkk...',
    ],
    legs: [
      ['...kak.....kak..', '...kk......kk...'],
      ['.....kakkak.....', '.....kk..kk.....'],
    ],
    palette: { k: '#0c2f3d', a: '#5ee7f0', b: '#2aa7b8', w: '#ffffff', e: '#04121c', c: '#ff5fa2' },
    shiny:   { a: '#ffd166', b: '#d9a12a' },
    glow: '#00f5ff',
  },
  glitchling: {
    name: 'Glitchling',
    speed: 24,
    stepPx: 5,
    body: [
      '........k.......',
      '.......kck......',
      '......kkkkk.....',
      '....kkaaaakk....',
      '...kaaaaaaaak...',
      '..kaaaaaaaaaak..',
      '..kaaaaaewaewk..',
      '.kbaaaaaeeaeek..',
      '.kbaaaaaaaaacak.',
      '.kbbaaaaaaaaak..',
      '.kbbbaaaaaaabk..',
      '..kbbbbbbbbbk...',
      '...kkkkkkkkk....',
    ],
    legs: [
      ['....kak..kak....', '...kk.....kk....'],
      ['.....kakkak.....', '.....kk..kk.....'],
    ],
    palette: { k: '#3a0d24', a: '#ff4f9a', b: '#c2306f', w: '#ffffff', e: '#1a0510', c: '#ffd166' },
    shiny:   { a: '#5ee7f0', b: '#2aa7b8' },
    glow: '#ff006e',
  },
  pixwing: {
    name: 'Pixwing',
    speed: 40,
    stepPx: 6,
    body: [
      '........kk......',
      '.......kak......',
      '.....kkkakk.....',
      '....kaaaaaak....',
      '...kaaaaaewak...',
      '...kaaaaaeeakkk.',
      '..kbaaaaaaaakook',
      '..kbbaaaaaaakkk.',
      '..kbbbaaaaaak...',
      '...kbbbaaaak....',
      '....kkkkkkk.....',
    ],
    legs: [
      ['.....o...o......', '....oo..oo......'],
      ['......o.o.......', '......ooo.......'],
    ],
    palette: { k: '#3d2c05', a: '#ffe14d', b: '#e0a92a', w: '#ffffff', e: '#1a1405', o: '#ff8a3d' },
    shiny:   { a: '#9cff7a', b: '#4fcf3a' },
    glow: '#ffe600',
  },
  voltmoth: {
    name: 'Voltmoth',
    speed: 30,
    flies: true,
    // symmetric flyer: each row is mirrored; two wing frames
    halves: [
      [
        'kk......',
        'kak.....',
        'kaak..k.',
        'kaaak.k.',
        'kaaaakkk',
        '.kaaakaa',
        '..kkkaew',
        '....kaaa',
        '....kbaa',
        '.....kbb',
        '......kk',
      ],
      [
        '........',
        '......k.',
        '......k.',
        '.....kkk',
        '..kkkkaa',
        '.kaaakaa',
        'kaaaakew',
        'kaaakaaa',
        'kaak.kba',
        'kk...kbb',
        '......kk',
      ],
    ],
    palette: { k: '#2a1146', a: '#c084ff', b: '#8a4fd6', w: '#ffffff', e: '#12061f' },
    shiny:   { a: '#ff8a3d', b: '#d45f1f' },
    glow: '#bf5fff',
  },
}

const QUIPS = [
  'git push!', '200 OK', 'LGTM ✓', 'npm i snacks', 'works on my machine',
  'docker up -d', 'brb, compiling', '♥', 'terraform apply?', 'no bugs here',
  'hire this dev!', 'sudo pet me',
]
const IDLE_EMOTES = ['♪', '?', '…', 'zz', '♥']

const rand = (a, b) => a + Math.random() * (b - a)
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function framesFor(sp) {
  if (sp.halves) return sp.halves.map(rows => rows.map(r => r + [...r].reverse().join('')))
  return sp.legs.map(l => [...sp.body, ...l])
}

// Merge horizontal runs into single rects to keep the SVG small.
function SpriteFrame({ rows, palette, className }) {
  const rects = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      if (ch === '.') { x++; continue }
      let end = x
      while (end + 1 < row.length && row[end + 1] === ch) end++
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={end - x + 1} height={1} fill={palette[ch]} />)
      x = end + 1
    }
  })
  return <g className={className}>{rects}</g>
}

function Critter({ type, nodeRef, bubbleRef, onPoke }) {
  const sp = SPECIES[type]
  const [shiny] = useState(() => Math.random() < 1 / 12)
  const palette = useMemo(() => ({ ...sp.palette, ...(shiny ? sp.shiny : {}) }), [sp, shiny])
  const frames = useMemo(() => framesFor(sp), [sp])
  const h = Math.max(...frames.map(f => f.length))
  const w = frames[0][0].length

  return (
    <div
      ref={nodeRef}
      className="critter"
      data-frame="0"
      data-dir="1"
      onClick={onPoke}
      title={`${shiny ? 'Shiny ' : ''}${sp.name}`}
      style={{ width: w * PX, '--glow': sp.glow }}
    >
      <div ref={bubbleRef} className="critter-bubble" />
      <div className="critter-sprite">
        <svg
          width={w * PX}
          height={h * PX}
          viewBox={`0 0 ${w} ${h}`}
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {frames.map((rows, i) => (
            <SpriteFrame key={i} rows={rows} palette={palette} className={`f${i}`} />
          ))}
        </svg>
        {shiny && <span className="critter-sparkle">✦</span>}
      </div>
      {!sp.flies && <div className="critter-shadow" />}
    </div>
  )
}

export default function CritterTrail({ critters = ['bytepup'], label }) {
  const trailRef   = useRef(null)
  const nodeRefs   = useRef([])
  const bubbleRefs = useRef([])
  const stateRef   = useRef([])
  const mouseRef   = useRef(null)

  const say = (i, text, secs = 1.6) => {
    const b = bubbleRefs.current[i]
    const s = stateRef.current[i]
    if (!b || !s) return
    b.textContent = text
    b.classList.add('show')
    s.bubbleT = secs
  }

  const poke = (i) => {
    const s = stateRef.current[i]
    if (!s) return
    s.hopT = 0
    s.mode = 'idle'
    s.modeT = 1.4
    say(i, pick(QUIPS), 2)
  }

  useEffect(() => {
    const el = trailRef.current
    if (!el) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let W = el.clientWidth

    // Spread critters across the strip; re-run once layout gives us a real width.
    let seeded = false
    const seed = () => {
      if (W < 100) return
      seeded = true
      stateRef.current.forEach((s, i) => {
        s.x = Math.max(0, Math.min(W - s.sw, (W * (i + 1)) / (critters.length + 1) + rand(-60, 60)))
      })
    }

    stateRef.current = critters.map((type) => {
      const sp = SPECIES[type]
      const sw = framesFor(sp)[0][0].length * PX
      return {
        sp, sw,
        x: 0,
        dir: Math.random() < 0.5 ? 1 : -1,
        speed: sp.speed * rand(0.85, 1.15),
        mode: 'walk',
        modeT: rand(1.5, 5),
        dist: 0,
        t: rand(0, 10),
        hopT: -1,
        bubbleT: 0,
        fleeCooldown: 0,
      }
    })

    const render = () => {
      stateRef.current.forEach((s, i) => {
        const node = nodeRefs.current[i]
        if (!node) return
        let y = 0
        let frame = 0
        if (s.sp.flies) {
          y = -16 + Math.sin(s.t * 2.6) * 4
          frame = Math.floor(s.t * 7) % 2
        } else if (s.mode !== 'idle') {
          frame = Math.floor(s.dist / s.sp.stepPx) % 2
          y = frame ? -1 : 0
        }
        if (s.hopT >= 0) y -= Math.sin(Math.PI * s.hopT) * 16
        node.style.transform = `translate3d(${s.x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
        if (node.dataset.frame !== String(frame)) node.dataset.frame = frame
        if (node.dataset.dir !== String(s.dir)) node.dataset.dir = s.dir
      })
    }

    seed()

    if (reduce) {
      render()
      const ro = new ResizeObserver(() => { W = el.clientWidth; if (!seeded) { seed(); render() } })
      ro.observe(el)
      return () => ro.disconnect()
    }

    let raf = 0
    let last = performance.now()
    let running = false

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const mx = mouseRef.current

      stateRef.current.forEach((s, i) => {
        s.t += dt
        s.fleeCooldown = Math.max(0, s.fleeCooldown - dt)

        // get spooked by a nearby cursor (then calm down for a while)
        if (mx != null && s.mode !== 'flee' && s.fleeCooldown === 0 && s.hopT < 0) {
          const d = s.x + s.sw / 2 - mx
          if (Math.abs(d) < 56) {
            s.mode = 'flee'
            s.modeT = 0.8
            s.dir = d >= 0 ? 1 : -1
            s.fleeCooldown = 4
            say(i, '!', 0.9)
          }
        }

        if (s.mode === 'walk' || s.mode === 'flee') {
          const v = s.speed * (s.mode === 'flee' ? 3.2 : 1)
          s.x += v * dt * s.dir
          s.dist += v * dt
          if (s.x < 0)        { s.x = 0;        s.dir = 1 }
          if (s.x > W - s.sw) { s.x = W - s.sw; s.dir = -1 }
          s.modeT -= dt
          if (s.modeT <= 0) {
            if (s.mode === 'flee') { s.mode = 'walk'; s.modeT = rand(2, 4) }
            else {
              s.mode = 'idle'
              s.modeT = rand(0.9, 2.4)
              if (Math.random() < 0.3) say(i, pick(IDLE_EMOTES), 1.2)
            }
          }
        } else {
          s.modeT -= dt
          if (s.modeT <= 0) {
            s.mode = 'walk'
            s.modeT = rand(2.5, 6)
            if (Math.random() < 0.4) s.dir *= -1
          }
        }

        if (s.hopT >= 0) {
          s.hopT += dt / 0.45
          if (s.hopT >= 1) s.hopT = -1
        }

        if (s.bubbleT > 0) {
          s.bubbleT -= dt
          if (s.bubbleT <= 0) bubbleRefs.current[i]?.classList.remove('show')
        }
      })

      render()
      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      if (running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { rootMargin: '80px' })
    io.observe(el)
    const ro = new ResizeObserver(() => {
      W = el.clientWidth
      if (!seeded) seed()
      stateRef.current.forEach(s => { s.x = Math.min(s.x, Math.max(0, W - s.sw)) })
    })
    ro.observe(el)
    render()

    return () => { stop(); io.disconnect(); ro.disconnect() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [critters.join('|')])

  const onMove = (e) => {
    const r = trailRef.current.getBoundingClientRect()
    mouseRef.current = e.clientX - r.left
  }

  const names = [...new Set(critters.map(c => SPECIES[c].name.toLowerCase()))].join(' + ')

  return (
    <div className="critter-trail-wrap px-6" aria-hidden="true">
      <div
        ref={trailRef}
        className="critter-trail max-w-6xl mx-auto"
        onMouseMove={onMove}
        onMouseLeave={() => { mouseRef.current = null }}
      >
        <span className="critter-label">{label ?? `// wild ${names} spotted`}</span>
        <span className="critter-hint">click to pet · get close to spook</span>

        <div className="critter-ground">
          {[4, 13, 22, 37, 49, 58, 71, 83, 94].map((p, i) => (
            <svg key={p} className="critter-tuft" style={{ left: `${p}%` }} width="9" height="6" viewBox="0 0 3 2" shapeRendering="crispEdges">
              {i % 2
                ? <><rect x="0" y="1" width="1" height="1" /><rect x="1" y="0" width="1" height="2" /><rect x="2" y="1" width="1" height="1" /></>
                : <><rect x="0" y="0" width="1" height="2" /><rect x="2" y="1" width="1" height="1" /></>}
            </svg>
          ))}
        </div>

        {critters.map((type, i) => (
          <Critter
            key={`${type}-${i}`}
            type={type}
            nodeRef={el => { nodeRefs.current[i] = el }}
            bubbleRef={el => { bubbleRefs.current[i] = el }}
            onPoke={() => poke(i)}
          />
        ))}
      </div>
    </div>
  )
}
