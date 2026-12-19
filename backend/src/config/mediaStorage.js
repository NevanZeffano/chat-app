const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const { v2: cloudinary } = require('cloudinary');

if (process.env.NODE_ENV === 'production' && !process.env.CLOUDINARY_URL) {
  throw new Error('CLOUDINARY_URL must be configured in production for persistent media storage');
}

if (process.env.CLOUDINARY_URL) {
  cloudinary.config({ cloudinary_url: process.env.CLOUDINARY_URL });
}

const LOCAL_MEDIA_DIRECTORIES = {
  '/uploads/avatars/': path.join(__dirname, '../../uploads/avatars'),
  '/uploads/messages/': path.join(__dirname, '../../uploads/messages'),
  '/uploads/statuses/': path.join(__dirname, '../../uploads/statuses'),
};

function isCloudinaryEnabled() {
  return Boolean(process.env.CLOUDINARY_URL);
}

function createUploadStorage({ directory, folder, filename }) {
  if (!isCloudinaryEnabled()) {
    return multer.diskStorage({
      destination: directory,
      filename,
    });
  }

  return {
    _handleFile(req, file, callback) {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `quacksapp/${folder}`,
          public_id: crypto.randomUUID(),
          resource_type: 'auto',
          overwrite: false,
        },
        (error, result) => {
          if (error) return callback(error);
          callback(null, {
            filename: result.public_id,
            secure_url: result.secure_url,
            public_id: result.public_id,
            resource_type: result.resource_type,
            size: result.bytes,
          });
        },
      );

      file.stream.once('error', callback);
      file.stream.pipe(uploadStream);
    },
    _removeFile(req, file, callback) {
      removeCloudinaryFile(file.public_id, file.resource_type).then(
        () => callback(null),
        callback,
      );
    },
  };
}

async function removeCloudinaryFile(publicId, resourceType) {
  if (!publicId) return;
  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType || 'image',
  });
  if (!['ok', 'not found'].includes(result.result)) {
    throw new Error(`Cloudinary did not delete media: ${result.result}`);
  }
}

function cloudinaryDetails(mediaUrl) {
  let url;
  try {
    url = new URL(mediaUrl);
  } catch {
    return null;
  }

  if (url.protocol !== 'https:' || url.hostname !== 'res.cloudinary.com') return null;

  const segments = url.pathname.split('/').filter(Boolean);
  const uploadIndex = segments.indexOf('upload');
  if (uploadIndex < 2 || uploadIndex === segments.length - 1) return null;

  const resourceType = segments[uploadIndex - 1];
  if (!['image', 'video', 'raw'].includes(resourceType)) return null;

  const publicIdSegments = segments.slice(uploadIndex + 1);
  if (/^v\d+$/.test(publicIdSegments[0])) publicIdSegments.shift();
  if (!publicIdSegments.length) return null;

  let publicId = publicIdSegments.join('/');
  if (resourceType !== 'raw') publicId = publicId.replace(/\.[^.]+$/, '');
  return { publicId, resourceType };
}

async function removeStoredMedia(mediaUrl) {
  if (!mediaUrl) return;

  const localPrefix = Object.keys(LOCAL_MEDIA_DIRECTORIES)
    .find((prefix) => mediaUrl.startsWith(prefix));
  if (localPrefix) {
    const filename = path.basename(mediaUrl);
    if (!filename || filename === '.' || filename === '..') return;
    try {
      await fs.unlink(path.join(LOCAL_MEDIA_DIRECTORIES[localPrefix], filename));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    return;
  }

  const details = cloudinaryDetails(mediaUrl);
  if (details) await removeCloudinaryFile(details.publicId, details.resourceType);
}

async function removeUploadedFile(file) {
  if (!file) return;
  if (file.public_id) {
    await removeCloudinaryFile(file.public_id, file.resource_type);
    return;
  }
  if (!file.path) return;

  try {
    await fs.unlink(file.path);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

function getStoredMediaUrl(file, localUrl) {
  return file.secure_url || localUrl;
}

function isCloudinaryMediaUrl(mediaUrl) {
  return Boolean(cloudinaryDetails(mediaUrl));
}

module.exports = {
  createUploadStorage,
  getStoredMediaUrl,
  isCloudinaryMediaUrl,
  removeStoredMedia,
  removeUploadedFile,
};
