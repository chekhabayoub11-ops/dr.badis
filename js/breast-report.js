// Breast report request form submission and 3D visualization

// Initialize 3D scene
function init3D() {
    const container = document.getElementById('3d-container');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio); // For 4K support
    container.appendChild(renderer.domElement);

    // Create a simple 3D breast model (stylized)
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshPhongMaterial({
        color: 0xff69b4,
        transparent: true,
        opacity: 0.8,
        shininess: 100
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    camera.position.z = 3;

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        sphere.rotation.x += 0.005;
        sphere.rotation.y += 0.01;
        renderer.render(scene, camera);
    }
    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// Initialize 3D when page loads
document.addEventListener('DOMContentLoaded', init3D);

document.getElementById('reportRequestForm').addEventListener('submit', function(e) {
    e.preventDefault();

    if (!validateForm(this)) {
        document.getElementById('reportResponseMessage').innerHTML = '<p style="color: red;">يرجى ملء جميع الحقول المطلوبة.</p>';
        return;
    }

    // For now, just show a success message
    // In a real implementation, this would send data to Google Apps Script or a backend
    document.getElementById('reportResponseMessage').innerHTML = '<p style="color: green;">تم إرسال طلبك بنجاح! سنتصل بك قريباً لتحديد موعد الفحص.</p>';
    document.getElementById('reportRequestForm').reset();
});