// Cloudinary upload utility for direct browser uploads

const CLOUDINARY_UPLOAD_PRESET = 'sudharnayak_preset' // You'll need to create this in Cloudinary
const CLOUDINARY_CLOUD_NAME = 'your_cloud_name' // Replace with your actual cloud name
const CLOUDINARY_API_KEY = '945117624673387'

/**
 * Upload single image to Cloudinary
 * @param {File} file - Image file to upload
 * @returns {Promise<string>} - URL of uploaded image
 */
export const uploadImageToCloudinary = async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
    formData.append('api_key', CLOUDINARY_API_KEY)

    try {
        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
                method: 'POST',
                body: formData
            }
        )

        if (!response.ok) {
            throw new Error('Upload failed')
        }

        const data = await response.json()
        return data.secure_url
    } catch (error) {
        console.error('Cloudinary upload error:', error)
        throw error
    }
}

/**
 * Upload multiple images to Cloudinary
 * @param {FileList|Array} files - Array of image files
 * @returns {Promise<Array<string>>} - Array of uploaded image URLs
 */
export const uploadMultipleImages = async (files) => {
    const uploadPromises = Array.from(files).map(file => uploadImageToCloudinary(file))

    try {
        const urls = await Promise.all(uploadPromises)
        return urls
    } catch (error) {
        console.error('Multiple upload error:', error)
        throw error
    }
}

/**
 * Validate image file
 * @param {File} file - File to validate
 * @returns {boolean} - True if valid
 */
export const validateImageFile = (file) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    const maxSize = 10 * 1024 * 1024 // 10MB

    if (!validTypes.includes(file.type)) {
        throw new Error('Invalid file type. Please upload JPG, PNG, GIF, or WebP images.')
    }

    if (file.size > maxSize) {
        throw new Error('File too large. Maximum size is 10MB.')
    }

    return true
}
