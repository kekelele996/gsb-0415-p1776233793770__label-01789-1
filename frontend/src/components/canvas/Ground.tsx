import { useMemo } from 'react'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'
import { GROUND_SIZE } from '@/utils/constants'

/**
 * 地面组件 - 带网格和反射效果
 */
export function Ground() {
  const { showGrid, weather } = useStore()
  
  // 地面材质
  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#2a2a2a',
      roughness: weather === 'rain' ? 0.1 : 0.8,
      metalness: weather === 'rain' ? 0.3 : 0.1,
    })
  }, [weather])
  
  return (
    <group>
      {/* 主地面 */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[GROUND_SIZE, GROUND_SIZE]} />
        <primitive object={material} attach="material" />
      </mesh>
      
      {/* 网格辅助线 */}
      {showGrid && (
        <gridHelper
          args={[GROUND_SIZE, 50, '#444444', '#333333']}
          position={[0, 0.01, 0]}
        />
      )}
      
      {/* 地面边界标记 */}
      <GroundMarkers />
    </group>
  )
}

/**
 * 地面边界标记
 */
function GroundMarkers() {
  const markerPositions = useMemo(() => {
    const half = GROUND_SIZE / 2 - 2
    return [
      [-half, 0.1, -half],
      [half, 0.1, -half],
      [-half, 0.1, half],
      [half, 0.1, half],
    ] as [number, number, number][]
  }, [])
  
  return (
    <>
      {markerPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.5, 0.5, 0.2, 16]} />
          <meshStandardMaterial color="#faad14" emissive="#faad14" emissiveIntensity={0.3} />
        </mesh>
      ))}
    </>
  )
}
