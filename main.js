let scene, camera, renderer;
let player;
let speedX = 0;
let speedZ = 0;

document.getElementById("start").addEventListener("click", () => {
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    DeviceOrientationEvent.requestPermission().then(permissionState => {
      if (permissionState === 'granted') {
        init();
      }
    });
  } else {
    init();
  }
});

function init() {
  document.getElementById("start").style.display = "none";

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(5, 10, 5);
  scene.add(light);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshStandardMaterial({ color: 0x3cb371 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  player = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xff0000 })
  );
  player.position.y = 0.5;
  scene.add(player);

  camera.position.set(0, 5, 7);
  camera.lookAt(player.position);

  window.addEventListener("deviceorientation", (event) => {
    speedX = event.gamma * 0.01;
    speedZ = event.beta * 0.01;
  });

  animate();
}

function animate() {
  requestAnimationFrame(animate);

  player.position.x += speedX;
  player.position.z += speedZ;

  camera.position.x = player.position.x;
  camera.position.z = player.position.z + 7;
  camera.lookAt(player.position);

  renderer.render(scene, camera);
}