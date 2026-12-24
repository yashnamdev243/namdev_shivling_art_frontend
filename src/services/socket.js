import { io } from "socket.io-client";
import { FILE_BASE_URL } from "../config/api";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || FILE_BASE_URL;

export const socket = io(SOCKET_URL, {
  autoConnect: false,
  transports: ["websocket", "polling"],
  reconnectionAttempts: 5,
  reconnectionDelay: 2000,
});

// Reference-counted shared socket so ProductDetails, Reviews, and Testimonials
// reuse one WebSocket connection instead of opening separate connections per hook.
let activeSubscribers = 0;

export function acquireSocket() {
  activeSubscribers += 1;
  if (!socket.connected) {
    socket.connect();
  }
  return socket;
}

export function releaseSocket() {
  activeSubscribers = Math.max(0, activeSubscribers - 1);
  if (activeSubscribers === 0 && socket.connected) {
    socket.disconnect();
  }
}

export default socket;
