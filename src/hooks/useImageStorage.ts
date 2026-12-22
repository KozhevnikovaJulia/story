import localforage from "localforage"
import { useCallback } from "react"

const store = localforage.createInstance({
  name: "imageDB",
  storeName: "images",
})

type StoredImage = {
  blob: Blob
  name: string
  type: string
}

export const useImageStorage = () => {
  // Сохраняем под переданным id (стабильный ключ)
  const saveImage = useCallback(async (id: string, file: File) => {
    await store.setItem<StoredImage>(id, {
      blob: file,
      name: file.name,
      type: file.type,
    })
    return id
  }, [])

  // Получить blob + создать objectURL
  const getImage = useCallback(async (id: string) => {
    const data = await store.getItem<StoredImage>(id)
    if (!data) return null
    return {
      url: URL.createObjectURL(data.blob),
      name: data.name,
    }
  }, [])

  const removeImage = useCallback(async (id: string) => {
    await store.removeItem(id)
  }, [])

  return { saveImage, getImage, removeImage }
}
