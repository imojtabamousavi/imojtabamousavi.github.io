import { ArrowLeft, LockKeyhole } from "lucide-react";
export default function LockForm({ title, state, field }) {
  return <>
    <a href="#case-studies"><ArrowLeft aria-hidden="true" /> All case studies</a>
    <h1>{title}</h1><p>This case study is private. Enter the password to open it.</p>
    <label htmlFor="fg-pass">Password</label>
    <div><input id="fg-pass" {...field} /><button type="submit" disabled={state === "busy"}>{state === "busy" ? "Opening…" : "Open"}</button></div>
    <p id="fg-msg" role="status">{state === "wrong" ? "That password didn’t open it. Check it and try again." : state === "failed" ? "Something went wrong while opening. Reload the page and try again." : <><LockKeyhole aria-hidden="true" /> Don’t have it? <a href="#contact">Ask me for it</a></>}</p>
  </>;
}
