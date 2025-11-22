import { FilmStock, QuickNegative, TextPreset } from './types';

export const EXPORT_FILES: Record<string, string> = {
    'package.json': JSON.stringify({
            "name": "nyxora-ai-studio", "private": true, "version": "2.0.0", "type": "module",
                    "scripts": { "dev": "vite", "build": "tsc && vite build", "preview": "vite preview" },
                            "dependencies": { "@google/genai": "^0.1.1", "react": "^18.2.0", "react-dom": "^18.2.0", "lucide-react": "^0.344.0" },
                                    "devDependencies": { "@types/react": "^18.2.64", "@types/react-dom": "^18.2.21", "@vitejs/plugin-react": "^4.2.1", "autoprefixer": "^10.4.18", "postcss": "^8.4.35", "tailwindcss": "^3.4.1", "typescript": "^5.2.2", "vite": "^5.1.6" }
                                        }, null, 2),
                                            'vite.config.ts': `import { defineConfig, loadEnv } from 'vite'\nimport react from '@vitejs/plugin-react'\nexport default defineConfig(({ mode }) => {\n  const env = loadEnv(mode, (process as any).cwd(), '');\n  return { plugins: [react()], define: { 'process.env.API_KEY': JSON.stringify(env.API_KEY) } }\n})`,
                                                'index.html': `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" /><title>Nyxora</title><link rel="manifest" href="/manifest.json" /><meta name="theme-color" content="#111827" /><script src="https://cdn.tailwindcss.com"></script><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet"><style>body { font-family: 'Inter', sans-serif; overscroll-behavior-y: none; }</style></head><body class="bg-gray-900 text-white antialiased min-h-screen h-full w-full"><div id="root" class="h-full w-full"></div><script type="module" src="/src/index.tsx"></script></body></html>`,
                                                    'manifest.json': JSON.stringify({ "name": "Nyxora AI Studio", "short_name": "Nyxora", "start_url": ".", "display": "standalone", "background_color": "#111827", "theme_color": "#111827", "description": "Studio IA illimité.", "icons": [{ "src": "https://cdn-icons-png.flaticon.com/512/12222/12222560.png", "sizes": "192x192", "type": "image/png" }] }, null, 2),
                                                        'README.md': `# Nyxora\n\n1. Create Project on StackBlitz\n2. Copy files\n3. Add API_KEY in Netlify Settings.\n4. PIN: 1996 | Rescue: No-x`
                                                        };

                                                        export const FILM_STOCKS: FilmStock[] = [
                                                          { id: 'none', label: 'Standard', brightness: 100, contrast: 100, saturation: 100, sepia: 0, previewColor: '#333' },
                                                            { id: 'kodak', label: 'Kodak Gold', brightness: 110, contrast: 110, saturation: 120, sepia: 20, previewColor: '#fbbf24' },
                                                              { id: 'noir', label: 'Noir & Blanc', brightness: 100, contrast: 130, saturation: 0, sepia: 0, previewColor: '#000' },
                                                                { id: 'matrix', label: 'Matrix', brightness: 90, contrast: 120, saturation: 80, sepia: 0, previewColor: '#10b981' },
                                                                  { id: 'fuji', label: 'Fujifilm', brightness: 105, contrast: 100, saturation: 90, sepia: 10, previewColor: '#6ee7b7' },
                                                                    { id: 'dramatic', label: 'Drame', brightness: 90, contrast: 140, saturation: 80, sepia: 0, previewColor: '#7f1d1d' },
                                                                      { id: 'vintage', label: '1950s', brightness: 90, contrast: 90, saturation: 60, sepia: 60, previewColor: '#d97706' },
                                                                      ];

                                                                      export const QUICK_NEGATIVES: QuickNegative[] = [
                                                                        { id: 'text', label: '🚫 Texte / Watermark', value: "text, watermark, signature, username, logo, copyright, blurred text" },
                                                                          { id: 'anatomy', label: '🚫 Anatomie Ratée', value: "bad anatomy, extra fingers, missing limbs, deformed hands, mutated, ugly, distorted face" },
                                                                            { id: 'blur', label: '🚫 Flou', value: "blurry, out of focus, depth of field, bokeh, fuzzy, low quality, pixelated" },
                                                                            ];

                                                                            export const TEXT_PRESETS: TextPreset[] = [
                                                                              { id: 'bold', label: 'Gros Titre', style: { weight: '900', color: '#ffffff', shadow: '4px 4px 0px #000000' }, previewBg: '#000' },
                                                                                { id: 'neon', label: 'Néon', style: { weight: '700', color: '#ff00ff', shadow: '0 0 10px #ff00ff, 0 0 20px #ff00ff' }, previewBg: '#111' },
                                                                                  { id: 'clean', label: 'Minimal', style: { weight: '400', color: '#000000', shadow: 'none' }, previewBg: '#fff' },
                                                                                    { id: 'gold', label: 'Luxe', style: { weight: '600', color: '#ffd700', shadow: '1px 1px 2px rgba(0,0,0,0.5)' }, previewBg: '#333' },
                                                                                    ];

                                                                                    export const PREDEFINED_STYLES = [
                                                                                      { id: 'none', label: 'Aucun', promptModifier: '', previewClass: 'bg-gray-800 border-gray-600' },
                                                                                        { id: 'meliova', label: 'Meliova (Pure)', promptModifier: 'Meliova Style, Photoshop Compositing, Minimalist, Zero Facial Distortion, clean lines, editorial look', previewClass: 'bg-gradient-to-br from-white via-gray-200 to-gray-400 !text-gray-900 border-2 border-white' },
                                                                                          { id: 'hyper-realism', label: 'Hyper-Réalisme', promptModifier: 'Hyper-realistic, photorealistic, 8k, highly detailed, shot on 35mm, masterpiece, raw photo', previewClass: 'bg-gradient-to-br from-emerald-900 via-gray-800 to-black' },
                                                                                            { id: 'cinematic', label: 'Cinématique', promptModifier: 'Cinematic lighting, high dramatic contrast, 8k resolution, movie poster quality', previewClass: 'bg-gradient-to-br from-gray-900 via-black to-blue-900' },
                                                                                              { id: 'luxury', label: 'Luxe / Pub', promptModifier: 'High-end advertising photography, studio lighting, elegant, sleek, product focus', previewClass: 'bg-gradient-to-br from-yellow-700 via-yellow-500 to-yellow-200' },
                                                                                                { id: 'anime', label: 'Anime', promptModifier: 'Anime style, Studio Ghibli inspired, vibrant colors, cel shaded', previewClass: 'bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-400' },
                                                                                                  { id: '3d', label: '3D Render', promptModifier: '3D render, Unreal Engine 5, Pixar style, volumetric lighting', previewClass: 'bg-gradient-to-br from-blue-500 via-cyan-400 to-teal-400' },
                                                                                                    { id: 'cyberpunk', label: 'Cyberpunk', promptModifier: 'Cyberpunk aesthetic, neon lights, futuristic, dark atmosphere', previewClass: 'bg-gradient-to-br from-fuchsia-600 via-purple-800 to-cyan-500' },
                                                                                                      { id: 'minimalist', label: 'Minimaliste', promptModifier: 'Minimalist, flat design, vector art, clean lines', previewClass: 'bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 !text-gray-900' },
                                                                                                      ];

                                                                                                      export const BUILDER_TAGS = {
                                                                                                        lighting: ["Cinematic Light", "Neon Glow", "Golden Hour", "Softbox", "Rembrandt Lighting", "Dark & Moody", "Volumetric Fog"],
                                                                                                          camera: ["Wide Angle", "Macro Lens", "Drone Shot", "Fish Eye", "Bokeh", "Motion Blur", "F/1.8 Aperture"],
                                                                                                            style: ["Cyberpunk", "Steampunk", "Minimalist", "Vaporwave", "Noir", "Pastel Colors", "Grunge"],
                                                                                                              composition: ["Centered", "Rule of Thirds", "Symmetrical", "Dutch Angle", "Bird's Eye View", "Low Angle"]
                                                                                                              };

                                                                                                              export const USE_CASES = [
                                                                                                                { id: 'youtube', label: 'Miniature YouTube', icon: '▶️', ratio: '16:9' },
                                                                                                                  { id: 'ads', label: 'Publicité', icon: '📢', ratio: '4:3' },
                                                                                                                    { id: 'logo', label: 'Logo / Icône', icon: '💎', ratio: '1:1' },
                                                                                                                      { id: 'social', label: 'Post Réseaux', icon: '📱', ratio: '4:5' },
                                                                                                                        { id: 'art', label: 'Art Conceptuel', icon: '🎨', ratio: '16:9' },
                                                                                                                          { id: 'photo', label: 'Photographie', icon: '📷', ratio: '3:4' },
                                                                                                                          ];