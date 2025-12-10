// utils/useMyKamraWS.js
import { useEffect, useRef, useState, useCallback } from "react";

export default function useMyKamraWS(onMessageReceived) {
  const wsRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    wsRef.current = new WebSocket("ws://localhost:3001/mykamra_ai_ws"); // use ws:// not http://

    wsRef.current.onopen = () => {
      console.log("WebSocket connected");
      setConnected(true);
    };

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessageReceived(data);
    };

    wsRef.current.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    wsRef.current.onclose = () => {
      console.log("WebSocket disconnected");
      setConnected(false);
    };

    return () => wsRef.current.close();
  }, [onMessageReceived]);

  const sendMessage = useCallback((payload) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    } else {
      console.error("WebSocket not connected yet");
    }
  }, []);

  return { sendMessage, connected };
}
