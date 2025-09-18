const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.z = 400;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ---------------- HEART PARTICLES ----------------
const heartShape = [];
for (let t = 0; t < Math.PI * 2; t += 0.02) {
  let x = 16 * Math.pow(Math.sin(t), 3);
  let y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  heartShape.push(new THREE.Vector3(x * 10, y * 10, 0));
}
const particles = new THREE.BufferGeometry().setFromPoints(heartShape);
const material = new THREE.PointsMaterial({ color: 0xff3f7f, size: 4 });
const heartPoints = new THREE.Points(particles, material);
scene.add(heartPoints);

// ---------------- FLOATING HEART IMAGES ----------------
const textureLoader = new THREE.TextureLoader();
const heartTex = textureLoader.load("https://cdn-icons-png.flaticon.com/512/833/833472.png");

const planes = [];
for (let i = 0; i < 12; i++) {
  const geo = new THREE.PlaneGeometry(30, 30);
  const mat = new THREE.MeshBasicMaterial({ map: heartTex, transparent: true });
  const plane = new THREE.Mesh(geo, mat);
  plane.position.set((Math.random() - 0.5) * 600, (Math.random() - 0.5) * 300, (Math.random() - 0.5) * 600);
  scene.add(plane);
  planes.push(plane);
}

// ---------------- TEXT RING ----------------
const fontLoader = new THREE.FontLoader();
let textMesh;
fontLoader.load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json", (font) => {
  const textGeo = new THREE.TextGeometry("love you forever • love you forever •", {
    font: font,
    size: 10,
    height: 1,
    curveSegments: 12,
  });
  textGeo.center();
  const textMat = new THREE.MeshBasicMaterial({ color: 0xffff99 });
  textMesh = new THREE.Mesh(textGeo, textMat);
  textMesh.position.y = -100;
  scene.add(textMesh);
});

// ---------------- ANIMATION ----------------
function animate() {
  requestAnimationFrame(animate);

  heartPoints.rotation.y += 0.01;
  if (textMesh) textMesh.rotation.y += 0.01;

  planes.forEach((p, i) => {
    p.rotation.y += 0.02;
    p.position.y += Math.sin(Date.now() * 0.001 + i) * 0.1;
  });

  renderer.render(scene, camera);
}
animate();

// ---------------- RESIZE ----------------
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
