import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'
import { FACTORY_EQUIPMENT } from '@/utils/constants'
import { FactoryEquipment } from '@/types'

/**
 * 工厂场景组件
 */
export function Factory() {
  const { animationsEnabled, animationSpeed } = useStore()
  
  return (
    <group>
      {/* 工厂主建筑 */}
      <FactoryBuilding />
      
      {/* 设备 */}
      {FACTORY_EQUIPMENT.map((equipment) => (
        <Equipment
          key={equipment.id}
          config={equipment}
          animationsEnabled={animationsEnabled}
          animationSpeed={animationSpeed}
        />
      ))}
      
      {/* 装饰元素 */}
      <Decorations />
    </group>
  )
}

/**
 * 工厂主建筑
 */
function FactoryBuilding() {
  return (
    <group>
      {/* 主厂房 */}
      <mesh position={[0, 5, -25]} castShadow receiveShadow>
        <boxGeometry args={[40, 10, 15]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.7} />
      </mesh>
      
      {/* 厂房窗户 */}
      {[-15, -5, 5, 15].map((x, i) => (
        <mesh key={i} position={[x, 6, -17.4]}>
          <planeGeometry args={[4, 3]} />
          <meshStandardMaterial
            color="#88ccff"
            emissive="#88ccff"
            emissiveIntensity={0.2}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
      
      {/* 厂房门 */}
      <mesh position={[0, 2.5, -17.4]}>
        <planeGeometry args={[8, 5]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      
      {/* 烟囱 */}
      <Chimney position={[-15, 10, -28]} />
      <Chimney position={[15, 10, -28]} />
      
      {/* 侧翼建筑 */}
      <mesh position={[-30, 4, -10]} castShadow receiveShadow>
        <boxGeometry args={[15, 8, 20]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.7} />
      </mesh>
      
      <mesh position={[30, 3, 5]} castShadow receiveShadow>
        <boxGeometry args={[12, 6, 15]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.7} />
      </mesh>
    </group>
  )
}

/**
 * 烟囱组件
 */
function Chimney({ position }: { position: [number, number, number] }) {
  const smokeRef = useRef<THREE.Points>(null)
  
  // 烟雾粒子
  const smokePositions = useMemo(() => {
    const count = 100
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2
      positions[i * 3 + 1] = Math.random() * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2
    }
    return positions
  }, [])
  
  useFrame((_, delta) => {
    if (!smokeRef.current) return
    
    const positionAttr = smokeRef.current.geometry.attributes.position as THREE.BufferAttribute
    const positions = positionAttr.array as Float32Array
    
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i * 3 + 1] += delta * 3
      positions[i * 3] += (Math.random() - 0.5) * delta * 2
      
      if (positions[i * 3 + 1] > 15) {
        positions[i * 3 + 1] = 0
        positions[i * 3] = (Math.random() - 0.5) * 2
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2
      }
    }
    
    positionAttr.needsUpdate = true
  })
  
  return (
    <group position={position}>
      {/* 烟囱主体 */}
      <mesh castShadow>
        <cylinderGeometry args={[1.5, 2, 8, 16]} />
        <meshStandardMaterial color="#5a5a5a" roughness={0.8} />
      </mesh>
      
      {/* 烟囱顶部 */}
      <mesh position={[0, 4.5, 0]}>
        <cylinderGeometry args={[1.8, 1.5, 1, 16]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
      
      {/* 烟雾 */}
      <points ref={smokeRef} position={[0, 5, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={smokePositions.length / 3}
            array={smokePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={1}
          color="#888888"
          transparent
          opacity={0.4}
          sizeAttenuation
        />
      </points>
    </group>
  )
}

/**
 * 设备组件
 */
function Equipment({
  config,
  animationsEnabled,
  animationSpeed,
}: {
  config: FactoryEquipment
  animationsEnabled: boolean
  animationSpeed: number
}) {
  const groupRef = useRef<THREE.Group>(null)
  const animationRef = useRef({ value: 0 })
  
  useFrame((_, delta) => {
    if (!groupRef.current || !animationsEnabled || !config.animationType) return
    
    const speed = (config.animationSpeed || 1) * animationSpeed
    animationRef.current.value += delta * speed
    
    switch (config.animationType) {
      case 'rotate':
        groupRef.current.rotation.y = animationRef.current.value
        break
      case 'oscillate':
        groupRef.current.rotation.z = Math.sin(animationRef.current.value * 2) * 0.5
        break
      case 'pulse':
        const scale = 1 + Math.sin(animationRef.current.value * 3) * 0.05
        groupRef.current.scale.setScalar(scale)
        break
    }
  })
  
  // 根据设备类型渲染不同模型
  const renderEquipment = () => {
    switch (config.type) {
      case 'conveyor':
        return <ConveyorBelt animationsEnabled={animationsEnabled} speed={animationSpeed * (config.animationSpeed || 1)} />
      case 'robot-arm':
        return <RobotArm />
      case 'tank':
        return <Tank />
      case 'machine':
        return <Machine />
      case 'control-panel':
        return <ControlPanel />
      case 'warehouse':
        return <Warehouse />
      default:
        return <DefaultEquipment />
    }
  }
  
  return (
    <group
      ref={groupRef}
      position={config.position}
      rotation={config.rotation}
      scale={config.scale}
    >
      {renderEquipment()}
    </group>
  )
}

/**
 * 传送带
 */
function ConveyorBelt({ animationsEnabled, speed }: { animationsEnabled: boolean; speed: number }) {
  const beltRef = useRef<THREE.Mesh>(null)
  const boxesRef = useRef<THREE.Group>(null)
  
  useFrame((_, delta) => {
    if (!animationsEnabled) return
    
    // 传送带纹理滚动
    if (beltRef.current) {
      const material = beltRef.current.material as THREE.MeshStandardMaterial
      if (material.map) {
        material.map.offset.x += delta * speed * 0.5
      }
    }
    
    // 箱子移动
    if (boxesRef.current) {
      boxesRef.current.children.forEach((box, i) => {
        box.position.x += delta * speed * 2
        if (box.position.x > 10) {
          box.position.x = -10
        }
      })
    }
  })
  
  return (
    <group>
      {/* 传送带支架 */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[20, 0.6, 2]} />
        <meshStandardMaterial color="#555555" roughness={0.6} />
      </mesh>
      
      {/* 传送带表面 */}
      <mesh ref={beltRef} position={[0, 0.65, 0]}>
        <boxGeometry args={[20, 0.1, 1.8]} />
        <meshStandardMaterial color="#333333" roughness={0.4} />
      </mesh>
      
      {/* 传送带滚轮 */}
      {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => (
        <mesh key={i} position={[x, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 2.2, 16]} />
          <meshStandardMaterial color="#666666" metalness={0.5} />
        </mesh>
      ))}
      
      {/* 传送的箱子 */}
      <group ref={boxesRef}>
        {[-8, -4, 0, 4, 8].map((x, i) => (
          <mesh key={x} position={[x, 1.1, 0]} castShadow>
            <boxGeometry args={[1.5, 0.8, 1]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#1890ff' : '#52c41a'} />
          </mesh>
        ))}
      </group>
      
      {/* 支撑腿 */}
      {[-8, 0, 8].map((x, i) => (
        <group key={i}>
          <mesh position={[x, -0.5, 0.8]} castShadow>
            <boxGeometry args={[0.3, 1, 0.3]} />
            <meshStandardMaterial color="#444444" />
          </mesh>
          <mesh position={[x, -0.5, -0.8]} castShadow>
            <boxGeometry args={[0.3, 1, 0.3]} />
            <meshStandardMaterial color="#444444" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/**
 * 机械臂
 */
function RobotArm() {
  const arm1Ref = useRef<THREE.Group>(null)
  const arm2Ref = useRef<THREE.Group>(null)
  const { animationsEnabled, animationSpeed } = useStore()
  
  useFrame(({ clock }) => {
    if (!animationsEnabled) return
    
    const t = clock.elapsedTime * animationSpeed
    
    if (arm1Ref.current) {
      arm1Ref.current.rotation.z = Math.sin(t) * 0.5
    }
    if (arm2Ref.current) {
      arm2Ref.current.rotation.z = Math.sin(t * 1.5 + 1) * 0.7
    }
  })
  
  return (
    <group>
      {/* 底座 */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[1.5, 2, 1, 16]} />
        <meshStandardMaterial color="#faad14" roughness={0.5} />
      </mesh>
      
      {/* 旋转基座 */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[1, 1, 0.4, 16]} />
        <meshStandardMaterial color="#333333" metalness={0.6} />
      </mesh>
      
      {/* 第一节臂 */}
      <group ref={arm1Ref} position={[0, 1.5, 0]}>
        <mesh position={[0, 2, 0]} castShadow>
          <boxGeometry args={[0.8, 4, 0.8]} />
          <meshStandardMaterial color="#faad14" roughness={0.5} />
        </mesh>
        
        {/* 关节 */}
        <mesh position={[0, 4, 0]} castShadow>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#333333" metalness={0.6} />
        </mesh>
        
        {/* 第二节臂 */}
        <group ref={arm2Ref} position={[0, 4, 0]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <boxGeometry args={[0.6, 3, 0.6]} />
            <meshStandardMaterial color="#faad14" roughness={0.5} />
          </mesh>
          
          {/* 夹爪 */}
          <group position={[0, 3.2, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.4, 0.4, 0.4]} />
              <meshStandardMaterial color="#333333" metalness={0.6} />
            </mesh>
            <mesh position={[-0.3, -0.4, 0]} castShadow>
              <boxGeometry args={[0.15, 0.6, 0.3]} />
              <meshStandardMaterial color="#666666" metalness={0.5} />
            </mesh>
            <mesh position={[0.3, -0.4, 0]} castShadow>
              <boxGeometry args={[0.15, 0.6, 0.3]} />
              <meshStandardMaterial color="#666666" metalness={0.5} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}

/**
 * 储罐
 */
function Tank() {
  return (
    <group>
      {/* 罐体 */}
      <mesh position={[0, 4, 0]} castShadow>
        <cylinderGeometry args={[3, 3, 8, 32]} />
        <meshStandardMaterial color="#4a90d9" roughness={0.3} metalness={0.7} />
      </mesh>
      
      {/* 顶部 */}
      <mesh position={[0, 8.5, 0]} castShadow>
        <sphereGeometry args={[3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#4a90d9" roughness={0.3} metalness={0.7} />
      </mesh>
      
      {/* 底部支架 */}
      {[0, 120, 240].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        const x = Math.cos(rad) * 2.5
        const z = Math.sin(rad) * 2.5
        return (
          <mesh key={i} position={[x, -0.5, z]} castShadow>
            <boxGeometry args={[0.5, 1, 0.5]} />
            <meshStandardMaterial color="#555555" />
          </mesh>
        )
      })}
      
      {/* 管道 */}
      <mesh position={[3.5, 3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 3, 16]} />
        <meshStandardMaterial color="#666666" metalness={0.5} />
      </mesh>
      
      {/* 液位指示器 */}
      <mesh position={[0, 4, 3.1]}>
        <boxGeometry args={[0.5, 4, 0.1]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0, 3, 3.15]}>
        <boxGeometry args={[0.3, 2, 0.05]} />
        <meshStandardMaterial color="#52c41a" emissive="#52c41a" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

/**
 * 机床
 */
function Machine() {
  const spindleRef = useRef<THREE.Mesh>(null)
  const { animationsEnabled, animationSpeed } = useStore()
  
  useFrame((_, delta) => {
    if (!animationsEnabled || !spindleRef.current) return
    spindleRef.current.rotation.y += delta * animationSpeed * 10
  })
  
  return (
    <group>
      {/* 机床底座 */}
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[4, 2, 3]} />
        <meshStandardMaterial color="#2a5a2a" roughness={0.6} />
      </mesh>
      
      {/* 工作台 */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <boxGeometry args={[3.5, 0.4, 2.5]} />
        <meshStandardMaterial color="#555555" metalness={0.5} />
      </mesh>
      
      {/* 主轴箱 */}
      <mesh position={[0, 3.5, -1]} castShadow>
        <boxGeometry args={[2, 2, 1]} />
        <meshStandardMaterial color="#2a5a2a" roughness={0.6} />
      </mesh>
      
      {/* 主轴 */}
      <mesh ref={spindleRef} position={[0, 3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 1.5, 16]} />
        <meshStandardMaterial color="#888888" metalness={0.8} />
      </mesh>
      
      {/* 控制面板 */}
      <mesh position={[2.2, 2.5, 0]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[0.3, 1.5, 1]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[2.25, 2.5, 0]} rotation={[0, -0.3, 0]}>
        <planeGeometry args={[0.8, 1.2]} />
        <meshStandardMaterial color="#1890ff" emissive="#1890ff" emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}

/**
 * 控制台
 */
function ControlPanel() {
  const screenRef = useRef<THREE.Mesh>(null)
  const { animationsEnabled } = useStore()
  
  useFrame(({ clock }) => {
    if (!animationsEnabled || !screenRef.current) return
    
    const material = screenRef.current.material as THREE.MeshStandardMaterial
    material.emissiveIntensity = 0.3 + Math.sin(clock.elapsedTime * 2) * 0.1
  })
  
  return (
    <group>
      {/* 控制台主体 */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[4, 3, 1.5]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.7} />
      </mesh>
      
      {/* 主屏幕 */}
      <mesh ref={screenRef} position={[0, 2, 0.76]}>
        <planeGeometry args={[3, 1.5]} />
        <meshStandardMaterial color="#1890ff" emissive="#1890ff" emissiveIntensity={0.3} />
      </mesh>
      
      {/* 小屏幕 */}
      {[-1.2, 0, 1.2].map((x, i) => (
        <mesh key={i} position={[x, 0.8, 0.76]}>
          <planeGeometry args={[0.8, 0.5]} />
          <meshStandardMaterial
            color={i === 1 ? '#52c41a' : '#faad14'}
            emissive={i === 1 ? '#52c41a' : '#faad14'}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
      
      {/* 按钮 */}
      {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 0.2, 0.8]}>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
          <meshStandardMaterial
            color={i === 0 ? '#ff4d4f' : i === 3 ? '#52c41a' : '#faad14'}
            emissive={i === 0 ? '#ff4d4f' : i === 3 ? '#52c41a' : '#faad14'}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}

/**
 * 仓库货架
 */
function Warehouse() {
  return (
    <group>
      {/* 货架框架 */}
      {[0, 1, 2].map((level) => (
        <group key={level} position={[0, level * 2.5, 0]}>
          {/* 横梁 */}
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[8, 0.2, 3]} />
            <meshStandardMaterial color="#ff6b35" roughness={0.6} />
          </mesh>
          
          {/* 货物 */}
          {[-2.5, 0, 2.5].map((x, i) => (
            <mesh key={i} position={[x, 0.6, 0]} castShadow>
              <boxGeometry args={[2, 1, 2]} />
              <meshStandardMaterial
                color={['#1890ff', '#52c41a', '#faad14'][i]}
                roughness={0.8}
              />
            </mesh>
          ))}
        </group>
      ))}
      
      {/* 立柱 */}
      {[-4, 4].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 3.75, 1.3]} castShadow>
            <boxGeometry args={[0.3, 7.5, 0.3]} />
            <meshStandardMaterial color="#ff6b35" roughness={0.6} />
          </mesh>
          <mesh position={[x, 3.75, -1.3]} castShadow>
            <boxGeometry args={[0.3, 7.5, 0.3]} />
            <meshStandardMaterial color="#ff6b35" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/**
 * 默认设备
 */
function DefaultEquipment() {
  return (
    <mesh castShadow>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#888888" />
    </mesh>
  )
}

/**
 * 装饰元素
 */
function Decorations() {
  return (
    <group>
      {/* 道路标线 */}
      {[-20, -10, 0, 10, 20].map((x, i) => (
        <mesh key={i} position={[x, 0.01, 20]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.3, 2]} />
          <meshBasicMaterial color="#faad14" />
        </mesh>
      ))}
      
      {/* 安全围栏 */}
      <SafetyFence position={[-35, 0, 0]} length={30} />
      <SafetyFence position={[35, 0, 0]} length={30} />
      
      {/* 指示牌 */}
      <SignBoard position={[20, 0, 25]} />
      <SignBoard position={[-20, 0, 25]} color="#52c41a" />
    </group>
  )
}

/**
 * 安全围栏
 */
function SafetyFence({ position, length }: { position: [number, number, number]; length: number }) {
  const postCount = Math.floor(length / 3)
  
  return (
    <group position={position}>
      {Array.from({ length: postCount }).map((_, i) => {
        const z = (i - postCount / 2) * 3
        return (
          <group key={i} position={[0, 0, z]}>
            {/* 立柱 */}
            <mesh position={[0, 0.75, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 1.5, 8]} />
              <meshStandardMaterial color="#faad14" />
            </mesh>
            {/* 横杆 */}
            {i < postCount - 1 && (
              <>
                <mesh position={[0, 0.5, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
                  <meshStandardMaterial color="#faad14" />
                </mesh>
                <mesh position={[0, 1, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
                  <meshStandardMaterial color="#faad14" />
                </mesh>
              </>
            )}
          </group>
        )
      })}
    </group>
  )
}

/**
 * 指示牌
 */
function SignBoard({
  position,
  color = '#1890ff',
}: {
  position: [number, number, number]
  color?: string
}) {
  return (
    <group position={position}>
      {/* 立柱 */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 3, 8]} />
        <meshStandardMaterial color="#555555" />
      </mesh>
      {/* 牌面 */}
      <mesh position={[0, 2.8, 0]} castShadow>
        <boxGeometry args={[2, 0.8, 0.1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}
