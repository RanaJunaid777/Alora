"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import confetti from "canvas-confetti"

export interface LuxuryGiftBox3DProps {
  boxColor?: string
  ribbonColor?: string
  engravedText?: string
  isOpen?: boolean
  interactive?: boolean
  autoRotate?: boolean
  className?: string
  height?: number | string
  onToggleOpen?: (isOpen: boolean) => void
}

export function LuxuryGiftBox3D({
  boxColor = "#1a382b", // Royal Emerald default
  ribbonColor = "#e5b849", // Gold Satin default
  engravedText = "ALORA LUXURY",
  isOpen = false,
  interactive = true,
  autoRotate = true,
  className = "w-full h-[400px]",
  onToggleOpen,
}: LuxuryGiftBox3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isDraggingRef = useRef(false)
  const previousMousePositionRef = useRef({ x: 0, y: 0 })
  const rotationVelocityRef = useRef({ x: 0, y: 0.005 })
  const targetOpenProgressRef = useRef(isOpen ? 1 : 0)
  const currentOpenProgressRef = useRef(isOpen ? 1 : 0)

  const [isLidOpen, setIsLidOpen] = useState(isOpen)

  // Update target progress when prop changes
  useEffect(() => {
    targetOpenProgressRef.current = isOpen ? 1 : 0
    setIsLidOpen(isOpen)
  }, [isOpen])

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    let width = container.clientWidth || 400
    let height = container.clientHeight || 400

    // Scene & Camera
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 3.5, 7.5)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)

    // Lighting setup for luxury product photography
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.2)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.5)
    keyLight.position.set(6, 10, 8)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 1024
    keyLight.shadow.mapSize.height = 1024
    keyLight.shadow.bias = -0.001
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xd4af37, 1.5)
    fillLight.position.set(-6, 5, -5)
    scene.add(fillLight)

    const rimLight = new THREE.PointLight(0xffe29a, 2, 20)
    rimLight.position.set(0, 6, -6)
    scene.add(rimLight)

    // Root Group for rotation
    const boxRootGroup = new THREE.Group()
    boxRootGroup.position.y = -0.3
    scene.add(boxRootGroup)

    // Dynamic Engraved Texture Generator
    const createEngravedTexture = (text: string, ribbonCol: string) => {
      const canvas = document.createElement("canvas")
      canvas.width = 1024
      canvas.height = 1024
      const ctx = canvas.getContext("2d")
      if (!ctx) return null

      // Clear transparent
      ctx.clearRect(0, 0, 1024, 1024)

      // Gold border filigree
      ctx.strokeStyle = ribbonCol
      ctx.lineWidth = 12
      ctx.strokeRect(60, 60, 904, 904)

      ctx.lineWidth = 4
      ctx.strokeRect(80, 80, 864, 864)

      // Corner flourishes
      ctx.fillStyle = ribbonCol
      const corners = [
        [100, 100],
        [924, 100],
        [100, 924],
        [924, 924],
      ]
      corners.forEach(([cx, cy]) => {
        ctx.beginPath()
        ctx.arc(cx, cy, 14, 0, Math.PI * 2)
        ctx.fill()
      })

      // Main Text
      ctx.font = "bold 56px 'Playfair Display', serif, Georgia"
      ctx.fillStyle = ribbonCol
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      // Add embossed gold shadow
      ctx.shadowColor = "rgba(0,0,0,0.5)"
      ctx.shadowBlur = 10
      ctx.shadowOffsetX = 2
      ctx.shadowOffsetY = 4

      const displayLines = text.toUpperCase().split("\n")
      if (displayLines.length === 1) {
        ctx.fillText(displayLines[0], 512, 512)
      } else {
        displayLines.forEach((line, i) => {
          ctx.fillText(line, 512, 470 + i * 70)
        })
      }

      // Small subtitle
      ctx.font = "500 24px 'Inter', sans-serif"
      ctx.fillText("✦  ALORA  •  LUXURY GIFTING  ✦", 512, 600)

      const texture = new THREE.CanvasTexture(canvas)
      texture.needsUpdate = true
      return texture
    }

    // Materials
    const boxMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(boxColor),
      roughness: 0.35,
      metalness: 0.15,
    })

    const ribbonMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(ribbonColor),
      roughness: 0.2,
      metalness: 0.65,
    })

    const goldAccentMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(ribbonColor),
      roughness: 0.15,
      metalness: 0.9,
    })

    // Inner Velvet Cushion Material
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.8,
      metalness: 0.05,
    })

    // 1. Box Bottom Base (Width: 3.2, Height: 2.2, Depth: 3.2)
    const boxBaseGeo = new THREE.BoxGeometry(3.2, 2.2, 3.2)
    const boxBase = new THREE.Mesh(boxBaseGeo, boxMaterial)
    boxBase.castShadow = true
    boxBase.receiveShadow = true
    boxRootGroup.add(boxBase)

    // Inner Cushion Base
    const cushionGeo = new THREE.BoxGeometry(2.9, 0.5, 2.9)
    const cushion = new THREE.Mesh(cushionGeo, innerMaterial)
    cushion.position.y = 0.75
    boxBase.add(cushion)

    // Gift items inside (Luxury Perfume / Jewelry box placeholder)
    const giftItemGroup = new THREE.Group()
    giftItemGroup.position.y = 1.05

    // Golden item flask/bottle
    const bottleGeo = new THREE.CylinderGeometry(0.35, 0.45, 1.1, 32)
    const bottleMat = new THREE.MeshPhysicalMaterial({
      color: 0xffd97d,
      roughness: 0.1,
      metalness: 0.8,
      transmission: 0.3,
      thickness: 0.5,
    })
    const bottle = new THREE.Mesh(bottleGeo, bottleMat)
    bottle.position.set(-0.6, 0.2, 0)
    giftItemGroup.add(bottle)

    // Gold Cap
    const capGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.35, 32)
    const cap = new THREE.Mesh(capGeo, goldAccentMaterial)
    cap.position.set(-0.6, 0.9, 0)
    giftItemGroup.add(cap)

    // Scented Candle Tin / Jar
    const jarGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.7, 32)
    const jarMat = new THREE.MeshStandardMaterial({
      color: 0xe6b447,
      roughness: 0.2,
      metalness: 0.85,
    })
    const jar = new THREE.Mesh(jarGeo, jarMat)
    jar.position.set(0.65, 0.1, 0.3)
    giftItemGroup.add(jar)

    // Mini greeting card inside
    const cardGeo = new THREE.BoxGeometry(1.0, 0.02, 0.7)
    const cardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
    const card = new THREE.Mesh(cardGeo, cardMat)
    card.position.set(0.1, 0.05, -0.7)
    card.rotation.y = 0.2
    giftItemGroup.add(card)

    boxRootGroup.add(giftItemGroup)

    // Base Ribbons (Cross)
    const baseRibbonVGeo = new THREE.BoxGeometry(0.42, 2.22, 3.22)
    const baseRibbonV = new THREE.Mesh(baseRibbonVGeo, ribbonMaterial)
    boxBase.add(baseRibbonV)

    const baseRibbonHGeo = new THREE.BoxGeometry(3.22, 2.22, 0.42)
    const baseRibbonH = new THREE.Mesh(baseRibbonHGeo, ribbonMaterial)
    boxBase.add(baseRibbonH)

    // 2. Lid Pivot & Mesh Group
    // Pivot at the top-back edge of the box base (z = -1.6, y = 1.1)
    const lidPivot = new THREE.Group()
    lidPivot.position.set(0, 1.1, -1.6)
    boxRootGroup.add(lidPivot)

    const lidGroup = new THREE.Group()
    lidGroup.position.set(0, 0.25, 1.6)
    lidPivot.add(lidGroup)

    // Lid Geometry (Slightly larger than base: 3.35 x 0.5 x 3.35)
    const lidGeo = new THREE.BoxGeometry(3.35, 0.5, 3.35)

    // Create multi-material for top texture engraving
    const lidTexture = createEngravedTexture(engravedText, ribbonColor)
    const topMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(boxColor),
      roughness: 0.35,
      metalness: 0.15,
      map: lidTexture,
    })

    const lidMaterials = [
      boxMaterial, // right
      boxMaterial, // left
      topMaterial, // top (with engraved gold texture)
      boxMaterial, // bottom
      boxMaterial, // front
      boxMaterial, // back
    ]

    const lidMesh = new THREE.Mesh(lidGeo, lidMaterials)
    lidMesh.castShadow = true
    lidMesh.receiveShadow = true
    lidGroup.add(lidMesh)

    // Lid Ribbons (Cross)
    const lidRibbonVGeo = new THREE.BoxGeometry(0.44, 0.52, 3.37)
    const lidRibbonV = new THREE.Mesh(lidRibbonVGeo, ribbonMaterial)
    lidGroup.add(lidRibbonV)

    const lidRibbonHGeo = new THREE.BoxGeometry(3.37, 0.52, 0.44)
    const lidRibbonH = new THREE.Mesh(lidRibbonHGeo, ribbonMaterial)
    lidGroup.add(lidRibbonH)

    // 3D Sculpted Ribbon Bow on Top
    const bowGroup = new THREE.Group()
    bowGroup.position.set(0, 0.3, 0)
    lidGroup.add(bowGroup)

    // Center Bow Knot
    const knotGeo = new THREE.SphereGeometry(0.24, 16, 16)
    const knot = new THREE.Mesh(knotGeo, goldAccentMaterial)
    knot.scale.set(1, 0.7, 1)
    bowGroup.add(knot)

    // Bow Loops (Left & Right Toruses)
    const loopGeo = new THREE.TorusGeometry(0.42, 0.11, 16, 32, Math.PI * 1.5)
    const loopLeft = new THREE.Mesh(loopGeo, ribbonMaterial)
    loopLeft.rotation.set(Math.PI / 2, 0.4, 0.6)
    loopLeft.position.set(-0.35, 0.15, 0)
    bowGroup.add(loopLeft)

    const loopRight = new THREE.Mesh(loopGeo, ribbonMaterial)
    loopRight.rotation.set(Math.PI / 2, -0.4, -0.6)
    loopRight.position.set(0.35, 0.15, 0)
    bowGroup.add(loopRight)

    // Ribbon Tails
    const tailGeo = new THREE.BoxGeometry(0.28, 0.04, 0.9)
    const tail1 = new THREE.Mesh(tailGeo, ribbonMaterial)
    tail1.rotation.set(0.4, 0.3, -0.2)
    tail1.position.set(-0.3, 0.05, 0.45)
    bowGroup.add(tail1)

    const tail2 = new THREE.Mesh(tailGeo, ribbonMaterial)
    tail2.rotation.set(0.4, -0.3, 0.2)
    tail2.position.set(0.3, 0.05, 0.45)
    bowGroup.add(tail2)

    // Floor Shadow Disc
    const shadowGeo = new THREE.PlaneGeometry(6, 6)
    const shadowCanvas = document.createElement("canvas")
    shadowCanvas.width = 128
    shadowCanvas.height = 128
    const sCtx = shadowCanvas.getContext("2d")
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 0, 64, 64, 64)
      grad.addColorStop(0, "rgba(0, 0, 0, 0.4)")
      grad.addColorStop(0.5, "rgba(0, 0, 0, 0.15)")
      grad.addColorStop(1, "rgba(0, 0, 0, 0)")
      sCtx.fillStyle = grad
      sCtx.fillRect(0, 0, 128, 128)
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas)
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    })
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat)
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -1.45
    scene.add(shadowPlane)

    // Interaction Handlers (Orbit Drag)
    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return
      isDraggingRef.current = true
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY }
      container.style.cursor = "grabbing"
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return

      const deltaX = e.clientX - previousMousePositionRef.current.x
      const deltaY = e.clientY - previousMousePositionRef.current.y

      rotationVelocityRef.current = {
        x: deltaY * 0.005,
        y: deltaX * 0.005,
      }

      boxRootGroup.rotation.y += deltaX * 0.01
      boxRootGroup.rotation.x += deltaY * 0.01
      // Limit X tilt
      boxRootGroup.rotation.x = Math.max(-0.6, Math.min(0.6, boxRootGroup.rotation.x))

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = () => {
      isDraggingRef.current = false
      if (container) {
        container.style.cursor = "grab"
      }
    }

    container.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)

    // Resize Handler
    const handleResize = () => {
      if (!container) return
      width = container.clientWidth || 400
      height = container.clientHeight || 400
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    // Render & Animation Loop
    let animationId: number
    let clock = new THREE.Clock()

    const animate = () => {
      animationId = requestAnimationFrame(animate)

      const delta = clock.getDelta()
      const elapsed = clock.getElapsedTime()

      // Inertia & Damping
      if (!isDraggingRef.current) {
        if (autoRotate) {
          boxRootGroup.rotation.y += 0.006
        } else {
          boxRootGroup.rotation.y += rotationVelocityRef.current.y
          boxRootGroup.rotation.x += rotationVelocityRef.current.x
          rotationVelocityRef.current.x *= 0.92
          rotationVelocityRef.current.y *= 0.92
        }

        // Gentle floating bounce
        boxRootGroup.position.y = -0.3 + Math.sin(elapsed * 2) * 0.05
      }

      // Smooth Lid Opening Interpolation
      const targetProgress = targetOpenProgressRef.current
      currentOpenProgressRef.current += (targetProgress - currentOpenProgressRef.current) * 0.08

      const p = currentOpenProgressRef.current

      // Rotate lid backward on pivot
      lidPivot.rotation.x = -p * 1.65
      // Slight vertical rise
      lidPivot.position.y = 1.1 + p * 0.4

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      resizeObserver.disconnect()
      container.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
      boxBaseGeo.dispose()
      lidGeo.dispose()
      boxMaterial.dispose()
      ribbonMaterial.dispose()
      goldAccentMaterial.dispose()
      if (lidTexture) lidTexture.dispose()
    }
  }, [boxColor, ribbonColor, engravedText, interactive, autoRotate])

  const toggleLid = () => {
    const nextState = !isLidOpen
    setIsLidOpen(nextState)
    targetOpenProgressRef.current = nextState ? 1 : 0

    if (nextState) {
      // Golden Confetti burst!
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#d4af37", "#f3e5ab", "#ffffff", "#e6b447", "#855C08"],
        disableForReducedMotion: true,
      })
    }

    if (onToggleOpen) {
      onToggleOpen(nextState)
    }
  }

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none flex items-center justify-center"
      />

      {/* Floating 3D Interaction Toolbar */}
      {interactive && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 shadow-xl">
          <button
            onClick={toggleLid}
            className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 shadow-md transition-transform active:scale-95 flex items-center gap-1.5"
          >
            <span>{isLidOpen ? "Close 3D Lid" : "Open 3D Lid"}</span>
          </button>
          <span className="text-[11px] text-amber-200/80 hidden sm:inline">
            Drag to Rotate 360°
          </span>
        </div>
      )}
    </div>
  )
}
