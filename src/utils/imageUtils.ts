/**
 * Compresses an image file using the browser's Canvas API.
 * Resizes the image to a maximum dimension while maintaining aspect ratio,
 * and compresses it to a specified quality.
 * 
 * @param file The original image file
 * @param maxWidth The maximum width of the output image (default: 1200px)
 * @param maxHeight The maximum height of the output image (default: 1200px)
 * @param quality The quality of the JPEG output (0 to 1, default: 0.8)
 * @returns A Promise that resolves to the compressed File object
 */
export const compressImage = (
    file: File,
    maxWidth = 1200,
    maxHeight = 1200,
    quality = 0.8
): Promise<File> => {
    return new Promise((resolve, reject) => {
        // Check if file is an image
        if (!file.type.match(/image.*/)) {
            reject(new Error('File is not an image'))
            return
        }

        const reader = new FileReader()
        reader.readAsDataURL(file)

        reader.onload = (event) => {
            const img = new Image()
            img.src = event.target?.result as string

            img.onload = () => {
                let width = img.width
                let height = img.height

                // Calculate new dimensions
                if (width > height) {
                    if (width > maxWidth) {
                        height = Math.round((height *= maxWidth / width))
                        width = maxWidth
                    }
                } else {
                    if (height > maxHeight) {
                        width = Math.round((width *= maxHeight / height))
                        height = maxHeight
                    }
                }

                // Create canvas
                const canvas = document.createElement('canvas')
                canvas.width = width
                canvas.height = height

                // Draw image to canvas
                const ctx = canvas.getContext('2d')
                if (!ctx) {
                    reject(new Error('Could not get canvas context'))
                    return
                }
                ctx.drawImage(img, 0, 0, width, height)

                // Export as blob
                canvas.toBlob(
                    (blob) => {
                        if (!blob) {
                            reject(new Error('Could not compress image'))
                            return
                        }

                        // Create new file from blob
                        const compressedFile = new File([blob], file.name, {
                            type: 'image/jpeg',
                            lastModified: Date.now(),
                        })

                        resolve(compressedFile)
                    },
                    'image/jpeg',
                    quality
                )
            }

            img.onerror = (error) => {
                reject(error)
            }
        }

        reader.onerror = (error) => {
            reject(error)
        }
    })
}
