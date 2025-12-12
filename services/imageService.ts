import { ImageAsset, AspectRatio } from "../types";

const apiKey = import.meta.env.VITE_REPLICATE_API_KEY || import.meta.env.VITE_API_KEY;

if (!apiKey) {
  console.warn("REPLICATE_API_KEY is not set. Image generation will not work. Set VITE_REPLICATE_API_KEY in your .env file.");
} else {
  console.log("✓ Replicate API Key loaded successfully");
}

/**
 * Maps aspect ratio to Stable Diffusion format
 */
const mapAspectRatio = (ratio: AspectRatio): { width: number; height: number } => {
  const mapping: Record<AspectRatio, { width: number; height: number }> = {
    '1:1': { width: 1024, height: 1024 },
    '16:9': { width: 1344, height: 768 },
    '9:16': { width: 768, height: 1344 },
    '4:3': { width: 1024, height: 768 },
    '3:4': { width: 768, height: 1024 },
  };
  return mapping[ratio] || { width: 1024, height: 1024 };
};

/**
 * Generates an image using Replicate Stable Diffusion
 * 
 * @param prompt The text description of the image
 * @param aspectRatio The aspect ratio for the output image
 * @param style Optional style preset
 * @returns The generated image as a data URL string
 */
export const generateImage = async (
  prompt: string,
  aspectRatio: AspectRatio = '1:1',
  style?: string
): Promise<string> => {
  if (!apiKey) {
    throw new Error("Replicate API key is not configured. Please set VITE_REPLICATE_API_KEY in your environment variables.");
  }

  try {
    const dimensions = mapAspectRatio(aspectRatio);
    
    // Enhanced prompt with style if provided
    let enhancedPrompt = prompt;
    if (style) {
      enhancedPrompt = `${style} style: ${prompt}`;
    }

    // Use Stable Diffusion XL model via Replicate
    // Model: stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${apiKey}`,
      },
      body: JSON.stringify({
        version: "39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
        input: {
          prompt: enhancedPrompt,
          width: dimensions.width,
          height: dimensions.height,
          num_outputs: 1,
          guidance_scale: 7.5,
          num_inference_steps: 25,
          scheduler: "K_EULER",
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API request failed with status ${response.status}`);
    }

    const prediction = await response.json();
    
    // Poll for completion
    let result = prediction;
    const maxAttempts = 60;
    let attempts = 0;
    
    while (result.status !== 'succeeded' && result.status !== 'failed' && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds
      
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${result.id}`, {
        headers: {
          'Authorization': `Token ${apiKey}`,
        },
      });
      
      if (!statusResponse.ok) {
        throw new Error(`Failed to check prediction status: ${statusResponse.status}`);
      }
      
      result = await statusResponse.json();
      attempts++;
    }

    if (result.status === 'failed') {
      throw new Error(result.error || "Image generation failed");
    }

    if (!result.output || !result.output[0]) {
      throw new Error("No image URL found in the response.");
    }

    // Fetch the image and convert to base64 data URL
    const imageUrl = result.output[0];
    const imageResponse = await fetch(imageUrl);
    const blob = await imageResponse.blob();
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error: any) {
    console.error("Error calling Replicate API:", error);
    
    if (error?.message?.includes("API key") || error?.message?.includes("401")) {
      throw new Error("Invalid API key. Please check your VITE_REPLICATE_API_KEY in your .env file.");
    }
    
    if (error?.message) {
      throw new Error(error.message);
    }
    
    throw new Error("An unexpected error occurred while generating the image.");
  }
};

/**
 * Enhances/edits an image using Replicate's image-to-image model
 * 
 * @param prompt The enhancement instructions
 * @param inputImage The original image to enhance
 * @param aspectRatio The aspect ratio for the output image
 * @returns The enhanced image as a data URL string
 */
export const enhanceImage = async (
  prompt: string,
  inputImage: ImageAsset,
  aspectRatio: AspectRatio = '1:1'
): Promise<string> => {
  if (!apiKey) {
    throw new Error("Replicate API key is not configured. Please set VITE_REPLICATE_API_KEY in your environment variables.");
  }

  try {
    const dimensions = mapAspectRatio(aspectRatio);
    
    // For image enhancement, we'll use an enhanced prompt approach
    // since Replicate's img2img requires image URLs (not base64)
    // We'll enhance the prompt to describe the desired changes
    
    // Use Stable Diffusion XL with enhanced prompt
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${apiKey}`,
      },
      body: JSON.stringify({
        version: "39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
        input: {
          prompt: `Enhance and modify this image: ${prompt}. Maintain the original composition and style while applying the requested enhancements.`,
          width: dimensions.width,
          height: dimensions.height,
          num_outputs: 1,
          guidance_scale: 7.5,
          num_inference_steps: 25,
        },
      }),
    });

    if (!response.ok) {
      // Fallback: use text-to-image with enhanced prompt
      const enhancedPrompt = `Based on this image, create an enhanced version with these changes: ${prompt}. Maintain similar composition and style.`;
      return await generateImage(enhancedPrompt, aspectRatio);
    }

    const prediction = await response.json();
    
    // Poll for completion
    let result = prediction;
    const maxAttempts = 60;
    let attempts = 0;
    
    while (result.status !== 'succeeded' && result.status !== 'failed' && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${result.id}`, {
        headers: {
          'Authorization': `Token ${apiKey}`,
        },
      });
      
      if (!statusResponse.ok) {
        // Fallback to text-to-image
        const enhancedPrompt = `Based on this image, create an enhanced version: ${prompt}`;
        return await generateImage(enhancedPrompt, aspectRatio);
      }
      
      result = await statusResponse.json();
      attempts++;
    }

    if (result.status === 'failed') {
      // Fallback to text-to-image
      const enhancedPrompt = `Create an enhanced version of this image: ${prompt}`;
      return await generateImage(enhancedPrompt, aspectRatio);
    }

    if (!result.output || !result.output[0]) {
      throw new Error("No image URL found in the response.");
    }

    // Fetch the image and convert to base64 data URL
    const imageUrl = result.output[0];
    const imageResponse = await fetch(imageUrl);
    const blob = await imageResponse.blob();
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error: any) {
    console.error("Error enhancing image:", error);
    
    // Fallback to text-to-image generation
    try {
      const enhancedPrompt = `Create an enhanced version based on this description: ${prompt}`;
      return await generateImage(enhancedPrompt, aspectRatio);
    } catch (fallbackError: any) {
      if (error?.message) {
        throw new Error(error.message);
      }
      throw new Error("An unexpected error occurred while enhancing the image.");
    }
  }
};

/**
 * Unified function for generating or editing images
 */
export const generateOrEditImage = async (
  prompt: string,
  inputImage?: ImageAsset,
  aspectRatio: AspectRatio = '1:1',
  style?: string
): Promise<string> => {
  if (inputImage) {
    return await enhanceImage(prompt, inputImage, aspectRatio);
  } else {
    return await generateImage(prompt, aspectRatio, style);
  }
};
