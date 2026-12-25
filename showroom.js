const showroom = document.getElementById("showroom3D");

if (showroom && typeof THREE !== "undefined") {

    const scene = new THREE.Scene();

    scene.background = new THREE.Color(0x202020);

    const camera = new THREE.PerspectiveCamera(
        60,
        showroom.clientWidth / 500,
        0.1,
        1000
    );

    camera.position.set(0, 3, 9);
    const controls = new THREE.OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.minDistance = 4;
controls.maxDistance = 15;

controls.maxPolarAngle = Math.PI / 2;
    const renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(showroom.clientWidth, 500);

    showroom.appendChild(renderer.domElement);

    // LIGHTING
    const light = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(light);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1);
    mainLight.position.set(5, 10, 5);
    scene.add(mainLight);

    // FLOOR
    const floorGeometry = new THREE.BoxGeometry(14, 0.2, 10);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x777777
    });

    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.position.y = -0.1;
    scene.add(floor);

    // CLOTHING RACK
    function createRack(x) {

        const material = new THREE.MeshStandardMaterial({
            color: 0xb89b72
        });

        const poleGeometry = new THREE.BoxGeometry(0.12, 3, 0.12);

        const left = new THREE.Mesh(poleGeometry, material);
        left.position.set(x - 1.5, 1.5, 0);

        const right = new THREE.Mesh(poleGeometry, material);
        right.position.set(x + 1.5, 1.5, 0);

        const topGeometry = new THREE.BoxGeometry(3, 0.12, 0.12);

        const top = new THREE.Mesh(topGeometry, material);
        top.position.set(x, 3, 0);

        scene.add(left);
        scene.add(right);
        scene.add(top);

        // CLOTHES
        const colors = [0x222222, 0xffffff, 0x334466, 0x884444];

        for (let i = 0; i < 4; i++) {

            const clothGeometry = new THREE.BoxGeometry(
                0.55, 1.4, 0.12
            );

            const clothMaterial = new THREE.MeshStandardMaterial({
                color: colors[i]
            });

            const cloth = new THREE.Mesh(
                clothGeometry,
                clothMaterial
            );

            cloth.position.set(x - 1.1 + i * 0.7, 1.8, 0);

            scene.add(cloth);
        }
    }

    createRack(-2);
    createRack(2);

    // ANIMATION
    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }

    animate();

    // RESPONSIVE SIZE
    window.addEventListener("resize", () => {

        const width = showroom.clientWidth;

        camera.aspect = width / 500;
        camera.updateProjectionMatrix();

        renderer.setSize(width, 500);
    });

}