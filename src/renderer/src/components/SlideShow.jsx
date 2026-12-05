import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { fileUrl } from '../backend'
import './SlideShow.css'

// Crossfade model: each image is its own absolutely-positioned layer. When the image
// changes, the new layer animates in on top while every layer under it fades out
// with the same duration and easing. The layers blend with plus-lighter, so their
// opacities add up: where they overlap the result is a true crossfade with no dark
// dip halfway, and where the new image doesn't cover the old one (a portrait after a
// landscape) the old one fades away instead of vanishing at the end.
// A change that arrives mid-transition takes a snapshot of what is on screen: each
// layer keeps fading out from its current opacity, frozen where it was, so nothing
// jumps. The animations use the Web Animations API, started in a layout effect
// before the first paint, so the incoming image never shows a frame at full opacity.
// Every effect ends untransformed (no leftover transform or filter on the image).

const MOTION = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
// The incoming image's first frame and easing (it ends at opacity 1, untransformed)
const EFFECTS = {
  fade:          { easing: 'ease', from: {} },
  'slide-up':    { easing: MOTION, from: { transform: 'translateY(60px)' } },
  'slide-down':  { easing: MOTION, from: { transform: 'translateY(-60px)' } },
  'slide-left':  { easing: MOTION, from: { transform: 'translateX(60px)' } },
  'slide-right': { easing: MOTION, from: { transform: 'translateX(-60px)' } },
  'zoom-in':     { easing: 'cubic-bezier(0.16, 1, 0.3, 1)', from: { transform: 'scale(1.12)' } },
  'zoom-out':    { easing: 'cubic-bezier(0.16, 1, 0.3, 1)', from: { transform: 'scale(0.88)' } },
  blur:          { easing: 'ease', from: { filter: 'blur(18px)' }, to: { filter: 'blur(0px)' } },
  rotate:        { easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', from: { transform: 'rotate(8deg) scale(0.9)' } },
  flip:          { easing: MOTION, from: { transform: 'perspective(1000px) rotateY(25deg)' }, to: { transform: 'perspective(1000px) rotateY(0deg)' } },
}
const enterFrames = (fx) => [
  { opacity: 0, ...fx.from },
  { opacity: 1, ...(fx.from.transform ? { transform: 'none' } : {}), ...fx.to },
]
// At most this many images on screen at once (holding an arrow key down)
const MAX_LAYERS = 4

// version changes when the file is overwritten in the editor; the query string
// busts Chromium's image cache so the new pixels show
const imageSrc = (path, version) => `${fileUrl(path)}${version ? `?v=${version}` : ''}`

export default function SlideShow({ image, version, preload, index, total, transition, transitionDuration, isFullscreen, onToggleFullscreen }) {
  // layers: [{ id, src }] — last entry is the foreground (current) image
  const [layers, setLayers] = useState([])
  const layersRef = useRef(layers)
  layersRef.current = layers
  const idRef = useRef(0)
  const layerEls = useRef(new Map()) // layer id → its element
  const pendingRef = useRef(null) // { id, below } — the transition the next commit starts
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [atRealSize, setAtRealSize] = useState(false)
  const slideshowRef = useRef(null)
  const frontImgRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, startY: 0, startOX: 0, startOY: 0 })
  const lastRightClickRef = useRef(0)
  const rightClickTimerRef = useRef(null)
  const currentReady = useRef(Promise.resolve()) // settles once the current image is decoded
  const preloaded = useRef([]) // Image objects for the neighbours

  // Toggle between fit-to-window and native 1:1 pixel size
  function toggleRealSize() {
    const img = frontImgRef.current
    if (!img || !img.naturalWidth || !img.clientWidth) return
    if (atRealSize) {
      setZoom(1)
      setOffset({ x: 0, y: 0 })
      setAtRealSize(false)
    } else {
      const scale = parseFloat((img.naturalWidth / img.clientWidth).toFixed(3))
      setZoom(scale)
      setOffset({ x: 0, y: 0 })
      setAtRealSize(true)
    }
  }

  // Build the layer stack when the image changes. The incoming image is decoded
  // off-screen first so the <img> we mount is already paint-ready — otherwise a
  // large image finishes decoding partway through the fade and pops in instead of
  // fading from its first frame.
  useEffect(() => {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
    setAtRealSize(false)
    dragRef.current.active = false
    setIsDragging(false)

    if (!image) {
      setLayers([])
      return
    }

    const src = imageSrc(image.path, version)
    let cancelled = false

    const show = () => {
      if (cancelled) return
      const prev = layersRef.current
      const top = prev[prev.length - 1]
      if (top && top.src === src) return // same image already shown — nothing to do
      const id = ++idRef.current
      if (transition === 'none') {
        pendingRef.current = null
        setLayers([{ id, src }])
        return
      }
      // What is on screen now: each layer's current opacity, transform and filter
      // (mid-animation values included). Invisible layers are dropped.
      let below = prev.map((l) => {
        const el = layerEls.current.get(l.id)
        const cs = el ? getComputedStyle(el) : null
        return { ...l, opacity: cs ? parseFloat(cs.opacity) : 0, transform: cs?.transform ?? 'none', filter: cs?.filter ?? 'none' }
      }).filter((l) => l.opacity > 0.01)
      const total = below.reduce((s, l) => s + l.opacity, 0)
      if (below.length > MAX_LAYERS - 1) {
        // Keep the most visible ones, in their stacking order
        const keep = new Set([...below].sort((a, b) => b.opacity - a.opacity).slice(0, MAX_LAYERS - 1))
        below = below.filter((l) => keep.has(l))
      }
      // The opacities add up (plus-lighter): keep their sum at what it was, at most 1,
      // so dropping a faint layer doesn't dim the picture and nothing over-brightens
      const kept = below.reduce((s, l) => s + l.opacity, 0)
      const scale = kept > 0 ? Math.min(1, total) / kept : 0
      for (const l of below) l.opacity *= scale
      pendingRef.current = { id, below }
      setLayers([...below.map(({ id, src }) => ({ id, src })), { id, src }])
    }

    // Decode off-screen, then mount. A superseding change cancels this pending show.
    // A neighbour preloaded below is already decoded, so this resolves at once.
    const pre = new Image()
    pre.src = src
    currentReady.current = pre.decode().catch(() => {}).then(show)

    return () => { cancelled = true }
  }, [index, image, version, transition])

  // Decode the images the next arrow key or slideshow step will show, once the
  // current one is up, so they appear without a decoding delay. Holding the Image
  // objects keeps their decoded pixels in Chromium's cache.
  const preloadKey = (preload ?? []).map((p) => imageSrc(p.path, p.version)).join('\n')
  useEffect(() => {
    if (!preloadKey) { preloaded.current = []; return }
    let cancelled = false
    currentReady.current.then(() => {
      if (cancelled) return
      preloaded.current = preloadKey.split('\n').map((src) => {
        const img = new Image()
        img.src = src
        img.decode().catch(() => {})
        return img
      })
    })
    return () => { cancelled = true }
  }, [preloadKey])

  // Start the transition the new layer stack was built for, before it is painted:
  // the layers underneath fade out from where they are, the new one animates in, and
  // once it is in, the layers underneath (by then invisible) are dropped.
  useLayoutEffect(() => {
    const p = pendingRef.current
    const front = layers[layers.length - 1]
    if (!p || !front || front.id !== p.id) return
    pendingRef.current = null
    const fx = EFFECTS[transition] ?? EFFECTS.fade
    const timing = { duration: transitionDuration, easing: fx.easing }
    for (const l of p.below) {
      const el = layerEls.current.get(l.id)
      if (!el) continue
      el.getAnimations().forEach((a) => a.cancel())
      el.style.transform = l.transform === 'none' ? '' : l.transform
      el.style.filter = l.filter === 'none' ? '' : l.filter
      el.animate([{ opacity: l.opacity }, { opacity: 0 }], { ...timing, fill: 'forwards' })
    }
    const el = layerEls.current.get(front.id)
    if (!el) return
    el.animate(enterFrames(fx), { ...timing, fill: 'backwards' }).onfinish = () =>
      setLayers((prev) => (prev.length > 1 && prev[prev.length - 1].id === front.id ? prev.slice(-1) : prev))
  }, [layers])

  // Wheel zoom — passive:false so preventDefault works
  useEffect(() => {
    const el = slideshowRef.current
    if (!el) return
    const handler = (e) => {
      e.preventDefault()
      const step = e.deltaY < 0 ? 0.1 : -0.1
      setAtRealSize(false)
      setZoom(z => Math.min(5, Math.max(0.25, parseFloat((z + step).toFixed(2)))))
    }
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [])

  // Arrow Up/Down — zoom in/out
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setAtRealSize(false)
        setZoom(z => Math.min(5, parseFloat((z + 0.1).toFixed(2))))
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setAtRealSize(false)
        setZoom(z => Math.max(0.25, parseFloat((z - 0.1).toFixed(2))))
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  // Document-level drag tracking
  useEffect(() => {
    function onMouseMove(e) {
      const d = dragRef.current
      if (!d.active) return
      setOffset({ x: d.startOX + (e.clientX - d.startX), y: d.startOY + (e.clientY - d.startY) })
    }
    function onMouseUp() {
      if (!dragRef.current.active) return
      dragRef.current.active = false
      setIsDragging(false)
    }
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  // Show grabbing cursor globally while dragging
  useEffect(() => {
    document.body.style.cursor = isDragging ? 'grabbing' : ''
    document.body.style.userSelect = isDragging ? 'none' : ''
    return () => {
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
  }, [isDragging])

  function handleMouseDown(e) {
    if (e.button !== 0) return
    e.preventDefault()
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, startOX: offset.x, startOY: offset.y }
    setIsDragging(true)
  }

  function handleContextMenu(e) {
    e.preventDefault()
    const now = Date.now()
    if (now - lastRightClickRef.current < 350) {
      // Second right-click within the window → toggle real (1:1) size
      lastRightClickRef.current = 0
      clearTimeout(rightClickTimerRef.current)
      toggleRealSize()
    } else {
      // First right-click → reset zoom/pan, but defer so a second click can cancel it
      lastRightClickRef.current = now
      clearTimeout(rightClickTimerRef.current)
      rightClickTimerRef.current = setTimeout(() => {
        setZoom(1)
        setOffset({ x: 0, y: 0 })
        setAtRealSize(false)
      }, 350)
    }
  }

  const imgStyle = (offset.x || offset.y || zoom !== 1) ? {
    transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
    transition: isDragging ? 'none' : 'transform 0.05s ease-out',
  } : undefined

  return (
    <div
      ref={slideshowRef}
      className={`slideshow${isFullscreen ? ' slideshow-fullscreen' : ''}`}
    >
      {!image ? (
        <div className="slideshow-placeholder">
          <div className="placeholder-icon">🖼</div>
          <div className="placeholder-text">Add folders to start your slideshow</div>
        </div>
      ) : (
        <>
          {layers.map((layer, i) => {
            const isFront = i === layers.length - 1
            return (
              <div
                key={layer.id}
                ref={(el) => { if (el) layerEls.current.set(layer.id, el); else layerEls.current.delete(layer.id) }}
                className="slideshow-layer"
                style={{ zIndex: i, cursor: isFront ? (isDragging ? 'grabbing' : 'grab') : undefined }}
                onMouseDown={isFront ? handleMouseDown : undefined}
                onDoubleClick={isFront ? onToggleFullscreen : undefined}
                onContextMenu={isFront ? handleContextMenu : undefined}
              >
                <img
                  ref={isFront ? frontImgRef : undefined}
                  className="slideshow-img"
                  src={layer.src}
                  alt=""
                  draggable={false}
                  style={isFront ? imgStyle : undefined}
                />
              </div>
            )
          })}
          {total > 0 && (
            <div className="slideshow-counter">
              {index + 1} / {total}
              {zoom !== 1 && <span className="zoom-indicator"> · {Math.round(zoom * 100)}%</span>}
            </div>
          )}
        </>
      )}
    </div>
  )
}
