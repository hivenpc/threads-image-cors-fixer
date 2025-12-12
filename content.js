console.log("Threads Image CORS Fixer: Extension Active");

// Optional: specific monitoring for the user's detailed condition
const images = document.querySelectorAll('img[referrerpolicy="origin-when-cross-origin"]');
console.log(`Threads Image CORS Fixer: Found ${images.length} target images with referrerpolicy="origin-when-cross-origin".`);
