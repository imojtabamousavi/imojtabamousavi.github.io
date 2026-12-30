import * as React from "react";
import * as ReactDOM from "react-dom";
import * as jsx from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { ArrowLeft, LockKeyhole } from "lucide-react";

const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function unlock(password) {
  if (window.__fretaraCase) return window.__fretaraCase;
  const { default: box } = await import("@/data/fretara.locked.js");
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(box.salt), iterations: box.it }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(box.iv) }, key, bytes(box.data));
  const { js, css } = await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
  window.__cs = { React, ReactDOM, jsx };
  const style = document.createElement("style"); style.textContent = css; document.head.append(style);
  const script = document.createElement("script"); script.textContent = js; document.head.append(script); script.remove();
  if (!window.__fretaraCase) throw new Error("load");
  return window.__fretaraCase;
}
const remember = v => { try { v ? sessionStorage.setItem("fretara", v) : sessionStorage.removeItem("fretara"); } catch { /* private mode */ } };
const recall = () => { try { return sessionStorage.getItem("fretara"); } catch { return null; } };

export default function FretaraGate() {
  // Keep the locked case study out of visitor recordings.
  useEffect(() => { window.posthog?.stopSessionRecording?.(); }, []);
  const [Case, setCase] = useState(() => window.__fretaraCase || null), [gone, setGone] = useState(Boolean(window.__fretaraCase));
  const [value, setValue] = useState(""), [state, setState] = useState("idle");
  const input = useRef(null), shake = useAnimationControls(), reduced = useReducedMotion();
  useEffect(() => { const p = recall(); if (Case || !p) return; unlock(p).then(C => { setCase(() => C); setGone(true); }).catch(() => remember(null)); }, [Case]);
  useEffect(() => { if (gone) return; const o = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden"; return () => { document.documentElement.style.overflow = o; }; }, [gone]);
  const submit = async e => {
    e.preventDefault(); if (state === "busy" || !value.trim()) return; setState("busy");
    try { const C = await unlock(value.trim()); remember(value.trim()); setState("open"); setCase(() => C); setTimeout(() => setGone(true), reduced ? 0 : 1900); }
    catch (err) { setState(err?.name === "OperationError" ? "wrong" : "failed"); if (!reduced) shake.start({ x: [0, -9, 8, -6, 4, 0], transition: { duration: 0.42 } }); input.current?.select(); }
  };
  const open = state === "open", Door = side => <motion.div className={`fg-door fg-${side}`} aria-hidden="true" initial={false} animate={{ rotateY: open ? (side === "l" ? -112 : 112) : 0 }} transition={{ duration: reduced ? 0 : 1.35, delay: reduced ? 0 : 0.45, ease: [0.6, 0, 0.2, 1] }}>
    {[0, 1].map(i => <span key={i} className="fg-rod"><motion.i animate={{ rotate: open ? (side === "l" ? 80 : -80) : 0 }} transition={{ duration: reduced ? 0 : 0.4 }} /></span>)}
  </motion.div>;
  return <main className="fg-main">
    {Case && <Case />}
    {!gone && <motion.section className="fg" aria-label="Fretara, private case study" data-open={open || undefined} animate={shake}>
      {Door("l")}{Door("r")}
      <motion.form className="fg-label" onSubmit={submit} animate={{ opacity: open ? 0 : 1, y: open ? 30 : 0 }} transition={{ duration: 0.3 }} inert={open}>
        <a href="#case-studies"><ArrowLeft aria-hidden="true" /> All case studies</a>
        <h1>Fretara</h1><p>This case study is private. Enter the password to open it.</p>
        <label htmlFor="fg-pass">Password</label>
        <div><input ref={input} id="fg-pass" type="password" autoComplete="off" value={value} aria-invalid={state === "wrong"} aria-describedby="fg-msg" onChange={e => { setValue(e.target.value); if (state !== "busy") setState("idle"); }} /><button type="submit" disabled={state === "busy"}>{state === "busy" ? "Opening…" : "Open"}</button></div>
        <p id="fg-msg" role="status">{state === "wrong" ? "That password didn’t open it. Check it and try again." : state === "failed" ? "Something went wrong while opening. Reload the page and try again." : <><LockKeyhole aria-hidden="true" /> Don’t have it? <a href="#contact">Ask me for it</a></>}</p>
      </motion.form>
    </motion.section>}
  </main>;
}
