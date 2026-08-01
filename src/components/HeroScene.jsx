import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroScene() {
  const canvasRef = useRef(null)
  const stageRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      stage.clientWidth / stage.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 6)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(stage.clientWidth, stage.clientHeight)

    const group = new THREE.Group()
    scene.add(group)

    // Wireframe core
    const geo = new THREE.IcosahedronGeometry(1.7, 1)
    const edges = new THREE.EdgesGeometry(geo)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x63e6e2,
      transparent: true,
      opacity: 0.55,
    })
    const wire = new THREE.LineSegments(edges, lineMat)
    group.add(wire)

    // Inner faint solid
    const solidMat = new THREE.MeshBasicMaterial({
      color: 0x0f2a29,
      transparent: true,
      opacity: 0.5,
    })
    const solid = new THREE.Mesh(geo, solidMat)
    solid.scale.setScalar(0.98)
    group.add(solid)

    // Glowing vertex nodes
    const ptsMat = new THREE.PointsMaterial({
      color: 0xffb454,
      size: 0.05,
      transparent: true,
      opacity: 0.9,
    })
    const pts = new THREE.Points(geo, ptsMat)
    group.add(pts)

    // Outer orbit ring
    const ringGeo = new THREE.TorusGeometry(2.6, 0.004, 8, 128)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x63e6e2,
      transparent: true,
      opacity: 0.25,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2.4
    scene.add(ring)

    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', handleMouseMove)

    const handleResize = () => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    const clock = new THREE.Clock()
    let frameId

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      targetX += (mouseX - targetX) * 0.04
      targetY += (mouseY - targetY) * 0.04

      group.rotation.y = t * (reduceMotion ? 0 : 0.18) + targetX * 0.5
      group.rotation.x = t * (reduceMotion ? 0 : 0.09) + targetY * 0.3
      ring.rotation.z = t * (reduceMotion ? 0 : 0.05)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      geo.dispose()
      edges.dispose()
      lineMat.dispose()
      solidMat.dispose()
      ptsMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div className="hero-stage" ref={stageRef}>
      <span className="corner tl"></span>
      <span className="corner tr"></span>
      <span className="corner bl"></span>
      <span className="corner br"></span>
      <canvas id="hero-canvas" ref={canvasRef}></canvas>
      <div className="hud-label hud-1">
        NODE_04
        <br />
        <span>SYS.ACTIVE</span>
      </div>
      <div className="hud-label hud-2">
        X 42.29 · Y 08.11
        <br />
        <span>ORBIT.STABLE</span>
      </div>
      <div className="hud-label hud-3">Δ 0.6s</div>
    </div>
  )
}
