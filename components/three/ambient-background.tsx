"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

const GIFT_BOX_IMAGES = [
  "/gift-box-1.png",
  "/gift-box-2.png",
  "/gift-box-3.png",
  "/gift-box-4.png",
]

export function AmbientBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Check WebGL availability
    try {
      const testCanvas = document.createElement("canvas")
      const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl")
      if (!gl) return
    } catch {
      return
    }

    const container = containerRef.current
    let width = window.innerWidth
    let height = window.innerHeight

    // Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.z = 50

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    container.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5)
    scene.add(ambientLight)

    // Load Gift Box Textures
    const textureLoader = new THREE.TextureLoader()
    const giftTextures = GIFT_BOX_IMAGES.map((src) => textureLoader.load(src))

    // Floating Gift Boxes (Only Gift Boxes - No Grids)
    const giftBoxes: THREE.Mesh[] = []
    const boxMaterials: THREE.MeshBasicMaterial[] = []
    const boxGeometries: THREE.PlaneGeometry[] = []

    const numBoxes = 18
    for (let i = 0; i < numBoxes; i++) {
      const textureIdx = i % giftTextures.length
      const texture = giftTextures[textureIdx]

      const size = Math.random() * 3.5 + 4.2 // 4.2 to 7.7 in size
      const geo = new THREE.PlaneGeometry(size, size)
      boxGeometries.push(geo)

      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
      boxMaterials.push(mat)

      const mesh = new THREE.Mesh(geo, mat)

      // Distribute in 3D volume
      const baseX = (Math.random() - 0.5) * 115
      const baseY = (Math.random() - 0.5) * 55 - 2
      const baseZ = (Math.random() - 0.5) * 35 - 5

      mesh.position.set(baseX, baseY, baseZ)

      mesh.userData = {
        baseX,
        baseY,
        baseZ,
        floatSpeed: Math.random() * 1.0 + 0.5,
        swaySpeed: Math.random() * 0.7 + 0.4,
        yOffset: Math.random() * Math.PI * 2,
        xOffset: Math.random() * Math.PI * 2,
        rotSpeedZ: (Math.random() - 0.5) * 0.006,
        parallaxFactor: (baseZ + 30) / 60 * 0.35 + 0.15,
      }

      scene.add(mesh)
      giftBoxes.push(mesh)
    }

    // Mouse Interaction
    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 10
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 10
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })

    // Resize Handler
    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    // Animation Loop
    let animationId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animationId = requestAnimationFrame(animate)

      const time = clock.getElapsedTime()

      // Smooth mouse follow for camera
      mouseX += (targetMouseX - mouseX) * 0.03
      mouseY += (targetMouseY - mouseY) * 0.03
      camera.position.x = mouseX
      camera.position.y = -mouseY
      camera.lookAt(scene.position)

      // Animate floating gift boxes
      giftBoxes.forEach((box) => {
        const ud = box.userData
        // Gentle bobbing and sway
        box.position.y = ud.baseY + Math.sin(time * ud.floatSpeed + ud.yOffset) * 2.5
        box.position.x = ud.baseX + Math.cos(time * ud.swaySpeed + ud.xOffset) * 1.4 + mouseX * ud.parallaxFactor

        // Gentle rocking / tilting
        box.rotation.z = Math.sin(time * 0.7 + ud.yOffset) * 0.1
        box.rotation.y = Math.sin(time * 0.4 + ud.xOffset) * 0.15
      })

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
      boxGeometries.forEach((g) => g.dispose())
      boxMaterials.forEach((m) => m.dispose())
      giftTextures.forEach((t) => t.dispose())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
      style={{ opacity: 0.95 }}
    />
  )
}
