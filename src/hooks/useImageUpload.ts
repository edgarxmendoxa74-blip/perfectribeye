import { useState } from 'react';
import { supabase } from '../lib/supabase';

const STORAGE_BUCKET = 'menu-images';

export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadImage = async (file: File, folder = 'perfectribeye'): Promise<string> => {
    try {
      setUploading(true);
      setUploadProgress(0);

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error('Please upload a valid image file (JPEG, PNG, WebP, or GIF)');
      }

      // Keep uploads small to reduce storage usage across providers.
      const maxSize = 2 * 1024 * 1024;
      if (file.size > maxSize) {
        throw new Error('Image size must be 2 MB or smaller');
      }

      const fileExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeFolder = folder.split('/').map((part) => part.replace(/[^a-zA-Z0-9_-]/g, '')).filter(Boolean).join('/');
      const fileName = `${safeFolder ? `${safeFolder}/` : ''}${Date.now()}-${crypto.randomUUID()}.${fileExt}`;

      const { data, error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type
        });

      if (error) {
        throw new Error(`Image upload failed: ${error.message}`);
      }

      const { data: { publicUrl } } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(data.path);

      setUploadProgress(100);
      return publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  const deleteImage = async (imageUrl: string): Promise<void> => {
    try {
      const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;
      const markerIndex = imageUrl.indexOf(marker);
      if (markerIndex !== -1) {
        const filePath = decodeURIComponent(imageUrl.slice(markerIndex + marker.length).split('?')[0]);
        const { error } = await supabase.storage.from(STORAGE_BUCKET).remove([filePath]);
        if (error) throw error;
      }
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  };

  return {
    uploadImage,
    deleteImage,
    uploading,
    uploadProgress
  };
};
