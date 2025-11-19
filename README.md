# ImagineReal

ImagineReal is a powerful AI-powered media generation application built with React and the Google Gemini/Veo API. It allows users to generate high-quality images and videos from text prompts, edit existing images, and extend video sequences.

## Features

### Image Generation
- **Text-to-Image**: Generate high-quality images using Imagen.
- **Image-to-Image**: Transform existing images with text prompts.
- **Creative Variations**: Generate multiple variations of a concept.
- **Upscaling**: Upscale generated images to 2x or 4x resolution.
- **Aspect Ratios**: Support for Square, Wide, Tall, Portrait, and Standard formats.

### Video Generation
- **Text-to-Video**: Create videos from text descriptions using Veo.
- **Image-to-Video**: Animate static images.
- **Video Extension**: Extend generated videos with new prompts.
- **Quality Control**: Choose between "Fast" (Public Preview) and "High Quality" (Trusted Tester) models.
- **Player Controls**: Built-in video player with speed, volume, and loop controls.

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd imaginereal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   *   Create a file named `.env` in the root directory.
   *   Add your Google GenAI API key:
       ```
       API_KEY=your_google_ai_studio_api_key_here
       ```
   *   *Note: For video generation, the app also supports user-selected API keys via the UI.*

4. **Run the application**
   ```bash
   npm run dev
   ```

## Technologies

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Google GenAI SDK (@google/genai)

## License

MIT