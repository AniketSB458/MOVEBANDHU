export async function initMovingTeamScene() {
  const canvas = document.querySelector("#moving-team-canvas");
  const sceneWrap = document.querySelector("#moving-team-scene");
  if (!(canvas instanceof HTMLCanvasElement) || !sceneWrap) return;

  try {
    const THREE = await import("three");
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.devicePixelRatio <= 1.5,
      powerPreference: "low-power"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(sceneWrap.clientWidth, sceneWrap.clientHeight, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, sceneWrap.clientWidth / sceneWrap.clientHeight, 0.1, 100);
    camera.position.set(-3.8, 3.25, 7.5);
    camera.lookAt(0, 1.05, 0);

    scene.add(new THREE.HemisphereLight(0xfff0f8, 0x6a4058, 2.4));
    const keyLight = new THREE.DirectionalLight(0xffedf5, 3.2);
    keyLight.position.set(-4, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0003;
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xed65a0, 19, 12);
    fillLight.position.set(3, 3.4, 2);
    scene.add(fillLight);

    const materials = {
      sofa: new THREE.MeshStandardMaterial({ color: 0xc8598f, roughness: 0.82 }),
      sofaLight: new THREE.MeshStandardMaterial({ color: 0xed9abd, roughness: 0.88 }),
      sofaDark: new THREE.MeshStandardMaterial({ color: 0x8e3c67, roughness: 0.88 }),
      fabric: new THREE.MeshStandardMaterial({ color: 0xfff4f9, roughness: 0.92 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x926248, roughness: 0.68 }),
      skin: new THREE.MeshStandardMaterial({ color: 0xc78362, roughness: 0.84 }),
      skinLight: new THREE.MeshStandardMaterial({ color: 0xe6b18c, roughness: 0.88 }),
      shirt: new THREE.MeshStandardMaterial({ color: 0x6844a1, roughness: 0.84 }),
      shirtLight: new THREE.MeshStandardMaterial({ color: 0xe4669b, roughness: 0.84 }),
      trousers: new THREE.MeshStandardMaterial({ color: 0x374b69, roughness: 0.89 }),
      trousersLight: new THREE.MeshStandardMaterial({ color: 0x4c607e, roughness: 0.89 }),
      shoe: new THREE.MeshStandardMaterial({ color: 0x372d38, roughness: 0.78 }),
      hair: new THREE.MeshStandardMaterial({ color: 0x362a30, roughness: 0.94 }),
      cardboard: new THREE.MeshStandardMaterial({ color: 0xbb9062, roughness: 0.95 }),
      cardboardLight: new THREE.MeshStandardMaterial({ color: 0xd1ad7c, roughness: 0.96 }),
      tape: new THREE.MeshStandardMaterial({ color: 0xffe6bf, roughness: 0.92 })
    };

    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    function box(parent, width, height, depth, material, x, y, z) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function sphere(parent, radius, material, x, y, z, scale = [1, 1, 1]) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 18, 14), material);
      mesh.position.set(x, y, z);
      mesh.scale.set(...scale);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function limb(parent, start, end, radius, material) {
      const from = new THREE.Vector3(...start);
      const to = new THREE.Vector3(...end);
      const direction = new THREE.Vector3().subVectors(to, from);
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.82, radius, direction.length(), 12),
        material
      );
      mesh.position.copy(from).add(to).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    const sofa = new THREE.Group();
    sofa.position.y = 0.86;
    sceneGroup.add(sofa);
    box(sofa, 2.15, 0.22, 0.82, materials.sofaDark, 0, 0, 0);
    box(sofa, 1.8, 0.34, 0.66, materials.sofa, 0, 0.31, 0.015);
    box(sofa, 1.92, 0.67, 0.2, materials.sofa, 0, 0.72, -0.29);
    box(sofa, 0.22, 0.62, 0.8, materials.sofaDark, -1.02, 0.4, 0);
    box(sofa, 0.22, 0.62, 0.8, materials.sofaDark, 1.02, 0.4, 0);
    for (const x of [-0.57, 0, 0.57]) {
      box(sofa, 0.53, 0.12, 0.56, materials.sofaLight, x, 0.54, 0.07);
      box(sofa, 0.5, 0.48, 0.12, materials.sofaLight, x, 0.81, -0.16);
      box(sofa, 0.025, 0.37, 0.016, materials.sofaDark, x + 0.19, 0.82, -0.092);
    }
    box(sofa, 1.45, 0.055, 0.025, materials.fabric, 0, 0.17, 0.424);
    for (const x of [-0.82, 0.82]) {
      for (const z of [-0.26, 0.28]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.72, 10), materials.wood);
        leg.position.set(x, -0.47, z);
        leg.rotation.z = x * 0.12;
        leg.castShadow = true;
        sofa.add(leg);
      }
    }

    const movers = [];
    for (const side of [-1, 1]) {
      const mover = new THREE.Group();
      mover.position.set(side * 1.28, 0, 0);
      mover.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
      sceneGroup.add(mover);

      const shirt = side === -1 ? materials.shirt : materials.shirtLight;
      const trousers = side === -1 ? materials.trousers : materials.trousersLight;
      const skin = side === -1 ? materials.skin : materials.skinLight;

      const torso = new THREE.Group();
      torso.position.y = 0.86;
      mover.add(torso);

      box(torso, 0.46, 0.54, 0.28, shirt, 0, 0.28, 0);
      box(torso, 0.13, 0.18, 0.035, materials.fabric, 0, 0.34, 0.142);

      const head = new THREE.Group();
      head.position.set(0, 0.56, 0.02);
      torso.add(head);
      sphere(head, 0.145, skin, 0, 0.14, 0, [0.9, 1.04, 0.88]);
      sphere(head, 0.15, materials.hair, 0, 0.25, -0.04, [0.98, 0.53, 0.94]);
      sphere(head, 0.025, materials.sofaDark, 0, 0.12, 0.135);

      const legs = [];
      for (const legSide of [-1, 1]) {
        const hip = new THREE.Group();
        hip.position.set(legSide * 0.14, 0.86, 0);
        mover.add(hip);

        limb(hip, [0, 0, 0], [0, -0.42, 0], 0.084, trousers);
        sphere(hip, 0.082, trousers, 0, -0.42, 0);

        const knee = new THREE.Group();
        knee.position.y = -0.42;
        hip.add(knee);
        limb(knee, [0, 0, 0], [0, -0.38, 0], 0.064, trousers);

        const foot = new THREE.Group();
        foot.position.set(0, -0.38, 0.06);
        knee.add(foot);
        box(foot, 0.16, 0.1, 0.28, materials.shoe, 0, 0, 0);

        legs.push({ hip, knee, foot });
      }

      const arms = [];
      for (const armSide of [-1, 1]) {
        const shoulder = new THREE.Group();
        shoulder.position.set(armSide * 0.22, 0.48, 0);
        torso.add(shoulder);

        const upperArm = new THREE.Group();
        shoulder.add(upperArm);
        limb(upperArm, [0, 0, 0], [armSide * 0.015, -0.26, 0.20], 0.072, shirt);
        sphere(upperArm, 0.068, shirt, armSide * 0.015, -0.26, 0.20);

        const forearm = new THREE.Group();
        forearm.position.set(armSide * 0.015, -0.26, 0.20);
        upperArm.add(forearm);
        limb(forearm, [0, 0, 0], [armSide * 0.015, -0.16, 0.22], 0.052, skin);

        const hand = new THREE.Group();
        hand.position.set(armSide * 0.015, -0.16, 0.22);
        forearm.add(hand);
        sphere(hand, 0.065, skin, 0, 0, 0);
        box(hand, 0.08, 0.038, 0.065, skin, 0, 0.024, 0.02);

        arms.push({ shoulder, upperArm, forearm, hand, side: armSide });
      }

      movers.push({ group: mover, torso, head, legs, arms, side });
    }

    const boxes = [];
    for (const [x, y, z, width, height, depth, material] of [
      [-2.12, 0.27, -0.45, 0.48, 0.54, 0.48, materials.cardboardLight],
      [-2.04, 0.75, -0.45, 0.34, 0.42, 0.34, materials.cardboard],
      [2.12, 0.34, -0.48, 0.62, 0.68, 0.58, materials.cardboard]
    ]) {
      const parcel = new THREE.Group();
      parcel.position.set(x, y, z);
      parcel.userData.baseY = y;
      box(parcel, width, height, depth, material, 0, 0, 0);
      box(parcel, width * 0.11, height + 0.01, depth + 0.008, materials.tape, 0, 0, 0);
      box(parcel, width + 0.01, 0.025, 0.12, materials.tape, 0, height / 2 + 0.006, 0);
      sceneGroup.add(parcel);
      boxes.push(parcel);
    }

    const floor = new THREE.Mesh(new THREE.CircleGeometry(4.1, 64), new THREE.MeshStandardMaterial({
      color: 0xf3b5d3, roughness: 1, transparent: true, opacity: 0.12
    }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.012;
    floor.receiveShadow = true;
    scene.add(floor);

    const particleCount = window.innerWidth < 760 ? 28 : 48;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index++) {
      particlePositions[index * 3] = (Math.random() - 0.5) * 7;
      particlePositions[index * 3 + 1] = Math.random() * 3 + 0.25;
      particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
      color: 0xe58bb7, size: 0.023, transparent: true, opacity: 0.56, sizeAttenuation: true
    }));
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const targetPointer = { x: 0, y: 0 };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    let frameId = null;

    function handlePointer(event) {
      const bounds = sceneWrap.getBoundingClientRect();
      targetPointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      targetPointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    }

    sceneWrap.addEventListener("pointermove", handlePointer, { passive: true });
    sceneWrap.addEventListener("pointerleave", () => {
      targetPointer.x = 0;
      targetPointer.y = 0;
    }, { passive: true });

    let previousSize = "";
    function resize() {
      const { clientWidth, clientHeight } = sceneWrap;
      const size = `${clientWidth}x${clientHeight}`;
      if (clientWidth < 1 || clientHeight < 1 || size === previousSize) return;
      previousSize = size;
      camera.aspect = clientWidth / clientHeight;
      camera.position.x = clientWidth < 480 ? -3.1 : clientWidth < 760 ? -3.5 : -3.8;
      camera.position.z = clientWidth < 480 ? 8.2 : clientWidth < 760 ? 7.8 : 7.5;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(sceneWrap);
    resize();

    function scheduleRender() {
      if (frameId === null && active && !document.hidden) {
        frameId = requestAnimationFrame(render);
      }
    }

    const clock = new THREE.Clock();
    function render() {
      frameId = null;
      if (!active || document.hidden) return;
      const time = clock.getElapsedTime();
      const motion = reduceMotion.matches ? 0 : 1;

      pointer.x += (targetPointer.x - pointer.x) * 0.042;
      pointer.y += (targetPointer.y - pointer.y) * 0.042;
      camera.position.x = (window.innerWidth < 480 ? -3.1 : window.innerWidth < 760 ? -3.5 : -3.8) + pointer.x * 0.28 * motion;
      camera.position.y = 3.25 - pointer.y * 0.12 * motion;
      camera.position.z = (window.innerWidth < 480 ? 8.2 : window.innerWidth < 760 ? 7.8 : 7.5) + Math.abs(pointer.x) * 0.08 * motion;
      camera.lookAt(pointer.x * 0.07 * motion, 1.05 - pointer.y * 0.04 * motion, 0);

      const walkCadence = 2.4;
      const cycle = time * walkCadence;
      const moverHeights = [];

      movers.forEach(({ group, torso, head, legs, arms, side }, index) => {
        const gait = cycle + (index === 0 ? 0 : Math.PI * 0.88);
        const verticalDip = (Math.sin(gait * 2) * 0.02 - 0.008) * motion;
        group.position.y = Math.max(-0.025, verticalDip);
        moverHeights.push(group.position.y);

        group.position.z = Math.sin(gait) * 0.015 * motion;

        torso.rotation.x = -0.07 * motion;
        torso.rotation.z = Math.sin(gait) * 0.025 * motion;
        torso.rotation.y = Math.cos(gait) * 0.02 * motion;

        head.rotation.x = (0.06 + Math.sin(gait * 2) * 0.012) * motion;
        head.rotation.y = (-side * 0.08 + Math.sin(gait) * 0.02) * motion;

        legs.forEach(({ hip, knee, foot }, legIndex) => {
          const legPhase = gait + legIndex * Math.PI;
          const stride = Math.sin(legPhase);
          hip.rotation.x = stride * 0.3 * motion;

          if (stride > 0) {
            knee.rotation.x = Math.sin(legPhase) * 0.54 * motion;
            foot.rotation.x = -Math.sin(legPhase) * 0.18 * motion;
          } else {
            knee.rotation.x = 0.08 * (1 + Math.abs(stride) * 0.1) * motion;
            foot.rotation.x = 0;
          }
        });

        arms.forEach(({ upperArm, forearm }) => {
          upperArm.rotation.x = Math.sin(gait * 2) * 0.016 * motion;
          forearm.rotation.x = Math.sin(gait * 2 + 0.4) * 0.014 * motion;
        });
      });

      const leftY = moverHeights[0] || 0;
      const rightY = moverHeights[1] || 0;
      const avgY = (leftY + rightY) * 0.5;

      sofa.position.y = 0.86 + avgY;
      sofa.rotation.z = (rightY - leftY) * 0.42 * motion;
      sofa.rotation.x = Math.sin(cycle * 0.9) * 0.012 * motion;
      sofa.position.z = Math.sin(cycle * 0.5) * 0.015 * motion;

      sceneGroup.position.x = Math.sin(time * 0.35) * 0.08 * motion;
      sceneGroup.rotation.y = pointer.x * 0.06 * motion + Math.sin(time * 0.22) * 0.01 * motion;

      boxes.forEach((parcel, index) => {
        parcel.rotation.y = Math.sin(time * 0.28 + index) * 0.02 * motion;
        if (parcel.userData.baseY !== undefined) {
          parcel.position.y = parcel.userData.baseY + Math.sin(time * 1.5 + index * 1.2) * 0.01 * motion;
        }
      });

      fillLight.intensity = (19 + Math.sin(time * 1.5) * 2.5) * motion + (1 - motion) * 19;
      fillLight.position.x = 3 + Math.cos(time * 0.6) * 0.4 * motion;

      particles.rotation.y = time * 0.014 * motion;
      particles.rotation.x = Math.sin(time * 0.16) * 0.025 * motion;

      renderer.render(scene, camera);
      scheduleRender();
    }

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) scheduleRender();
    });
    observer.observe(sceneWrap);
    document.addEventListener("visibilitychange", scheduleRender);

    sceneWrap.classList.add("webgl-ready");
    scheduleRender();
  } catch (error) {
    sceneWrap.classList.add("webgl-failed");
    console.warn("MoveBandhu 3D moving-team scene unavailable; showing the static photo.", error);
  }
}
