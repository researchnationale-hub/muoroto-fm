import { NextRequest, NextResponse } from 'next/server'
import { getAuthenticationParameters } from '../../../lib/imagekit'

export async function GET() {
  try {
    const authParams = await getAuthenticationParameters()
    
    return NextResponse.json({
      token: authParams.token,
      expire: authParams.expire,
      signature: authParams.signature
    })
  } catch (error) {
    console.error('Error generating ImageKit auth params:', error)
    return NextResponse.json(
      { error: 'Failed to generate authentication parameters' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // For now, return a mock response
    // In production, you would upload to ImageKit here
    return NextResponse.json({
      fileId: 'mock-file-id',
      name: file.name,
      url: URL.createObjectURL(file),
      thumbnailUrl: URL.createObjectURL(file),
      fileType: file.type,
      height: 400,
      width: 600
    })
  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    )
  }
}