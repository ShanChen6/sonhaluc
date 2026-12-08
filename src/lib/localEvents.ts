// Báo cho phần đồng bộ tài khoản (./cloud) biết bản lưu trên máy vừa đổi, mà save.ts và suspend.ts không phải
// biết gì về server.

export type LocalSlot = "campaign" | "suspend";

export const LOCAL_SAVE_EVENT = "sonhaluc:local-save";

export function notifyLocalSave(slot: LocalSlot): void {
  try {
    window.dispatchEvent(new CustomEvent<LocalSlot>(LOCAL_SAVE_EVENT, { detail: slot }));
  } catch {
    // Không có window (server, test): không ai cần biết.
  }
}
