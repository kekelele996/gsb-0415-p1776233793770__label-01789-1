import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'
import { WEATHER_CONFIGS, GROUND_SIZE } from '@/utils/constants'

/**
 * 天气系统组件
 */
export function Weather() {
  const { weather, weatherIntensity } = useStore()
  
  if (weather === 'clear') return null
  
  return (
    <>
      {weather === 'rain' && <Rain intensity={weatherIntensity} />}
      {weather === 'snow' && <Snow intensity={weatherIntensity} />}
    </>
  )
}

/**
 * 雨天效果 - 使用固定粒子数量，通过透明度控制强度
 */
function Rain({ intensity }: { intensity: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const config = WEATHER_CONFIGS.rain
  const count = config.count // 固定数量
  
  // 初始化雨滴位置 - 只在组件挂载时创建一次
  const [positions, velocities] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * GROUND_SIZE
      positions[i * 3 + 1] = Math.random() * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * GROUND_SIZE
      velocities[i] = config.speed * (0.8 + Math.random() * 0.4)
    }
    
    return [positions, velocities]
  }, []) // 空依赖，只创建一次
  
  // 更新雨滴位置
  useFrame((_, delta) => {
    if (!pointsRef.current) return
    
    const positionAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
    const pos = positionAttr.array as Float32Array
    
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= velocities[i] * delta
      
      if (pos[i * 3 + 1] < 0) {
        pos[i * 3 + 1] = 50
        pos[i * 3] = (Math.random() - 0.5) * GROUND_SIZE
        pos[i * 3 + 2] = (Math.random() - 0.5) * GROUND_SIZE
      }
    }
    
    positionAttr.needsUpdate = true
  })
  
  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={config.size * intensity}
          color={config.color}
          transparent
          opacity={config.opacity * intensity}
          sizeAttenuation
        />
      </points>
      
      <RainRipples intensity={intensity} />
    </>
  )
}

/**
 * 雨滴涟漪效果
 */
function RainRipples({ intensity }: { intensity: number }) {
  const ripplesRef = useRef<THREE.Group>(null)
  const rippleCount = 20 // 固定数量
  
  const ripples = useMemo(() => {
    return Array.from({ length: rippleCount }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * GROUND_SIZE * 0.8,
        0.02,
        (Math.random() - 0.5) * GROUND_SIZE * 0.8
      ),
      scale: Math.random(),
      speed: 0.5 + Math.random() * 0.5,
    }))
  }, [])
  
  useFrame((_, delta) => {
    if (!ripplesRef.current) return
    
    ripplesRef.current.children.forEach((child, i) => {
      const ripple = ripples[i]
      if (!ripple) return
      
      ripple.scale += delta * ripple.speed
      
      if (ripple.scale > 1) {
        ripple.scale = 0
        ripple.position.x = (Math.random() - 0.5) * GROUND_SIZE * 0.8
        ripple.position.z = (Math.random() - 0.5) * GROUND_SIZE * 0.8
      }
      
      child.scale.setScalar(ripple.scale * 2)
      child.position.copy(ripple.position)
      
      const material = (child as THREE.Mesh).material as THREE.MeshBasicMaterial
      material.opacity = (1 - ripple.scale) * 0.3 * intensity
    })
  })
  
  return (
    <group ref={ripplesRef}>
      {ripples.map((ripple, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={ripple.position}>
          <ringGeometry args={[0.8, 1, 16]} />
          <meshBasicMaterial color="#aaccff" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * 雪天效果 - 使用固定粒子数量
 */
function Snow({ intensity }: { intensity: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const config = WEATHER_CONFIGS.snow
  const count = config.count // 固定数量
  
  const [positions, velocities, drifts] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count)
    const drifts = new Float32Array(count * 2)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * GROUND_SIZE
      positions[i * 3 + 1] = Math.random() * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * GROUND_SIZE
      velocities[i] = config.speed * (0.5 + Math.random() * 0.5)
      drifts[i * 2] = (Math.random() - 0.5) * 2
      drifts[i * 2 + 1] = (Math.random() - 0.5) * 2
    }
    
    return [positions, velocities, drifts]
  }, []) // 空依赖
  
  useFrame(({ clock }, delta) => {
    if (!pointsRef.current) return
    
    const positionAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
    const pos = positionAttr.array as Float32Array
    const time = clock.elapsedTime
    
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= velocities[i] * delta
      pos[i * 3] += Math.sin(time + i) * drifts[i * 2] * delta
      pos[i * 3 + 2] += Math.cos(time + i) * drifts[i * 2 + 1] * delta
      
      if (pos[i * 3 + 1] < 0) {
        pos[i * 3 + 1] = 50
        pos[i * 3] = (Math.random() - 0.5) * GROUND_SIZE
        pos[i * 3 + 2] = (Math.random() - 0.5) * GROUND_SIZE
      }
    }
    
    positionAttr.needsUpdate = true
  })
  
  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={config.size * intensity}
          color={config.color}
          transparent
          opacity={config.opacity * intensity}
          sizeAttenuation
        />
      </points>
      
      <SnowGround intensity={intensity} />
    </>
  )
}

/**
 * 地面积雪效果
 */
function SnowGround({ intensity }: { intensity: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      <planeGeometry args={[GROUND_SIZE, GROUND_SIZE]} />
      <meshStandardMaterial
        color="#ffffff"
        transparent
        opacity={intensity * 0.3}
        roughness={0.9}
      />
    </mesh>
  )
}
