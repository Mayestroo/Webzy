import { useState, useCallback } from "react"
import { useMutation } from "convex/react"
import { api } from "@convex/api"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { X, Plus, Loader2 } from "lucide-react"

interface MultiImageUploaderProps {
  value: string[]
  onChange: (urls: string[]) => void
  maxImages?: number
  className?: string
}

export function MultiImageUploader({
  value = [],
  onChange,
  maxImages = 5,
  className,
}: MultiImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  
  const generateUploadUrl = useMutation(api.storage.generateUploadUrl)
  
  const handleUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file")
      return
    }
    
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB")
      return
    }
    
    if (value.length >= maxImages) {
      toast.error(`Maximum ${maxImages} images allowed`)
      return
    }
    
    setIsUploading(true)
    
    try {
      const uploadUrl = await generateUploadUrl()
      
      const response = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      })
      
      if (!response.ok) throw new Error("Upload failed")
      
      const { storageId } = await response.json()
      const publicUrl = `${import.meta.env.VITE_CONVEX_URL}/api/storage/${storageId}`
      
      onChange([...value, publicUrl])
      toast.success("Image uploaded!")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to upload image")
    } finally {
      setIsUploading(false)
    }
  }, [generateUploadUrl, onChange, value, maxImages])
  
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files)
    files.forEach(file => handleUpload(file))
  }, [handleUpload])
  
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    files.forEach(file => handleUpload(file))
  }, [handleUpload])
  
  const handleRemove = useCallback((index: number) => {
    onChange(value.filter((_, i) => i !== index))
  }, [onChange, value])

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-white">Product Images</label>
        <span className="text-xs text-gray-500">{value.length}/{maxImages}</span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {/* Existing images */}
        {value.map((url, index) => (
          <div
            key={url}
            className="relative aspect-square rounded-lg overflow-hidden border border-white/10 group"
          >
            <img src={url} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => handleRemove(index)}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            {index === 0 && (
              <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-[#5C6EFF] text-white text-[10px] rounded">
                Main
              </span>
            )}
          </div>
        ))}
        
        {/* Upload button */}
        {value.length < maxImages && (
          <label
            className={cn(
              "aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors",
              isDragging 
                ? "border-[#5C6EFF] bg-[#5C6EFF]/10" 
                : "border-white/20 hover:border-white/40"
            )}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
          >
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              disabled={isUploading}
            />
            {isUploading ? (
              <Loader2 className="w-6 h-6 text-[#5C6EFF] animate-spin" />
            ) : (
              <>
                <Plus className="w-6 h-6 text-gray-500 mb-1" />
                <span className="text-xs text-gray-500">Add</span>
              </>
            )}
          </label>
        )}
      </div>
      
      <p className="text-xs text-gray-500">
        Drag and drop images or click to upload. First image will be the main product image.
      </p>
    </div>
  )
}
