// import React, { useRef, useState, DragEvent, ChangeEvent } from "react"
// import s from "./ImageDropzone.module.css"
// import { RiCloseFill } from "react-icons/ri"
// import { HiOutlineArrowRight } from "react-icons/hi"
// import { ImgButton } from "../../common/ImgButton/ImgButton"
// import { useAppStore } from "../../../../store/app.store"

// const PHOTO_KEY = "user-photo"

// interface ImageDropzoneProps {
//   onFileSelect?: (file: File) => void
//   onUpload?: (file: File) => Promise<void>
// }

// export const ImageDropzone: React.FC<ImageDropzoneProps> = ({ onFileSelect, onUpload }) => {
//     const {photo, setPhoto } = useAppStore()
//   const [preview, setPreview] = useState<string | null>(null)
//   const [isDragging, setIsDragging] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [isUploading, setIsUploading] = useState(false)
//   const inputRef = useRef<HTMLInputElement>(null)

//   const validateFile = (file: File): boolean => {
//     if (!file.type.startsWith("image/")) {
//       setError("Можно загружать только изображения")
//       return false
//     }
//     // const maxSize = 5 * 1024 * 1024 // 5 MB
//     // if (file.size > maxSize) {
//     //   setError("Файл слишком большой (макс. 5 МБ)")
//     //   return false
//     // }
//     setError(null)
//     return true
//   }

//   const handleFile = async (file: File) => {
//     if (!validateFile(file)) return

//     // Превью
//     const reader = new FileReader()
//     reader.onload = e => setPreview(e.target?.result as string)
//     reader.readAsDataURL(file)

//     onFileSelect?.(file)

//     // Загрузка на сервер
//     if (onUpload) {
//       try {
//         setIsUploading(true)
//         await onUpload(file)
//       } catch (err) {
//         setError("Ошибка загрузки файла")
//       } finally {
//         setIsUploading(false)
//       }
//     }
//   }

//   // --- Drag & Drop ---
//   const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setIsDragging(true)
//   }

//   const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setIsDragging(false)
//   }

//   const handleDrop = (e: DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setIsDragging(false)

//     const files = e.dataTransfer.files
//     if (files && files.length > 0) {
//       handleFile(files[0])
//     }
//   }

//   // --- Выбор через input ---
//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (file) handleFile(file)
//   }

//   const handleClick = () => inputRef.current?.click()

//   const onCLickClose = () => {}

//   const onClickAnswerOptionCard = (option: string, qNumber: number) => {
//     // const newAnswers = answers.map(item => {
//     //   const selectItem = { ...item }
//     //   selectItem.answer = option
//     //   return item.questionNumber === qNumber ? selectItem : item
//     // })
//     // setAnswers(newAnswers)
//     // qNumber !== 10 && setQuestionNumber(qNumber + 1)
//   }

//   return (
//     <div>
//       {preview ? (
//         <div style={{ position: "relative" }}>
//           <img src={preview} alt="preview" className={s.preview} />
//           <RiCloseFill size={20} className={`${s.iconClose} `} />
//           <ImgButton
//             isDisabled={false}
//             onClick={() => {
//               // onClickAnswerOptionCard(childName, questionNumber)
//             }}
//           >
//             <div className={s.btnContContent}>
//               <span>Продолжить</span>
//               <HiOutlineArrowRight size={30} className={`${s.faIcon} `} />
//             </div>
//           </ImgButton>
//         </div>
//       ) : (
//         <div onClick={handleClick} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} className={s.dropzone}>
//           <p className={s.text}>Перетащите фото сюда или нажмите для выбора</p>
//           <p style={{ fontSize: 12, color: "#64748b", marginTop: 8 }}>JPG, PNG, GIF до 5 МБ</p>
//           {isUploading && <p style={{ marginTop: 12 }}>Загрузка...</p>}
//         </div>
//       )}

//       {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}

//       <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleInputChange} />
//     </div>
//   )
// }
import React, { useEffect, useRef, useState, DragEvent, ChangeEvent } from "react"
import s from "./ImageDropzone.module.css"
import { RiCloseFill } from "react-icons/ri"
import { HiOutlineArrowRight } from "react-icons/hi"
import { ImgButton } from "../../common/ImgButton/ImgButton"
import { useAppStore } from "../../../../store/app.store"
import { useImageStorage } from "../../../../hooks/useImageStorage"

const PHOTO_KEY = "user-photo"

interface ImageDropzoneProps {
  onFileSelect?: (file: File) => void
  onUpload?: (file: File) => Promise<void>
  onContinue?: () => void
}

export const ImageDropzone: React.FC<ImageDropzoneProps> = ({ onFileSelect, onUpload, onContinue }) => {
  const { photo, setPhoto } = useAppStore()
  const { saveImage, getImage, removeImage } = useImageStorage()

  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // 🔄 Восстановление фото при возврате на страницу / монтировании
  useEffect(() => {
    // если уже есть в сторе — не трогаем
    if (photo.url) return

    let cancelled = false
    getImage(PHOTO_KEY).then(res => {
      if (!cancelled && res) {
        setPhoto({ id: PHOTO_KEY, url: res.url })
      }
    })
    return () => {
      cancelled = true
    }
  }, [getImage, setPhoto, photo.url])

  // Освобождение objectURL при размонтировании (уход со страницы)
  useEffect(() => {
    return () => {
      if (photo.url) URL.revokeObjectURL(photo.url)
    }
  }, []) // только unmount

  const validateFile = (file: File): boolean => {
    if (!file.type.startsWith("image/")) {
      setError("Можно загружать только изображения")
      return false
    }
    setError(null)
    return true
  }

  const handleFile = async (file: File) => {
    if (!validateFile(file)) return

    // если было старое фото — освобождаем url
    if (photo.url) URL.revokeObjectURL(photo.url)

    // сохраняем в IndexedDB под стабильным ключом
    await saveImage(PHOTO_KEY, file)

    // получаем objectURL и кладём в стор
    const res = await getImage(PHOTO_KEY)
    if (res) setPhoto({ id: PHOTO_KEY, url: res.url })

    onFileSelect?.(file)

    if (onUpload) {
      try {
        setIsUploading(true)
        await onUpload(file)
      } catch (err) {
        setError("Ошибка загрузки файла")
      } finally {
        setIsUploading(false)
      }
    }
  }

  // --- Drag & Drop ---
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files && files.length > 0) handleFile(files[0])
  }

  // --- Выбор через input ---
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = "" // чтобы можно было выбрать тот же файл повторно
  }

  const handleClick = () => inputRef.current?.click()

  const handleRemove = async () => {
    if (photo.url) URL.revokeObjectURL(photo.url)
    await removeImage(PHOTO_KEY)
    setPhoto({ id: null, url: null })
  }

  return (
    <div>
      {photo.url ? (
        <div className={s.wrapper}>
          <img src={photo.url} alt="preview" className={s.preview} />

          <RiCloseFill size={20} className={`${s.iconClose}`} onClick={handleRemove} />

          <ImgButton isDisabled={false} onClick={() => onContinue?.()}>
            <div className={s.btnContContent}>
              <span>Продолжить</span>
              <HiOutlineArrowRight size={30} className={`${s.faIcon}`} />
            </div>
          </ImgButton>
        </div>
      ) : (
        <div onClick={handleClick} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} className={s.dropzone}>
          <p className={s.text}>Перетащите фото сюда или нажмите для выбора</p>
          <p style={{ fontSize: 12, color: "#64748b", marginTop: 8 }}>JPG, PNG, GIF до 5 МБ</p>
          {isUploading && <p style={{ marginTop: 12 }}>Загрузка...</p>}
        </div>
      )}

      {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}

      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleInputChange} />
    </div>
  )
}
