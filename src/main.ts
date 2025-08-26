import { OrbitControls } from "three/examples/jsm/Addons.js";
import "./style.css";
import * as THREE from "three";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;

const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  2000
);

camera.position.z = 3;
const scene = new THREE.Scene();

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
});
// Textures
const textureLoader = new THREE.TextureLoader();
const earthTexture = textureLoader.load("/earth.jpg");
const moonTexture = textureLoader.load("/moon.png");
const sunTexture = textureLoader.load("/sun.png");

// Geometries
const sunGeometry = new THREE.SphereGeometry(2);
const sunMaterial = new THREE.MeshStandardMaterial({
  map: sunTexture,
});

const sun = new THREE.Mesh(sunGeometry, sunMaterial);
sun.rotation.y = Math.PI / 4;

scene.add(sun);
const geometry = new THREE.SphereGeometry(0.1, 24, 24);
const material = new THREE.MeshStandardMaterial({ color: "yellow" });

const earthGeometry = new THREE.SphereGeometry(0.75);
const earthMterial = new THREE.MeshStandardMaterial({
  map: earthTexture,
});
const earth = new THREE.Mesh(earthGeometry, earthMterial);

earth.position.x = 1;
scene.add(earth);

const moonGeometry = new THREE.SphereGeometry(0.27);
const moonMaterial = new THREE.MeshStandardMaterial({
  map: moonTexture,
});
const moon = new THREE.Mesh(moonGeometry, moonMaterial);
scene.add(moon);

// Lights
const ambientLight = new THREE.AmbientLight("white", 1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight("white", 2);
directionalLight.position.set(4, 4, 4);

scene.add(directionalLight);

const controls = new OrbitControls(camera, renderer.domElement);

let angle = 0;
let angleMoon = 0;

const text = document.querySelector("h1")!;

let time = 0;

function update() {
  time += 1 / 60;
  sun.rotation.x += 0.01;

  text.innerHTML = `Time: ${time.toFixed(2)}s`;

  if (parseInt(String(time)) % 60 === 0) {
    generateStar();
  }

  angle += Math.PI / 200;
  angleMoon += Math.PI / 100;

  earth.position.x = Math.cos(angle) * 4;
  earth.position.z = Math.sin(angle) * 4;

  earth.rotation.y += 0.07;

  moon.position.x = earth.position.x + Math.cos(angleMoon) * 1.23;
  moon.position.z = earth.position.z + Math.sin(angleMoon) * 1.23;

  renderer.render(scene, camera);
  controls.update();
  requestAnimationFrame(update);
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
}

update();

function generateStar() {
  const star = new THREE.Mesh(geometry, material);

  const x = (Math.random() - 0.5) * 100;
  const y = (Math.random() - 0.5) * 100;
  const z = (Math.random() - 0.5) * 100;

  star.position.set(x, y, z);

  scene.add(star);
}
