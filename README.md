# Control Is the Last Bullet Killing Conditioned Video World Models

Static GitHub Pages blog post built in the exact editorial style of [`how-far-native-ar-video`](https://waynejin0918.github.io/how-far-native-ar-video/) (inspired by Thinking Machines Lab), upgraded with embedded video showcases, curated paper figures, interactive paradigm toggles, clickable failure-mode cards, and an inline SVG architecture diagram.

## Directory Structure

```text
control-last-bullet-blog/
├── .nojekyll
├── index.html                                  # Full standalone GitHub Pages blog post
├── css/blog.css                                # Warm-paper editorial stylesheet + media cards
├── js/
│   ├── math.js                                 # KaTeX auto-render hook
│   └── ui.js                                   # TOC spy, citation tooltips, interactive widgets, BibTeX copy
└── assets/
    ├── images/
    │   ├── fig_control.png                     # Spatial EEF projection & decoupled captions
    │   └── fig_robotwin_sft_bars.png           # Closed-loop RoboTwin SFT dose-dependent ceiling
    └── videos/
        ├── cross_embodiment_2x2_30fps.mp4      # Hero 30fps multi-embodiment rollout showcase
        ├── ego4d_ood_human_ego.mp4             # Zero-EEF out-of-domain human egocentric rollout
        └── robotwin_sim_pick_dual_bottles.mp4  # Closed-loop dual-bottle manipulation
```

## Deploy to GitHub Pages

```bash
cd control-last-bullet-blog
git init && git add . && git commit -m "Initial blog post"
git branch -M main
git remote add origin https://github.com/WayneJin0918/control-last-bullet-blog.git
git push -u origin main
```

Then enable **Settings → Pages → Deploy from branch (`main` / root)**.
