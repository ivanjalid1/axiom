import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

export default function Scene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ─── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    mount.appendChild(renderer.domElement)

    // ─── Scene & Camera ────────────────────────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0, 8)

    // ─── Post-processing ───────────────────────────────────────────────────────
    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.4,   // strength
      0.4,   // radius
      0.15   // threshold
    )
    composer.addPass(bloom)
    composer.addPass(new OutputPass())

    // ─── Color constants ───────────────────────────────────────────────────────
    const C_VIOLET      = new THREE.Color(0x8b5cf6)
    const C_VIOLET_GLOW = new THREE.Color(0xa78bfa)
    const C_CYAN        = new THREE.Color(0x06b6d4)
    const C_CYAN_GLOW   = new THREE.Color(0x22d3ee)
    const C_WHITE       = new THREE.Color(0xffffff)

    // ─── Starfield ─────────────────────────────────────────────────────────────
    function createStarTexture() {
      const canvas = document.createElement('canvas')
      canvas.width = 32
      canvas.height = 32
      const ctx = canvas.getContext('2d')
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
      gradient.addColorStop(0, 'rgba(255,255,255,1)')
      gradient.addColorStop(0.4, 'rgba(255,255,255,0.6)')
      gradient.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 32, 32)
      return new THREE.CanvasTexture(canvas)
    }

    const starCount = 5000
    const starGeo   = new THREE.BufferGeometry()
    const starPos   = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3]     = (Math.random() - 0.5) * 200
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 200
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 200
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.18,
      map: createStarTexture(),
      transparent: true,
      alphaTest: 0.01,
      depthWrite: false,
      sizeAttenuation: true,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // ─── Central icosahedron ───────────────────────────────────────────────────
    const icoGeo = new THREE.IcosahedronGeometry(2, 3)

    const solidMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x0d0a2e),
      emissive: new THREE.Color(0x4a0a9e),
      emissiveIntensity: 1.2,
      roughness: 0.1,
      metalness: 0.8,
      transparent: true,
      opacity: 0.9,
    })
    const solidMesh = new THREE.Mesh(icoGeo, solidMat)
    scene.add(solidMesh)

    // Violet wireframe overlay
    const wireVioletGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.05, 1))
    const wireVioletMat = new THREE.LineBasicMaterial({
      color: C_VIOLET_GLOW,
      transparent: true,
      opacity: 0.8,
    })
    const violetWire = new THREE.LineSegments(wireVioletGeo, wireVioletMat)
    scene.add(violetWire)

    // Cyan wireframe (slightly larger, counter-rotation)
    const wireCyanGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.1, 2))
    const wireCyanMat = new THREE.LineBasicMaterial({
      color: C_CYAN_GLOW,
      transparent: true,
      opacity: 0.35,
    })
    const cyanWire = new THREE.LineSegments(wireCyanGeo, wireCyanMat)
    scene.add(cyanWire)

    // Inner pulsing sphere
    const sphereGeo = new THREE.SphereGeometry(1.2, 32, 32)
    const sphereMat = new THREE.MeshBasicMaterial({
      color: C_VIOLET,
      transparent: true,
      opacity: 0.18,
    })
    const innerSphere = new THREE.Mesh(sphereGeo, sphereMat)
    scene.add(innerSphere)

    // ─── Lights ────────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x0a0a2e, 2))

    const pointViolet = new THREE.PointLight(C_VIOLET_GLOW, 4, 20)
    pointViolet.position.set(-5, 5, 5)
    scene.add(pointViolet)

    const pointCyan = new THREE.PointLight(C_CYAN_GLOW, 4, 20)
    pointCyan.position.set(5, -5, -5)
    scene.add(pointCyan)

    const pointCenter = new THREE.PointLight(C_VIOLET, 2, 15)
    pointCenter.position.set(0, 0, 3)
    scene.add(pointCenter)

    // Extra glow lights for bloom
    const glowLights = [
      { color: 0x8b5cf6, intensity: 10, distance: 25, pos: [-8,  6,  4] },
      { color: 0x22d3ee, intensity: 12, distance: 30, pos: [ 8, -4, -6] },
      { color: 0x8b5cf6, intensity: 8,  distance: 20, pos: [ 0,  8, -8] },
      { color: 0x22d3ee, intensity: 9,  distance: 22, pos: [-6, -7,  2] },
    ]
    glowLights.forEach(({ color, intensity, distance, pos }) => {
      const l = new THREE.PointLight(color, intensity, distance)
      l.position.set(...pos)
      scene.add(l)
    })

    // ─── Floating polygons ─────────────────────────────────────────────────────
    const polyColors = [0x8b5cf6, 0x22d3ee, 0xa78bfa]
    const polyGeoFactories = [
      () => new THREE.IcosahedronGeometry(1, 0),
      () => new THREE.OctahedronGeometry(1),
      () => new THREE.TetrahedronGeometry(1),
      () => new THREE.DodecahedronGeometry(1),
    ]

    const floatingPolys = []
    for (let i = 0; i < 90; i++) {
      const geoFn = polyGeoFactories[Math.floor(Math.random() * polyGeoFactories.length)]
      const scale = Math.random() * 0.55 + 0.08
      const geo   = geoFn()
      const mat   = new THREE.MeshBasicMaterial({
        color: polyColors[Math.floor(Math.random() * polyColors.length)],
        wireframe: true,
        transparent: true,
        opacity: 0.5,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 60 - 10
      )
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0)
      mesh.scale.setScalar(scale)
      scene.add(mesh)
      floatingPolys.push({
        mesh,
        baseY:       mesh.position.y,
        rotSpeedX:   (Math.random() - 0.5) * 0.006,
        rotSpeedY:   (Math.random() - 0.5) * 0.01,
        floatSpeed:  Math.random() * 0.4 + 0.15,
        floatOffset: Math.random() * Math.PI * 2,
      })
    }

    // ─── Orbiting satellites ───────────────────────────────────────────────────
    const satGeos = [
      new THREE.OctahedronGeometry(0.22),
      new THREE.TetrahedronGeometry(0.22),
      new THREE.IcosahedronGeometry(0.18, 0),
      new THREE.BoxGeometry(0.28, 0.28, 0.28),
      new THREE.TorusGeometry(0.18, 0.06, 6, 8),
    ]
    const satColors  = [C_VIOLET_GLOW, C_CYAN_GLOW, C_VIOLET_GLOW, C_CYAN_GLOW, C_VIOLET_GLOW]
    const satRadii   = [3.5, 4.2, 3.8, 4.6, 3.2]
    const satSpeeds  = [0.6, 0.45, 0.8, 0.35, 0.55]
    const satOffsets = [0, Math.PI * 0.4, Math.PI * 0.8, Math.PI * 1.2, Math.PI * 1.6]
    const satTilts   = [0.3, 0.6, 0.15, 0.45, 0.7]
    const satellites = []

    satGeos.forEach((geo, i) => {
      const wGeo = new THREE.WireframeGeometry(geo)
      const mat  = new THREE.LineBasicMaterial({
        color: satColors[i],
        transparent: true,
        opacity: 0.9,
      })
      const sat = new THREE.LineSegments(wGeo, mat)
      scene.add(sat)
      satellites.push({
        mesh:   sat,
        radius: satRadii[i],
        speed:  satSpeeds[i],
        offset: satOffsets[i],
        tilt:   satTilts[i],
      })
    })

    // ─── Torus rings ───────────────────────────────────────────────────────────
    const torusGeo1 = new THREE.TorusGeometry(4.5, 0.012, 2, 100)
    const torusMat1 = new THREE.MeshBasicMaterial({
      color: C_CYAN_GLOW,
      transparent: true,
      opacity: 0.4,
    })
    const outerTorus1 = new THREE.Mesh(torusGeo1, torusMat1)
    outerTorus1.rotation.x = Math.PI * 0.1
    scene.add(outerTorus1)

    const torusGeo2 = new THREE.TorusGeometry(5.8, 0.008, 2, 140)
    const torusMat2 = new THREE.MeshBasicMaterial({
      color: C_VIOLET,
      transparent: true,
      opacity: 0.3,
    })
    const outerTorus2 = new THREE.Mesh(torusGeo2, torusMat2)
    outerTorus2.rotation.x = -Math.PI * 0.15
    outerTorus2.rotation.z =  Math.PI * 0.05
    scene.add(outerTorus2)

    const torusGeo3 = new THREE.TorusGeometry(3.2, 0.015, 2, 80)
    const torusMat3 = new THREE.MeshBasicMaterial({
      color: C_VIOLET_GLOW,
      transparent: true,
      opacity: 0.35,
    })
    const outerTorus3 = new THREE.Mesh(torusGeo3, torusMat3)
    scene.add(outerTorus3)

    // ─── Mouse parallax state ──────────────────────────────────────────────────
    let mouseX    = 0
    let mouseY    = 0
    let camTargetX = 0
    let camTargetY = 0

    const onMouseMove = (e) => {
      mouseX =  (e.clientX / window.innerWidth  - 0.5) * 3.0
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 3.0
    }
    window.addEventListener('mousemove', onMouseMove)

    // ─── Scroll state ──────────────────────────────────────────────────────────
    let camZTarget = 8

    const onScroll = () => {
      const heroHeight = 800
      const progress   = Math.min(window.scrollY / heroHeight, 1)
      camZTarget = 8 + progress * 12
    }
    window.addEventListener('scroll', onScroll)

    // ─── Resize handler ────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      composer.setSize(window.innerWidth, window.innerHeight)
      bloom.resolution.set(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // ─── Animation loop ────────────────────────────────────────────────────────
    const clock = new THREE.Clock()
    let animId

    function animate() {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Starfield slow rotation
      stars.rotation.y = t * 0.015
      stars.rotation.x = t * 0.008

      // Central icosahedron
      solidMesh.rotation.y =  t * 0.12
      solidMesh.rotation.x =  t * 0.07
      violetWire.rotation.y =  t * 0.12
      violetWire.rotation.x =  t * 0.07
      // violetWire also counter-drifts slightly
      violetWire.rotation.x -= 0.0008
      violetWire.rotation.y += 0.0012

      // Cyan wire counter-rotation
      cyanWire.rotation.y = -t * 0.09
      cyanWire.rotation.x = -t * 0.05

      // Inner sphere pulsing
      innerSphere.material.opacity = 0.18 + Math.sin(t * 1.8) * 0.06
      innerSphere.scale.setScalar(1 + Math.sin(t * 1.8) * 0.04)

      // Floating polygons
      floatingPolys.forEach(p => {
        p.mesh.rotation.x += p.rotSpeedX
        p.mesh.rotation.y += p.rotSpeedY
        p.mesh.position.y = p.baseY + Math.sin(t * p.floatSpeed + p.floatOffset) * 0.4
      })

      // Orbiting satellites
      satellites.forEach(s => {
        const angle = t * s.speed + s.offset
        s.mesh.position.x =  Math.cos(angle) * s.radius
        s.mesh.position.y =  Math.sin(angle * 0.7 + s.tilt) * s.radius * 0.35
        s.mesh.position.z =  Math.sin(angle) * s.radius * 0.6
        s.mesh.rotation.x =  t * 1.1
        s.mesh.rotation.y =  t * 0.9
      })

      // Torus rings rotation
      outerTorus1.rotation.y  +=  0.002
      outerTorus2.rotation.x  -= -0.001
      outerTorus2.rotation.z   = -t * 0.035
      outerTorus2.rotation.y  +=  0.0015
      outerTorus3.rotation.z  +=  0.0015

      // Violet point light pulse
      pointViolet.intensity = 4 + Math.sin(t * 2.2) * 0.8

      // Camera parallax (lerp toward mouse target)
      camTargetX += (mouseX - camTargetX) * 0.04
      camTargetY += (mouseY - camTargetY) * 0.04
      camera.position.x = camTargetX
      camera.position.y = camTargetY

      // Camera Z (scroll lerp)
      camera.position.z += (camZTarget - camera.position.z) * 0.06

      camera.lookAt(0, 0, 0)

      composer.render()
    }

    animate()

    // ─── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      composer.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
