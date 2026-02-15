import { ImageGallery } from "@/components/blog/image-gallery";
import type { GalleryImage } from "@/components/blog/image-gallery";

export const metadata = {
  title: "Gallery Demo",
  description: "Interactive image gallery with lightbox demonstration",
};

const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop",
    alt: "Mountain landscape",
    caption: "Beautiful mountain landscape at sunset",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=800&fit=crop",
    alt: "Forest path",
    caption: "Forest path in autumn colors",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&h=800&fit=crop",
    alt: "Ocean waves",
    caption: "Ocean waves crashing on rocky shore",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&h=800&fit=crop",
    alt: "City skyline",
    caption: "Modern city skyline at night",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&h=800&fit=crop",
    alt: "Desert landscape",
    caption: "Sand dunes in the desert at golden hour",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&h=800&fit=crop",
    alt: "Abstract architecture",
    caption: "Modern abstract architecture",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1200&h=800&fit=crop",
    alt: "Colorful sunset",
    caption: "Vibrant sunset with purple and orange clouds",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&h=800&fit=crop",
    alt: "Tropical beach",
    caption: "Palm trees on a tropical beach",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&h=800&fit=crop",
    alt: "Snow mountain",
    caption: "Snow-covered mountain peak",
    width: 1200,
    height: 800,
  },
];

export default function GalleryDemoPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Image Gallery Demo
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl">
          Interactive image gallery with full-screen lightbox, zoom
          capabilities, keyboard navigation, and smooth animations. Click any
          image to open the lightbox viewer.
        </p>
      </header>

      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">3-Column Grid</h2>
        <ImageGallery images={galleryImages} columns={3} gap="md" />
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">4-Column Grid (Large Gap)</h2>
        <ImageGallery
          images={galleryImages.slice(0, 8)}
          columns={4}
          gap="lg"
        />
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">2-Column Grid</h2>
        <ImageGallery
          images={galleryImages.slice(0, 6)}
          columns={2}
          gap="md"
        />
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Single Column</h2>
        <ImageGallery
          images={galleryImages.slice(0, 3)}
          columns={1}
          gap="sm"
        />
      </section>

      <section className="prose dark:prose-invert max-w-3xl">
        <h2>Features</h2>
        <ul>
          <li>Click any image to open full-screen lightbox</li>
          <li>Zoom in/out with mouse wheel or +/- buttons</li>
          <li>Pan around when zoomed in by dragging</li>
          <li>Navigate between images with arrow keys</li>
          <li>Press ESC to close the lightbox</li>
          <li>Responsive grid layout (1-4 columns)</li>
          <li>Lazy loading for optimal performance</li>
          <li>Touch gestures support on mobile devices</li>
        </ul>
      </section>
    </div>
  );
}
