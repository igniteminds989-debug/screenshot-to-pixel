import a0 from "@/assets/boss-fight/Emerald_Diamondmarked_Snake_Mascot_1.png.asset.json";
import a1 from "@/assets/boss-fight/Fierce_Emerald_Diamond_Snake.png.asset.json";
import a2 from "@/assets/boss-fight/Emerald_Snake_Attack_Dash.png.asset.json";
import a3 from "@/assets/boss-fight/Emerald_Snake_Impact_Burst.png.asset.json";
import a4 from "@/assets/boss-fight/Glossy_Emerald_Snake_Strike.png.asset.json";
import a5 from "@/assets/boss-fight/Fierce_Emerald_Snake_Strike.png.asset.json";
import a6 from "@/assets/boss-fight/Emerald_Wind_Serpent_Attack.png.asset.json";
import a7 from "@/assets/boss-fight/Emerald_Wind_Serpent_Attack_1.png.asset.json";
import a8 from "@/assets/boss-fight/Hypnotic_Emerald_Magic_Snake.png.asset.json";
import a9 from "@/assets/boss-fight/Hypnotic_Emerald_Serpent_Blast.png.asset.json";
import a10 from "@/assets/boss-fight/Startled_Emerald_Snake_Impact.png.asset.json";
import a11 from "@/assets/boss-fight/Stunned_Green_Snake_Recoil.png.asset.json";
import a12 from "@/assets/boss-fight/Startled_Glow_Snake_in_Motion.png.asset.json";
import a13 from "@/assets/boss-fight/Tired_Emerald_Snake_Sticker.png.asset.json";
import a14 from "@/assets/boss-fight/Dizzy_Defeated_Emerald_Snake.png.asset.json";
import a15 from "@/assets/boss-fight/Joyful_Emerald_Snake_Celebration_Sticker.png.asset.json";
import a16 from "@/assets/boss-fight/Glowing_Starry_Slug_Monster.png.asset.json";
import a17 from "@/assets/boss-fight/Enraged_Purple_Slime_Monster_Attack.png.asset.json";
import a18 from "@/assets/boss-fight/ElevenLabs_Background_removal.png.asset.json";
import a20 from "@/assets/boss-fight/Stunned_Purple_Slug_Monster-Photoroom.png.asset.json";
import a21 from "@/assets/boss-fight/Dizzy_Purple_Slime_Monster_with_Stars.png.asset.json";
import a22 from "@/assets/boss-fight/Defeated_Purple_Slime_Monster.png.asset.json";
import a23 from "@/assets/boss-fight/Cyan_Whirlwind_Slash_with_Leaves.png.asset.json";
import a24 from "@/assets/boss-fight/Neon_Purple-Gold_Magic_Vortex-Photoroom.png.asset.json";
import a25 from "@/assets/boss-fight/Golden_Star_Swirl_VFX_Orbital.png.asset.json";
import a26 from "@/assets/boss-fight/Moonlit_Mushroom_Swamp_Arena.png.asset.json";
import a27 from "@/assets/boss-fight/Moonlit_Mushroom_Valley.png.asset.json";
import a28 from "@/assets/boss-fight/Bioluminescent_Forest_Overlay_Frame.png.asset.json";
import a29 from "@/assets/boss-fight/stone-bite.png.asset.json";
import a30 from "@/assets/boss-fight/stone-tail.png.asset.json";
import a31 from "@/assets/boss-fight/stone-wind.png.asset.json";
import a32 from "@/assets/boss-fight/stone-spell.png.asset.json";

export const registry = {
  "pip-idle": { url: a0.url, width: 222, height: 259 },
  "pip-ready": { url: a1.url, width: 335, height: 268 },
  "pip-dash": { url: a2.url, width: 558, height: 132 },
  "pip-bite-hit": { url: a3.url, width: 563, height: 123 },
  "pip-tail-windup": { url: a4.url, width: 386, height: 272 },
  "pip-tail-whip": { url: a5.url, width: 409, height: 194 },
  "pip-wind-charge": { url: a6.url, width: 348, height: 259 },
  "pip-wind-release": { url: a7.url, width: 374, height: 269 },
  "pip-spell-cast": { url: a8.url, width: 240, height: 298 },
  "pip-spell-release": { url: a9.url, width: 373, height: 249 },
  "pip-hurt-light": { url: a10.url, width: 236, height: 291 },
  "pip-hurt-heavy": { url: a11.url, width: 294, height: 296 },
  "pip-dodge": { url: a12.url, width: 396, height: 262 },
  "pip-tired": { url: a13.url, width: 364, height: 243 },
  "pip-defeated": { url: a14.url, width: 393, height: 174 },
  "pip-victory": { url: a15.url, width: 269, height: 300 },
  "gloon-idle": { url: a16.url, width: 403, height: 333 },
  "gloon-roar": { url: a17.url, width: 360, height: 355 },
  "gloon-spit": { url: a18.url, width: 445, height: 274 },
  "gloon-slam": { url: a17.url, width: 439, height: 329 },
  "gloon-hurt": { url: a20.url, width: 372, height: 339 },
  "gloon-dizzy": { url: a21.url, width: 380, height: 368 },
  "gloon-defeated": { url: a22.url, width: 438, height: 172 },
  "fx-wind": { url: a23.url, width: 347, height: 128 },
  "fx-vortex": { url: a24.url, width: 249, height: 126 },
  "fx-stars": { url: a25.url, width: 288, height: 133 },
  "bg-main": { url: a26.url, width: 1280, height: 720 },
  "bg-far": { url: a27.url, width: 1280, height: 720 },
  "bg-foreground": { url: a28.url, width: 1280, height: 720 },
  "stone-bite": { url: a29.url, width: 112, height: 112 },
  "stone-tail": { url: a30.url, width: 104, height: 104 },
  "stone-wind": { url: a31.url, width: 104, height: 104 },
  "stone-spell": { url: a32.url, width: 112, height: 112 },
} as const;
export type SpriteKey = keyof typeof registry;
export type LoadedSprite = { image: HTMLCanvasElement; width: number; height: number; anchorX: number };
export type SpriteMap = Map<SpriteKey, LoadedSprite>;
let cached: Promise<SpriteMap> | null = null;
export function preload(onProgress: (progress: number) => void): Promise<SpriteMap> {
  if (cached) { onProgress(1); return cached; }
  cached = (async () => {
    const sprites: SpriteMap = new Map();
    const entries = Object.entries(registry) as [SpriteKey, (typeof registry)[SpriteKey]][];
    let loaded = 0;
    await Promise.all(entries.map(async ([key, asset]) => {
      const image = new Image(); image.crossOrigin = 'anonymous'; image.src = asset.url;
      await image.decode();
      const source = document.createElement('canvas'); source.width = image.naturalWidth; source.height = image.naturalHeight;
      const ctx = source.getContext('2d'); if (!ctx) throw new Error('Your browser cannot open the arena.');
      ctx.drawImage(image, 0, 0);
      let left = 0, top = 0, right = source.width, bottom = source.height;
      const pixels = ctx.getImageData(0, 0, source.width, source.height).data;
      if (!key.startsWith('bg-')) {
        left = source.width; top = source.height; right = 0; bottom = 0;
        for (let y = 0; y < source.height; y++) for (let x = 0; x < source.width; x++) {
          if ((pixels[(y * source.width + x) * 4 + 3] ?? 0) > 35) {
            left = Math.min(left, x); right = Math.max(right, x + 1); top = Math.min(top, y); bottom = Math.max(bottom, y + 1);
          }
        }
      }
      const canvas = document.createElement('canvas'); canvas.width = asset.width; canvas.height = asset.height;
      const out = canvas.getContext('2d'); if (!out) return;
      out.drawImage(source, left, top, Math.max(1,right-left), Math.max(1,bottom-top), 0, 0, asset.width, asset.height);
      let min = right, max = left;
      for (let y = Math.floor(top + (bottom-top)*.8); y < bottom; y++) for (let x = left; x < right; x++) {
        if ((pixels[(y * source.width + x) * 4 + 3] ?? 0) > 100) { min = Math.min(min,x); max = Math.max(max,x); }
      }
      const anchorX = key === 'pip-dash' || key === 'pip-bite-hit' ? 150 : max >= min ? ((min+max)/2-left)/(right-left)*asset.width : asset.width/2;
      sprites.set(key, { image: canvas, width: asset.width, height: asset.height, anchorX });
      onProgress(++loaded / entries.length);
    }));
    return sprites;
  })();
  cached.catch(() => { cached = null; });
  return cached;
}
