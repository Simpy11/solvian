import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MathUtils, MeshPhysicalMaterial } from 'three'

function CoreAssembly() {
  const assembly = useRef(null)
  const outerRing = useRef(null)
  const reducedMotion = useRef(false)
  const coreMaterial = new MeshPhysicalMaterial({
    color: '#92969a',
    metalness: 0.92,
    roughness: 0.2,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  })
  const ringMaterial = new MeshPhysicalMaterial({
    color: '#d4d5d6',
    metalness: 0.96,
    roughness: 0.16,
    clearcoat: 1,
  })
  const accentMaterial = new MeshPhysicalMaterial({
    color: '#ff5b24',
    emissive: '#aa2508',
    emissiveIntensity: 0.38,
    metalness: 0.72,
    roughness: 0.23,
  })

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { reducedMotion.current = preference.matches }
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  useFrame(({ pointer, invalidate }, delta) => {
    if (!assembly.current || !outerRing.current || reducedMotion.current) return

    const targetY = pointer.x * 0.38
    const targetX = -pointer.y * 0.28
    const targetRing = pointer.x * -0.2

    assembly.current.rotation.y = MathUtils.damp(assembly.current.rotation.y, targetY, 2.2, delta)
    assembly.current.rotation.x = MathUtils.damp(assembly.current.rotation.x, targetX, 2.2, delta)
    outerRing.current.rotation.z = MathUtils.damp(outerRing.current.rotation.z, targetRing, 1.8, delta)

    if (
      Math.abs(assembly.current.rotation.y - targetY) > 0.002 ||
      Math.abs(assembly.current.rotation.x - targetX) > 0.002 ||
      Math.abs(outerRing.current.rotation.z - targetRing) > 0.002
    ) invalidate()
  })

  return (
    <group ref={assembly} rotation={[0.15, -0.28, -0.08]}>
      <mesh material={coreMaterial}>
        <torusKnotGeometry args={[0.79, 0.23, 180, 20, 2, 3]} />
      </mesh>
      <mesh rotation={[Math.PI / 2.45, 0.1, 0.2]} material={ringMaterial}>
        <torusGeometry args={[1.3, 0.035, 12, 120]} />
      </mesh>
      <mesh rotation={[0.16, Math.PI / 2.1, -0.4]} material={ringMaterial}>
        <torusGeometry args={[1.43, 0.018, 8, 120]} />
      </mesh>
      <mesh position={[0.04, 0.02, 0.05]} material={accentMaterial}>
        <icosahedronGeometry args={[0.3, 2]} />
      </mesh>
      <mesh ref={outerRing} rotation={[0.82, 0.2, 0]}>
        <torusGeometry args={[1.76, 0.009, 6, 144]} />
        <meshBasicMaterial color="#aeb3b7" transparent opacity={0.42} />
      </mesh>
    </group>
  )
}

export default function MetallicCore() {
  return (
    <div className="hero-object" role="img" aria-label="Interactive sculptural chrome form with an illuminated orange core">
      <div className="hero-object__aura" />
      <Canvas
        className="hero-object__canvas"
        aria-hidden="true"
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.32} />
        <directionalLight position={[-3.5, 4, 3]} intensity={3.6} color="#fff3e9" />
        <directionalLight position={[3.5, 1.5, -2]} intensity={2.8} color="#93a8c4" />
        <pointLight position={[2.5, -2.4, 2]} intensity={48} distance={6} color="#ff5b24" />
        <pointLight position={[-2, -1.5, -2]} intensity={20} distance={5} color="#d8e0ef" />
        <CoreAssembly />
      </Canvas>
    </div>
  )
}
