// Фабрика контроллера для работы с localStorage
export function createLocalStorageController() {
  return {
    // Загрузить данные по ключу или все данные, если ключ не указан
    load(key = null) {
      try {
        if (key) {
          const item = localStorage.getItem(key)
          return item ? JSON.parse(item) : null
        } else {
          const all = {}
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i)
            const item = localStorage.getItem(k)
            all[k] = item ? JSON.parse(item) : null
          }
          return all
        }
      } catch (error) {
        console.error(`Error loading from localStorage:`, error)
        return null
      }
    },

    // Сохранить данные по ключу
    save(key, data) {
      try {
        localStorage.setItem(key, JSON.stringify(data))
      } catch (error) {
        console.error(`Error saving to localStorage:`, error)
      }
    },

    // Сохранить все данные, переданные в виде объекта { key: value }
    saveAll(data) {
      try {
        localStorage.clear()
        Object.entries(data).forEach(([key, value]) => {
          localStorage.setItem(key, JSON.stringify(value))
        })
      } catch (error) {
        console.error(`Error saving all to localStorage:`, error)
      }
    },

    // Очистить localStorage
    clear() {
      try {
        localStorage.clear()
      } catch (error) {
        console.error(`Error clearing localStorage:`, error)
      }
    },
  }
}
