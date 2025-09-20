import { overlay } from "overlay-kit"
import { DeveloperFormModal } from "./DeveloperFormModal"
import type { DeveloperFormData } from "./schema"

export function useDeveloperFormModal() {
  const openDeveloperFormModal = (): Promise<DeveloperFormData | null> => {
    return new Promise((resolve) => {
      overlay.open(({ isOpen, close }) => (
        <DeveloperFormModal
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) {
              close()
              resolve(null)
            }
          }}
          onSubmit={(data) => {
            close()
            resolve(data)
          }}
        />
      ))
    })
  }

  return {
    openDeveloperFormModal,
  }
}