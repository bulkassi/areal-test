import { reactive } from 'vue'
import { createLocalStorageController } from '@/utils/localStorageController'

const storage = createLocalStorageController()
const STORAGE_KEY = 'projects'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Инициализация
const state = reactive({
  projects: [],
})

// Загрузить при инициализации из localStorage
function loadProjects() {
  const saved = storage.load(STORAGE_KEY)
  if (saved && Array.isArray(saved)) {
    state.projects = saved
  }
}

// Сохранить в localStorage
function saveProjects() {
  storage.save(STORAGE_KEY, state.projects)
}

export function useProjects() {
  // Загрузить проекты при первом использовании, если их нет в состоянии
  if (state.projects.length === 0) {
    loadProjects()
  }

  // Вернуть объект с методами для управления проектами и изображениями
  return {
    projects: state.projects,

    createProject(name) {
      if (!name || !name.trim()) return
      const project = {
        id: generateId(),
        name: name.trim(),
        images: [],
        createdAt: new Date().toISOString(),
      }
      state.projects.push(project)
      saveProjects()
      return project
    },

    deleteProject(projectId) {
      const index = state.projects.findIndex((p) => p.id === projectId)
      if (index !== -1) {
        state.projects.splice(index, 1)
        saveProjects()
      }
    },

    async addImages(projectId, files) {
      const project = state.projects.find((p) => p.id === projectId)
      if (!project) return

      const newImages = []

      for (const file of files) {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(reader.result)
          reader.onerror = () => reject(reader.error)
          reader.readAsDataURL(file)
        })

        const image = {
          id: generateId(),
          name: file.name,
          url: dataUrl,
          createdAt: new Date().toISOString(),
          annotations: [],
        }
        project.images.push(image)
        newImages.push(image)
      }

      saveProjects()
      return newImages
    },

    deleteImage(projectId, imageId) {
      const project = state.projects.find((p) => p.id === projectId)
      if (!project) return

      const index = project.images.findIndex((img) => img.id === imageId)
      if (index !== -1) {
        project.images.splice(index, 1)
        saveProjects()
      }
    },

    getAnnotations(projectId, imageId) {
      const project = state.projects.find((p) => p.id === projectId)
      if (!project) return []

      const image = project.images.find((img) => img.id === imageId)
      return image?.annotations || []
    },

    addAnnotation(projectId, imageId, annotation) {
      const project = state.projects.find((p) => p.id === projectId)
      if (!project) return

      const image = project.images.find((img) => img.id === imageId)
      if (!image) return

      if (!image.annotations) {
        image.annotations = []
      }

      const nextAnnotation = {
        ...annotation,
        id: annotation.id || generateId(),
      }

      image.annotations.push(nextAnnotation)
      saveProjects()
      return nextAnnotation
    },

    updateAnnotation(projectId, imageId, annotation) {
      const project = state.projects.find((p) => p.id === projectId)
      if (!project) return

      const image = project.images.find((img) => img.id === imageId)
      if (!image || !image.annotations) return

      const index = image.annotations.findIndex((item) => item.id === annotation.id)
      if (index !== -1) {
        image.annotations.splice(index, 1, { ...annotation })
        saveProjects()
      }
    },

    deleteAnnotation(projectId, imageId, annotationId) {
      const project = state.projects.find((p) => p.id === projectId)
      if (!project) return

      const image = project.images.find((img) => img.id === imageId)
      if (!image || !image.annotations) return

      const index = image.annotations.findIndex((item) => item.id === annotationId)
      if (index !== -1) {
        image.annotations.splice(index, 1)
        saveProjects()
      }
    },

    setAnnotations(projectId, imageId, annotations) {
      const project = state.projects.find((p) => p.id === projectId)
      if (!project) return

      const image = project.images.find((img) => img.id === imageId)
      if (!image) return

      image.annotations = Array.isArray(annotations) ? annotations.map((item) => ({ ...item })) : []
      saveProjects()
    },

    getProject(projectId) {
      return state.projects.find((p) => p.id === projectId)
    },
  }
}
