/**
 * ====================================================================
 * PAK MANDOR — 3D SUPERBIKE SCROLLYTELLING ENGINE
 * Cinematic Automotive Studio Experience (BMW M8 / Superbike Style)
 * Real-time 60FPS WebGL with Dynamic Lighting & Headlight Beams
 * ====================================================================
 */

(function () {
    'use strict';

    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;

    // 1. SCENE SETUP
    const scene = new THREE.Scene();
    // Dark studio atmosphere with subtle depth fog matching the video
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.042);

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.55, 5.4);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 2. STUDIO LIGHTING (Replicating Automotive Commercial Studio)
    const ambientLight = new THREE.AmbientLight(0x18181c, 1.3);
    scene.add(ambientLight);

    // Overhead Studio Softbox (Key light for glossy roof/tank streak)
    const topSoftbox = new THREE.DirectionalLight(0xffffff, 2.2);
    topSoftbox.position.set(0, 8, 2);
    topSoftbox.castShadow = true;
    scene.add(topSoftbox);

    // Front Rim Accent Light
    const frontFill = new THREE.PointLight(0xddeeff, 1.8, 18);
    frontFill.position.set(0, 2.2, 5);
    scene.add(frontFill);

    // Side Rim Left (Silver Specular)
    const sideRimLeft = new THREE.DirectionalLight(0xb0b8c8, 1.5);
    sideRimLeft.position.set(-6, 3, -1);
    scene.add(sideRimLeft);

    // Side Rim Right (Warm/Neutral Specular)
    const sideRimRight = new THREE.DirectionalLight(0xd8d8e0, 1.5);
    sideRimRight.position.set(6, 3, -1);
    scene.add(sideRimRight);

// ====================================================================
    // KAWASAKI NINJA H2 HYPERBIKE — HIGH-END PROCEDURAL 3D ASSET
    // ====================================================================

    // High-End Automotive & Racing Materials
    const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x0e1013,
        metalness: 0.94,
        roughness: 0.12,
    });

    // Signature Kawasaki Candy Lime Green (Trellis Frame & Accents)
    const trellisMat = new THREE.MeshStandardMaterial({
        color: 0x16e616,
        metalness: 0.52,
        roughness: 0.24,
        emissive: 0x053305,
    });

    const greenAccentMat = new THREE.MeshStandardMaterial({
        color: 0x00ff3c,
        metalness: 0.40,
        roughness: 0.28,
        emissive: 0x00440e,
    });

    // Matte Carbon Fiber (Winglets, Huggers, Fairing Ducts)
    const carbonMat = new THREE.MeshStandardMaterial({
        color: 0x121316,
        metalness: 0.55,
        roughness: 0.42,
    });

    // High-Grip Superbike Tire Rubber (Low-Profile Sport Profile)
    const tireMat = new THREE.MeshStandardMaterial({
        color: 0x141416,
        metalness: 0.05,
        roughness: 0.82,
    });

    // Machined Gloss Black Star Alloy Wheels
    const rimMat = new THREE.MeshStandardMaterial({
        color: 0x09090b,
        metalness: 0.94,
        roughness: 0.15,
    });

    // Polished Billet Aluminum / Mirror Chrome
    const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xf2f4f8,
        metalness: 0.98,
        roughness: 0.06,
    });

    // Heat-Treated Iridescent Titanium (Headers & Megaphone Silencer)
    const titaniumMat = new THREE.MeshStandardMaterial({
        color: 0x928ab4,
        metalness: 0.92,
        roughness: 0.20,
    });

    // Ohlins Factory Racing Gold (Inverted Forks & Shock Reservoir)
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xd8ab2e,
        metalness: 0.88,
        roughness: 0.18,
    });

    // Supercharger Impeller Housing & Brembo Caliper Red
    const redAccentMat = new THREE.MeshStandardMaterial({
        color: 0xea1a1a,
        metalness: 0.85,
        roughness: 0.22,
    });

    // Slanted LED Projector Headlights (Ice-Blue Angel Glow)
    const headlightMat = new THREE.MeshBasicMaterial({
        color: 0xddf4ff,
    });

    // Razor-Thin Vertical LED Taillights (Crimson Red)
    const taillightMat = new THREE.MeshBasicMaterial({
        color: 0xff121e,
    });

    // Aerodynamic Smoked Double-Bubble Windscreen
    const windscreenMat = new THREE.MeshStandardMaterial({
        color: 0x06060a,
        metalness: 0.25,
        roughness: 0.08,
        transparent: true,
        opacity: 0.78,
    });

    // Glowing Digital TFT Dashboard Screen
    const tftMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
    });

    // ====================================================================
    // CRAFT KAWASAKI NINJA H2 VEHICLE (PRECISION MOTORCYCLE HIERARCHY)
    // ====================================================================
    const bikeGroup = new THREE.Group();
    scene.add(bikeGroup);

    // --------------------------------------------------------------------
    // A. FRONT WHEEL ASSEMBLY (R17 120/70 Superbike Sport Profile)
    // --------------------------------------------------------------------
    const frontWheelGroup = new THREE.Group();
    frontWheelGroup.position.set(0, -0.25, 1.32);

    // Rotating sub-group for wheel rolling animation along horizontal X axle
    const frontWheelRotator = new THREE.Group();
    frontWheelGroup.add(frontWheelRotator);

    // 1. Realistic Curved Sport Tire Profile (Lathe geometry in YZ plane)
    const frontTirePts = [
        new THREE.Vector2(0.44, -0.068),
        new THREE.Vector2(0.48, -0.082),
        new THREE.Vector2(0.55, -0.086),
        new THREE.Vector2(0.59, -0.062),
        new THREE.Vector2(0.62, 0.000),
        new THREE.Vector2(0.59, 0.062),
        new THREE.Vector2(0.55, 0.086),
        new THREE.Vector2(0.48, 0.082),
        new THREE.Vector2(0.44, 0.068)
    ];
    const frontTireGeo = new THREE.LatheGeometry(frontTirePts, 40);
    frontTireGeo.rotateZ(Math.PI / 2);
    const frontTire = new THREE.Mesh(frontTireGeo, tireMat);
    frontTire.castShadow = true;
    frontWheelRotator.add(frontTire);

    // 2. Machined Wheel Rim Barrel & Kawasaki Green Rim Tape Stripes
    const frontRimBarrelGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.125, 32, 1, true);
    frontRimBarrelGeo.rotateZ(Math.PI / 2);
    const frontRimBarrel = new THREE.Mesh(frontRimBarrelGeo, rimMat);
    frontWheelRotator.add(frontRimBarrel);

    [-0.063, 0.063].forEach(xPos => {
        const lipGeo = new THREE.TorusGeometry(0.444, 0.012, 12, 36);
        lipGeo.rotateY(Math.PI / 2);
        const lip = new THREE.Mesh(lipGeo, rimMat);
        lip.position.x = xPos;
        frontWheelRotator.add(lip);

        const stripeGeo = new THREE.TorusGeometry(0.446, 0.005, 8, 36);
        stripeGeo.rotateY(Math.PI / 2);
        const stripe = new THREE.Mesh(stripeGeo, greenAccentMat);
        stripe.position.x = xPos > 0 ? xPos + 0.002 : xPos - 0.002;
        frontWheelRotator.add(stripe);
    });

    // 3. Central Machined Hub
    const frontHubGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.13, 20);
    frontHubGeo.rotateZ(Math.PI / 2);
    const frontHub = new THREE.Mesh(frontHubGeo, carbonMat);
    frontWheelRotator.add(frontHub);

    // 4. Ninja H2 Iconic 5-Star Turbine Alloy Spokes
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const spokeGroup = new THREE.Group();
        spokeGroup.position.set(0, Math.sin(ang) * 0.265, Math.cos(ang) * 0.265);
        spokeGroup.rotation.x = Math.PI / 2 - ang;
        spokeGroup.rotation.y = 0.18; // Turbine blade slant

        const mainSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.35, 0.038), rimMat);
        spokeGroup.add(mainSpoke);

        const edgeSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.35, 0.008), chromeMat);
        edgeSpoke.position.z = 0.018;
        spokeGroup.add(edgeSpoke);

        frontWheelRotator.add(spokeGroup);
    }

    // 5. Dual 330mm Floating Brembo Brake Rotors
    const bobbinGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.01, 10);
    bobbinGeo.rotateZ(Math.PI / 2);

    [-0.076, 0.076].forEach(xOffset => {
        const rotorBladeGeo = new THREE.RingGeometry(0.23, 0.42, 36);
        rotorBladeGeo.rotateY(Math.PI / 2);
        const rotorBlade = new THREE.Mesh(rotorBladeGeo, chromeMat);
        rotorBlade.position.x = xOffset;
        frontWheelRotator.add(rotorBlade);

        const carrierGeo = new THREE.RingGeometry(0.09, 0.22, 24);
        carrierGeo.rotateY(Math.PI / 2);
        const carrier = new THREE.Mesh(carrierGeo, carbonMat);
        carrier.position.x = xOffset;
        frontWheelRotator.add(carrier);

        for (let b = 0; b < 8; b++) {
            const bAng = (b / 8) * Math.PI * 2;
            const bobbin = new THREE.Mesh(bobbinGeo, goldMat);
            bobbin.position.set(xOffset, Math.sin(bAng) * 0.225, Math.cos(bAng) * 0.225);
            frontWheelRotator.add(bobbin);
        }
    });

    // 6. Stationary Front Components: Dual Brembo Stylema Radial Calipers
    [-0.082, 0.082].forEach(xOff => {
        const caliperGroup = new THREE.Group();
        caliperGroup.position.set(xOff, 0.08, -0.26);

        const caliperBody = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.17, 0.095), carbonMat);
        caliperGroup.add(caliperBody);

        const bremboBadge = new THREE.Mesh(new THREE.BoxGeometry(0.067, 0.05, 0.04), redAccentMat);
        bremboBadge.position.set(xOff > 0 ? 0.002 : -0.002, 0, 0);
        caliperGroup.add(bremboBadge);

        frontWheelGroup.add(caliperGroup);
    });

    const frontAxleGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.22, 16);
    frontAxleGeo.rotateZ(Math.PI / 2);
    const frontAxle = new THREE.Mesh(frontAxleGeo, chromeMat);
    frontWheelGroup.add(frontAxle);

    bikeGroup.add(frontWheelGroup);

    // --------------------------------------------------------------------
    // B. REAR WHEEL ASSEMBLY & ICONIC SINGLE-SIDED SWINGARM
    // --------------------------------------------------------------------
    const rearWheelGroup = new THREE.Group();
    rearWheelGroup.position.set(0, -0.25, -1.30);

    const rearWheelRotator = new THREE.Group();
    rearWheelGroup.add(rearWheelRotator);

    // 1. Massive 200/55 ZR17 Fat Superbike Rear Tire
    const rearTirePts = [
        new THREE.Vector2(0.42, -0.135),
        new THREE.Vector2(0.47, -0.158),
        new THREE.Vector2(0.56, -0.162),
        new THREE.Vector2(0.61, -0.108),
        new THREE.Vector2(0.635, 0.000),
        new THREE.Vector2(0.61, 0.108),
        new THREE.Vector2(0.56, 0.162),
        new THREE.Vector2(0.47, 0.158),
        new THREE.Vector2(0.42, 0.135)
    ];
    const rearTireGeo = new THREE.LatheGeometry(rearTirePts, 40);
    rearTireGeo.rotateZ(Math.PI / 2);
    const rearTire = new THREE.Mesh(rearTireGeo, tireMat);
    rearTire.castShadow = true;
    rearWheelRotator.add(rearTire);

    // 2. Wide Rear Rim Barrel & Green Tape Lips
    const rearRimBarrelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.24, 32, 1, true);
    rearRimBarrelGeo.rotateZ(Math.PI / 2);
    const rearRimBarrel = new THREE.Mesh(rearRimBarrelGeo, rimMat);
    rearWheelRotator.add(rearRimBarrel);

    [-0.12, 0.12].forEach(xPos => {
        const lipGeo = new THREE.TorusGeometry(0.424, 0.014, 12, 36);
        lipGeo.rotateY(Math.PI / 2);
        const lip = new THREE.Mesh(lipGeo, rimMat);
        lip.position.x = xPos;
        rearWheelRotator.add(lip);

        const stripeGeo = new THREE.TorusGeometry(0.426, 0.005, 8, 36);
        stripeGeo.rotateY(Math.PI / 2);
        const stripe = new THREE.Mesh(stripeGeo, greenAccentMat);
        stripe.position.x = xPos > 0 ? xPos + 0.002 : xPos - 0.002;
        rearWheelRotator.add(stripe);
    });

    // 3. 5-Star Turbine Spokes (Offset to display open rim on right side)
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const spokeGroup = new THREE.Group();
        spokeGroup.position.set(0.03, Math.sin(ang) * 0.25, Math.cos(ang) * 0.25);
        spokeGroup.rotation.x = Math.PI / 2 - ang;
        spokeGroup.rotation.y = 0.22;

        const mainSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.34, 0.045), rimMat);
        spokeGroup.add(mainSpoke);

        const edgeSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.34, 0.01), chromeMat);
        edgeSpoke.position.z = 0.022;
        spokeGroup.add(edgeSpoke);

        rearWheelRotator.add(spokeGroup);
    }

    // 4. Large Star Spindle Nut (Signature Ninja H2 exposed hub on right side!)
    const centerNut = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 6).rotateZ(Math.PI / 2), chromeMat);
    centerNut.position.x = 0.11;
    rearWheelRotator.add(centerNut);

    // 5. Inboard Rear Brake Rotor & Sprocket (Mounted on left side)
    const rearRotorGeo = new THREE.RingGeometry(0.12, 0.28, 32);
    rearRotorGeo.rotateY(Math.PI / 2);
    const rearRotor = new THREE.Mesh(rearRotorGeo, chromeMat);
    rearRotor.position.x = -0.115;
    rearWheelRotator.add(rearRotor);

    const rearSprocketGeo = new THREE.RingGeometry(0.14, 0.30, 32);
    rearSprocketGeo.rotateY(Math.PI / 2);
    const rearSprocket = new THREE.Mesh(rearSprocketGeo, carbonMat);
    rearSprocket.position.x = -0.125;
    rearWheelRotator.add(rearSprocket);

    const rearChainGeo = new THREE.TorusGeometry(0.305, 0.016, 8, 36);
    rearChainGeo.rotateY(Math.PI / 2);
    const rearChain = new THREE.Mesh(rearChainGeo, goldMat);
    rearChain.position.x = -0.125;
    rearWheelRotator.add(rearChain);

    // 6. Stationary: NINJA H2 ICONIC SINGLE-SIDED SWINGARM (Left side only!)
    // The right side is completely unobstructed, revealing the star wheel!
    const swingarmGroup = new THREE.Group();

    const swingarmBeam = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 1.05), carbonMat);
    swingarmBeam.position.set(-0.16, 0.13, 0.50);
    swingarmBeam.rotation.x = -0.26;
    swingarmGroup.add(swingarmBeam);

    const swingarmArch = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.11, 0.68), carbonMat);
    swingarmArch.position.set(-0.16, 0.28, 0.58);
    swingarmArch.rotation.x = 0.32;
    swingarmGroup.add(swingarmArch);

    const swingarmHub = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 20).rotateZ(Math.PI / 2), carbonMat);
    swingarmHub.position.set(-0.16, 0, 0);
    swingarmGroup.add(swingarmHub);

    rearWheelGroup.add(swingarmGroup);
    bikeGroup.add(rearWheelGroup);

    // --------------------------------------------------------------------
    // C. INVERTED OHLINS FRONT FORKS & COCKPIT (Rake: 24.5 deg)
    // --------------------------------------------------------------------
    const forkGroup = new THREE.Group();
    forkGroup.position.set(0, 0.22, 1.12);
    forkGroup.rotation.x = -0.28;

    [-0.165, 0.165].forEach(xOff => {
        // Ohlins Gold Upper Tubes
        const forkUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.85, 18), goldMat);
        forkUpper.position.set(xOff, 0.35, 0);
        forkGroup.add(forkUpper);

        // Polished Mirror Chrome Lower Sliders
        const forkLower = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, 0.75, 18), chromeMat);
        forkLower.position.set(xOff, -0.25, 0);
        forkGroup.add(forkLower);

        // Axle mount lugs
        const forkLug = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, 0.08), carbonMat);
        forkLug.position.set(xOff, -0.60, 0.04);
        forkGroup.add(forkLug);
    });

    // Upper & Lower Billet Triple Clamps
    const upperClamp = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.065, 0.16), carbonMat);
    upperClamp.position.set(0, 0.74, 0);
    forkGroup.add(upperClamp);

    const lowerClamp = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.08, 0.16), carbonMat);
    lowerClamp.position.set(0, 0.22, 0);
    forkGroup.add(lowerClamp);

    // Carbon Fiber Front Fender / Mudguard
    const fenderGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.18, 20, 1, true, -Math.PI / 2.5, Math.PI / 1.5);
    fenderGeo.rotateZ(Math.PI / 2);
    const fender = new THREE.Mesh(fenderGeo, carbonMat);
    fender.position.set(0, -0.47, 0.20);
    forkGroup.add(fender);

    // Clip-on Racing Handlebars
    [-0.26, 0.26].forEach((xOff, idx) => {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.35, 12), carbonMat);
        bar.position.set(xOff, 0.72, 0.08);
        bar.rotation.z = idx === 0 ? 1.35 : -1.35;
        bar.rotation.y = idx === 0 ? -0.25 : 0.25;
        forkGroup.add(bar);

        const lever = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.02, 0.16), chromeMat);
        lever.position.set(idx === 0 ? xOff - 0.12 : xOff + 0.12, 0.71, 0.18);
        lever.rotation.y = idx === 0 ? 0.35 : -0.35;
        forkGroup.add(lever);

        const res = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.022, 0.04, 12), redAccentMat);
        res.position.set(idx === 0 ? xOff - 0.08 : xOff + 0.08, 0.78, 0.12);
        forkGroup.add(res);
    });

    // Digital TFT Dashboard Cluster
    const tftCluster = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.10, 0.04), carbonMat);
    tftCluster.position.set(0, 0.78, -0.06);
    tftCluster.rotation.x = -0.55;
    forkGroup.add(tftCluster);

    const tftScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.075), tftMat);
    tftScreen.position.set(0, 0.785, -0.04);
    tftScreen.rotation.x = -0.55;
    forkGroup.add(tftScreen);

    // Aerodynamic Wing Mirrors with Red Accents
    [-0.36, 0.36].forEach((xOff, idx) => {
        const mirrorStem = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.04), carbonMat);
        mirrorStem.position.set(xOff, 0.88, -0.06);
        mirrorStem.rotation.z = idx === 0 ? 0.8 : -0.8;
        forkGroup.add(mirrorStem);

        const mirrorWing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.08), carbonMat);
        mirrorWing.position.set(idx === 0 ? xOff - 0.09 : xOff + 0.09, 0.95, -0.06);
        forkGroup.add(mirrorWing);

        const mirrorTurnLED = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.01), redAccentMat);
        mirrorTurnLED.position.set(idx === 0 ? xOff - 0.09 : xOff + 0.09, 0.95, -0.02);
        forkGroup.add(mirrorTurnLED);
    });

    bikeGroup.add(forkGroup);

    // --------------------------------------------------------------------
    // D. CHASSIS, TRELLIS FRAME, ENGINE, SUPERCHARGER, BODY & FAIRINGS
    // --------------------------------------------------------------------
    const bodyGroup = new THREE.Group();

    // 1. KAWASAKI CANDY LIME GREEN TRELLIS FRAME (Signature H2 Feature!)
    const frameGroup = new THREE.Group();
    [-0.22, 0.22].forEach(xOff => {
        const tube1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.78, 10), trellisMat);
        tube1.position.set(xOff, 0.46, 0.38);
        tube1.rotation.x = -0.65;
        frameGroup.add(tube1);

        const tube2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.65, 10), trellisMat);
        tube2.position.set(xOff, 0.32, 0.12);
        tube2.rotation.x = 0.55;
        frameGroup.add(tube2);

        const tube3 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.72, 10), trellisMat);
        tube3.position.set(xOff, 0.22, -0.15);
        tube3.rotation.x = -0.72;
        frameGroup.add(tube3);

        const tube4 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.55, 10), trellisMat);
        tube4.position.set(xOff, 0.06, 0.05);
        tube4.rotation.x = 0.32;
        frameGroup.add(tube4);

        [[0.46, 0.38], [0.32, 0.12], [0.22, -0.15], [0.06, 0.05]].forEach(([yP, zP]) => {
            const nodeSphere = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), trellisMat);
            nodeSphere.position.set(xOff, yP, zP);
            frameGroup.add(nodeSphere);
        });
    });
    bodyGroup.add(frameGroup);

    // 2. 998cc SUPERCHARGED INLINE-4 ENGINE BLOCK
    const engineBlock = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.58), carbonMat);
    engineBlock.position.set(0, 0.08, 0.12);
    bodyGroup.add(engineBlock);

    const cylinderBank = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.32), carbonMat);
    cylinderBank.position.set(0, 0.24, 0.20);
    cylinderBank.rotation.x = 0.35;
    bodyGroup.add(cylinderBank);

    const clutchCover = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20).rotateZ(Math.PI / 2), carbonMat);
    clutchCover.position.set(0.22, -0.02, 0.05);
    bodyGroup.add(clutchCover);

    // CENTRIFUGAL SUPERCHARGER (Red Impeller Housing on Left Side!)
    const supercharger = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.07, 24).rotateZ(Math.PI / 2), redAccentMat);
    supercharger.position.set(-0.23, 0.15, -0.04);
    bodyGroup.add(supercharger);

    // Supercharger Ram-Air Induction Pipe
    const scInductionPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 0.78, 16), carbonMat);
    scInductionPipe.position.set(-0.24, 0.36, 0.42);
    scInductionPipe.rotation.x = 0.62;
    scInductionPipe.rotation.y = 0.10;
    bodyGroup.add(scInductionPipe);

    // Curved Aluminum Radiator
    const radiator = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.06), carbonMat);
    radiator.position.set(0, 0.18, 0.62);
    radiator.rotation.x = -0.15;
    bodyGroup.add(radiator);

    // 3. 4-INTO-1 HEAT-TREATED TITANIUM EXHAUST SYSTEM
    const exhaustGroup = new THREE.Group();
    [-0.12, -0.04, 0.04, 0.12].forEach(xPipe => {
        const header = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.46, 12), titaniumMat);
        header.position.set(xPipe, 0.08, 0.48);
        header.rotation.x = 0.45;
        exhaustGroup.add(header);
    });

    const collector = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.38), titaniumMat);
    collector.position.set(0.08, -0.15, 0.05);
    exhaustGroup.add(collector);

    const midPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.045, 0.65, 16), titaniumMat);
    midPipe.position.set(0.24, -0.06, -0.35);
    midPipe.rotation.x = 0.48;
    midPipe.rotation.y = -0.12;
    exhaustGroup.add(midPipe);

    // Massive Angular Slash-Cut Megaphone Racing Silencer (Right Side!)
    const silencer = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.06, 0.82, 16), titaniumMat);
    silencer.position.set(0.30, 0.10, -0.78);
    silencer.rotation.x = 0.42;
    silencer.rotation.y = -0.10;
    exhaustGroup.add(silencer);

    const silencerEndCap = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.082, 0.18, 16), carbonMat);
    silencerEndCap.position.set(0.33, 0.28, -1.14);
    silencerEndCap.rotation.x = 0.42;
    silencerEndCap.rotation.y = -0.10;
    exhaustGroup.add(silencerEndCap);

    [-0.025, 0.025].forEach(yTip => {
        const outlet = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.08, 12), carbonMat);
        outlet.position.set(0.33, 0.30 + yTip, -1.20);
        outlet.rotation.x = 0.42;
        exhaustGroup.add(outlet);
    });
    bodyGroup.add(exhaustGroup);

    // 4. CHISELED FUEL TANK (Mirror Spark Black Metallic)
    const tankGroup = new THREE.Group();
    const tankMain = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.38, 0.88), bodyMat);
    tankMain.position.set(0, 0.68, 0.22);
    tankMain.rotation.x = -0.16;
    tankGroup.add(tankMain);

    [-0.26, 0.26].forEach((xKnee, idx) => {
        const kneeIndent = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.55), carbonMat);
        kneeIndent.position.set(xKnee, 0.66, 0.12);
        kneeIndent.rotation.y = idx === 0 ? 0.12 : -0.12;
        tankGroup.add(kneeIndent);
    });

    const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.02, 20), chromeMat);
    fuelCap.position.set(0, 0.85, 0.32);
    fuelCap.rotation.x = -0.16;
    tankGroup.add(fuelCap);

    const riverMark = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.045, 16), greenAccentMat);
    riverMark.position.set(0, 0.78, 0.58);
    riverMark.rotation.x = 0.85;
    tankGroup.add(riverMark);
    bodyGroup.add(tankGroup);

    // 5. SOLO RACING SEAT & HIGH FLOATING TAIL COWL
    const seatPad = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.075, 0.42), carbonMat);
    seatPad.position.set(0, 0.61, -0.30);
    bodyGroup.add(seatPad);

    const seatBumper = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.10), carbonMat);
    seatBumper.position.set(0, 0.68, -0.48);
    bodyGroup.add(seatBumper);

    // Sharply Upswept Tail Cowl with Twin Air Tunnels
    const tailCowl = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.20, 0.78), bodyMat);
    tailCowl.position.set(0, 0.72, -0.80);
    tailCowl.rotation.x = 0.24;
    bodyGroup.add(tailCowl);

    // H2 Twin Aero Tunnels (Under tail spoilers)
    [-0.10, 0.10].forEach(xTun => {
        const tunnelVent = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.065, 0.55), carbonMat);
        tunnelVent.position.set(xTun, 0.68, -0.82);
        tunnelVent.rotation.x = 0.24;
        bodyGroup.add(tunnelVent);
    });

    // Razor-Thin Glowing Twin Vertical Slash LED Taillights
    [-0.08, 0.08].forEach(xTail => {
        const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.14, 0.03), taillightMat);
        taillight.position.set(xTail, 0.78, -1.18);
        taillight.rotation.x = 0.24;
        bodyGroup.add(taillight);
    });

    // Under-Seat Ohlins Rear Mono-Shock
    const shockSpring = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.32, 16), greenAccentMat);
    shockSpring.position.set(0, 0.16, -0.42);
    shockSpring.rotation.x = 0.75;
    bodyGroup.add(shockSpring);

    const shockRes = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 16), goldMat);
    shockRes.position.set(0.09, 0.22, -0.42);
    bodyGroup.add(shockRes);

    // 6. NINJA H2 RAM-AIR PREDATOR NOSE & BIPLANE WINGLETS
    const noseGroup = new THREE.Group();

    // Sharp Origami Nose Cone
    const noseCone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.80, 4), bodyMat);
    noseCone.position.set(0, 0.74, 1.02);
    noseCone.rotation.x = Math.PI / 2;
    noseCone.rotation.y = Math.PI / 4;
    noseGroup.add(noseCone);

    // Central Ram Air Intake Scoop (Feeds supercharger)
    const ramAirScoop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.10, 0.22), carbonMat);
    ramAirScoop.position.set(0, 0.66, 1.20);
    noseGroup.add(ramAirScoop);

    const ramAirMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.08), carbonMat);
    ramAirMesh.position.set(0, 0.66, 1.315);
    noseGroup.add(ramAirMesh);

    // Smoked Racing Bubble Windscreen
    const screenGeo = new THREE.BoxGeometry(0.32, 0.42, 0.03);
    screenGeo.rotateX(0.68);
    const screen = new THREE.Mesh(screenGeo, windscreenMat);
    screen.position.set(0, 1.02, 0.82);
    noseGroup.add(screen);

    // Menacing Slanted Dual LED Projector Headlights
    [-0.14, 0.14].forEach((xHead, idx) => {
        const projector = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.038, 0.05), headlightMat);
        projector.position.set(xHead, 0.68, 1.24);
        projector.rotation.z = idx === 0 ? -0.22 : 0.22;
        noseGroup.add(projector);

        const drlEyebrow = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.05), headlightMat);
        drlEyebrow.position.set(xHead, 0.71, 1.23);
        drlEyebrow.rotation.z = idx === 0 ? -0.22 : 0.22;
        noseGroup.add(drlEyebrow);
    });

    // Projected High-Beam Spotlight on Floor
    const headlightBeam = new THREE.SpotLight(0xccf0ff, 4.8, 18, Math.PI / 4.5, 0.4);
    headlightBeam.position.set(0, 0.68, 1.28);
    headlightBeam.target.position.set(0, -0.88, 8);
    scene.add(headlightBeam.target);
    noseGroup.add(headlightBeam);

    // THE LEGENDARY NINJA H2 CARBON BIPLANE WINGLETS!
    [-0.34, 0.34].forEach((xWing, idx) => {
        const upperWing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.024, 0.18), carbonMat);
        upperWing.position.set(xWing, 0.65, 1.05);
        upperWing.rotation.z = idx === 0 ? -0.15 : 0.15;
        upperWing.rotation.y = idx === 0 ? 0.18 : -0.18;
        noseGroup.add(upperWing);

        const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.14, 0.20), carbonMat);
        endplate.position.set(idx === 0 ? xWing - 0.12 : xWing + 0.12, 0.65, 1.05);
        noseGroup.add(endplate);

        const greenEdge = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.14, 0.015), greenAccentMat);
        greenEdge.position.set(idx === 0 ? xWing - 0.12 : xWing + 0.12, 0.65, 1.15);
        noseGroup.add(greenEdge);

        const lowerStrafe = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.02, 0.14), carbonMat);
        lowerStrafe.position.set(idx === 0 ? xWing + 0.04 : xWing - 0.04, 0.44, 0.85);
        lowerStrafe.rotation.z = idx === 0 ? -0.20 : 0.20;
        noseGroup.add(lowerStrafe);
    });

    // Side Fairing Ducting with Kawasaki Green Accent Line
    [-0.26, 0.26].forEach((xFair, idx) => {
        const sideFairing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.65), bodyMat);
        sideFairing.position.set(xFair, 0.38, 0.68);
        sideFairing.rotation.y = idx === 0 ? 0.15 : -0.15;
        noseGroup.add(sideFairing);

        const greenStripe = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.025, 0.60), greenAccentMat);
        greenStripe.position.set(xFair, 0.42, 0.68);
        greenStripe.rotation.y = idx === 0 ? 0.15 : -0.15;
        noseGroup.add(greenStripe);
    });

    bodyGroup.add(noseGroup);
    bikeGroup.add(bodyGroup);

    // E. DARK REFLECTIVE STUDIO FLOOR
    const floorGeo = new THREE.PlaneGeometry(50, 50);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
        color: 0x060608,
        metalness: 0.85,
        roughness: 0.35,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.88;
    floor.receiveShadow = true;
    scene.add(floor);

    // Shadow drop beneath bike
    const shadowDrop = new THREE.Mesh(
        new THREE.PlaneGeometry(1.6, 4.2),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.65 })
    );
    shadowDrop.rotateX(-Math.PI / 2);
    shadowDrop.position.y = -0.87;
    scene.add(shadowDrop);

    // 5. SCROLLYTELLING ANIMATION ENGINE (CHOREOGRAPHY DIRECTLY MATCHING VIDEO)
    let scrollProgress = 0;
    let targetProgress = 0;
    let mouseNormX = 0;
    let mouseNormY = 0;

    window.addEventListener('scroll', () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        targetProgress = window.scrollY / maxScroll;
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
        mouseNormX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseNormY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Mobile touch tracking
    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            mouseNormX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
            mouseNormY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
        }
    }, { passive: true });

    // Global audio toggle bridge
    window.mandorMusicPlaying = false;

    // 6. RENDER LOOP
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const delta = clock.getDelta();
        const elapsed = clock.getElapsedTime();

        // Smooth scroll interpolation
        scrollProgress += (targetProgress - scrollProgress) * 0.08;

        const isMobile = window.innerWidth < 768;

        /**
         * SCENE CHOREOGRAPHY TIMELINE:
         * Stage 1: (0.00 - 0.22) -> FRONT VIEW (Hero menacing look like Frame 004)
         * Stage 2: (0.22 - 0.48) -> 3/4 FRONT ANGLE (Glides right, text on left like Frame 010)
         * Stage 3: (0.48 - 0.72) -> REAR 3/4 VIEW (Shows exhaust & tail like Frame 015)
         * Stage 4: (0.72 - 0.90) -> PROFILE SIDE VIEW (Full aerodynamic side profile like Frame 022)
         * Stage 5: (0.90 - 1.00) -> SMOOTH GLIDE INTO GALLERY / FOOTER
         */

        let targetRotY = 0;
        let targetPosX = 0;
        let targetPosZ = 0;
        let targetCamY = 0.55;
        let targetCamDist = isMobile ? 6.4 : 5.2;

        if (scrollProgress < 0.22) {
            // Stage 1: Front View (Directly facing user)
            const p = scrollProgress / 0.22;
            targetRotY = p * 0.15;
            targetPosX = 0;
            targetPosZ = 0;
            targetCamY = 0.55 - p * 0.1;
        } else if (scrollProgress < 0.48) {
            // Stage 2: 3/4 Front View (Bike moves right, text on left)
            const p = (scrollProgress - 0.22) / (0.48 - 0.22);
            targetRotY = 0.15 + p * 0.75; // Rotate to approx 45-50 degrees
            targetPosX = isMobile ? 0 : p * 1.35;
            targetPosZ = p * 0.2;
            targetCamY = 0.45 + p * 0.15;
        } else if (scrollProgress < 0.72) {
            // Stage 3: Rear View (Bike rotates to showcase tail, exhaust, and spoiler)
            const p = (scrollProgress - 0.48) / (0.72 - 0.48);
            targetRotY = 0.9 + p * 1.7; // Rotate to approx 150-160 degrees
            targetPosX = isMobile ? 0 : 1.35 - p * 1.35;
            targetPosZ = 0.2 - p * 0.3;
            targetCamY = 0.6 + p * 0.1;
        } else if (scrollProgress < 0.90) {
            // Stage 4: Profile Side View (Full 90 degree side profile)
            const p = (scrollProgress - 0.72) / (0.90 - 0.72);
            targetRotY = 2.6 + p * 0.55; // Sits at side profile (approx 3.15 rad or 1.57 rad side)
            targetPosX = 0;
            targetPosZ = -0.1;
            targetCamY = 0.7;
        } else {
            // Stage 5: Pull back slightly into ambient view
            const p = (scrollProgress - 0.90) / 0.10;
            targetRotY = 3.15 + p * 0.4;
            targetPosX = 0;
            targetPosZ = -p * 1.5;
            targetCamY = 0.7 + p * 0.3;
        }

        // Apply smooth lerp with subtle mouse parallax
        const mouseParallaxX = mouseNormX * 0.25;
        const mouseParallaxY = mouseNormY * 0.15;

        bikeGroup.rotation.y += (targetRotY + mouseParallaxX - bikeGroup.rotation.y) * 0.08;
        bikeGroup.rotation.x += (mouseParallaxY * 0.1 - bikeGroup.rotation.x) * 0.08;

        bikeGroup.position.x += (targetPosX - bikeGroup.position.x) * 0.08;
        bikeGroup.position.z += (targetPosZ - bikeGroup.position.z) * 0.08;

        shadowDrop.position.x = bikeGroup.position.x;
        shadowDrop.rotation.z = -bikeGroup.rotation.y;

        camera.position.y += (targetCamY - mouseParallaxY * 0.2 - camera.position.y) * 0.08;
        camera.position.z += (targetCamDist - camera.position.z) * 0.08;

        // Subtle wheel spin as user scrolls
        const scrollDeltaSpeed = Math.abs(targetProgress - scrollProgress) * 18;
        const isMusic = window.mandorMusicPlaying === true;
        const idleSpin = isMusic ? 0.06 : 0.015;
        frontWheelRotator.rotation.x += idleSpin + scrollDeltaSpeed;
        rearWheelRotator.rotation.x += idleSpin + scrollDeltaSpeed;

        // Dynamic Spotlight tracking
        frontFill.position.x = mouseNormX * 3;
        frontFill.position.y = 2.2 - mouseNormY * 2;

        renderer.render(scene, camera);
    }

    // Window Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    animate();
    console.log('%c PAK MANDOR %c 3D Vehicle Scrollytelling Active ', 'background:#fff; color:#000; font-weight:bold; padding:4px 8px;', 'background:#111; color:#fff; padding:4px 8px;');
})();
