import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly basePath: string;

  constructor(private config: ConfigService) {
    this.basePath = config.get('STORAGE_PATH', './storage');
    if (!fs.existsSync(this.basePath)) {
      fs.mkdirSync(this.basePath, { recursive: true });
    }
  }

  async uploadFile(file: Express.Multer.File, folder: string = 'uploads'): Promise<string> {
    const targetDir = path.join(this.basePath, folder);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const uniqueName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}-${file.originalname}`;
    const targetPath = path.join(targetDir, uniqueName);

    fs.writeFileSync(targetPath, file.buffer);

    const relativePath = path.join(folder, uniqueName);
    this.logger.log(`📁 File uploaded: ${relativePath}`);

    return relativePath;
  }

  async getFileUrl(filePath: string): Promise<string> {
    const fullPath = path.join(this.basePath, filePath);
    if (!fs.existsSync(fullPath)) {
      throw new Error('الملف غير موجود');
    }
    return fullPath;
  }

  async deleteFile(filePath: string): Promise<void> {
    const fullPath = path.join(this.basePath, filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      this.logger.log(`🗑️ File deleted: ${filePath}`);
    }
  }
}
