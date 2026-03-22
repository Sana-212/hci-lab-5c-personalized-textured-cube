import * as THREE from "three";
import { useEffect, useRef } from "react";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const Cube = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111); 

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(3, 3, 5); 

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio); 
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2); 
    scene.add(ambientLight);

    const headlight = new THREE.DirectionalLight(0xffffff, 1.2);
    headlight.position.set(0, 0, 2); 
    camera.add(headlight); 

    scene.add(camera);

    const backLight = new THREE.DirectionalLight(0xffffff, 1);
    backLight.position.set(-5, -5, -5);
    scene.add(backLight);

    const loader = new THREE.TextureLoader();
    const materials = [
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img1.jpg"), roughness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img2.jpg"), roughness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img3.jpg"), roughness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img4.jpg"), roughness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img5.jpg"), roughness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img6.jpg"), roughness: 0.6 }),
    ];

    const geometry = new THREE.BoxGeometry(1.6, 1.6, 1.6);
    const cube = new THREE.Mesh(geometry, materials);
    scene.add(cube);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; 

    const animate = () => {
      requestAnimationFrame(animate);
      
      cube.rotation.y += 0.005; 
      
      controls.update(); 
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if(mountRef.current) mountRef.current.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100vh" }}></div>;
};

export default Cube;