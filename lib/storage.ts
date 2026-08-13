import fs from 'fs/promises'
import path from 'path'

export interface StorageAdapter {
  upload(file: Buffer, fileName: string, folder: string): Promise<string>
  download(storageKey: string): Promise<Buffer>
  delete(storageKey: string): Promise<void>
  getUrl(storageKey: string): string
}

class LocalStorageAdapter implements StorageAdapter {
  private basePath: string

  constructor(basePath: string) {
    this.basePath = basePath
  }

  async upload(file: Buffer, fileName: string, folder: string): Promise<string> {
    const folderPath = path.join(this.basePath, folder)
    await fs.mkdir(folderPath, { recursive: true })
    
    const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_')
    const filePath = path.join(folderPath, sanitizedFileName)
    
    await fs.writeFile(filePath, file)
    
    return path.join(folder, sanitizedFileName)
  }

  async download(storageKey: string): Promise<Buffer> {
    const filePath = path.join(this.basePath, storageKey)
    return fs.readFile(filePath)
  }

  async delete(storageKey: string): Promise<void> {
    const filePath = path.join(this.basePath, storageKey)
    await fs.unlink(filePath)
  }

  getUrl(storageKey: string): string {
    return `/api/files/${encodeURIComponent(storageKey)}`
  }
}

class GoogleDriveStorageAdapter implements StorageAdapter {
  async upload(_file: Buffer, _fileName: string, _folder: string): Promise<string> {
    throw new Error('Google Drive integration not implemented yet')
  }

  async download(_storageKey: string): Promise<Buffer> {
    throw new Error('Google Drive integration not implemented yet')
  }

  async delete(_storageKey: string): Promise<void> {
    throw new Error('Google Drive integration not implemented yet')
  }

  getUrl(_storageKey: string): string {
    throw new Error('Google Drive integration not implemented yet')
  }
}

export function getStorageAdapter(): StorageAdapter {
  const mode = process.env.STORAGE_MODE || 'local'
  
  if (mode === 'google-drive') {
    return new GoogleDriveStorageAdapter()
  }
  
  const storagePath = process.env.STORAGE_PATH || './storage'
  return new LocalStorageAdapter(storagePath)
}
