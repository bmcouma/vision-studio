# Contributing to Vision Studio

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/vision-studio.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Commit your changes: `git commit -m 'Add some feature'`
6. Push to the branch: `git push origin feature/your-feature-name`
7. Submit a pull request

## Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file:
   ```env
   VITE_REPLICATE_API_KEY=your_api_key_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Code Style

- Use TypeScript for all new code
- Follow React best practices
- Use functional components with hooks
- Maintain consistent formatting (Prettier recommended)
- Write meaningful commit messages

## Pull Request Process

1. Ensure your code passes type checking: `npx tsc --noEmit`
2. Test your changes thoroughly
3. Update documentation if needed
4. Submit a clear, descriptive pull request

## Questions?

Feel free to open an issue for any questions or suggestions!
