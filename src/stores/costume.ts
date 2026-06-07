import { defineStore } from 'pinia'

interface Costume {
  alias: string
  username: string
  voted: boolean
  userId: string
}

export const useCostumeStore = defineStore('costume', {
  state: () => ({
    selected: null as Costume | null,
  }),
  actions: {
    select(costume: Costume) {
      this.selected = costume
    },
    clear() {
      this.selected = null
    },
  },
})