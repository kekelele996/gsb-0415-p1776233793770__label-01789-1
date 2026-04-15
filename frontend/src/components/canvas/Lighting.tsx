import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'
import { getInterpolatedLighting } from '@/utils/helpers'

/**
 * 动态光照系统
 */
export function Lighting() {
  const ambientRef = useRef<THREE.AmbientLight>(null)
  const sunRef = useRef<THREE.DirectionalLight>(null)
  const { timeOfDay, weather } = useStore()
  
  // 根据天气调整光照
  const weatherMultiplier = useMemo(() => {
    switch (weather) {
      case 'rain': return 0.6
      case 'snow': return 0.8
      default: return 1
    }
  }, [weather])
  
  // 更新光照
  useFrame(() => {
    const config = getInterpolatedLighting(timeOfDay)
    
    if (ambientRef.current) {
      ambientRef.current.intensity = config.ambientIntensity * weatherMultiplier
      ambientRef.current.color.set(config.ambientColor)
    }
    
    if (sunRef.current) {
      sunRef.current.intensity = config.sunIntensity * weatherMultiplier
      sunRef.current.color.set(config.sunColor)
      sunRef.current.position.set(...config.sunPosition)
    }
  })
  
  return (
    <>
      {/* 环境光 */}
      <ambientLight ref={ambientRef} intensity={0.5} />
      
      {/* 太阳光 */}
      <directionalLight
        ref={sunRef}
        position={[50, 100, 50]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={200}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        shadow-bias={-0.0001}
      />
      
      {/* 工厂区域补光 */}
      <FactoryLights />
    </>
  )
}

/**
 * 工厂区域灯光
 */
function FactoryLights() {
  const { timeOfDay } = useStore()
  
  // 夜间灯光强度
  const nightIntensity = useMemo(() => {
    if (timeOfDay >= 19 || timeOfDay < 6) return 1
    if (timeOfDay >= 6 && timeOfDay < 7) return 1 - (timeOfDay - 6)
    if (timeOfDay >= 18 && timeOfDay < 19) return timeOfDay - 18
    return 0
  }, [timeOfDay])
  
  // 灯光位置
  const lightPositions: [number, number, number][] = [
    [-15, 8, 0],
    [0, 8, 0],
    [15, 8, 0],
    [-20, 8, -15],
    [15, 8, -20],
    [25, 8, 10],
  ]
  
  return (
    <>
      {lightPositions.map((pos, i) => (
        <group key={i} position={pos}>
          {/* 点光源 */}
          <pointLight
            color="#ffaa55"
            intensity={nightIntensity * 2}
            distance={20}
            decay={2}
          />
          {/* 灯具模型 */}
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.3, 0.5, 0.3, 8]} />
            <meshStandardMaterial
              color="#333333"
              emissive="#ffaa55"
              emissiveIntensity={nightIntensity * 0.5}
            />
          </mesh>
        </group>
      ))}
      
      {/* 警示灯 */}
      <WarningLights intensity={nightIntensity} />
    </>
  )
}

/**
 * 警示灯
 */
function WarningLights({ intensity }: { intensity: number }) {
  const light1Ref = useRef<THREE.PointLight>(null)
  const light2Ref = useRef<THREE.PointLight>(null)
  
  useFrame(({ clock }) => {
    const blink = Math.sin(clock.elapsedTime * 3) > 0 ? 1 : 0.2
    
    if (light1Ref.current) {
      light1Ref.current.intensity = intensity * blink * 1.5
    }
    if (light2Ref.current) {
      light2Ref.current.intensity = intensity * (1 - blink + 0.2) * 1.5
    }
  })
  
  return (
    <>
      <group position={[-30, 6, -20]}>
        <pointLight ref={light1Ref} color="#ff4444" intensity={0} distance={15} />
        <mesh>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={0.5} />
        </mesh>
      </group>
      <group position={[30, 6, 15]}>
        <pointLight ref={light2Ref} color="#ff4444" intensity={0} distance={15} />
        <mesh>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </>
  )
}
