import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'
import { getSkyColors } from '@/utils/helpers'

/**
 * 动态天空组件
 */
export function Sky() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const { timeOfDay } = useStore()
  
  // 天空着色器
  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        topColor: { value: new THREE.Color('#87ceeb') },
        bottomColor: { value: new THREE.Color('#e0f6ff') },
        offset: { value: 20 },
        exponent: { value: 0.6 },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        uniform float offset;
        uniform float exponent;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition + offset).y;
          gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
        }
      `,
      side: THREE.BackSide,
    })
  }, [])
  
  // 更新天空颜色
  useFrame(() => {
    if (materialRef.current) {
      const colors = getSkyColors(timeOfDay)
      materialRef.current.uniforms.topColor.value.set(colors.top)
      materialRef.current.uniforms.bottomColor.value.set(colors.bottom)
    }
  })
  
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[500, 32, 32]} />
      <primitive object={shaderMaterial} ref={materialRef} attach="material" />
    </mesh>
  )
}

/**
 * 星星组件 - 夜间显示
 */
export function Stars() {
  const pointsRef = useRef<THREE.Points>(null)
  const { timeOfDay } = useStore()
  
  // 生成星星位置
  const [positions, sizes] = useMemo(() => {
    const count = 2000
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      const radius = 400 + Math.random() * 50
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = Math.abs(radius * Math.cos(phi)) // 只在上半球
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
      
      sizes[i] = Math.random() * 2 + 0.5
    }
    
    return [positions, sizes]
  }, [])
  
  // 计算星星可见度
  const opacity = useMemo(() => {
    if (timeOfDay >= 20 || timeOfDay < 5) return 1
    if (timeOfDay >= 5 && timeOfDay < 7) return 1 - (timeOfDay - 5) / 2
    if (timeOfDay >= 18 && timeOfDay < 20) return (timeOfDay - 18) / 2
    return 0
  }, [timeOfDay])
  
  // 星星闪烁
  useFrame(({ clock }) => {
    if (pointsRef.current && opacity > 0) {
      const material = pointsRef.current.material as THREE.PointsMaterial
      material.opacity = opacity * (0.8 + Math.sin(clock.elapsedTime * 2) * 0.2)
    }
  })
  
  if (opacity === 0) return null
  
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={1.5}
        color="#ffffff"
        transparent
        opacity={opacity}
        sizeAttenuation
      />
    </points>
  )
}
