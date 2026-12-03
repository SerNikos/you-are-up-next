export function notifyExecutionerChatUsed() {
  window.dispatchEvent(new Event("executioner-chat:used"));
}
