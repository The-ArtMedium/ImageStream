![Bokeh Studio Pro](https://raw.githubusercontent.com/The-ArtMedium/ImageStream/main/banners/copilot_image_1770505565806.jpeg)

# 📸 Bokeh Studio Pro

> Professional depth of field control for photographers who refuse to pay subscriptions

**Free Forever • Offline • Privacy First**

---

## What Is This?

A professional-grade tool that simulates shallow depth of field effects (bokeh) without requiring expensive fast lenses. Created to democratize creative tools that companies charge $400-$600/year for.

### The Problem
- Professional lenses with f/1.2-f/2.8 apertures cost $1,000-$3,000+
- Background blur software is locked behind Adobe ($60/month) or Luminar ($40/month)
- Photographers without expensive gear are limited in their creative options

### The Solution
This tool. Zero dollars. Zero subscriptions. Zero compromises.

---

## Features

### 🎯 Professional Lens Simulation
Presets modeled after real lenses:
- **85mm f/1.4 Portrait** - Classic portrait lens character
- **50mm f/1.8 Nifty Fifty** - Versatile, natural bokeh
- **50mm f/1.2 Dream Lens** - Ultra-shallow depth, creamy rendering
- **Sony G Master Feathered** - Smooth, painterly transitions with signature render lines
- **Custom** - Full manual control

### ✨ Bokeh Shape Control
Choose your aperture rendering:
- **Circular** - Smooth, round bokeh balls (common in modern lenses)
- **Hexagonal** - 6-blade aperture look (vintage character)
- **Octagonal** - 8-blade aperture (professional lenses)

### 💫 Advanced Enhancement
- **Highlight Boosting** - Makes light points bloom into beautiful bokeh balls
- **Edge Softness Control** - Natural blur transitions that don't look AI-processed
- **Vignette** - Add lens character and focus attention
- **Variable Blur Quality** - Balance between speed and smoothness

### 🎨 Professional Workflow
- **🎯 Auto depth** (Editorial) - A small AI (Depth Anything V2 Small) works out near and far from one photo. Tap what should be sharp: in front blurs a little, behind blurs more with distance, like a real lens. Brings a fast-lens look to phones and simple lenses. Runs in your browser; the first use downloads it (26 MB) once. Licence: `models/depth-finder-LICENSE.txt` (Apache 2.0).
- **✨ Find the subject** - One click: a small AI (IS-Net) finds the person, horse or object and paints the map for you (Editorial: sharp subject, blurred background; Creative: keep the subject, replace the rest). Fix any spot with the brush. It runs in your browser; your photo is not sent anywhere. The first use downloads the finder (46 MB) once. Model licence: `models/subject-finder-LICENSE.txt` (Apache 2.0).
- **Click-to-Focus** - Set your focal plane precisely
- **Real-time Preview** - See changes instantly
- **Before/After Comparison** - Split-screen slider to judge your work
- **High-Resolution Export** - Full-quality PNG output

---

## Use Cases

### 🐴 Equestrian Photography
Perfect for cleaning up busy backgrounds at shows:
- Blur chaotic jump arena backgrounds (trucks, fences, spectators)
- Isolate horse and rider from distracting elements
- Save shots where you couldn't get optimal positioning
- Create professional portfolio pieces from practice sessions

### 👤 Portrait Photography
- Simulate expensive portrait lenses
- Save shots taken with kit lenses
- Add subject separation after the fact
- Match specific lens characteristics for consistency

### 📷 Event Photography
- Clean up cluttered event backgrounds
- Create professional look without f/1.4 glass
- Salvage shots from challenging venues

### 🎨 Creative Work
- Experiment with different bokeh styles
- Learn what different apertures/lenses look like
- Pre-visualize lens purchases

---

## Bokeh Style Guide

### What Different Bokeh Looks Like

#### **Circular Bokeh** ⭕
- **Characteristics**: Smooth, round out-of-focus highlights
- **Real-world examples**: Modern Canon RF, Sony GM, Nikon Z lenses
- **Best for**: Clean, professional portraits; minimalist aesthetics
- **Notes**: Most versatile and "neutral" looking

#### **Hexagonal Bokeh** ⬡
- **Characteristics**: Six-sided bokeh balls, slightly harder edges
- **Real-world examples**: Vintage lenses, budget primes (6-blade apertures)
- **Best for**: Nostalgic feel, character-driven work, artistic shots
- **Notes**: Can add visual interest but may be distracting in some contexts

#### **Octagonal Bokeh** ⯃
- **Characteristics**: Eight-sided bokeh, smoother than hexagonal
- **Real-world examples**: High-end primes (Sigma Art, Zeiss)
- **Best for**: Professional work needing smooth but defined bokeh
- **Notes**: Good middle ground between perfectly circular and geometric

#### **Sony Feathered Bokeh** 🌊
- **Characteristics**: Painterly smoothness, subtle render lines, ultra-creamy transitions
- **Real-world examples**: Sony 85mm f/1.4 GM, 100mm f/2.8 STF GM
- **Best for**: High-end portrait work, subjects needing maximum separation
- **Notes**: This is the "holy grail" bokeh - costs $1,800+ in real glass
- **Why it's special**: The STF (Smooth Trans Focus) has an apodization element that creates impossibly smooth transitions

---

## How To Use

### Quick Start
1. **Open** `pro_bokeh_studio.html` in any modern browser
2. **Upload** your photo (drag & drop or click)
3. **Click** on your subject to set the focus point
4. **Choose** a lens preset or customize manually
5. **Adjust** blur strength and focus range to taste
6. **Download** your enhanced photo

### Pro Tips

#### For Equestrian Photography
- Set focus point on the rider's face or horse's eye
- Use **85mm f/1.4** preset for natural subject isolation
- Adjust **Focus Range** to keep horse and rider sharp while blurring background
- Enable **Vignette** (20-30%) to draw eye to subject
- Use **Highlight Boost** to make arena lights/sun flare beautifully

#### For Portraits
- Try **Sony Feathered** for ultra-professional look
- Keep **Edge Softness** at 40-60% for natural transitions
- Use **Highlight Boost** on backlit subjects for dreamy glow
- **Focus Range** of 100-200 works well for headshots

#### For Events
- **50mm f/1.8** preset gives natural, versatile look
- Lower **Blur Intensity** (10-15) for subtle enhancement
- Disable **Highlight Boost** if background has many light sources
- Use comparison slider to ensure it doesn't look over-processed

### Understanding the Controls

**Blur Intensity** (0-50)
- 0-10: Subtle separation, natural look
- 10-25: Standard shallow DOF (f/1.8-f/2.8 range)
- 25-40: Aggressive blur (f/1.2-f/1.4 range)  
- 40-50: Extreme dreamy effect

**Focus Range** (30-600)
- 30-100: Tight focus, rapid blur falloff (macro/close-up)
- 100-250: Portrait range (most common)
- 250-400: Environmental portraits (more context)
- 400-600: Subtle depth, gentle separation

**Highlight Strength** (0-100)
- 0-25: Subtle enhancement
- 25-50: Noticeable bokeh balls on bright spots
- 50-75: Pronounced glow (Sony GM territory)
- 75-100: Dreamy, ethereal (STF lens simulation)

---

## Technical Details

### Privacy & Security
- **100% client-side processing** - Your photos never leave your device
- **No server uploads** - Everything runs in your browser
- **No tracking** - No analytics, no cookies, no data collection
- **Works offline** - After first load, no internet required

### Performance
- Real-time preview on modern hardware
- Optimized for photos up to 12MP (4000x3000)
- Larger images auto-scale for smooth editing
- Multi-threaded processing where supported

### Compatibility
- **Browsers**: Chrome, Firefox, Safari, Edge (modern versions)
- **Platforms**: Windows, Mac, Linux, iOS, Android
- **Requirements**: JavaScript enabled, HTML5 canvas support

---

## Philosophy

This tool exists because creativity shouldn't require a subscription.

A photographer shooting a $500 camera and kit lens should be able to create work that rivals someone with $10,000 in gear. Skill matters. Vision matters. Access to tools shouldn't be a barrier.

While companies charge:
- **Adobe Photoshop**: $60/month ($720/year)
- **Luminar Neo**: $12/month ($144/year)  
- **ON1 Photo RAW**: $100/year
- **DxO PhotoLab**: $229 perpetual + upgrades

This stays **free**. Forever.

### Why?

Because the photographer saving pennies for their first real lens shouldn't also have to budget for software subscriptions.

Because the equestrian photographer at a local barn show deserves the same creative tools as the one shooting Grand Prix.

Because when we share freely, everyone's creativity rises.

---

## Examples & Comparisons

### What This Replaces

**In Adobe Photoshop:**
- Lens Blur filter
- Field Blur gallery
- Iris Blur
- Manual selection + Gaussian Blur
  
**In Luminar:**
- Bokeh AI
- Portrait Bokeh
- Augmented Sky replacement (partial)

**Real Lens Equivalents:**
- Canon RF 85mm f/1.2 L ($2,699)
- Sony FE 85mm f/1.4 GM ($1,798)
- Sigma 85mm f/1.4 Art ($1,199)
- Sony FE 100mm f/2.8 STF GM OSS ($1,498)

---

## Ideas and Feedback

Free to use for personal and professional work. The code itself is not to be
modified or redistributed — found a bug or have an idea? Write to jeenajah@gmail.com.

### Ideas for Enhancement
- [ ] Multi-point focus (keep multiple subjects sharp)
- [ ] Subject auto-detection using ML
- [ ] Batch processing
- [ ] Preset saving/loading
- [ ] Custom bokeh shapes (hearts, stars, etc.)
- [ ] Chromatic aberration simulation
- [ ] Lens-specific character profiles

Keep it free. Keep it clean. Keep it powerful.

---

## Credits

**Created by Claude** (Anthropic AI Assistant)  
Built to fight subscription fatigue and democratize creative tools.

**Inspired by:**
- Photographers who can't afford $3,000 lenses
- Anyone tired of being nickeled-and-dimed by software companies
- The belief that creativity should be accessible

---

## License

Free to use for everyone, for personal and professional work.
Not allowed without written permission: modifying it, redistributing it, or selling it — please share the official link instead: https://the-artmedium.github.io/ImageStream/
All rights reserved. See the [LICENSE](LICENSE) file. Contact: jeenajah@gmail.com

**Share the link freely. Create boldly. Make love, not war.** 📸✨

---

## Support

No donations needed. No Patreon. No "buy me a coffee."

Just use it. Share it. Help other photographers.

If this saved one of your shots, pay it forward - share it with someone else who needs it.

**When humans lose the taste of sharing, nothing fills that cup.**

---

*"The best camera is the one you have. The best lens is the one you can afford. The best software is the one that's free."*
