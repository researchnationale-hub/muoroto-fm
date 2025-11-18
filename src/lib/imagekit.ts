import ImageKit from 'imagekit'

const imagekit = new ImageKit({
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!
})

export interface UploadResponse {
  fileId: string
  name: string
  size: number
  versionInfo: {
    id: string
    name: string
  }
  filePath: string
  url: string
  fileType: string
  height: number
  width: number
  thumbnailUrl: string
  AITags: any[]
}

export async function getAuthenticationParameters() {
  const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  const expire = Math.floor(Date.now() / 1000) + 60 * 10 // 10 minutes
  
  const signature = imagekit.getAuthenticationParameters(token, expire)
  
  return {
    token,
    expire,
    signature: signature.signature
  }
}

export async function uploadFile(
  file: File,
  folder: string = 'muoroto-fm'
): Promise<UploadResponse> {
  try {
    const response = await imagekit.upload({
      file: file,
      fileName: file.name,
      folder: folder,
      useUniqueFileName: true,
      tags: ['muoroto-fm']
    })
    
    return response as UploadResponse
  } catch (error) {
    console.error('ImageKit upload error:', error)
    throw new Error('Failed to upload file to ImageKit')
  }
}

export function getImageUrl(filePath: string, transformation?: any): string {
  return imagekit.url({
    src: filePath,
    transformation: transformation || [{ width: '400', height: '300' }]
  })
}

export function deleteFile(fileId: string): Promise<void> {
  return new Promise((resolve, reject) => {
    imagekit.deleteFile(fileId, (error, result) => {
      if (error) {
        console.error('ImageKit delete error:', error)
        reject(error)
      } else {
        resolve()
      }
    })
  })
}