import {
  Controller,
  Post,
  Get,
  Req,
  Res,
  UseInterceptors,
  UploadedFile,
  Body,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request, Response } from 'express';
import { CloudflareService } from '../cloudflare/cloudflare.service';

export interface UploadedMulterFile {
  fieldname?: string;
  originalname: string;
  encoding?: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
  destination?: string;
  filename?: string;
  path?: string;
}

@Controller()
export class MediaController {
  constructor(private readonly cloudflareService: CloudflareService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: UploadedMulterFile | undefined,
    @Body() body: any
  ) {
    const folder = String(body?.folder || 'suites').trim() || 'suites';
    let resolvedBuffer: Buffer | null = file?.buffer || null;
    let resolvedName = file?.originalname || String(body?.fileName || body?.filename || 'upload.jpg');
    let resolvedMime = file?.mimetype || String(body?.contentType || body?.mimeType || 'image/jpeg');

    if (!resolvedBuffer && body?.base64) {
      const raw = String(body.base64).trim();
      const stripped = raw.includes(',') ? raw.split(',')[1] : raw;
      resolvedBuffer = Buffer.from(stripped, 'base64');
    }

    if (!resolvedBuffer || resolvedBuffer.length === 0) {
      throw new HttpException(
        { success: false, error: 'No file provided in upload payload' },
        HttpStatus.BAD_REQUEST
      );
    }

    const validTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/svg+xml',
      'image/avif',
    ];

    if (!validTypes.includes(resolvedMime) && !resolvedMime.startsWith('image/')) {
      throw new HttpException(
        {
          success: false,
          error: `Invalid file type: ${resolvedMime}. Please upload a JPG, PNG, WEBP, or GIF image.`,
        },
        HttpStatus.BAD_REQUEST
      );
    }

    const MAX_SIZE = 15 * 1024 * 1024;
    if (resolvedBuffer.length > MAX_SIZE) {
      throw new HttpException(
        { success: false, error: 'File size exceeds maximum 15MB limit' },
        HttpStatus.BAD_REQUEST
      );
    }

    const safeName = (resolvedName || 'upload.jpg')
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, '-')
      .replace(/-+/g, '-');
    const key = `${folder}/${Date.now()}-${safeName}`;

    const uploadRes = await this.cloudflareService.uploadAssetToR2({
      key,
      buffer: resolvedBuffer,
      contentType: resolvedMime || 'image/jpeg',
      metadata: {
        originalName: resolvedName,
        uploadedAt: new Date().toISOString(),
      },
    });

    const cfg = this.cloudflareService.getCloudflareR2Config();

    return {
      success: true,
      message: uploadRes.message,
      data: {
        url: uploadRes.url,
        r2Url: uploadRes.r2Url,
        key: uploadRes.key,
        size: uploadRes.size,
        contentType: uploadRes.contentType,
        storage: uploadRes.storage,
        bucket: cfg.bucketName,
        endpoint: cfg.endpoint,
      },
    };
  }

  @Get('media/*')
  async streamMedia(@Req() req: Request, @Res() res: Response) {
    try {
      const fullPath = req.params[0] || '';
      if (!fullPath) {
        throw new HttpException({ error: 'Missing object key' }, HttpStatus.BAD_REQUEST);
      }

      const asset = await this.cloudflareService.getAssetFromR2(fullPath);
      if (!asset) {
        throw new HttpException(
          { error: `Media object "${fullPath}" not found` },
          HttpStatus.NOT_FOUND
        );
      }

      res.setHeader('Content-Type', asset.contentType);
      res.setHeader('Content-Length', asset.buffer.length);
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.send(asset.buffer);
    } catch (err) {
      if (err instanceof HttpException) {
        res.status(err.getStatus()).json(err.getResponse());
        return;
      }
      res.status(500).json({ error: 'Internal server error retrieving media' });
    }
  }
}
