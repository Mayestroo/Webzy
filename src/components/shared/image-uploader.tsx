import { useState, useCallback } from "react"
import { useMutation } from "convex/react"
import { api } from "@convex/api"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Upload, X, Loader2 } from "lucide-react"

interface ImageUploaderProps {
  value?: string | null
  onChange: (url: string | null) => void
  className?: string
  aspectRatio?: "square" | "video" | "banner"
  label?: string
  hint?: string
}

export function ImageUploader({
  value,
  onChange,
  className,
  aspectRatio = "square",
  label = "Upload Image",
  hint,
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  
  const generateUploadUrl = useMutation(api.storage.generateUploadUrl)
  
  const aspectClasses = {
    square: "aspect-square",
    video: "aspect-video",
    banner: "aspect-[3/1]",
  }
  
  const handleUpload = useCallback(async (file: File) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file")
      return
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB")
      return
    }
    
    setIsUploading(true)
    
    try {
      // Get upload URL from Convex
      const uploadUrl = await generateUploadUrl()
      
      // Upload the file
      const response = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      })
      
      if (!response.ok) {
        throw new Error("Upload failed")
      }
      
      const { storageId } = await response.json()
      
      // Get the public URL
      // Convex storage URLs are constructed as: https://[deployment].convex.cloud/api/storage/[storageId]
      const publicUrl = `${import.meta.env.VITE_CONVEX_URL}/api/storage/${storageId}`
      
      onChange(publicUrl)
      toast.success("Image uploaded!")
    } catch (error) {
      console.error("Upload error:", error)
      toast.error(error instanceof Error ? error.message : "Failed to upload image")
    } finally {
      setIsUploading(false)
    }
  }, [generateUploadUrl, onChange])
  
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file) {
      handleUpload(file)
    }
  }, [handleUpload])
  
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])
  
  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])
  
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleUpload(file)
    }
  }, [handleUpload])
  
  const handleRemove = useCallback(() => {
    onChange(null)
  }, [onChange])

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label className="text-sm font-medium text-white">{label}</label>
      )}
      
      <div
        className={cn(
          "relative rounded-lg border-2 border-dashed transition-colors overflow-hidden",
          aspectClasses[aspectRatio],
          isDragging 
            ? "border-[#5C6EFF] bg-[#5C6EFF]/10" 
            : "border-white/20 hover:border-white/40",
          value && "border-solid border-white/10"
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {value ? (
          // Show uploaded image
          <div className="relative w-full h-full group">
            <img
              src={value}
              alt="Uploaded"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleRemove}
                className="bg-red-500/20 hover:bg-red-500/30 text-red-400"
              >
                <X className="w-4 h-4 mr-1" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          // Show upload zone
          <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              disabled={isUploading}
            />
            
            {isUploading ? (
              <div className="flex flex-col items-center">
                <Loader2 className="w-8 h-8 text-[#5C6EFF] animate-spin mb-2" />
                <span className="text-sm text-gray-400">Uploading...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center p-4 text-center">
                <div className="w-12 h-12 rounded-full bg-[#5C6EFF]/20 flex items-center justify-center mb-3">
                  <Upload className="w-6 h-6 text-[#5C6EFF]" />
                </div>
                <span className="text-sm font-medium text-white mb-1">
                  Drop image here or click to upload
                </span>
                <span className="text-xs text-gray-500">
                  PNG, JPG up to 5MB
                </span>
              </div>
            )}
          </label>
        )}
      </div>
      
      {hint && (
        <p className="text-xs text-gray-500">{hint}</p>
      )}
    </div>
  )
}
