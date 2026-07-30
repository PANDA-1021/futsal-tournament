'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const RED = new THREE.Color('#ff2d2d')
const GOLD = new THREE.Color('#f5a623')
const WHITE = new THREE.Color('#f5f4f0')

function usePrefersReducedMotion() {
  return useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])
}

/* Floating futsal ball: core sphere + icosahedron seam lines */
function Ball({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const shadow = useRef<THREE.Mesh>(null)

  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.755, 1)),
    [],
  )

  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    if (reduced) {
      g.position.set(1, 0.2, 0)
      return
    }
    const t = performance.now() * 0.001
    g.position.x = 1
    g.position.y = 0.2 + Math.sin(t * 0.7) * 0.12
    g.rotation.y += delta * 0.18
    g.rotation.z += delta * 0.06

    if (shadow.current) {
      const s = 1 - (g.position.y + 0.2) * 0.15
      shadow.current.scale.set(s, s, s)
      const mat = shadow.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.4 - (g.position.y + 0.2) * 0.05
    }
  })

  return (
    <>
      <group ref={group} position={[1, 0.2, 0]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.75, 64, 64]} />
          <meshStandardMaterial
            color="#f0ede8"
            roughness={0.22}
            metalness={0.1}
            envMapIntensity={1.2}
          />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#0a0a0a" transparent opacity={0.5} />
        </lineSegments>
      </group>

      {/* soft contact shadow */}
      <mesh
        ref={shadow}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[1, -1.75, 0]}
      >
        <circleGeometry args={[0.6, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.4} depthWrite={false} />
      </mesh>
    </>
  )
}

/* Reflective court floor with futsal line markings */
function Court() {
  const lines = useMemo(() => {
    const defs: { x: number; z: number; w: number; l: number; a: number }[] = []
    const add = (x1: number, z1: number, x2: number, z2: number, w: number) => {
      const l = Math.hypot(x2 - x1, z2 - z1)
      defs.push({
        x: (x1 + x2) / 2,
        z: (z1 + z2) / 2,
        w,
        l,
        a: -Math.atan2(z2 - z1, x2 - x1),
      })
    }
    add(-8, 0, 8, 0, 0.04)
    add(-8, -5, 8, -5, 0.02)
    add(-8, 5, 8, 5, 0.02)
    add(-8, -5, -8, 5, 0.02)
    add(8, -5, 8, 5, 0.02)
    return defs
  }, [])

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0d0c0b" roughness={0.12} metalness={0.35} />
      </mesh>

      {lines.map((ln, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, ln.a]}
          position={[ln.x, -1.79, ln.z]}
        >
          <planeGeometry args={[ln.l, ln.w]} />
          <meshBasicMaterial color="#26211a" transparent opacity={0.7} />
        </mesh>
      ))}

      {/* center circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.789, 0]}>
        <ringGeometry args={[1.4, 1.43, 64]} />
        <meshBasicMaterial color="#26211a" transparent opacity={0.7} />
      </mesh>
    </group>
  )
}

/* Drifting dust / spark particles in red, gold and white */
function Particles({ count = 380 }: { count?: number }) {
  const points = useRef<THREE.Points>(null)

  const { positions, colors, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const velocities: { x: number; y: number; z: number }[] = []

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 18
      positions[i3 + 1] = (Math.random() - 0.5) * 10 + 1
      positions[i3 + 2] = (Math.random() - 0.5) * 14 - 2

      velocities.push({
        x: (Math.random() - 0.5) * 0.003,
        y: Math.random() * 0.002 + 0.0005,
        z: (Math.random() - 0.5) * 0.002,
      })

      const t = Math.random()
      let col: THREE.Color
      if (t < 0.5) col = RED.clone().lerp(WHITE, Math.random() * 0.35)
      else if (t < 0.82) col = GOLD.clone().lerp(WHITE, Math.random() * 0.4)
      else col = WHITE.clone()

      colors[i3] = col.r
      colors[i3 + 1] = col.g
      colors[i3 + 2] = col.b
    }
    return { positions, colors, velocities }
  }, [count])

  useFrame((_, delta) => {
    const p = points.current
    if (!p) return
    const arr = p.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3] += velocities[i].x
      arr[i3 + 1] += velocities[i].y
      arr[i3 + 2] += velocities[i].z
      if (arr[i3 + 1] > 6) arr[i3 + 1] = -4
      if (Math.abs(arr[i3]) > 9) velocities[i].x *= -1
      if (Math.abs(arr[i3 + 2]) > 7) velocities[i].z *= -1
    }
    p.geometry.attributes.position.needsUpdate = true
    p.rotation.y += delta * 0.008
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

/* Cinematic camera drift + mouse parallax */
function Rig({ reduced }: { reduced: boolean }) {
  const mouse = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const { camera, gl } = useThree()

  useMemo(() => {
    if (reduced || typeof window === 'undefined') return
    const el = gl.domElement
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      target.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2
      target.current.y = -((e.clientY - r.top) / r.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [gl, reduced])

  useFrame(() => {
    const t = performance.now() * 0.001
    if (reduced) {
      camera.position.set(0, 1.2, 6)
      camera.lookAt(0, 0.1, 0)
      return
    }
    mouse.current.x += (target.current.x - mouse.current.x) * 0.04
    mouse.current.y += (target.current.y - mouse.current.y) * 0.04
    camera.position.x = Math.sin(t * 0.12) * 0.3 + mouse.current.x * 0.35
    camera.position.y = 1.2 + Math.sin(t * 0.17) * 0.1 + mouse.current.y * 0.18
    camera.position.z = 6 + Math.sin(t * 0.09) * 0.15
    camera.lookAt(0, 0.1, 0)
  })

  return null
}

function Lights({ reduced }: { reduced: boolean }) {
  const key = useRef<THREE.SpotLight>(null)
  const rimRed = useRef<THREE.PointLight>(null)
  const rimGold = useRef<THREE.PointLight>(null)

  useFrame(() => {
    if (reduced) return
    const t = performance.now() * 0.001
    if (key.current) key.current.intensity = 3.2 + Math.sin(t * 1.1) * 0.25
    if (rimRed.current) rimRed.current.intensity = 2.6 + Math.sin(t * 0.9 + 1) * 0.5
    if (rimGold.current) rimGold.current.intensity = 1.8 + Math.sin(t * 0.7 + 2) * 0.35
  })

  return (
    <>
      <hemisphereLight args={['#1a0d0d', '#000000', 0.35]} />
      <spotLight
        ref={key}
        position={[2, 7, 3]}
        angle={Math.PI / 7}
        penumbra={0.35}
        intensity={3.2}
        distance={20}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.001}
        color="#ffffff"
      />
      <pointLight ref={rimRed} position={[-3.5, 2.5, -2]} intensity={2.6} distance={12} color="#ff2d2d" />
      <pointLight ref={rimGold} position={[3.5, 1.5, -3]} intensity={1.8} distance={11} color="#f5a623" />
      <pointLight position={[0, -1.5, 2]} intensity={0.6} distance={6} color="#f5a623" />
    </>
  )
}

export function HeroScene() {
  const reduced = usePrefersReducedMotion()

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.85,
      }}
      camera={{ fov: 45, position: [0, 1.2, 6], near: 0.1, far: 100 }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.FogExp2('#0a0a0a', 0.05)
        scene.background = new THREE.Color('#060606')
      }}
    >
      <Lights reduced={reduced} />
      <Court />
      <Ball reduced={reduced} />
      {!reduced && <Particles />}
      <Rig reduced={reduced} />
    </Canvas>
  )
}
