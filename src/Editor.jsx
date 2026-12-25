import React, { useState, useEffect, useRef } from "react";
import {
  Pencil,
  Plus,
  X,
  Check,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  Trash2,
  Upload,
  User,
  BookOpen,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Layers,
  Mail,
  PanelTop,
  Folder,
  School,
} from "lucide-react";
import { sections, lists, listKey, options, mediaFields, validate } from "./schema";
import "./editor.css";

const sectionIcons = {
  profile: User,
  about: BookOpen,
  skills: Code2,
  projects: Folder,
  experience: BriefcaseBusiness,
  education: GraduationCap,
  training: School,
  extra: Layers,
  contact: Mail,
  navigation: PanelTop,
};
const labels = {
  title: "Heading",
  highlight: "Highlighted text",
  mark: "Icon text",
  kind: "Icon color",
  eyebrow: "Small heading",
  url: "Website URL",
  codeUrl: "Repository URL",
  tags: "Technologies (comma separated)",
  art: "Cover style",
  artLabel: "Cover caption",
  image: "Cover image",
  androidUrl: "Android download URL",
  photo: "Profile photo",
  topCaption: "Upper photo label",
  bottomCaption: "Lower photo label",
  emailButton: "Email button",
  resume: "Resume PDF",
  message: "Contact button",
  work: "Projects button",
  talk: "Header button",
  back: "Back to top link",
  install: "Install button",
  scroll: "Scroll prompt",
  dates: "Date or period",
  years: "Chart years",
  status: "Training status",
  footer: "Footer text",
  lead: "Opening sentence",
  note: "GitHub link text",
  value: "Display text",
  websiteLabel: "Website button",
  codeLabel: "Code button",
  projectLabel: "Project label",
  resumeButton: "Resume button",
  androidButton: "Android button",
  caption: "Caption",
  badge: "Status badge",
};
const titleCase = (k) => k[0].toUpperCase() + k.slice(1);

function Field({ field, value, onChange, tab, item, onError, setLoading }) {
  const fileInput = useRef();
  const label =
    field === "title" && tab === "profile"
      ? "Professional title"
      : field === "value" && tab === "contact"
        ? { Email: "Email address", Phone: "Phone number" }[item.type] || "Display text"
        : labels[field] || titleCase(field);
  if (field === "url" && tab === "contact" && ["Phone", "Email"].includes(item.type)) return null;
  const file = mediaFields.includes(field),
    pdf = field === "resume",
    pending = file && value.startsWith("data:");
  const long = ["description", "introduction", "lead"].includes(field);
  const common = {
    value: pending ? "" : value,
    "aria-label": label,
    onChange: (e) => onChange(e.target.value),
  };
  async function readFile(e) {
    const chosen = e.target.files[0];
    e.target.value = "";
    if (!chosen) return;
    if (
      chosen.size > 5242880 ||
      !(pdf
        ? chosen.type === "application/pdf"
        : ["image/png", "image/jpeg", "image/webp"].includes(chosen.type))
    ) {
      return onError("Use a " + (pdf ? "PDF" : "JPG, PNG or WebP") + " file up to 5 MB.");
    }
    setLoading(true);
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.onerror = () => onError("Could not read the file.");
    reader.onloadend = () => setLoading(false);
    reader.readAsDataURL(chosen);
  }
  return (
    <div
      className={
        "ed-field " +
        (long ||
        file ||
        ["title", "tags", "url", "codeUrl", "androidUrl", "institution", "name", "value"].includes(field)
          ? "wide"
          : "")
      }
    >
      <span>{label}</span>
      {options[field] ? (
        <select {...common}>
          {Object.entries(options[field]).map(([key, text]) => (
            <option key={key} value={key}>
              {text}
            </option>
          ))}
        </select>
      ) : long ? (
        <textarea rows="3" {...common} />
      ) : (
        <input
          {...common}
          placeholder={
            pending
              ? "File ready to save"
              : file
                ? "File or https://…"
                : /url$/i.test(field)
                  ? "https://…"
                  : ""
          }
          maxLength={field === "mark" ? 3 : undefined}
        />
      )}
      {file && (
        <div className="ed-upload">
          {value && !pdf && <img alt="Preview" src={value} />}
          <input
            type="file"
            hidden
            ref={fileInput}
            accept={pdf ? "application/pdf" : "image/jpeg,image/png,image/webp"}
            onChange={readFile}
          />
          <button type="button" onClick={() => fileInput.current.click()}>
            <Upload size={14} />
            Choose {pdf ? "PDF" : "image"}
          </button>
          {value && (
            <button type="button" onClick={() => onChange("")}>
              Remove
            </button>
          )}
          <small>{pending ? "Ready to save" : "Max 5 MB"}</small>
        </div>
      )}
    </div>
  );
}

function EditDialog({ saved, close, commit }) {
  const dialog = useRef(),
    main = useRef();
  const [draft, setDraft] = useState(saved);
  const [tab, setTab] = useState("profile");
  const [expanded, setExpanded] = useState(-1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const dirty = saved !== draft;
  const current = draft[tab],
    key = listKey(tab),
    rows = current[key];
  const [unit, template] = lists[tab] || [];
  const details = Object.keys(current).filter((k) => k !== key);
  const locked = busy || loading;
  useEffect(() => {
    const modal = dialog.current;
    modal.showModal();
    return () => modal.close();
  }, []);
  useEffect(() => {
    if (!dirty) return;
    function warn(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function cancel() {
    if (!locked && (!dirty || confirm("Discard unsaved changes?"))) close();
  }
  function openRow(i, focus = false) {
    setExpanded(i);
    requestAnimationFrame(() => {
      const el = main.current?.querySelector('[data-row="' + i + '"]');
      if (el) {
        el.scrollIntoView({ block: "nearest" });
        if (focus && !el.contains(document.activeElement))
          el.querySelector("input")?.focus({ preventScroll: true });
      }
    });
  }
  function select(next) {
    setTab(next);
    setExpanded(-1);
    setError("");
    main.current.scrollTop = 0;
  }
  function change(field, value, i) {
    setError("");
    setDraft((old) => {
      const section = old[tab];
      const patch =
        i === undefined
          ? { [field]: value }
          : { [key]: section[key].map((item, j) => (j === i ? { ...item, [field]: value } : item)) };
      return { ...old, [tab]: { ...section, ...patch } };
    });
  }
  function add() {
    change(key, [{ ...template }, ...rows]);
    openRow(0, true);
  }
  function move(i, delta) {
    const items = [...rows];
    items.splice(i + delta, 0, items.splice(i, 1)[0]);
    change(key, items);
    openRow(i + delta);
  }
  function remove(i) {
    if (confirm("Remove this " + unit.toLowerCase() + "? Save changes to confirm.")) {
      change(
        key,
        rows.filter((_, j) => i !== j),
      );
      setExpanded(-1);
    }
  }
  function fields(obj, i) {
    return (
      <div className="ed-fields">
        {Object.entries(obj).map(
          ([k, v]) =>
            typeof v === "string" && (
              <Field
                key={k}
                field={k}
                tab={tab}
                value={v}
                item={obj}
                onChange={(value) => change(k, value, i)}
                setLoading={setLoading}
                onError={setError}
              />
            ),
        )}
      </div>
    );
  }
  async function save() {
    const issue = validate(draft, saved);
    if (issue) {
      select(issue.tab);
      setError(issue.message);
      if (issue.index >= 0) openRow(issue.index, true);
      else
        requestAnimationFrame(() => {
          const details = main.current?.querySelector("details");
          if (details) details.open = true;
        });
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/__portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Portfolio": "save" },
        body: JSON.stringify({ data: draft, previous: saved }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error);
        return;
      }
      commit(result);
    } catch {
      setError("Save failed. Check that the local server is still running.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="editor"
      aria-labelledby="editor-title"
      onCancel={(e) => {
        e.preventDefault();
        cancel();
      }}
    >
      <header>
        <div>
          <h2 id="editor-title">Edit portfolio</h2>
          <small>Save changes to your local project. Publish them with your next deployment.</small>
        </div>
        <button aria-label="Close editor" onClick={cancel}>
          <X size={20} />
        </button>
      </header>
      <div className="ed-body">
        <nav aria-label="Editor sections">
          {Object.entries(sections).map(([id, label]) => {
            const Icon = sectionIcons[id];
            return (
              <button
                key={id}
                disabled={locked}
                aria-current={tab === id ? "page" : undefined}
                onClick={() => select(id)}
              >
                <Icon size={16} />
                {label}
              </button>
            );
          })}
        </nav>
        <div className="ed-main" ref={main}>
          <fieldset disabled={locked} key={tab}>
            <div className="ed-row">
              <h3>
                {sections[tab]} {rows && <small>{rows.length}</small>}
              </h3>
              {unit && (
                <button className="ed-add" onClick={add}>
                  <Plus size={16} />
                  Add {unit}
                </button>
              )}
            </div>
            {tab === "extra" && (
              <p>Add sections for certificates, awards or other work. They appear above Contact.</p>
            )}
            {tab === "navigation" && <p>Clear a navigation label or button to hide it.</p>}
            {details.length > 0 &&
              (rows && tab !== "about" ? (
                <details>
                  <summary>Headings and labels</summary>
                  {fields(current)}
                </details>
              ) : (
                fields(current)
              ))}
            {rows?.map((item, i) => {
              const open = expanded === i;
              const name = item[Object.keys(template)[0]] || "New " + unit.toLowerCase();
              return (
                <div className="ed-item" data-row={i} key={i}>
                  <button
                    className="ed-disclose"
                    aria-expanded={open}
                    onClick={() => openRow(open ? -1 : i)}
                  >
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    <strong>{name}</strong>
                    {open ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {open && (
                    <>
                      {fields(item, i)}
                      <div className="ed-tools">
                        <button disabled={!i} onClick={() => move(i, -1)}>
                          <ArrowUp size={15} />
                          Up
                        </button>
                        <button disabled={i === rows.length - 1} onClick={() => move(i, 1)}>
                          <ArrowDown size={15} />
                          Down
                        </button>
                        <button className="ed-delete" onClick={() => remove(i)}>
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </fieldset>
        </div>
      </div>
      {error && <div role="alert">{error}</div>}
      <footer>
        <small>{dirty ? "Unsaved changes" : "Saved to project"}</small>
        <button onClick={cancel} disabled={locked}>
          Cancel
        </button>
        <button className="ed-save" onClick={save} disabled={locked || !dirty}>
          <Check size={16} />
          {busy ? "Saving…" : "Save Changes"}
        </button>
      </footer>
    </dialog>
  );
}

export default function Editor({ saved, onSave }) {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    if (notice) {
      const id = setTimeout(() => setNotice(false), 3200);
      return () => clearTimeout(id);
    }
  }, [notice]);
  return (
    <>
      <button className="edit-launch" onClick={() => setOpen(true)}>
        <Pencil size={16} />
        Edit Portfolio
      </button>
      {notice && (
        <div role="status" className="ed-notice">
          Saved to your project
        </div>
      )}
      {open && (
        <EditDialog
          saved={saved}
          close={() => setOpen(false)}
          commit={(data) => {
            onSave(data);
            setOpen(false);
            setNotice(true);
          }}
        />
      )}
    </>
  );
}
