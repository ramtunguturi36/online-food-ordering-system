import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';

// Check if Cloudinary is configured
const isConfigured = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET;

if (isConfigured) {
  // Configure Cloudinary
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
  console.log('✅ Cloudinary image service configured');
} else {
  console.warn('⚠️ Cloudinary not configured - Image uploads disabled');
}

// Upload image to Cloudinary from buffer
export const uploadToCloudinary = (buffer, folder = 'food-ordering') => {
  if (!isConfigured) {
    console.log('⚠️ Image upload skipped (Cloudinary not configured)');
    return Promise.resolve({
      public_id: 'placeholder',
      url: 'https://via.placeholder.com/800x600?text=Food+Image'
    });
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        resource_type: 'image',
        transformation: [
          { width: 800, height: 600, crop: 'limit' },
          { quality: 'auto' },
          { fetch_format: 'auto' }
        ]
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve({
            public_id: result.public_id,
            url: result.secure_url
          });
        }
      }
    );

    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};

// Delete image from Cloudinary
export const deleteFromCloudinary = async (publicId) => {
  if (!isConfigured) {
    console.log('⚠️ Image deletion skipped (Cloudinary not configured)');
    return { result: 'ok' };
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Cloudinary deletion error:', error);
    throw error;
  }
};

export default cloudinary;
