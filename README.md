# Vision Studio 🎨

<div align="center">

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**A modern, feature-rich AI image generation and editing platform powered by Stable Diffusion**

[Live Demo](#) • [Documentation](#) • [Report Bug](#)

</div>

---

A professional-grade AI image generation and editing platform that leverages cutting-edge Stable Diffusion technology. Built with modern web technologies, this application demonstrates advanced React patterns, TypeScript best practices, and seamless API integration.

## Features

- 🎨 **Advanced Image Generation** - High-quality images with multiple style presets
- ✨ **Image Enhancement** - Transform and improve existing images
- 🎭 **Style Presets** - 8+ artistic styles (Realistic, Digital Art, Anime, Cyberpunk, etc.)
- 📦 **Batch Generation** - Generate multiple variations at once
- 📐 **Multiple Aspect Ratios** - 1:1, 16:9, 9:16 for different use cases
- 📚 **History Management** - Save and revisit your creations
- 💾 **Prompt Library** - Save and reuse your favorite prompts
- 🎯 **Progress Tracking** - Real-time generation progress

## Prerequisites

- Node.js 18+ installed
- Replicate API key ([Get one here](https://replicate.com/account/api-tokens))

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API Key:**
   
   Create a `.env.local` file in the root directory:
   ```env
   VITE_REPLICATE_API_KEY=your_replicate_api_key_here
   ```
   
   Or use the alternative variable name:
   ```env
   VITE_API_KEY=your_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Getting Your Replicate API Key

1. Visit [Replicate.com](https://replicate.com)
2. Sign up or log in
3. Go to [Account Settings > API Tokens](https://replicate.com/account/api-tokens)
4. Create a new API token
5. Copy it to your `.env.local` file

## Usage

1. **Generate Mode**: Enter a prompt describing the image you want to create
2. **Enhance Mode**: Upload an image and provide enhancement instructions
3. **Style Presets**: Choose from 8 different artistic styles
4. **Batch Generation**: Generate multiple variations (1-5 images)
5. **History**: Access your previous generations from the bottom panel
6. **Export**: Download your creations in high quality

## Tech Stack

### Frontend
- **React 19** - Modern UI framework with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling

### APIs & Services
- **Replicate API** - Stable Diffusion XL model integration
- **RESTful Architecture** - Clean API service layer

### UI/UX
- **Lucide React** - Beautiful, consistent iconography
- **Responsive Design** - Mobile-first approach
- **Dark Theme** - Modern, professional aesthetic

## Architecture Highlights

- **Component-Based Architecture** - Reusable, maintainable components
- **Service Layer Pattern** - Clean separation of concerns
- **Type Safety** - Full TypeScript coverage
- **State Management** - React hooks with localStorage persistence
- **Error Handling** - Comprehensive error boundaries and user feedback
- **Performance** - Optimized rendering and lazy loading

## Project Structure

```
vision-studio/
├── components/          # Reusable React components
│   ├── Button.tsx      # Custom button component
│   ├── ImageUploader.tsx # Drag & drop image upload
│   └── TekliniLogo.tsx # Brand logo component
├── services/           # API integration layer
│   └── imageService.ts # Replicate API service
├── .github/            # GitHub workflows
│   └── workflows/      # CI/CD pipeline
├── App.tsx             # Main application component
├── types.ts            # TypeScript type definitions
├── vite-env.d.ts       # Vite environment types
└── vite.config.ts      # Vite configuration
```

## Key Features Implementation

### 🎨 Advanced Image Generation
- Real-time progress tracking
- Multiple style presets (8+ styles)
- Configurable aspect ratios
- Batch generation support

### ✨ Image Enhancement
- Image-to-image transformation
- Prompt-based editing
- Comparison view (before/after)

### 📚 State Management
- LocalStorage persistence
- History management (50+ items)
- Saved prompts library
- Settings configuration

## Development

### Prerequisites
- Node.js 18+
- npm or yarn
- Replicate API key

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/vision-studio.git

# Navigate to project directory
cd vision-studio

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your VITE_REPLICATE_API_KEY

# Start development server
npm run dev
```

### Building for Production

```bash
npm run build
npm run preview
```

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Stable Diffusion XL](https://replicate.com/stability-ai/sdxl) via Replicate
- Icons provided by [Lucide](https://lucide.dev)
- Built with ❤️ for the developer community

---

<div align="center">

**© 2024 Vision Studio**

[⭐ Star this repo](https://github.com/yourusername/vision-studio) • [🐛 Report Bug](https://github.com/yourusername/vision-studio/issues) • [💡 Request Feature](https://github.com/yourusername/vision-studio/issues)

</div>
