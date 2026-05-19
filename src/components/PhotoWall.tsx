import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { PortfolioItem } from '@/types';

const mockPortfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Interactive Installation',
    category: 'interaction',
    description: 'An immersive interactive experience',
    thumbnailUrl: 'https://picsum.photos/seed/1/300/200',
    fullImageUrl: 'https://picsum.photos/seed/1/800/600',
    year: 2024,
    tags: ['Interactive', 'Installation'],
  },
  {
    id: '2',
    title: 'Product Design',
    category: 'product',
    description: 'Ergonomic product design',
    thumbnailUrl: 'https://picsum.photos/seed/2/300/200',
    fullImageUrl: 'https://picsum.photos/seed/2/800/600',
    year: 2024,
    tags: ['Product', 'Ergonomic'],
  },
  {
    id: '3',
    title: 'Visual Identity',
    category: 'visual',
    description: 'Brand identity design',
    thumbnailUrl: 'https://picsum.photos/seed/3/300/200',
    fullImageUrl: 'https://picsum.photos/seed/3/800/600',
    year: 2023,
    tags: ['Branding', 'Identity'],
  },
  {
    id: '4',
    title: 'Personal Project',
    category: 'self-expression',
    description: 'Experimental art piece',
    thumbnailUrl: 'https://picsum.photos/seed/4/300/200',
    fullImageUrl: 'https://picsum.photos/seed/4/800/600',
    year: 2024,
    tags: ['Art', 'Experimental'],
  },
  {
    id: '5',
    title: 'UI/UX Design',
    category: 'interaction',
    description: 'Mobile app interface',
    thumbnailUrl: 'https://picsum.photos/seed/5/300/200',
    fullImageUrl: 'https://picsum.photos/seed/5/800/600',
    year: 2024,
    tags: ['UI', 'UX', 'Mobile'],
  },
  {
    id: '6',
    title: 'Furniture Design',
    category: 'product',
    description: 'Sustainable furniture',
    thumbnailUrl: 'https://picsum.photos/seed/6/300/200',
    fullImageUrl: 'https://picsum.photos/seed/6/800/600',
    year: 2023,
    tags: ['Furniture', 'Sustainable'],
  },
];

function PhotoCard({ item, index, total }: { item: PortfolioItem; index: number; total: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(item.thumbnailUrl, (loadedTexture) => {
      loadedTexture.colorSpace = THREE.SRGBColorSpace;
      setTexture(loadedTexture);
    });
  }, [item.thumbnailUrl]);

  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const radius = 5;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const y = Math.sin(angle * 2) * 0.5;

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={meshRef} position={[x, y, z]}>
        <planeGeometry args={[1.5, 1, 1]} />
        <meshStandardMaterial 
          map={texture} 
          roughness={0.8}
          metalness={0.2}
          transparent
          opacity={texture ? 1 : 0.3}
        />
        <meshStandardMaterial 
          attach="material-1"
          color="#1a1a1a"
          roughness={1}
          metalness={0}
        />
        <Text
          position={[0, -0.8, 0]}
          fontSize={0.15}
          color="#ff2222"
          anchorX="center"
          anchorY="middle"
        >
          {item.title}
        </Text>
      </mesh>
    </Float>
  );
}

function Environment() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b0000" />
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <ringGeometry args={[4, 6, 64]} />
        <meshBasicMaterial color="#1a0000" side={THREE.DoubleSide} transparent opacity={0.3} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.1, 0]}>
        <ringGeometry args={[6, 8, 64]} />
        <meshBasicMaterial color="#0a0000" side={THREE.DoubleSide} transparent opacity={0.5} />
      </mesh>
    </>
  );
}

function CameraController() {
  const { scrollProgress } = usePortfolioStore();
  
  useFrame((state) => {
    const targetY = -scrollProgress * 2;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

export function PhotoWall() {
  return (
    <div className="w-full h-screen bg-backrooms relative overflow-hidden">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#0a0a0a']} />
        <Environment />
        <CameraController />
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minDistance={5}
          maxDistance={15}
        />
        {mockPortfolioItems.map((item, index) => (
          <PhotoCard 
            key={item.id} 
            item={item} 
            index={index} 
            total={mockPortfolioItems.length}
          />
        ))}
      </Canvas>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-gray-500 text-sm font-mono animate-pulse">
          Scroll to explore...
        </p>
      </div>
    </div>
  );
}
