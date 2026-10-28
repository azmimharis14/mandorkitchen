/**
 * ====================================================================
 * PAK MANDOR — FULL THREE.JS SCROLLYTELLING ENGINE
 * Cyberpunk Dark Neon Experience (Theme: #ccff00 / Telkom University)
 * ====================================================================
 */

(function () {
    'use strict';

    // 1. DATA REPOSITORY: 10 GALLERY MOMENTS
    const galleryItemsData = [
        { id: 1, file: 'dok1.jpg', tag: '01 / Kebersamaan', title: 'Gathering & Pertemuan Perdana', desc: 'Sesi kumpul perdana seluruh anggota untuk menyelaraskan visi kegiatan dan ide keseruan komunitas ke depan.' },
        { id: 2, file: 'dok2.jpg', tag: '02 / Kreativitas & Diskusi', title: 'Sesi Berbagi Cerita', desc: 'Mendiskusikan berbagai ide seru dan kegiatan menarik yang bisa dilakukan bersama oleh komunitas.' },
        { id: 3, file: 'dok3.jpg', tag: '03 / Dapur Komunitas', title: 'Seduhan Kopi Hangat', desc: 'Menikmati seduhan kopi manis sebagai teman ngobrol dan berdiskusi santai di basecamp.' },
        { id: 4, file: 'dok4.jpg', tag: '04 / Dapur Komunitas', title: 'Cemilan Diskusi Akhir Pekan', desc: 'Menyiapkan cemilan manis bersama secara santai sebagai pelengkap keseruan kumpul akhir pekan.' },
        { id: 5, file: 'dok5.jpg', tag: '05 / Apresiasi Karya', title: 'Saling Bertukar Ide', desc: 'Sesi diskusi santai untuk saling mengapresiasi karya kreatif dan gagasan dari setiap anggota.' },
        { id: 6, file: 'dok6.jpg', tag: '06 / Gotong Royong', title: 'Kerja Bakti Dekorasi Stand', desc: 'Gotong royong merakit dan menghias dekorasi stand pameran komunitas untuk meramaikan acara kampus.' },
        { id: 7, file: 'dok7.jpg', tag: '07 / Kegiatan Sosial', title: 'Menyambut Teman Baru', desc: 'Membuka stand komunitas dan menyambut hangat teman-teman mahasiswa yang tertarik bergabung.' },
        { id: 8, file: 'dok8.jpg', tag: '08 / Berbagi Ceria', title: 'Menyebarkan Senyuman', desc: 'Berbagi kebahagiaan kecil dan menjalin interaksi akrab dengan teman-teman di sekitar kampus.' },
        { id: 9, file: 'dok9.jpg', tag: '09 / Evaluasi Positif', title: 'Program Kerja Terlaksana', desc: 'Ekspresi lega dan bahagia seluruh kru setelah menyelesaikan rangkaian program kerja luar ruangan.' },
        { id: 10, file: 'dok10.jpg', tag: '10 / Anggota Komunitas', title: 'Keluarga Besar Pak Mandor', desc: 'Potret kebersamaan seluruh kru aktif komunitas. Tali silaturahmi yang erat akan terus terjaga.' }
    ];

    // Global Audio Reactivity Bridge
    window.mandorMusicActive = false;

    // 2. INITIALIZE THREE.JS SYSTEM
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) {
        console.warn('Three.js canvas not found.');
        return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.022);

    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // 3. LIGHTING SYSTEM
    const ambientLight = new THREE.AmbientLight(0x0a1405, 2.0);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 12, 7);
    scene.add(dirLight);

    // Dynamic Pulsing Neon Lights
    const neonLimeLight = new THREE.PointLight(0xccff00, 3.5, 25);
    neonLimeLight.position.set(0, 0, 2);
    scene.add(neonLimeLight);

    const cyberCyanLight = new THREE.PointLight(0x00e5ff, 2.0, 20);
    cyberCyanLight.position.set(-3, -1, 3);
    scene.add(cyberCyanLight);

    const gallerySpotlight = new THREE.PointLight(0xccff00, 2.5, 30);
    gallerySpotlight.position.set(0, -20, 8);
    scene.add(gallerySpotlight);

    // 4. INFINITE CYBER MATRIX GRID FLOOR
    const gridHelper = new THREE.GridHelper(140, 70, 0xccff00, 0x122204);
    gridHelper.position.y = -4.5;
    scene.add(gridHelper);

    // Second lower depth grid for parallax
    const subGrid = new THREE.GridHelper(140, 35, 0x00f0ff, 0x07111a);
    subGrid.position.y = -7.5;
    scene.add(subGrid);

    // 5. GLOWING CIRCLE PARTICLE TEXTURE (PROCEDURAL)
    function createGlowPointTexture() {
        const pCanvas = document.createElement('canvas');
        pCanvas.width = 64;
        pCanvas.height = 64;
        const ctx = pCanvas.getContext('2d');
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.25, 'rgba(204, 255, 0, 0.85)');
        grad.addColorStop(0.65, 'rgba(204, 255, 0, 0.2)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(pCanvas);
    }
    const particleTexture = createGlowPointTexture();

    // 6. 3D PARTICLE FIELD (CYBER DUST & EMBERS)
    const particleCount = 1800;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const scaleArray = new Float32Array(particleCount);
    const speedArray = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
        posArray[i * 3 + 0] = (Math.random() - 0.5) * 60;
        posArray[i * 3 + 1] = Math.random() * -55 + 10;
        posArray[i * 3 + 2] = (Math.random() - 0.5) * 45;
        scaleArray[i] = Math.random() * 0.8 + 0.3;
        speedArray[i] = Math.random() * 0.02 + 0.005;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particleMat = new THREE.PointsMaterial({
        size: 0.35,
        map: particleTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        color: 0xccff00
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);

    // ====================================================================
    // 7. SECTION 1 OBJECTS: THE MANDOR CYBER ARTIFACT (HERO)
    // ====================================================================
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // Inner Chrome Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.25, 0.38, 128, 32, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
        color: 0x111111,
        metalness: 0.95,
        roughness: 0.15,
        wireframe: false
    });
    const coreKnot = new THREE.Mesh(knotGeo, knotMat);
    heroGroup.add(coreKnot);

    // Outer Lime Wireframe Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const icoMat = new THREE.MeshBasicMaterial({
        color: 0xccff00,
        wireframe: true,
        transparent: true,
        opacity: 0.38
    });
    const coreIco = new THREE.Mesh(icoGeo, icoMat);
    heroGroup.add(coreIco);

    // Gyroscope Orbital Neon Rings
    const ring1Geo = new THREE.TorusGeometry(2.6, 0.025, 16, 100);
    const ringMatLime = new THREE.MeshBasicMaterial({ color: 0xccff00 });
    const ring1 = new THREE.Mesh(ring1Geo, ringMatLime);
    ring1.rotation.x = Math.PI / 3;
    heroGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.9, 0.02, 16, 100);
    const ringMatCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const ring2 = new THREE.Mesh(ring2Geo, ringMatCyan);
    ring2.rotation.y = Math.PI / 4;
    heroGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(3.2, 0.025, 16, 100);
    const ring3 = new THREE.Mesh(ring3Geo, ringMatLime);
    ring3.rotation.z = Math.PI / 6;
    heroGroup.add(ring3);

    // Orbiting Cyber Floating Crystals / Coffee Geometries
    const satelliteCount = 6;
    const satellites = [];
    const satGroup = new THREE.Group();
    heroGroup.add(satGroup);

    for (let i = 0; i < satelliteCount; i++) {
        const satGeo = i % 2 === 0 
            ? new THREE.OctahedronGeometry(0.24, 0)
            : new THREE.CylinderGeometry(0.2, 0.2, 0.12, 8); // Cookie disk shape
        const satMat = new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0xccff00 : 0x222222,
            metalness: 0.8,
            roughness: 0.2
        });
        const satMesh = new THREE.Mesh(satGeo, satMat);
        satMesh.userData = {
            angle: (i / satelliteCount) * Math.PI * 2,
            distance: 3.5 + Math.random() * 0.8,
            speed: 0.015 + Math.random() * 0.01,
            yOffset: (Math.random() - 0.5) * 1.5,
            rotSpeed: (Math.random() - 0.5) * 0.04
        };
        satellites.push(satMesh);
        satGroup.add(satMesh);
    }

    // ====================================================================
    // 8. SECTION 2 OBJECTS: HOLOGRAPHIC DATA MONOLITH (ABOUT)
    // ====================================================================
    const aboutGroup = new THREE.Group();
    aboutGroup.position.set(3.2, -10, -1);
    scene.add(aboutGroup);

    // Hexagonal Wireframe Column
    const hexColumnGeo = new THREE.CylinderGeometry(1.4, 1.4, 4.5, 6, 4, true);
    const hexColumnMat = new THREE.MeshBasicMaterial({
        color: 0xccff00,
        wireframe: true,
        transparent: true,
        opacity: 0.28
    });
    const hexColumn = new THREE.Mesh(hexColumnGeo, hexColumnMat);
    aboutGroup.add(hexColumn);

    // Inner Glowing Prism
    const innerPrismGeo = new THREE.OctahedronGeometry(1.0, 0);
    const innerPrismMat = new THREE.MeshStandardMaterial({
        color: 0x051505,
        emissive: 0x448800,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.9
    });
    const innerPrism = new THREE.Mesh(innerPrismGeo, innerPrismMat);
    aboutGroup.add(innerPrism);

    // Floating Data Halo Rings
    const halo1Geo = new THREE.RingGeometry(1.7, 1.76, 32);
    const halo1 = new THREE.Mesh(halo1Geo, new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
    halo1.rotation.x = Math.PI / 2;
    halo1.position.y = 1.5;
    aboutGroup.add(halo1);

    const halo2 = halo1.clone();
    halo2.position.y = -1.5;
    halo2.scale.set(1.2, 1.2, 1.2);
    halo2.material = new THREE.MeshBasicMaterial({ color: 0xccff00, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
    aboutGroup.add(halo2);

    // ====================================================================
    // 9. SECTION 3 OBJECTS: 3D SPATIAL CURVED GALLERY (GALLERY)
    // ====================================================================
    const galleryGroup = new THREE.Group();
    galleryGroup.position.set(0, -20, 0);
    scene.add(galleryGroup);

    const textureLoader = new THREE.TextureLoader();
    const galleryCardMeshes = [];
    const galleryRadius = 7.0;
    const totalCards = galleryItemsData.length;
    let gallerySpinAngle = 0;
    let targetGallerySpin = 0;

    // Placeholder procedural canvas texture while image loads
    function makeCardPlaceholder(num) {
        const pCan = document.createElement('canvas');
        pCan.width = 512;
        pCan.height = 340;
        const c = pCan.getContext('2d');
        c.fillStyle = '#0a0f0a';
        c.fillRect(0, 0, 512, 340);
        c.strokeStyle = '#ccff00';
        c.lineWidth = 4;
        c.strokeRect(10, 10, 492, 320);
        c.fillStyle = '#ccff00';
        c.font = 'bold 36px monospace';
        c.fillText(`DOKUMEN #${num}`, 130, 175);
        return new THREE.CanvasTexture(pCan);
    }

    galleryItemsData.forEach((item, index) => {
        const cardHolder = new THREE.Group();
        
        // Plane Mesh for Photo
        const planeGeo = new THREE.PlaneGeometry(2.6, 1.7, 4, 4);
        const placeholderTex = makeCardPlaceholder(item.id);
        const cardMat = new THREE.MeshStandardMaterial({
            map: placeholderTex,
            roughness: 0.35,
            metalness: 0.1,
            side: THREE.DoubleSide
        });
        
        // Load actual image asynchronously with fallback handling
        textureLoader.load(
            item.file,
            (loadedTex) => {
                loadedTex.minFilter = THREE.LinearFilter;
                loadedTex.generateMipmaps = true;
                cardMat.map = loadedTex;
                cardMat.needsUpdate = true;
            },
            undefined,
            (err) => {
                console.warn('Texture note: Gunakan local server (Live Server) agar browser mengizinkan loading texture WebGL:', item.file);
            }
        );

        const photoMesh = new THREE.Mesh(planeGeo, cardMat);
        cardHolder.add(photoMesh);

        // Neon Border Frame
        const wireGeo = new THREE.EdgesGeometry(planeGeo);
        const wireMat = new THREE.LineBasicMaterial({ color: 0xccff00, linewidth: 2 });
        const wireFrame = new THREE.LineSegments(wireGeo, wireMat);
        cardHolder.add(wireFrame);

        // Backplate dark metallic shield
        const backGeo = new THREE.PlaneGeometry(2.64, 1.74);
        const backMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9, metalness: 0.1 });
        const backMesh = new THREE.Mesh(backGeo, backMat);
        backMesh.position.z = -0.01;
        backMesh.rotation.y = Math.PI;
        cardHolder.add(backMesh);

        // Positioning in a cylinder arc
        cardHolder.userData = {
            id: item.id,
            index: index,
            itemData: item,
            baseAngle: (index / totalCards) * Math.PI * 2,
            targetScale: 1.0,
            photoMesh: photoMesh,
            wireFrame: wireFrame
        };

        galleryCardMeshes.push(cardHolder);
        galleryGroup.add(cardHolder);
    });

    function updateGalleryPositions(extraRotation = 0) {
        galleryCardMeshes.forEach(card => {
            const angle = card.userData.baseAngle + extraRotation;
            const x = Math.sin(angle) * galleryRadius;
            const z = Math.cos(angle) * galleryRadius;
            card.position.set(x, 0, z);
            card.rotation.y = angle;
        });
    }
    updateGalleryPositions(0);

    // ====================================================================
    // 10. SECTION 4 OBJECTS: 4 CYBER DIVISION PYLONS (TEAM)
    // ====================================================================
    const teamGroup = new THREE.Group();
    teamGroup.position.set(0, -30, 0);
    scene.add(teamGroup);

    const divisionPylons = [];
    const pylonXPositions = [-4.8, -1.6, 1.6, 4.8];
    const divisionColors = [0xccff00, 0x00f0ff, 0xccff00, 0x00f0ff];

    for (let i = 0; i < 4; i++) {
        const pylonHolder = new THREE.Group();
        pylonHolder.position.set(pylonXPositions[i], 0, 0);

        // Vertical Glowing Tube
        const tubeGeo = new THREE.CylinderGeometry(0.18, 0.28, 4.0, 16);
        const tubeMat = new THREE.MeshStandardMaterial({
            color: 0x111111,
            metalness: 0.9,
            roughness: 0.2,
            wireframe: false
        });
        const tube = new THREE.Mesh(tubeGeo, tubeMat);
        pylonHolder.add(tube);

        // Neon Wireframe Rings along the pillar
        for (let r = -1.5; r <= 1.5; r += 0.8) {
            const ringG = new THREE.TorusGeometry(0.42, 0.02, 8, 24);
            const ringM = new THREE.MeshBasicMaterial({ color: divisionColors[i] });
            const ringMesh = new THREE.Mesh(ringG, ringM);
            ringMesh.position.y = r;
            ringMesh.rotation.x = Math.PI / 2;
            pylonHolder.add(ringMesh);
        }

        // Floating Diamond Beacon on Top
        const topGeo = new THREE.OctahedronGeometry(0.35, 0);
        const topMat = new THREE.MeshBasicMaterial({ color: divisionColors[i], wireframe: true });
        const topMesh = new THREE.Mesh(topGeo, topMat);
        topMesh.position.y = 2.4;
        pylonHolder.add(topMesh);

        pylonHolder.userData = { topMesh: topMesh, index: i };
        divisionPylons.push(pylonHolder);
        teamGroup.add(pylonHolder);
    }

    // Connective laser cyber-lines between divisions
    const lineMat = new THREE.LineBasicMaterial({ color: 0xccff00, transparent: true, opacity: 0.45 });
    const linePoints = [
        new THREE.Vector3(pylonXPositions[0], 2.4, 0),
        new THREE.Vector3(pylonXPositions[1], 2.4, 0),
        new THREE.Vector3(pylonXPositions[2], 2.4, 0),
        new THREE.Vector3(pylonXPositions[3], 2.4, 0)
    ];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const laserNetwork = new THREE.Line(lineGeo, lineMat);
    teamGroup.add(laserNetwork);

    // ====================================================================
    // 11. SECTION 5 OBJECTS: RADAR TELEPORT BEACON (CONNECT)
    // ====================================================================
    const connectGroup = new THREE.Group();
    connectGroup.position.set(0, -40, 0);
    scene.add(connectGroup);

    // Concentric Pulsing Sonar Rings
    const radarRings = [];
    for (let i = 0; i < 4; i++) {
        const ringGeo = new THREE.RingGeometry(0.8 * (i + 1), 0.85 * (i + 1), 48);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xccff00,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.6 - i * 0.12
        });
        const rMesh = new THREE.Mesh(ringGeo, ringMat);
        rMesh.rotation.x = Math.PI / 2;
        rMesh.position.y = -1.5;
        rMesh.userData = { baseScale: 1.0, speed: 0.02 + i * 0.005 };
        radarRings.push(rMesh);
        connectGroup.add(rMesh);
    }

    // Floating Holographic GPS Pin
    const pinGroup = new THREE.Group();
    pinGroup.position.y = 0.5;
    const pinGeo = new THREE.ConeGeometry(0.45, 1.2, 4);
    const pinMat = new THREE.MeshStandardMaterial({
        color: 0xccff00,
        emissive: 0x336600,
        metalness: 0.8,
        roughness: 0.2
    });
    const pinMesh = new THREE.Mesh(pinGeo, pinMat);
    pinMesh.rotation.x = Math.PI; // point down
    pinGroup.add(pinMesh);

    const pinTopSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    pinTopSphere.position.y = 0.6;
    pinGroup.add(pinTopSphere);

    connectGroup.add(pinGroup);

    // ====================================================================
    // 12. SCROLLYTELLING WAYPOINTS & INTERPOLATION ENGINE
    // ====================================================================
    const waypoints = [
        { progress: 0.00, pos: new THREE.Vector3(0, 0, 8.0), lookAt: new THREE.Vector3(0, 0, 0) },
        { progress: 0.22, pos: new THREE.Vector3(-2.2, -10, 7.2), lookAt: new THREE.Vector3(1.8, -10, 0) },
        { progress: 0.52, pos: new THREE.Vector3(0, -20, 8.8), lookAt: new THREE.Vector3(0, -20, 0) },
        { progress: 0.78, pos: new THREE.Vector3(2.0, -30, 7.4), lookAt: new THREE.Vector3(-1.0, -30, 0) },
        { progress: 1.00, pos: new THREE.Vector3(0, -40, 7.8), lookAt: new THREE.Vector3(0, -40.5, 0) }
    ];

    const currentTargetPos = new THREE.Vector3(0, 0, 8.0);
    const currentTargetLookAt = new THREE.Vector3(0, 0, 0);
    const currentCameraLookAt = new THREE.Vector3(0, 0, 0);

    function updateScrollWaypoints() {
        const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const rawProgress = Math.max(0, Math.min(1, window.scrollY / scrollMax));

        // Find surrounding waypoints
        let pA = waypoints[0];
        let pB = waypoints[waypoints.length - 1];

        for (let i = 0; i < waypoints.length - 1; i++) {
            if (rawProgress >= waypoints[i].progress && rawProgress <= waypoints[i + 1].progress) {
                pA = waypoints[i];
                pB = waypoints[i + 1];
                break;
            }
        }

        const segmentProgress = (rawProgress - pA.progress) / (pB.progress - pA.progress || 1);
        // Smooth cubic ease for natural cinematic camera curves
        const eased = segmentProgress < 0.5 
            ? 4 * segmentProgress * segmentProgress * segmentProgress 
            : 1 - Math.pow(-2 * segmentProgress + 2, 3) / 2;

        currentTargetPos.lerpVectors(pA.pos, pB.pos, eased);
        currentTargetLookAt.lerpVectors(pA.lookAt, pB.lookAt, eased);
        
        // Auto-spin 3D gallery carousel as user scrolls through gallery section
        if (rawProgress >= 0.40 && rawProgress <= 0.65) {
            const galleryLocalProgress = (rawProgress - 0.40) / 0.25;
            targetGallerySpin = -galleryLocalProgress * Math.PI * 1.5;
        }
    }
    window.addEventListener('scroll', updateScrollWaypoints, { passive: true });

    // ====================================================================
    // 13. MOUSE PARALLAX & RAYCASTING INTERACTIVITY
    // ====================================================================
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    window.addEventListener('mousemove', (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Touch support for mobile parallax
    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            targetMouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
            targetMouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
        }
    }, { passive: true });

    // Interactive Drag to Rotate 3D Gallery
    let isDraggingGallery = false;
    let hasDragged = false;
    let prevPointerX = 0;

    window.addEventListener('mousedown', (e) => {
        // Only trigger drag if near gallery or if user holds shift/drag
        if (window.scrollY > window.innerHeight * 1.0 && window.scrollY < window.innerHeight * 4.0) {
            isDraggingGallery = true;
            hasDragged = false;
            prevPointerX = e.clientX;
        }
    });

    window.addEventListener('mouseup', () => {
        isDraggingGallery = false;
    });

    window.addEventListener('mousemove', (e) => {
        if (isDraggingGallery) {
            const delta = e.clientX - prevPointerX;
            if (Math.abs(delta) > 3) hasDragged = true;
            targetGallerySpin += delta * 0.005;
            prevPointerX = e.clientX;
        }
    });

    // Raycaster for Hover & Click on 3D Gallery Cards
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();
    let hoveredCard = null;

    window.addEventListener('mousemove', (e) => {
        mouseVector.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouseVector.y = -(e.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouseVector, camera);
        const clickablePlanes = galleryCardMeshes.map(c => c.userData.photoMesh);
        const intersects = raycaster.intersectObjects(clickablePlanes);

        if (intersects.length > 0) {
            const parentCard = intersects[0].object.parent;
            if (hoveredCard !== parentCard) {
                if (hoveredCard) {
                    hoveredCard.userData.targetScale = 1.0;
                    hoveredCard.userData.wireFrame.material.color.setHex(0xccff00);
                }
                hoveredCard = parentCard;
                hoveredCard.userData.targetScale = 1.15;
                hoveredCard.userData.wireFrame.material.color.setHex(0x00f0ff);
            }
        } else if (hoveredCard) {
            hoveredCard.userData.targetScale = 1.0;
            hoveredCard.userData.wireFrame.material.color.setHex(0xccff00);
            hoveredCard = null;
        }
    });

    // Click on 3D Card opens detail lightbox/modal
    window.addEventListener('click', (e) => {
        if (e.target.closest('button, a, input, #music-widget-container, #threejs-photo-modal')) {
            return;
        }
        if (hasDragged) {
            hasDragged = false;
            return;
        }
        if (hoveredCard && hoveredCard.userData.itemData) {
            open3DPhotoModal(hoveredCard.userData.itemData);
        }
    });

    // Public API to rotate 3D gallery from UI buttons
    window.rotate3DGallery = function (direction) {
        targetGallerySpin += direction * (Math.PI * 2 / totalCards);
    };

    // Public 3D Lightbox Modal Handler
    function open3DPhotoModal(data) {
        let modal = document.getElementById('threejs-photo-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'threejs-photo-modal';
            modal.innerHTML = `
                <div class="modal-backdrop" id="modal-backdrop"></div>
                <div class="modal-card">
                    <button class="modal-close" id="modal-close-btn">&times;</button>
                    <div class="modal-media">
                        <img id="modal-img" src="" alt="Detail Foto">
                    </div>
                    <div class="modal-info">
                        <span class="modal-tag" id="modal-tag"></span>
                        <h3 class="modal-title" id="modal-title"></h3>
                        <p class="modal-desc" id="modal-desc"></p>
                        <div class="modal-status">
                            <i class="bi bi-shield-check"></i> MANDOR 3D ARCHIVE RECORD
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            document.getElementById('modal-close-btn').addEventListener('click', close3DModal);
            document.getElementById('modal-backdrop').addEventListener('click', close3DModal);
        }

        document.getElementById('modal-img').src = data.file;
        document.getElementById('modal-tag').textContent = data.tag;
        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-desc').textContent = data.desc;
        modal.classList.add('active');
    }

    function close3DModal() {
        const modal = document.getElementById('threejs-photo-modal');
        if (modal) modal.classList.remove('active');
    }

    // ====================================================================
    // 14. ANIMATION & RENDER LOOP (60 FPS)
    // ====================================================================
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();
        const delta = clock.getDelta();

        // Smooth Mouse Lerp
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Camera Smooth Position & LookAt Lerp
        camera.position.lerp(currentTargetPos, 0.055);
        
        // Add subtle mouse parallax offset to camera position
        camera.position.x += mouseX * 0.35;
        camera.position.y += -mouseY * 0.25;

        currentCameraLookAt.lerp(currentTargetLookAt, 0.06);
        camera.lookAt(currentCameraLookAt);

        // Music reactivity factor
        const isMusicOn = window.mandorMusicActive === true;
        const bassPulse = isMusicOn ? Math.sin(elapsedTime * 9) * 0.08 : 0;
        const lightPulse = isMusicOn ? Math.sin(elapsedTime * 8) * 1.5 : 0;

        // Section 1: Hero Core Animation
        coreKnot.rotation.x = elapsedTime * 0.4;
        coreKnot.rotation.y = elapsedTime * 0.6;
        coreKnot.scale.setScalar(1.0 + bassPulse);

        coreIco.rotation.x = -elapsedTime * 0.2;
        coreIco.rotation.z = elapsedTime * 0.3;

        ring1.rotation.z = elapsedTime * 0.5;
        ring2.rotation.x = elapsedTime * 0.4;
        ring3.rotation.y = -elapsedTime * 0.45;

        neonLimeLight.intensity = 3.5 + lightPulse;

        // Animate Hero Satellites
        satellites.forEach(sat => {
            const u = sat.userData;
            u.angle += u.speed * (isMusicOn ? 1.8 : 1.0);
            sat.position.x = Math.cos(u.angle) * u.distance;
            sat.position.z = Math.sin(u.angle) * u.distance;
            sat.position.y = Math.sin(elapsedTime * 2 + u.angle) * 0.6 + u.yOffset;
            sat.rotation.x += u.rotSpeed;
            sat.rotation.y += u.rotSpeed;
        });

        // Hero Tilt toward mouse cursor
        heroGroup.rotation.y = mouseX * 0.4;
        heroGroup.rotation.x = -mouseY * 0.3;

        // Section 2: About Monolith Animation
        hexColumn.rotation.y = -elapsedTime * 0.25;
        innerPrism.rotation.x = elapsedTime * 0.5;
        innerPrism.rotation.y = elapsedTime * 0.7;
        halo1.rotation.z = elapsedTime * 0.8;
        halo2.rotation.z = -elapsedTime * 0.6;

        // Section 3: 3D Gallery Spin & Hover Lerp
        gallerySpinAngle += (targetGallerySpin - gallerySpinAngle) * 0.08;
        updateGalleryPositions(gallerySpinAngle);

        galleryCardMeshes.forEach(card => {
            const currentScale = card.scale.x;
            const targetScale = card.userData.targetScale;
            if (Math.abs(currentScale - targetScale) > 0.001) {
                const s = currentScale + (targetScale - currentScale) * 0.12;
                card.scale.set(s, s, s);
            }
        });

        // Section 4: Team Pylons Animation
        divisionPylons.forEach((pylon, idx) => {
            pylon.userData.topMesh.rotation.y = elapsedTime * (0.8 + idx * 0.2);
            pylon.userData.topMesh.position.y = 2.4 + Math.sin(elapsedTime * 2 + idx) * 0.15;
        });

        // Section 5: Radar Rings Pulse Animation
        radarRings.forEach(ring => {
            ring.userData.baseScale += ring.userData.speed;
            if (ring.userData.baseScale > 1.6) ring.userData.baseScale = 0.4;
            ring.scale.set(ring.userData.baseScale, ring.userData.baseScale, 1);
            ring.material.opacity = Math.max(0, 0.7 - (ring.userData.baseScale - 0.4) * 0.55);
        });
        pinGroup.rotation.y = elapsedTime * 1.2;

        // Background Cyber Floor Grid Endless Scroll
        gridHelper.position.z = (elapsedTime * 2.5) % 2;
        subGrid.position.z = (elapsedTime * 1.2) % 4;

        // Drift Floating Particles
        const positions = particleGeo.attributes.position.array;
        const particleSpeedMult = isMusicOn ? 2.5 : 1.0;
        for (let i = 0; i < particleCount; i++) {
            positions[i * 3 + 1] += speedArray[i] * particleSpeedMult;
            if (positions[i * 3 + 1] > 10) {
                positions[i * 3 + 1] = -45;
            }
        }
        particleGeo.attributes.position.needsUpdate = true;

        // Final Render
        renderer.render(scene, camera);
    }

    // ====================================================================
    // 15. RESPONSIVE RESIZE LISTENER
    // ====================================================================
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    // Trigger initial waypoint sync and start loop
    updateScrollWaypoints();
    animate();

    console.log('%c PAK MANDOR %c 3D Scrollytelling Engine Online ', 'background:#ccff00; color:#000; font-weight:bold;', 'background:#000; color:#ccff00;');
})();
