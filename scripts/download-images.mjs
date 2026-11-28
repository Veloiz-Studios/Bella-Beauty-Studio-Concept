import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const targetDir = path.join(__dirname, "..", "public", "images");

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Curated high quality beauty and salon imagery from Unsplash (royalty-free)
const imageMap = {
  // Hero portrait
  "hero-editorial.jpg": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
  
  // About section interior
  "about-interior.jpg": "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
  
  // Services
  "service-hair.jpg": "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
  "service-facials.jpg": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
  "service-nails.jpg": "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80",
  "service-makeup.jpg": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
  "service-brows.jpg": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
  "service-spa.jpg": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
  
  // Gallery
  "gallery-hair-1.jpg": "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
  "gallery-nails-1.jpg": "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
  "gallery-makeup-1.jpg": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80",
  "gallery-interior-1.jpg": "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80",
  "gallery-facial-1.jpg": "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
  "gallery-details-1.jpg": "https://images.unsplash.com/photo-1608248597359-5613531b4028?auto=format&fit=crop&w=900&q=80",
  "gallery-brows-1.jpg": "https://images.unsplash.com/photo-1583001809873-a128495da465?auto=format&fit=crop&w=900&q=80",
  "gallery-spa-1.jpg": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
  
  // Location & Contact
  "location-mood.jpg": "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80",
  "booking-mood.jpg": "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
};

function download(filename, url) {
  return new Promise((resolve, reject) => {
    const dest = path.join(targetDir, filename);
    const file = fs.createWriteStream(dest);

    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        https.get(response.headers.location, (res2) => {
          res2.pipe(file);
          file.on("finish", () => {
            file.close(resolve);
          });
        }).on("error", (err) => {
          fs.unlink(dest, () => reject(err));
        });
      } else {
        response.pipe(file);
        file.on("finish", () => {
          file.close(resolve);
        });
      }
    }).on("error", (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function run() {
  console.log("Downloading curated editorial images...");
  for (const [filename, url] of Object.entries(imageMap)) {
    try {
      await download(filename, url);
      console.log(`✓ ${filename}`);
    } catch (err) {
      console.error(`✗ ${filename}:`, err.message);
    }
  }

  // Also create a copy for og-image.jpg in /public
  const heroSrc = path.join(targetDir, "hero-editorial.jpg");
  const ogDest = path.join(__dirname, "..", "public", "og-image.jpg");
  if (fs.existsSync(heroSrc)) {
    fs.copyFileSync(heroSrc, ogDest);
    console.log("✓ og-image.jpg created");
  }
}

run();
