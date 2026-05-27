import { useEffect, useRef, useContext } from 'react';
import * as THREE from 'three';
import { ThemeContext } from '../../context/ThemeContext';

const ThreeBackground = () => {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // 1. Setup Scene, Camera, and Renderer
    const scene = new THREE.Scene();
    
    // Field of view, Aspect ratio, Near clip, Far clip
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
    camera.position.z = 250;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance" 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Fetch Theme Colors
    const getColors = () => {
      const styles = window.getComputedStyle(document.documentElement);
      const primaryHex = styles.getPropertyValue('--primary').trim() || '#818CF8';
      const secondaryHex = styles.getPropertyValue('--secondary').trim() || '#38BDF8';
      
      return {
        primary: new THREE.Color(primaryHex),
        secondary: new THREE.Color(secondaryHex)
      };
    };

    let colors = getColors();

    // 3. Create Particles
    const particleCount = 140;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    // Bounding dimensions for particles
    const rangeX = 400;
    const rangeY = 250;
    const rangeZ = 200;

    for (let i = 0; i < particleCount; i++) {
      // Random coordinates inside bounds
      positions[i * 3] = (Math.random() - 0.5) * rangeX;
      positions[i * 3 + 1] = (Math.random() - 0.5) * rangeY;
      positions[i * 3 + 2] = (Math.random() - 0.5) * rangeZ;

      // Velocities
      velocities[i * 3] = (Math.random() - 0.5) * 0.35;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.35;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.2;

      // Interpolate colors between primary and secondary
      const mixRatio = Math.random();
      const color = colors.primary.clone().lerp(colors.secondary, mixRatio);
      particleColors[i * 3] = color.r;
      particleColors[i * 3 + 1] = color.g;
      particleColors[i * 3 + 2] = color.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    // Circular gradient texture helper (soft glow points)
    const createPointTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(canvas);
    };

    const pointsMaterial = new THREE.PointsMaterial({
      size: 4.5,
      vertexColors: true,
      map: createPointTexture(),
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(particlesGeometry, pointsMaterial);
    scene.add(particleSystem);

    // 4. Create Connecting Lines (Preallocated buffers)
    const maxLines = 300;
    const linesGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(maxLines * 2 * 3); // 2 vertices per line, 3 coords per vertex
    const lineColors = new Float32Array(maxLines * 2 * 3);

    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const lineSegments = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(lineSegments);

    // 5. Track Mouse Input
    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      // Normalize mouse coordinates from -1 to 1
      mouseRef.current.targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.targetY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleMouseLeave = () => {
      // Return mouse to center
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // 6. Handle resizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // 7. Animation Loop
    let animationFrameId;
    const connectionDistance = 90;
    
    // We can simulate mouse coordinate projection onto 3D scene space
    const tempMouseVector = new THREE.Vector3();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Lerp mouse coordinates for smooth lag-follow effect
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      // Parallax effect: tilt camera based on mouse
      camera.position.x += (mouseRef.current.x * 60 - camera.position.x) * 0.05;
      camera.position.y += (mouseRef.current.y * 40 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      // Gentle continuous rotation of the whole particle system
      particleSystem.rotation.y += 0.0008;
      lineSegments.rotation.y += 0.0008;

      // Get current references to position buffers
      const posAttr = particlesGeometry.attributes.position;
      const posArray = posAttr.array;
      
      const linePosAttr = linesGeometry.attributes.position;
      const linePosArray = linePosAttr.array;
      const lineColorAttr = linesGeometry.attributes.color;
      const lineColorArray = lineColorAttr.array;

      // Compute virtual mouse position in scene coordinates (at z=0 for interaction)
      tempMouseVector.set(
        mouseRef.current.x * (rangeX / 2),
        mouseRef.current.y * (rangeY / 2),
        0
      );

      // Move particles
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Apply velocity
        posArray[i3] += velocities[i3];
        posArray[i3 + 1] += velocities[i3 + 1];
        posArray[i3 + 2] += velocities[i3 + 2];

        // Boundaries check and bounce
        if (Math.abs(posArray[i3]) > rangeX / 2) velocities[i3] *= -1;
        if (Math.abs(posArray[i3 + 1]) > rangeY / 2) velocities[i3 + 1] *= -1;
        if (Math.abs(posArray[i3 + 2]) > rangeZ / 2) velocities[i3 + 2] *= -1;

        // Interaction with mouse: pull/push nearby particles
        const dx = posArray[i3] - tempMouseVector.x;
        const dy = posArray[i3 + 1] - tempMouseVector.y;
        const dz = posArray[i3 + 2] - tempMouseVector.z;
        const distToMouse = Math.sqrt(dx * dx + dy * dy + dz * dz);
        
        if (distToMouse < 80 && (mouseRef.current.targetX !== 0 || mouseRef.current.targetY !== 0)) {
          // Attract force: move slightly towards mouse
          const force = (80 - distToMouse) * 0.0015;
          posArray[i3] -= dx * force;
          posArray[i3 + 1] -= dy * force;
          posArray[i3 + 2] -= dz * force;
        }
      }
      
      posAttr.needsUpdate = true;

      // Calculate connections & populate Line Segments
      let lineIndex = 0;
      
      // Virtual mouse "particle" for tracing cursor lines
      const activeMouse = (mouseRef.current.targetX !== 0 || mouseRef.current.targetY !== 0);

      for (let i = 0; i < particleCount; i++) {
        if (lineIndex >= maxLines) break;

        const i3 = i * 3;
        const px1 = posArray[i3];
        const py1 = posArray[i3 + 1];
        const pz1 = posArray[i3 + 2];

        // Draw connections to mouse
        if (activeMouse && lineIndex < maxLines) {
          const dx = px1 - tempMouseVector.x;
          const dy = py1 - tempMouseVector.y;
          const dz = pz1 - tempMouseVector.z;
          const distToMouse = Math.sqrt(dx * dx + dy * dy + dz * dz);
          
          if (distToMouse < 90) {
            const lIdx = lineIndex * 6;
            
            // Start node position (Mouse)
            linePosArray[lIdx] = tempMouseVector.x;
            linePosArray[lIdx + 1] = tempMouseVector.y;
            linePosArray[lIdx + 2] = tempMouseVector.z;
            
            // End node position (Particle)
            linePosArray[lIdx + 3] = px1;
            linePosArray[lIdx + 4] = py1;
            linePosArray[lIdx + 5] = pz1;

            // Colors: mouse connection gets brighter highlight color (secondary)
            const fade = 1.0 - (distToMouse / 90);
            
            // Vertex 1 (Mouse)
            lineColorArray[lIdx] = colors.secondary.r * fade * 1.5;
            lineColorArray[lIdx + 1] = colors.secondary.g * fade * 1.5;
            lineColorArray[lIdx + 2] = colors.secondary.b * fade * 1.5;

            // Vertex 2 (Particle)
            lineColorArray[lIdx + 3] = colors.primary.r * fade;
            lineColorArray[lIdx + 4] = colors.primary.g * fade;
            lineColorArray[lIdx + 5] = colors.primary.b * fade;

            lineIndex++;
          }
        }

        // Draw connections to other particles
        for (let j = i + 1; j < particleCount; j++) {
          if (lineIndex >= maxLines) break;

          const j3 = j * 3;
          const px2 = posArray[j3];
          const py2 = posArray[j3 + 1];
          const pz2 = posArray[j3 + 2];

          const dx = px1 - px2;
          const dy = py1 - py2;
          const dz = pz1 - pz2;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < connectionDistance) {
            const lIdx = lineIndex * 6;

            // Line segment coordinates
            linePosArray[lIdx] = px1;
            linePosArray[lIdx + 1] = py1;
            linePosArray[lIdx + 2] = pz1;

            linePosArray[lIdx + 3] = px2;
            linePosArray[lIdx + 4] = py2;
            linePosArray[lIdx + 5] = pz2;

            // Colors fading out at limits (distance factor)
            const fade = 1.0 - (dist / connectionDistance);
            
            // Let the line blend from Particle 1's color to Particle 2's color
            const r1 = particleColors[i3] * fade * 0.8;
            const g1 = particleColors[i3 + 1] * fade * 0.8;
            const b1 = particleColors[i3 + 2] * fade * 0.8;

            const r2 = particleColors[j3] * fade * 0.8;
            const g2 = particleColors[j3 + 1] * fade * 0.8;
            const b2 = particleColors[j3 + 2] * fade * 0.8;

            lineColorArray[lIdx] = r1;
            lineColorArray[lIdx + 1] = g1;
            lineColorArray[lIdx + 2] = b1;

            lineColorArray[lIdx + 3] = r2;
            lineColorArray[lIdx + 4] = g2;
            lineColorArray[lIdx + 5] = b2;

            lineIndex++;
          }
        }
      }

      // Reset coordinates of any unused line vertices in buffer so they don't draw lines to origin
      for (let i = lineIndex; i < maxLines; i++) {
        const lIdx = i * 6;
        linePosArray[lIdx] = 0;
        linePosArray[lIdx + 1] = 0;
        linePosArray[lIdx + 2] = 0;
        linePosArray[lIdx + 3] = 0;
        linePosArray[lIdx + 4] = 0;
        linePosArray[lIdx + 5] = 0;
      }

      linePosAttr.needsUpdate = true;
      lineColorAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Handle Theme/Color changes
    const updateColors = () => {
      colors = getColors();
      const colorsArray = particlesGeometry.attributes.color.array;
      for (let i = 0; i < particleCount; i++) {
        const mixRatio = Math.random();
        const color = colors.primary.clone().lerp(colors.secondary, mixRatio);
        colorsArray[i * 3] = color.r;
        colorsArray[i * 3 + 1] = color.g;
        colorsArray[i * 3 + 2] = color.b;
      }
      particlesGeometry.attributes.color.needsUpdate = true;
    };

    // Trigger color update whenever the theme value changes
    updateColors();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
      
      // Dispose materials and geometries to prevent memory leaks
      particlesGeometry.dispose();
      pointsMaterial.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [theme]); // Re-run effect when theme updates

  return (
    <div 
      ref={containerRef} 
      className="position-absolute top-0 start-0 w-100 h-100" 
      style={{ 
        zIndex: 0, 
        pointerEvents: 'none',
        overflow: 'hidden'
      }} 
    />
  );
};

export default ThreeBackground;
