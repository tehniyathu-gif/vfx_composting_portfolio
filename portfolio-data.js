// ============================================================================
// EDIT THIS FILE TO UPDATE YOUR PORTFOLIO CONTENT MANUALLY
// Save the file and push to GitHub — your live website updates automatically.
// ============================================================================

window.PORTFOLIO_DATA = {
  artist: {
    name: "Tehniyath Unnisa Begum",
    role: "VFX Artist - ComfyUI Pipeline Specialist",
    location: "Hyderabad, Telangana, India",
    availability: "Available for Studio Internships & VFX Artist Roles",
    email: "tehniyath.u@gmail.com",
    phone: "+91 94413 61562",
    cvUrl: "Tehniyath_Unnisa_Begum_CV_VFX.pdf",
    portraitImage: "assets/images/portrait.jpg",
    education: "B.F.A. in Animation & VFX · Jawaharlal Nehru Architecture and Fine Arts University, Masab Tank, Hyderabad (2023 – 2027) · Top 5% of Class",
    languages: "English (Professional Working) · Hindi (Professional Working)",
    socialLinks: [
      // Add your links when ready, e.g.:
      // { label: "Vimeo", url: "https://vimeo.com/yourname" },
      // { label: "LinkedIn", url: "https://linkedin.com/in/yourname" },
      // { label: "ArtStation", url: "https://artstation.com/yourname" },
      // { label: "IMDb", url: "https://imdb.com/name/yourid" },
    ]
  },

  showreel: {
    eyebrow: "VFX Showreel · In Production",
    title: "Full-Pipeline Visual Effects",
    subtitle: "3D camera solving, articulated rotoscoping, CG object insertion & ComfyUI generative extensions.",
    // Paste your Vimeo or YouTube EMBED URL below when ready:
    // Example Vimeo: "https://player.vimeo.com/video/123456789"
    // Example YouTube: "https://www.youtube.com/embed/VIDEO_ID"
    embedUrl: ""
  },

  toolkit: {
    eyebrow: "Core Toolkit",
    heading: "Live-Action to CG",
    summary: "B.F.A. Animation & VFX at JNAFAU (Top 5% of class). Merging classic Nuke & Maya VFX workflows with ControlNet ComfyUI synthesis.",
    stack: [
      { label: "Compositing", tools: "Nuke · Silhouette" },
      { label: "Tracking & 3D", tools: "Mocha Pro · Maya" },
      { label: "Clean Plate", tools: "Adobe Photoshop" },
      { label: "AI Synthesis", tools: "ComfyUI (ControlNet)" }
    ]
  },

  pipelineStages: [
    {
      buttonLabel: "01 Raw Plate",
      tag: "Stage 01 · Source Footage",
      title: "Original Live-Action Plate",
      description: "Unprocessed camera plate prior to lens undistort, marker removal, and spatial coordinate solving.",
      image: "" // e.g. "assets/images/stage01_plate.jpg"
    },
    {
      buttonLabel: "02 3D Camera Solve",
      tag: "Stage 02 · Nuke & Mocha Pro",
      title: "3D Camera Solve & Ground Plane",
      description: "Zero-drift 3D camera track with scene scale normalization and survey geometry alignment.",
      image: ""
    },
    {
      buttonLabel: "03 Roto & Clean",
      tag: "Stage 03 · Silhouette & Photoshop",
      title: "Articulated Roto & Clean Plate",
      description: "Multi-layer foreground occlusion mattes, wire/marker removal, and optical lens undistort.",
      image: ""
    },
    {
      buttonLabel: "04 CG & Shadow",
      tag: "Stage 04 · Maya CG Line-Up",
      title: "3D Asset & Shadow Catcher",
      description: "Placed 3D CG assets, proxy occlusion geometry, and matched live-action lighting.",
      image: ""
    },
    {
      buttonLabel: "05 Final Comp",
      tag: "Stage 05 · Nuke & ComfyUI",
      title: "Final Multi-Pass Composite",
      description: "EXR AOV rebuild, contact AO, lens aberrations, matched film grain, and ComfyUI set extension.",
      image: ""
    }
  ],

  projects: [
    {
      tools: "Nuke · Maya · Mocha Pro",
      title: "CG Object Integration",
      description: "3D camera solving, proxy shadow catchers, and multi-pass EXR integration into live-action footage.",
      thumbnail: "", // e.g. "assets/images/project01.jpg"
      videoUrl: ""   // e.g. "https://vimeo.com/..."
    },
    {
      tools: "Nuke · Maya · Photoshop",
      title: "Building Destruction VFX",
      description: "Rigid-body debris compositing, clean-plate reconstruction, dust layers, and lens shake.",
      thumbnail: "",
      videoUrl: ""
    },
    {
      tools: "Nuke · Maya · ComfyUI",
      title: "Fire, Smoke, and Explosion Integration",
      description: "Volumetric pyro compositing, interactive light spill, atmospheric haze, and grain matching.",
      thumbnail: "",
      videoUrl: ""
    },
    {
      tools: "Nuke · Silhouette · Mocha Pro",
      title: "CG Creature Integration",
      description: "Articulated foreground roto, contact ambient occlusion, subsurface light wrap & motion blur.",
      thumbnail: "",
      videoUrl: ""
    },
    {
      tools: "Nuke · Maya · Silhouette",
      title: "Fluid and Water Simulation Integration",
      description: "Refraction, caustics, wet-map blending, and foreground splash roto over live plates.",
      thumbnail: "",
      videoUrl: ""
    },
    {
      tools: "Nuke · ComfyUI",
      title: "Sci-Fi Magical VFX Integration",
      description: "Energy effects, interactive plate relighting, optical aberrations, and ComfyUI look-dev passes.",
      thumbnail: "",
      videoUrl: ""
    },
    {
      tools: "Nuke · Maya · ComfyUI",
      title: "Full CG Environment Integration",
      description: "ControlNet-assisted set extensions, deep atmospheric depth, and 3D camera projection.",
      thumbnail: "",
      videoUrl: ""
    },
    {
      tools: "Nuke · Maya · Mocha Pro",
      title: "CG Vehicle Integration",
      description: "3D matchmove, environment reflections, ground-plane shadows, and lens distortion matching.",
      thumbnail: "",
      videoUrl: ""
    }
  ]
};
