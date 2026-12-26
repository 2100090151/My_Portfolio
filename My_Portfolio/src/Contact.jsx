import { useEffect, useState } from "react";
import { links } from "./content.js";

export default function Contact({ role }) {
  const [form, setForm] = useState({ name: "", company: "", message: "" });
  const [copied, setCopied] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // A role checked in the matcher arrives here, ready to send.
  useEffect(() => {
    if (role) setForm((f) => ({ ...f, message: `I'd like to talk to you about this role:\n\n${role.text.slice(0, 1200)}` }));
  }, [role]);

  function send(e) {
    e.preventDefault();
    const subject = `Portfolio message from ${form.name}${form.company ? `, ${form.company}` : ""}`;
    const body = `Hi Deepak,\n\n${form.message}\n\n${form.name}${form.company ? `\n${form.company}` : ""}`;
    const s = encodeURIComponent(subject), b = encodeURIComponent(body);
    if (e.nativeEvent.submitter?.value === "gmail") {
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${links.email}&su=${s}&body=${b}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${links.email}?subject=${s}&body=${b}`;
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied("Copied");
    } catch {
      setCopied("Select the address and copy it");
    }
  }

  return (
    <footer className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Let's Talk About Your Team</h2>
          <p className="lead">Have a role, a project or a question? Send me a message.</p>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <div className="row">
            <a className="btn plain solid" href={links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
            <button type="button" className="btn plain" onClick={copy}>Copy Email Address</button>
            <span role="status">{copied}</span>
          </div>
          <p className="links">
            {[["GitHub", links.github], ["Resume", links.resume], ["Kaggle", links.kaggle], ["LeetCode", links.leetcode], ["Instagram", links.instagram]].map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noreferrer">{n}</a>
            ))}
          </p>
        </div>
        <form onSubmit={send}>
          <div><label htmlFor="c-name">Your Name</label><input id="c-name" autoComplete="name" maxLength="80" required value={form.name} onChange={set("name")} /></div>
          <div><label htmlFor="c-company">Company (Optional)</label><input id="c-company" autoComplete="organization" maxLength="80" value={form.company} onChange={set("company")} /></div>
          <div className="full"><label htmlFor="c-message">Message</label><textarea id="c-message" rows="6" maxLength="1500" required value={form.message} onChange={set("message")} /></div>
          <div className="row full">
            <button className="btn hot" name="via" value="gmail">Write in Gmail</button>
            <button className="btn" name="via" value="app">Write in Email App</button>
          </div>
          <p className="fine full">This opens your email with the message filled in. You press send.</p>
        </form>
      </div>
    </footer>
  );
}
