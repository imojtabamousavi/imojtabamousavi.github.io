import * as React from "react";
import * as ReactDOM from "react-dom";
import * as jsx from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { useAnimationControls, useReducedMotion } from "framer-motion";

// Private case studies are stored encrypted and opened in the browser with the password.
const boxes = { fretara: { file: () => import("@/data/fretara.locked.js"), key: "__fretaraCase" }, ve: { file: () => import("@/data/ve.locked.js"), key: "__veCase" }, radepa: { file: () => import("@/data/radepa.locked.js"), key: "__radepaCase" } };
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function unlock(name, password) {
  const { file, key: slot } = boxes[name];
  if (window[slot]) return window[slot];
  const { default: box } = await file();
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(box.salt), iterations: box.it }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(box.iv) }, key, bytes(box.data));
  const { js, css } = await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
  window.__cs = { React, ReactDOM, jsx };
  const style = document.createElement("style"); style.textContent = css; document.head.append(style);
  const script = document.createElement("script"); script.textContent = js; document.head.append(script); script.remove();
  if (!window[slot]) throw new Error("load");
  return window[slot];
}
// One password opens every private case study, so it is remembered once for the visit.
const remember = v => { try { v ? sessionStorage.setItem("private", v) : sessionStorage.removeItem("private"); } catch { /* private mode */ } };
const recall = () => { try { return sessionStorage.getItem("private"); } catch { return null; } };

export function useLock(name, leave = 1900) {
  // Keep private case studies out of visitor recordings.
  useEffect(() => { window.posthog?.stopSessionRecording?.(); }, []);
  const [Case, setCase] = useState(() => window[boxes[name].key] || null), [gone, setGone] = useState(Boolean(window[boxes[name].key]));
  const [value, setValue] = useState(""), [state, setState] = useState("idle");
  const input = useRef(null), shake = useAnimationControls(), reduced = useReducedMotion();
  useEffect(() => { const p = recall(); if (Case || !p) return; unlock(name, p).then(C => { setCase(() => C); setGone(true); }).catch(() => remember(null)); }, [Case, name]);
  useEffect(() => { if (gone) return; const o = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden"; return () => { document.documentElement.style.overflow = o; }; }, [gone]);
  const submit = async e => {
    e.preventDefault(); if (state === "busy" || !value.trim()) return; setState("busy");
    try { const C = await unlock(name, value.trim()); remember(value.trim()); setState("open"); setCase(() => C); setTimeout(() => setGone(true), reduced ? 0 : leave); }
    catch (err) { setState(err?.name === "OperationError" ? "wrong" : "failed"); if (!reduced) shake.start({ x: [0, -9, 8, -6, 4, 0], transition: { duration: 0.42 } }); input.current?.select(); }
  };
  const form = { onSubmit: submit, field: { ref: input, type: "password", autoComplete: "off", value, "aria-invalid": state === "wrong", "aria-describedby": "fg-msg", onChange: e => { setValue(e.target.value); if (state !== "busy") setState("idle"); } } };
  return { Case, gone, state, open: state === "open", form, shake, reduced };
}
