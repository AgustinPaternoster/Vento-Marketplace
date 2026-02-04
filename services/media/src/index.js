const fastify = require('fastify')({ logger: true });
const multipart = require('@fastify/multipart');
const { mkdir } = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');

const SERVICE_NAME = process.env.SERVICE_NAME || 'Media Service';
const PORT = parseInt(process.env.PORT) || 3003;
const HOST = process.env.HOST || '0.0.0.0';
const UPLOAD_DIR = process.env.UPLOAD_DIR || '/uploads';
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Tamaño máximo: 2MB en bytes (2 * 1024 * 1024)
const MAX_FILE_SIZE = 2 * 1024 * 1024;
fastify.register(multipart, {
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 8
  }
});

function generateUniqueFilename() {
  const uuid = crypto.randomUUID();
  return `img_${uuid}.webp`;
}


function isValidFileType(mimetype) {
  return ALLOWED_MIME_TYPES.includes(mimetype);
}

fastify.get('/', async () => {
  return { 
    status: 'success',
    data: {
      service: SERVICE_NAME,
      uploadDir: UPLOAD_DIR,
      allowedFormats: ALLOWED_MIME_TYPES,
      maxSize: `${MAX_FILE_SIZE / (1024 * 1024)}MB`
    }
  };
});

fastify.post('/upload', async (request, reply) => {
  
  try {
    try {
      await mkdir(UPLOAD_DIR, { recursive: true });
    } catch (err) {
      if (err.code !== 'EEXIST') throw err;
    }
    const uploadedFiles = [];
    const files = await request.files();
    for await (const file of files) {
      
      if (!isValidFileType(file.mimetype)) {
        return reply.code(400).send({
          status: 'error',
          message: `Invalid file format: ${file.mimetype}. Allowed: ${ALLOWED_MIME_TYPES.join(', ')}`,
          code: 400
        });
      }
      const uniqueFilename = generateUniqueFilename();
      const filepath = path.join(UPLOAD_DIR, uniqueFilename);
      const buffer = await file.toBuffer();
      await sharp(buffer)
        .webp({ quality: 80 })  // 80% es el balance óptimo calidad/tamaño
        .toFile(filepath);
      
      uploadedFiles.push(uniqueFilename);
    }
    //almenos una foto por articulo, si no, mando error para que bff no envie a catalog
    if (uploadedFiles.length === 0) {
      return reply.code(400).send({
        status: 'error',
        message: 'No files uploaded',
        code: 400
      });
    }
    return {
      status: 'success',
      data: {
        files: uploadedFiles
      }
    };

  } catch (error) {
    fastify.log.error(error);
    if (error.code === 'FST_REQ_FILE_TOO_LARGE') {
      return reply.code(413).send({
        status: 'error',
        message: `File too large. Maximum size: ${MAX_FILE_SIZE / (1024 * 1024)}MB`,
        code: 413
      });
    }
    return reply.code(500).send({
      status: 'error',
      message: 'Internal server error',
      code: 500
    });
  }
});
const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: HOST });
    console.log(`🚀 ${SERVICE_NAME} running on http://${HOST}:${PORT}`);
    console.log(`📁 Upload directory: ${UPLOAD_DIR}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();