import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Pearl({ position, scale = 0.06 }: { position: [number, number, number]; scale?: number }) {
  return <mesh position={position} scale={scale}><sphereGeometry args={[1, 20, 20]} /><meshStandardMaterial color="#fff8ec" metalness={0.24} roughness={0.22} /></mesh>
}

function CakeTier({ y, radius, height, color, beads = 12 }: { y: number; radius: number; height: number; color: string; beads?: number }) {
  const beadPositions = useMemo(() => Array.from({ length: beads }, (_, i) => {
    const angle = (i / beads) * Math.PI * 2
    return [Math.sin(angle) * (radius + 0.005), y - height * 0.36, Math.cos(angle) * (radius + 0.005)] as [number, number, number]
  }), [beads, height, radius, y])
  return <group>
    <mesh position={[0, y, 0]} castShadow receiveShadow><cylinderGeometry args={[radius, radius * 1.015, height, 64, 1, false]} /><meshStandardMaterial color={color} roughness={0.38} /></mesh>
    <mesh position={[0, y + height * .37, 0]}><cylinderGeometry args={[radius * 1.015, radius * 1.015, height * .26, 64]} /><meshStandardMaterial color={color} roughness={0.33} /></mesh>
    {beadPositions.map((position, i) => <Pearl key={i} position={position} scale={radius > .8 ? .043 : .03} />)}
  </group>
}

function Strawberry({ position, scale = 1, color = '#bc3858' }: { position: [number, number, number]; scale?: number; color?: string }) {
  return <group position={position} scale={scale} rotation={[0, .25, Math.PI]}>
    <mesh castShadow><sphereGeometry args={[.17, 24, 20]} /><meshStandardMaterial color={color} roughness={.28} /></mesh>
    <mesh position={[0, .17, 0]}><coneGeometry args={[.16, .2, 8]} /><meshStandardMaterial color={color} roughness={.3} /></mesh>
    {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[Math.cos(i * 1.26) * .09, .25, Math.sin(i * 1.26) * .09]} rotation={[0, i * 1.26, .8]}><coneGeometry args={[.055, .17, 5]} /><meshStandardMaterial color="#71835a" roughness={.6} /></mesh>)}
    {[-.06, 0, .06].map((x, i) => <mesh key={i} position={[x, -.02, .15]} scale={[.015, .022, .009]}><sphereGeometry args={[1, 8, 8]} /><meshStandardMaterial color="#f3cba2" /></mesh>)}
  </group>
}

function Flower({ position, tint = '#f2c9d6', size = .2 }: { position: [number, number, number]; tint?: string; size?: number }) {
  return <group position={position}>
    {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[Math.cos(i * Math.PI / 3) * size * .6, Math.sin(i * Math.PI / 3) * size * .6, 0]} scale={[size * .55, size * .8, size * .27]} rotation={[0, 0, i * Math.PI / 3]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color={tint} roughness={.55} /></mesh>)}
    <mesh position={[0, 0, .04]} scale={size * .32}><sphereGeometry args={[1, 16, 16]} /><meshStandardMaterial color="#d9ad69" metalness={.25} roughness={.32} /></mesh>
  </group>
}

function HeroCake({ storyRef }: { storyRef: React.RefObject<HTMLDivElement | null> }) {
  const cake = useRef<THREE.Group>(null)
  const scene = useRef<THREE.Group>(null)
  const { camera } = useThree()
  const lowerTier = useRef<THREE.Group>(null)
  const middleTier = useRef<THREE.Group>(null)
  const upperTier = useRef<THREE.Group>(null)
  useEffect(() => {
    if (!storyRef.current || !cake.current || !scene.current || !middleTier.current || !upperTier.current) return
    const middle = middleTier.current
    const upper = upperTier.current
    const ctx = gsap.context(() => {
      const root = scene.current!
      const cakeGroup = cake.current!
      const cam = camera as THREE.PerspectiveCamera
      gsap.timeline({ scrollTrigger: { trigger: storyRef.current, start: 'top top', end: 'bottom bottom', scrub: 1.1 } })
        .to(cakeGroup.rotation, { y: Math.PI * 2, x: .08, ease: 'none' }, 0)
        .to(cakeGroup.position, { y: .3, ease: 'none' }, 0)
        .to(cam.position, { z: 4.15, y: .1, ease: 'none' }, 0)
        .to(root.position, { x: -.42, ease: 'none' }, .22)
        .to(root.rotation, { z: -.055, ease: 'none' }, .22)
        .to(middle.position, { y: .56, ease: 'none' }, .35)
        .to(upper.position, { y: .82, ease: 'none' }, .4)
        .to(cakeGroup.scale, { x: .8, y: .8, z: .8, ease: 'none' }, .5)
        .to(cakeGroup.position, { y: -.45, ease: 'none' }, .58)
        .to(middle.position, { y: .34, ease: 'none' }, .65)
        .to(upper.position, { y: .99, ease: 'none' }, .68)
        .to(root.position, { x: 0, ease: 'none' }, .77)
    }, storyRef)
    return () => ctx.revert()
  }, [storyRef])
  return <group ref={scene}>
    <ambientLight intensity={1.3} />
    <directionalLight position={[3, 5, 5]} intensity={2.1} castShadow />
    <pointLight position={[-3, 1, -2]} color="#c8a1d4" intensity={7} distance={10} />
    <group ref={cake} position={[0, -.05, 0]}>
      <group ref={lowerTier} position={[0, -.35, 0]}><CakeTier y={0} radius={1.05} height={.68} color="#d8bddc" beads={18} /></group>
      <group ref={middleTier} position={[0, .34, 0]}><CakeTier y={0} radius={.78} height={.68} color="#fff0e8" beads={14} /></group>
      <group ref={upperTier} position={[0, .99, 0]}><CakeTier y={0} radius={.51} height={.62} color="#d7a8c3" beads={10} /></group>
      <mesh position={[0, 1.35, 0]} castShadow><torusGeometry args={[.51, .065, 16, 64]} /><meshStandardMaterial color="#fff4ed" roughness={.35} /></mesh>
      <Flower position={[-.32, 1.39, .22]} tint="#f4d4df" size={.23} />
      <Flower position={[.34, 1.4, -.02]} tint="#e4b7d0" size={.18} />
      <Strawberry position={[.03, 1.53, .27]} scale={.88} />
      <Strawberry position={[.36, 1.45, -.24]} scale={.72} color="#a83b50" />
      {Array.from({ length: 8 }, (_, i) => <Pearl key={i} position={[Math.cos(i * .8) * .52, 1.42 + (i % 2) * .05, Math.sin(i * .8) * .52]} scale={.045} />)}
    </group>
    <Float speed={1.1} rotationIntensity={.22} floatIntensity={.35}><Flower position={[-1.65, .66, .2]} tint="#e9b8ce" size={.3} /></Float>
    <Float speed={.8} rotationIntensity={.32} floatIntensity={.42}><Strawberry position={[1.65, -.23, .1]} scale={.9} /></Float>
    <Float speed={.7} rotationIntensity={.18} floatIntensity={.3}><group position={[1.22, 1.12, -1]}><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.16, .035, 10, 32]} /><meshStandardMaterial color="#e8d6b7" metalness={.6} roughness={.3} /></mesh><Pearl position={[0, 0, .05]} scale={.11} /></group></Float>
    <Sparkles count={18} scale={4.8} size={2.5} speed={.18} color="#fff5ec" opacity={.42} />
  </group>
}

type CakeSceneProps = { storyRef?: React.RefObject<HTMLDivElement | null>; className?: string }
export function CakeScene({ storyRef, className, categoryIndex = 0 }: CakeSceneProps & { categoryIndex?: number }) {
  const [lowMotion, setLowMotion] = useState(false)
  const [active, setActive] = useState(Boolean(storyRef))
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setLowMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    if (storyRef || !container.current) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect() } }, { rootMargin: '180px' })
    observer.observe(container.current)
    return () => observer.disconnect()
  }, [storyRef])
  return <div className="scene-lazy" ref={container}>{active && (storyRef || !lowMotion) && <Canvas className={className} dpr={[1, 1.35]} shadows={false} camera={{ position: [0, .1, 5.7], fov: 37 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
    <Suspense fallback={null}>
      {storyRef ? <HeroCake storyRef={storyRef} /> : <>
        <ambientLight intensity={1.5} /><directionalLight position={[3, 4, 5]} intensity={2} />
        <Float speed={lowMotion ? 0 : 1.1} rotationIntensity={.16} floatIntensity={.28}><CategoryModel index={categoryIndex} scrollTarget={container.current} /></Float>
      </>}
    </Suspense>
  </Canvas>}</div>
}

function CategoryModel({ index, scrollTarget }: { index: number; scrollTarget: HTMLDivElement | null }) {
  const root = useRef<THREE.Group>(null)
  const { camera } = useThree()
  useEffect(() => {
    if (!scrollTarget) return
    const context = gsap.context(() => {
      gsap.fromTo(camera.position, { z: 6.15, y: .22 }, {
        z: 4.85, y: -.02, ease: 'none',
        scrollTrigger: { trigger: scrollTarget, start: 'top bottom', end: 'center center', scrub: .8 },
      })
    })
    return () => context.revert()
  }, [camera, scrollTarget])
  useFrame((state) => {
    if (root.current) root.current.rotation.y = Math.sin(state.clock.elapsedTime * .36) * .2
  })
  const colorSets = [['#ddbadc','#f4e9df'],['#edd9d3','#f8e8dd'],['#e5b4cc','#fff0e6'],['#6b2942','#d8a1ad'],['#d890a6','#b5c69b'],['#e8c39b','#b9a0cf']]
  const colors = colorSets[index % colorSets.length]
  return <group ref={root}>
    {index < 4 ? <>
      <mesh position={[0, -.52, 0]} castShadow><cylinderGeometry args={[index === 2 ? .7 : .9, index === 2 ? .73 : .92, .58, 48]} /><meshStandardMaterial color={colors[0]} roughness={.38} /></mesh>
      <mesh position={[0, -.2, 0]}><torusGeometry args={[index === 2 ? .7 : .9, .055, 10, 48]} /><meshStandardMaterial color={colors[1]} roughness={.3} /></mesh>
      {index !== 2 && <><mesh position={[0, .1, 0]} castShadow><cylinderGeometry args={[.62, .66, .52, 40]} /><meshStandardMaterial color={colors[1]} roughness={.42} /></mesh><mesh position={[0, .37, 0]}><torusGeometry args={[.62, .045, 10, 40]} /><meshStandardMaterial color={colors[0]} /></mesh></>}
      {index === 3 && <><mesh position={[.22,.45,.2]}><boxGeometry args={[.5,.28,.35]} /><meshStandardMaterial color="#41202d" roughness={.25} /></mesh><Strawberry position={[-.23,.52,.16]} scale={.66} /></>}
      {index === 2 && <Flower position={[0,.2,.45]} tint="#f4d1df" size={.22} />}
      {index === 0 && <Strawberry position={[.24,.4,.28]} scale={.64} />}
      {index === 1 && <><mesh position={[0,.75,0]} castShadow><cylinderGeometry args={[.38,.42,.42,36]} /><meshStandardMaterial color={colors[0]} roughness={.4} /></mesh><mesh position={[0,.98,0]}><torusGeometry args={[.39,.04,12,48]} /><meshStandardMaterial color="#e3c18c" metalness={.35} /></mesh><Flower position={[0,1.08,.14]} tint="#fff1ec" size={.16} /></>}
    </> : <>
      <mesh position={[0,-.33,0]} castShadow><cylinderGeometry args={[.65,.72,.32,48]} /><meshStandardMaterial color="#decaad" roughness={.45} /></mesh>
      {Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2; return <group key={i} position={[Math.cos(a)*.28,.16,Math.sin(a)*.28]}><mesh position={[0,.16,0]}><cylinderGeometry args={[.045,.07,.5,12]} /><meshStandardMaterial color="#719178" roughness={.8} /></mesh><Flower position={[0,.49,0]} tint={i%2 ? '#e0aac1' : '#f0d9df'} size={.16} /></group> })}
      {index === 4 && <><Strawberry position={[-.34,.24,.3]} scale={.65} /><Strawberry position={[.29,.28,.3]} scale={.54} color="#a83b50" /></>}
      {index === 5 && <><mesh position={[0,.52,0]}><boxGeometry args={[.75,.58,.56]} /><meshStandardMaterial color="#d7b783" roughness={.48} /></mesh><mesh position={[0,.84,0]}><torusGeometry args={[.16,.045,10,32]} /><meshStandardMaterial color="#ad6d86" metalness={.3} /></mesh></>}
    </>}
  </group>
}
