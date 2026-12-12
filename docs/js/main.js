import * as THREE from "three";

const durum = document.getElementById("durum");

function hataGoster(mesaj) {
  durum.textContent = "Hata: " + mesaj;
  durum.style.color = "#ff8a8a";
}
window.addEventListener("error", (e) => hataGoster(e.message));
window.addEventListener("unhandledrejection", (e) => hataGoster(String(e.reason)));

const canvas = document.getElementById("sahne");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1b1f3b);

const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.set(0, 1.5, 5);
camera.lookAt(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xffffff, 0x404060, 1.2));
const gunes = new THREE.DirectionalLight(0xffffff, 1.5);
gunes.position.set(3, 5, 2);
scene.add(gunes);

const kutu = new THREE.Mesh(
  new THREE.BoxGeometry(1.5, 1.5, 1.5),
  new THREE.MeshStandardMaterial({ color: 0xff7a59, flatShading: true })
);
scene.add(kutu);

function boyutla() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", boyutla);
boyutla();

let ilkKare = true;
function dongu(t) {
  kutu.rotation.y = t * 0.001;
  kutu.rotation.x = t * 0.0006;
  renderer.render(scene, camera);
  if (ilkKare) {
    ilkKare = false;
    durum.textContent = "Three.js çalışıyor ✓";
    durum.style.color = "#7dffb0";
  }
  requestAnimationFrame(dongu);
}
requestAnimationFrame(dongu);
