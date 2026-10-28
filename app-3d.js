/**
 * ====================================================================
 * PAK MANDOR — 100% PURE THREE.JS VIRTUAL BASECAMP
 * Cyberpunk 3D World (No 2D scrolling layout, 100% 3D spatial space)
 * ====================================================================
 */

(function () {
    'use strict';

    // 1. DATA REPOSITORIES
    const galleryItems = [
        { id: 1, file: 'dok1.jpg', tag: '01 / KEBERSAMAAN', title: 'Gathering & Pertemuan Perdana', desc: 'Sesi kumpul perdana seluruh anggota untuk menyelaraskan visi kegiatan dan ide keseruan komunitas ke depan.' },
        { id: 2, file: 'dok2.jpg', tag: '02 / KREATIVITAS & DISKUSI', title: 'Sesi Berbagi Cerita', desc: 'Mendiskusikan berbagai ide seru dan kegiatan menarik yang bisa dilakukan bersama oleh komunitas.' },
        { id: 3, file: 'dok3.jpg', tag: '03 / DAPUR KOMUNITAS', title: 'Seduhan Kopi Hangat', desc: 'Menikmati seduhan kopi manis sebagai teman ngobrol dan berdiskusi santai di basecamp.' },
        { id: 4, file: 'dok4.jpg', tag: '04 / DAPUR KOMUNITAS', title: 'Cemilan Diskusi Akhir Pekan', desc: 'Menyiapkan cemilan manis bersama secara santai sebagai pelengkap keseruan kumpul akhir pekan.' },
        { id: 5, file: 'dok5.jpg', tag: '05 / APRESIASI KARYA', title: 'Saling Bertukar Ide', desc: 'Sesi diskusi santai untuk saling mengapresiasi karya kreatif dan gagasan dari setiap anggota.' },
        { id: 6, file: 'dok6.jpg', tag: '06 / GOTONG ROYONG', title: 'Kerja Bakti Dekorasi Stand', desc: 'Gotong royong merakit dan menghias dekorasi stand pameran komunitas untuk meramaikan acara kampus.' },
        { id: 7, file: 'dok7.jpg', tag: '07 / KEGIATAN SOSIAL', title: 'Menyambut Teman Baru', desc: 'Membuka stand komunitas dan menyambut hangat teman-teman mahasiswa yang tertarik bergabung.' },
        { id: 8, file: 'dok8.jpg', tag: '08 / BERBAGI CERIA', title: 'Menyebarkan Senyuman', desc: 'Berbagi kebahagiaan kecil dan menjalin interaksi akrab dengan teman-teman di sekitar kampus.' },
        { id: 9, file: 'dok9.jpg', tag: '09 / EVALUASI POSITIF', title: 'Program Kerja Terlaksana', desc: 'Ekspresi lega dan bahagia seluruh kru setelah menyelesaikan rangkaian program kerja luar ruangan.' },
        { id: 10, file: 'dok10.jpg', tag: '10 / ANGGOTA KOMUNITAS', title: 'Keluarga Besar Pak Mandor', desc: 'Potret kebersamaan seluruh kru aktif komunitas. Tali silaturahmi yang erat akan terus terjaga.' }
    ];

    const teamDivisions = [
        {
            title: "KEGIATAN & ACARA",
            role: "Event & Basecamp Division",
            desc: "Mengatur jadwal kumpul rutin, merancang agenda kuliner kreatif, serta mengelola operasional basecamp komunitas.",
            color: "#ccff00"
        },
        {
            title: "KREATIF & DOKUMENTASI",
            role: "Visual Production Division",
            desc: "Mengabadikan setiap momen kebersamaan, merancang portofolio digital 3D, serta membangun identitas visual komunitas.",
            color: "#00f0ff"
        },
        {
            title: "HUBUNGAN MASYARAKAT",
            role: "Public Relations Division",
            desc: "Mengelola kanal Instagram @_pakmandor, admin pesan WhatsApp, serta menjalin kolaborasi antar-organisasi kampus.",
            color: "#ccff00"
        },
        {
            title: "LOGISTIK & PERLENGKAPAN",
            role: "Inventory & Supply Division",
            desc: "Menjamin ketersediaan bahan pembuatan kreasi kuliner, merawat peralatan seduh kopi, dan perlengkapan event.",
            color: "#00f0ff"
        }
    ];

    const socialLinks = [
        { title: "KAMPUS TELKOM", url: "https://maps.app.goo.gl/yB9Szj77yx2RWXoR6", subtitle: "Bandung, Jawa Barat (Basecamp)", icon: "📍" },
        { title: "INSTAGRAM RESMI", url: "https://www.instagram.com/_pakmandor/", subtitle: "@_pakmandor (Galeri Visual)", icon: "📸" },
        { title: "WHATSAPP ADMIN", url: "https://api.whatsapp.com/send/?phone=6281343139894", subtitle: "+62 813-4313-9894 (Kolaborasi)", icon: "💬" }
    ];

    // 2. SETUP SCENE, CAMERA, RENDERER
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050705, 0.022);

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 10, 22);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
    });
    renderer.setClearColor(0x040604, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // OrbitControls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // prevent clipping through floor
    controls.minDistance = 3;
    controls.maxDistance = 50;
    controls.target.set(0, 2, 0);

    // 3. LIGHTING SYSTEM
    const ambientLight = new THREE.AmbientLight(0x0f180f, 2.5);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.4);
    mainLight.position.set(10, 20, 15);
    scene.add(mainLight);

    // Central Green Point Light
    const corePointLight = new THREE.PointLight(0xccff00, 4.0, 35);
    corePointLight.position.set(0, 4, 0);
    scene.add(corePointLight);

    // Cyan Fill Light
    const cyanLight = new THREE.PointLight(0x00e5ff, 2.5, 30);
    cyanLight.position.set(-10, 6, 8);
    scene.add(cyanLight);

    // 4. ENVIRONMENT & CYBER PLATFORM FLOOR
    // Main Hexagonal Ground Platform
    const platformGeo = new THREE.CylinderGeometry(28, 29, 0.8, 8);
    const platformMat = new THREE.MeshStandardMaterial({
        color: 0x090e09,
        roughness: 0.35,
        metalness: 0.8
    });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = -0.4;
    scene.add(platform);

    // Platform Outer Neon Edge
    const edgeGeo = new THREE.RingGeometry(27.8, 28.2, 8);
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0xccff00, side: THREE.DoubleSide });
    const platformEdge = new THREE.Mesh(edgeGeo, edgeMat);
    platformEdge.rotation.x = Math.PI / 2;
    platformEdge.position.y = 0.02;
    scene.add(platformEdge);

    // Cyber Grid Floor
    const grid = new THREE.GridHelper(56, 28, 0xccff00, 0x122508);
    grid.position.y = 0.03;
    scene.add(grid);

    // Floating Atmospheric Particles
    const particleCount = 1200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3 + 0] = (Math.random() - 0.5) * 60;
        particlePositions[i * 3 + 1] = Math.random() * 20 + 0.5;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Particle Texture
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 64; pCanvas.height = 64;
    const pCtx = pCanvas.getContext('2d');
    const grad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, '#ccff00');
    grad.addColorStop(1, 'transparent');
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 64, 64);
    const pTex = new THREE.CanvasTexture(pCanvas);

    const particleMat = new THREE.PointsMaterial({
        size: 0.45,
        map: pTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ====================================================================
    // 5. HELPER: 3D HOLOGRAPHIC CANVAS TEXTURE CREATOR
    // ====================================================================
    function createHoloCanvas({
        width = 1024,
        height = 512,
        badge = '',
        title = '',
        subtitle = '',
        desc = '',
        meta = '',
        primaryColor = '#ccff00',
        bgColor = 'rgba(7, 12, 7, 0.88)'
    }) {
        const can = document.createElement('canvas');
        can.width = width;
        can.height = height;
        const ctx = can.getContext('2d');

        // Background
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);

        // Cyber Grid Lines on background
        ctx.strokeStyle = 'rgba(204, 255, 0, 0.05)';
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 40) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
        }
        for (let y = 0; y < height; y += 40) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
        }

        // Glowing Border & Corner Tech Accents
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, width - 20, height - 20);

        // Tech Corner brackets
        const bLen = 30;
        ctx.fillStyle = primaryColor;
        ctx.fillRect(10, 10, bLen, 10);
        ctx.fillRect(10, 10, 10, bLen);
        ctx.fillRect(width - 10 - bLen, 10, bLen, 10);
        ctx.fillRect(width - 20, 10, 10, bLen);
        ctx.fillRect(10, height - 20, bLen, 10);
        ctx.fillRect(10, height - 10 - bLen, 10, bLen);
        ctx.fillRect(width - 10 - bLen, height - 20, bLen, 10);
        ctx.fillRect(width - 20, height - 10 - bLen, 10, bLen);

        let curY = 55;

        // Badge Pill
        if (badge) {
            ctx.fillStyle = primaryColor;
            ctx.font = 'bold 22px "Space Grotesk", sans-serif';
            ctx.fillText(`[ ${badge.toUpperCase()} ]`, 35, curY);
            curY += 50;
        }

        // Main Title
        if (title) {
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 44px "Space Grotesk", sans-serif';
            ctx.fillText(title, 35, curY);
            curY += 45;
        }

        // Subtitle
        if (subtitle) {
            ctx.fillStyle = primaryColor;
            ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(subtitle, 35, curY);
            curY += 40;
        }

        // Divider
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(35, curY);
        ctx.lineTo(width - 35, curY);
        ctx.stroke();
        curY += 35;

        // Description Paragraph wrapped nicely
        if (desc) {
            ctx.fillStyle = '#c8d4c8';
            ctx.font = '400 26px "Plus Jakarta Sans", sans-serif';
            const words = desc.split(' ');
            let line = '';
            const maxW = width - 70;
            const lineH = 38;

            for (let n = 0; n < words.length; n++) {
                const testLine = line + words[n] + ' ';
                const metrics = ctx.measureText(testLine);
                if (metrics.width > maxW && n > 0) {
                    ctx.fillText(line, 35, curY);
                    line = words[n] + ' ';
                    curY += lineH;
                } else {
                    line = testLine;
                }
            }
            ctx.fillText(line, 35, curY);
        }

        // Footer Metadata
        if (meta) {
            ctx.fillStyle = primaryColor;
            ctx.font = 'bold 20px "Space Grotesk", monospace';
            ctx.fillText(`⚡ ${meta}`, 35, height - 30);
        }

        const tex = new THREE.CanvasTexture(can);
        tex.minFilter = THREE.LinearFilter;
        return tex;
    }

    // ====================================================================
    // 6. ZONE 1: CENTRAL MANDOR CORE (WELCOME STAND & KINETIC ARTIFACT)
    // ====================================================================
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0, 0);
    scene.add(coreGroup);

    // Multi-tier Pedestal
    const basePillarGeo = new THREE.CylinderGeometry(2.4, 2.8, 1.2, 16);
    const basePillarMat = new THREE.MeshStandardMaterial({ color: 0x0c140c, metalness: 0.9, roughness: 0.2 });
    const basePillar = new THREE.Mesh(basePillarGeo, basePillarMat);
    basePillar.position.y = 0.6;
    coreGroup.add(basePillar);

    const baseRingGeo = new THREE.RingGeometry(2.8, 3.2, 32);
    const baseRingMat = new THREE.MeshBasicMaterial({ color: 0xccff00, side: THREE.DoubleSide });
    const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.05;
    coreGroup.add(baseRing);

    // Giant 3D Holographic Main Signboard
    const mainTitleTex = createHoloCanvas({
        width: 1024,
        height: 480,
        badge: 'KOMUNITAS MAHASISWA TELKOM UNIVERSITY',
        title: 'PAK MANDOR (MANDOR KITCHEN)',
        subtitle: 'CREATIVE CULINARY & COFFEE CULTURE COMMUNITY',
        desc: 'Selamat datang di Virtual Basecamp 3D Pak Mandor. Jelajahi galeri arsip dokumentasi, kenali divisi kami, dan nikmati playlist musik resmi langsung di ruang 3D.',
        meta: 'STATION STATUS: ONLINE • ALL SYSTEMS NOMINAL'
    });
    const mainTitleBoard = new THREE.Mesh(
        new THREE.PlaneGeometry(7.5, 3.5),
        new THREE.MeshBasicMaterial({ map: mainTitleTex, side: THREE.DoubleSide, transparent: true, opacity: 0.95 })
    );
    mainTitleBoard.position.set(0, 4.8, -1.8);
    coreGroup.add(mainTitleBoard);

    // Stylized 3D Coffee Cup & Saucer
    const cupGroup = new THREE.Group();
    cupGroup.position.set(0, 1.6, 0);
    coreGroup.add(cupGroup);

    const cupGeo = new THREE.CylinderGeometry(0.75, 0.55, 1.0, 24);
    const cupMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.2 });
    const cupMesh = new THREE.Mesh(cupGeo, cupMat);
    cupGroup.add(cupMesh);

    // Coffee Liquid (Dark Roast Neon Amber)
    const liquidGeo = new THREE.CylinderGeometry(0.72, 0.72, 0.05, 24);
    const liquidMat = new THREE.MeshStandardMaterial({ color: 0x442200, roughness: 0.1 });
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = 0.45;
    cupGroup.add(liquidMesh);

    // Kinetic Orbiting Gyro Rings
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.03, 16, 64), new THREE.MeshBasicMaterial({ color: 0xccff00 }));
    ring1.rotation.x = Math.PI / 3;
    cupGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.02, 16, 64), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
    ring2.rotation.y = Math.PI / 4;
    cupGroup.add(ring2);

    // Orbiting Floating Soft Cookies in 3D
    const cookieGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.1, 16);
    const cookieMat = new THREE.MeshStandardMaterial({ color: 0x996633, roughness: 0.8 });
    const cookies = [];
    for (let c = 0; c < 4; c++) {
        const cMesh = new THREE.Mesh(cookieGeo, cookieMat);
        cMesh.userData = { angle: (c / 4) * Math.PI * 2, radius: 2.5, speed: 0.02 };
        cupGroup.add(cMesh);
        cookies.push(cMesh);
    }

    // ====================================================================
    // 7. ZONE 2: 3D PHOTO EXHIBITION PAVILION (10 DOKUMENTASI)
    // ====================================================================
    const galleryGroup = new THREE.Group();
    scene.add(galleryGroup);

    const galleryRadius = 16.5;
    const totalPhotos = galleryItems.length;
    const photoMeshes = [];
    const textureLoader = new THREE.TextureLoader();

    // Signboard atop Gallery
    const gallerySignTex = createHoloCanvas({
        width: 1024,
        height: 256,
        badge: 'ARSIP VISUAL KEGIATAN',
        title: 'PAVILIUN GALERI FOTO 3D',
        subtitle: 'Klik bingkai foto untuk fokus kamera dan membaca kisah kegiatan.',
        meta: '10 EXHIBITS ARCHIVED'
    });
    const gallerySign = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 2),
        new THREE.MeshBasicMaterial({ map: gallerySignTex, side: THREE.DoubleSide, transparent: true })
    );
    gallerySign.position.set(0, 7.5, -galleryRadius + 1.5);
    galleryGroup.add(gallerySign);

    galleryItems.forEach((item, idx) => {
        const standHolder = new THREE.Group();
        // Fan out in an arc facing center
        const angle = ((idx - 4.5) / 5) * (Math.PI * 0.48);
        const x = Math.sin(angle) * galleryRadius;
        const z = -Math.cos(angle) * galleryRadius;

        standHolder.position.set(x, 0, z);
        standHolder.rotation.y = angle + Math.PI; // Face toward center

        // Pedestal
        const pedMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(1.4, 1.6, 0.4, 8),
            new THREE.MeshStandardMaterial({ color: 0x0c140c, roughness: 0.4 })
        );
        pedMesh.position.y = 0.2;
        standHolder.add(pedMesh);

        // Photo Frame (3.6 x 2.4)
        const frameHolder = new THREE.Group();
        frameHolder.position.y = 3.2;

        const photoGeo = new THREE.PlaneGeometry(3.6, 2.4);
        const photoMat = new THREE.MeshStandardMaterial({
            color: 0x222222,
            roughness: 0.4,
            metalness: 0.1,
            side: THREE.DoubleSide
        });

        // Load image texture
        textureLoader.load(item.file, (loaded) => {
            loaded.minFilter = THREE.LinearFilter;
            photoMat.color.setHex(0xffffff);
            photoMat.map = loaded;
            photoMat.needsUpdate = true;
        });

        const photoMesh = new THREE.Mesh(photoGeo, photoMat);
        frameHolder.add(photoMesh);

        // Frame Neon Border
        const borderGeo = new THREE.EdgesGeometry(photoGeo);
        const borderMat = new THREE.LineBasicMaterial({ color: 0xccff00, linewidth: 2 });
        const borderLine = new THREE.LineSegments(borderGeo, borderMat);
        frameHolder.add(borderLine);

        // Back cover
        const backPlate = new THREE.Mesh(
            new THREE.PlaneGeometry(3.64, 2.44),
            new THREE.MeshStandardMaterial({ color: 0x080c08 })
        );
        backPlate.position.z = -0.02;
        backPlate.rotation.y = Math.PI;
        frameHolder.add(backPlate);

        standHolder.add(frameHolder);

        // 3D Holographic Caption Screen directly below photo
        const captionTex = createHoloCanvas({
            width: 1024,
            height: 400,
            badge: item.tag,
            title: item.title,
            desc: item.desc,
            meta: 'CLICK PHOTO TO FOCUS INSPECTION'
        });
        const captionMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(3.6, 1.4),
            new THREE.MeshBasicMaterial({ map: captionTex, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        );
        captionMesh.position.set(0, 1.25, 0.1);
        captionMesh.rotation.x = -0.2; // angled upwards for readability
        standHolder.add(captionMesh);

        // Spotlight
        const spot = new THREE.SpotLight(0xccff00, 2.5, 8, Math.PI / 4, 0.4);
        spot.position.set(0, 5, 2);
        spot.target = photoMesh;
        standHolder.add(spot);
        standHolder.add(spot.target);

        // Data for click interaction
        photoMesh.userData = {
            isPhoto: true,
            item: item,
            worldPos: new THREE.Vector3(x, 3.2, z),
            holder: standHolder,
            frameHolder: frameHolder,
            borderLine: borderLine
        };
        photoMeshes.push(photoMesh);

        galleryGroup.add(standHolder);
    });

    // ====================================================================
    // 8. ZONE 3: 3D DIVISION STATIONS (STRUKTUR TIM)
    // ====================================================================
    const teamGroup = new THREE.Group();
    scene.add(teamGroup);

    const teamRadius = 14.5;
    teamDivisions.forEach((div, i) => {
        const pylonHolder = new THREE.Group();
        // Positioned on the left wing
        const angle = Math.PI * 0.45 + (i * 0.22);
        const x = -Math.cos(angle) * teamRadius;
        const z = Math.sin(angle) * teamRadius - 2;

        pylonHolder.position.set(x, 0, z);
        pylonHolder.rotation.y = -angle + Math.PI / 2;

        // Pillar base
        const colMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.2, 0.28, 4.0, 16),
            new THREE.MeshStandardMaterial({ color: 0x111611, metalness: 0.8, roughness: 0.2 })
        );
        colMesh.position.y = 2.0;
        pylonHolder.add(colMesh);

        // Floating Diamond Top
        const topGeo = new THREE.OctahedronGeometry(0.5, 0);
        const topMesh = new THREE.Mesh(topGeo, new THREE.MeshBasicMaterial({ color: div.color === '#ccff00' ? 0xccff00 : 0x00f0ff, wireframe: true }));
        topMesh.position.y = 4.4;
        pylonHolder.add(topMesh);

        // 3D Holographic Division Card Screen
        const divTex = createHoloCanvas({
            width: 1024,
            height: 600,
            badge: `DIVISI ${i + 1} / 4`,
            title: div.title,
            subtitle: div.role,
            desc: div.desc,
            meta: 'CREW STATUS: ACTIVE'
        });
        const screenMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(3.4, 2.0),
            new THREE.MeshBasicMaterial({ map: divTex, side: THREE.DoubleSide, transparent: true, opacity: 0.95 })
        );
        screenMesh.position.set(0, 2.4, 0.2);
        pylonHolder.add(screenMesh);

        teamGroup.add(pylonHolder);
    });

    // ====================================================================
    // 9. ZONE 4: 3D CYBER JUKEBOX (AUDIO STATION)
    // ====================================================================
    const jukeboxGroup = new THREE.Group();
    jukeboxGroup.position.set(13.5, 0, 2);
    jukeboxGroup.rotation.y = -Math.PI / 4;
    scene.add(jukeboxGroup);

    // Jukebox Console Deck
    const deckGeo = new THREE.BoxGeometry(4.2, 1.4, 2.6);
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x0d140d, metalness: 0.85, roughness: 0.25 });
    const deckMesh = new THREE.Mesh(deckGeo, deckMat);
    deckMesh.position.y = 0.7;
    jukeboxGroup.add(deckMesh);

    // Glowing Console Edge
    const deckBorder = new THREE.LineSegments(
        new THREE.EdgesGeometry(deckGeo),
        new THREE.LineBasicMaterial({ color: 0x00f0ff, linewidth: 2 })
    );
    deckBorder.position.y = 0.7;
    jukeboxGroup.add(deckBorder);

    // Spinning Vinyl Record
    const vinylGeo = new THREE.CylinderGeometry(1.0, 1.0, 0.04, 32);
    const vinylMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.3, metalness: 0.9 });
    const vinylMesh = new THREE.Mesh(vinylGeo, vinylMat);
    vinylMesh.position.set(-0.8, 1.44, 0);
    jukeboxGroup.add(vinylMesh);

    // Center Vinyl Label
    const labelMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 0.05, 16),
        new THREE.MeshBasicMaterial({ color: 0xccff00 })
    );
    labelMesh.position.set(-0.8, 1.45, 0);
    jukeboxGroup.add(labelMesh);

    // 14 Equalizer Bars in 3D
    const eqBars = [];
    const eqCount = 12;
    for (let e = 0; e < eqCount; e++) {
        const barGeo = new THREE.BoxGeometry(0.12, 1.0, 0.12);
        const barMat = new THREE.MeshBasicMaterial({ color: e % 2 === 0 ? 0xccff00 : 0x00f0ff });
        const barMesh = new THREE.Mesh(barGeo, barMat);
        barMesh.position.set(0.6 + (e * 0.16) - (eqCount * 0.08), 1.5, 0);
        barMesh.scale.y = 0.2;
        jukeboxGroup.add(barMesh);
        eqBars.push(barMesh);
    }

    // 3D Holographic Audio Display
    let isAudioPlaying = false;
    let audioEle = new Audio('BRODYAGA.mp3');
    audioEle.loop = true;

    function renderAudioHoloScreen() {
        return createHoloCanvas({
            width: 1024,
            height: 512,
            badge: isAudioPlaying ? 'PLAYING NOW 🎵' : 'AUDIO PAUSED ⏸',
            title: 'BRODYAGA - MANDOR SOUND',
            subtitle: 'OFFICIAL SOUNDTRACK SYSTEM',
            desc: isAudioPlaying 
                ? 'Klik Jukebox 3D untuk Pause. Visualizer 3D bereaksi aktif mengikuti ritme beat audio.' 
                : 'Klik Jukebox 3D di sini untuk Memutar Audio Musik Komunitas.',
            meta: isAudioPlaying ? 'EQUALIZER: ACTIVE • 128 KBPS' : 'TAP 3D JUKEBOX TO START'
        });
    }

    const audioScreenTex = renderAudioHoloScreen();
    const audioScreenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 1.9),
        new THREE.MeshBasicMaterial({ map: audioScreenTex, side: THREE.DoubleSide, transparent: true })
    );
    audioScreenMesh.position.set(0, 2.8, 0);
    jukeboxGroup.add(audioScreenMesh);

    // Make Jukebox Deck clickable
    deckMesh.userData = { isJukebox: true };
    vinylMesh.userData = { isJukebox: true };
    audioScreenMesh.userData = { isJukebox: true };

    function toggleJukeboxAudio() {
        if (!isAudioPlaying) {
            audioEle.play().then(() => {
                isAudioPlaying = true;
                audioScreenMesh.material.map = renderAudioHoloScreen();
                audioScreenMesh.material.needsUpdate = true;
                updateHudMusicBtn(true);
            }).catch(e => console.log('Audio autoplay policy note:', e));
        } else {
            audioEle.pause();
            isAudioPlaying = false;
            audioScreenMesh.material.map = renderAudioHoloScreen();
            audioScreenMesh.material.needsUpdate = true;
            updateHudMusicBtn(false);
        }
    }

    // ====================================================================
    // 10. ZONE 5: 3D COMM-LINK TERMINALS (SOCIAL & CAMPUS RADAR)
    // ====================================================================
    const connectGroup = new THREE.Group();
    connectGroup.position.set(0, 0, 12);
    scene.add(connectGroup);

    socialLinks.forEach((item, s) => {
        const terminalHolder = new THREE.Group();
        terminalHolder.position.set((s - 1) * 4.6, 0, 0);

        // Terminal Base
        const tBase = new THREE.Mesh(
            new THREE.CylinderGeometry(1.2, 1.4, 0.4, 6),
            new THREE.MeshStandardMaterial({ color: 0x0c140c, metalness: 0.9, roughness: 0.2 })
        );
        tBase.position.y = 0.2;
        terminalHolder.add(tBase);

        // Floating Icon Hologram Cube
        const iconCube = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, 0.8, 0.8),
            new THREE.MeshBasicMaterial({ color: 0xccff00, wireframe: true })
        );
        iconCube.position.y = 3.6;
        terminalHolder.add(iconCube);

        // 3D Holographic Screen
        const tTex = createHoloCanvas({
            width: 1024,
            height: 600,
            badge: 'OFFICIAL LINK',
            title: `${item.icon} ${item.title}`,
            subtitle: item.subtitle,
            desc: 'Klik panel 3D ini untuk membuka tautan resmi komunitas secara langsung di tab baru browser Anda.',
            meta: 'OPEN EXTERNAL CHANNEL ↗'
        });
        const tScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(3.4, 2.0),
            new THREE.MeshBasicMaterial({ map: tTex, side: THREE.DoubleSide, transparent: true, opacity: 0.95 })
        );
        tScreen.position.set(0, 2.0, 0);
        terminalHolder.add(tScreen);

        tScreen.userData = { isLink: true, url: item.url };
        tBase.userData = { isLink: true, url: item.url };
        iconCube.userData = { isLink: true, url: item.url };

        connectGroup.add(terminalHolder);
    });

    // ====================================================================
    // 11. 3D RAYCASTING & INTERACTION SYSTEM
    // ====================================================================
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredObject = null;

    window.addEventListener('mousemove', (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const targets = [...photoMeshes, deckMesh, vinylMesh, audioScreenMesh];
        connectGroup.traverse(child => {
            if (child.userData && child.userData.isLink) targets.push(child);
        });

        const hits = raycaster.intersectObjects(targets);
        if (hits.length > 0) {
            document.body.style.cursor = 'pointer';
            const hit = hits[0].object;
            if (hoveredObject !== hit) {
                if (hoveredObject && hoveredObject.userData.borderLine) {
                    hoveredObject.userData.borderLine.material.color.setHex(0xccff00);
                }
                hoveredObject = hit;
                if (hoveredObject.userData.borderLine) {
                    hoveredObject.userData.borderLine.material.color.setHex(0x00f0ff);
                }
            }
        } else {
            document.body.style.cursor = 'default';
            if (hoveredObject) {
                if (hoveredObject.userData.borderLine) {
                    hoveredObject.userData.borderLine.material.color.setHex(0xccff00);
                }
                hoveredObject = null;
            }
        }
    });

    window.addEventListener('click', (e) => {
        // Ignore if clicking HUD elements
        if (e.target.closest('#cyber-hud, #hud-music-toggle, .hud-btn')) return;

        raycaster.setFromCamera(mouse, camera);
        const targets = [...photoMeshes, deckMesh, vinylMesh, audioScreenMesh];
        connectGroup.traverse(child => {
            if (child.userData && child.userData.isLink) targets.push(child);
        });

        const hits = raycaster.intersectObjects(targets);
        if (hits.length > 0) {
            const hit = hits[0].object;

            // 1. Photo Click -> Fly Camera directly to inspect
            if (hit.userData.isPhoto) {
                const p = hit.userData.worldPos;
                const lookAtTarget = new THREE.Vector3(p.x, 3.2, p.z);
                const camTarget = new THREE.Vector3(p.x * 0.72, 3.2, p.z * 0.72);
                flyCameraTo(camTarget, lookAtTarget);
            }

            // 2. Jukebox Click -> Play / Pause Audio
            else if (hit.userData.isJukebox) {
                toggleJukeboxAudio();
            }

            // 3. Social Link Click -> Open URL
            else if (hit.userData.isLink && hit.userData.url) {
                window.open(hit.userData.url, '_blank');
            }
        }
    });

    // Smooth Camera Flight Function
    function flyCameraTo(pos, target, duration = 1.4) {
        if (window.gsap) {
            gsap.to(camera.position, {
                x: pos.x, y: pos.y, z: pos.z,
                duration: duration,
                ease: 'power3.inOut'
            });
            gsap.to(controls.target, {
                x: target.x, y: target.y, z: target.z,
                duration: duration,
                ease: 'power3.inOut'
            });
        } else {
            camera.position.copy(pos);
            controls.target.copy(target);
        }
    }

    // Expose Fast-Travel Warps for Cyber HUD
    window.warpToZone = function (zoneName) {
        switch (zoneName) {
            case 'core':
                flyCameraTo({ x: 0, y: 8, z: 12 }, { x: 0, y: 2.5, z: 0 });
                break;
            case 'gallery':
                flyCameraTo({ x: 0, y: 5, z: -8 }, { x: 0, y: 3.5, z: -16.5 });
                break;
            case 'team':
                flyCameraTo({ x: -8, y: 4, z: 2 }, { x: -14, y: 2.5, z: -2 });
                break;
            case 'jukebox':
                flyCameraTo({ x: 9.5, y: 3.2, z: 2 }, { x: 13.5, y: 2.0, z: 2 });
                break;
            case 'connect':
                flyCameraTo({ x: 0, y: 5.5, z: 19 }, { x: 0, y: 2.0, z: 12 });
                break;
            case 'overview':
            default:
                flyCameraTo({ x: 0, y: 16, z: 26 }, { x: 0, y: 2, z: 0 });
                break;
        }
    };

    window.toggle3DAudioFromHud = toggleJukeboxAudio;

    function updateHudMusicBtn(playing) {
        const btn = document.getElementById('hud-music-toggle');
        if (!btn) return;
        if (playing) {
            btn.innerHTML = `<i class="bi bi-pause-fill"></i> MUSIC ON`;
            btn.classList.add('playing');
        } else {
            btn.innerHTML = `<i class="bi bi-play-fill"></i> MUSIC OFF`;
            btn.classList.remove('playing');
        }
    }

    // ====================================================================
    // 12. RENDER & ANIMATION LOOP (60 FPS)
    // ====================================================================
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        // Animate Central Coffee & Rings
        ring1.rotation.z = elapsedTime * 0.4;
        ring2.rotation.x = elapsedTime * 0.35;

        // Animate Cookies Orbit
        cookies.forEach(c => {
            c.userData.angle += c.userData.speed;
            c.position.x = Math.cos(c.userData.angle) * c.userData.radius;
            c.position.z = Math.sin(c.userData.angle) * c.userData.radius;
            c.position.y = Math.sin(elapsedTime * 2 + c.userData.angle) * 0.2;
            c.rotation.x += 0.02;
            c.rotation.y += 0.03;
        });

        // Animate Jukebox Vinyl & Equalizer
        if (isAudioPlaying) {
            vinylMesh.rotation.y += 0.05;
            eqBars.forEach((bar, idx) => {
                const targetScale = (Math.sin(elapsedTime * 8 + idx * 0.9) * 0.5 + 0.5) * 1.8 + 0.2;
                bar.scale.y += (targetScale - bar.scale.y) * 0.2;
            });
            corePointLight.intensity = 4.0 + Math.sin(elapsedTime * 6) * 1.5;
        } else {
            eqBars.forEach(bar => {
                bar.scale.y += (0.15 - bar.scale.y) * 0.1;
            });
            corePointLight.intensity = 3.5;
        }

        // Particle subtle drift
        particles.rotation.y = elapsedTime * 0.015;

        // Update OrbitControls
        controls.update();

        // Render Frame
        renderer.render(scene, camera);
    }

    // Resize Handling
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    animate();
    console.log('%c PAK MANDOR %c 100% Full 3D Station Initialized ', 'background:#ccff00; color:#000; font-weight:bold;', 'background:#000; color:#ccff00;');
})();
