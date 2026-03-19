import { v2 as cloudinary } from 'cloudinary';
import { env } from '../config/env';

cloudinary.config({
  cloud_name: env.cloudinaryCloudName,
  api_key: env.cloudinaryApiKey,
  api_secret: env.cloudinaryApiSecret
});

export const uploadImagePlaceholder = async (localPath: string) => {
  if (!env.cloudinaryCloudName) {
    return { url: localPath, provider: 'local-dev' };
  }
  const result = await cloudinary.uploader.upload(localPath, { folder: 'quickkart/products' });
  return { url: result.secure_url, provider: 'cloudinary' };
};
