import { lazy, Suspense, useEffect, useState } from "react";

const ExecutionerChat = lazy(
  () => import("../ExecutionerChat/ExecutionerChat.jsx"),
);

export default function DeferredExecutionerChat() {
  const [isReady, setIsReady] = useState(false);
  const [isChatRequested, setIsChatRequested] = useState(false);

  useEffect(() => {
    const loadChat = () => setIsReady(true);
    const openChat = () => {
      setIsChatRequested(true);
      loadChat();
    };

    window.addEventListener("executioner-chat:open", openChat);

    if ("requestIdleCallback" in window) {
      const idleCallbackId = window.requestIdleCallback(loadChat, {
        timeout: 2500,
      });

      return () => {
        window.cancelIdleCallback(idleCallbackId);
        window.removeEventListener("executioner-chat:open", openChat);
      };
    }

    const timeoutId = window.setTimeout(loadChat, 1500);
    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("executioner-chat:open", openChat);
    };
  }, []);

  if (!isReady) return null;

  return (
    <Suspense fallback={null}>
      <ExecutionerChat openOnMount={isChatRequested} />
    </Suspense>
  );
}
