import { useEffect, useRef, useState } from "react";
import BlurText from "../BlurText";
import FadeContent from "../FadeContent";
import "./Contact.css";

const TITLE_STEP = {
  animateBy: "words",
  delay: 70,
  stepDuration: 0.4,
  blur: 12,
  distance: 36,
  threshold: 0.2,
};

const EMAIL = "siradia167@gmail.com";
const GITHUB_URL = "https://github.com/Sirad12";
const GITHUB_LABEL = "github.com/Sirad12";
const LINKEDIN_URL = "https://linkedin.com/in/sira-dia";
const LINKEDIN_LABEL = "linkedin.com/in/sira-dia";
const CV_URL = `${import.meta.env.BASE_URL}CV_Ndeye_Sira_Dia.pdf`;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELDS = ["name", "email", "subject", "message"];
const EMPTY_VALUES = { name: "", email: "", subject: "", message: "" };

const validateField = (field, value) => {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Indiquez votre nom.";
    if (trimmed.length < 2) return "Votre nom doit contenir au moins 2 caractères.";
    return "";
  }
  if (field === "email") {
    if (!trimmed) return "Indiquez votre adresse e-mail pour que je puisse vous répondre.";
    if (!EMAIL_PATTERN.test(trimmed)) return "Cette adresse e-mail semble incomplète. Exemple : prenom@exemple.com.";
    return "";
  }
  if (field === "subject") {
    if (!trimmed) return "Ajoutez un sujet à votre message.";
    if (trimmed.length < 2) return "Le sujet est un peu court.";
    return "";
  }
  if (!trimmed) return "Écrivez quelques mots dans le message.";
  if (trimmed.length < 10) return "Votre message doit contenir au moins 10 caractères.";
  return "";
};

const validateAll = (values) => {
  const next = {};
  FIELDS.forEach((field) => {
    const message = validateField(field, values[field]);
    if (message) next[field] = message;
  });
  return next;
};

const composeBody = ({ name, email, message }) => `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`;

const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const buildGmailCompose = (values) =>
  `${GMAIL_URL}&su=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(composeBody(values))}`;

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
const SEND_TIMEOUT = 15000;

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* on tente l'ancienne méthode ci-dessous */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const [status, setStatus] = useState("idle");
  const [copyEmail, setCopyEmail] = useState("idle");
  const [copyMessage, setCopyMessage] = useState("idle");
  const inputs = useRef({});
  const emailTimer = useRef(0);
  const messageTimer = useRef(0);

  useEffect(
    () => () => {
      window.clearTimeout(emailTimer.current);
      window.clearTimeout(messageTimer.current);
    },
    []
  );

  const flagCopy = (setter, timer, value) => {
    setter(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setter("idle"), 2600);
  };

  const handleCopyEmail = async () => {
    const ok = await copyText(EMAIL);
    flagCopy(setCopyEmail, emailTimer, ok ? "copied" : "failed");
  };

  const handleCopyMessage = async () => {
    const ok = await copyText(`Sujet : ${values.subject.trim()}\n\n${composeBody(values)}`);
    flagCopy(setCopyMessage, messageTimer, ok ? "copied" : "failed");
  };

  const handleChange = (field) => (event) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    setAlert("");
    setStatus((current) => (current === "sending" ? current : "idle"));
    setCopyMessage("idle");
    setErrors((current) => {
      if (!current[field]) return current;
      const message = validateField(field, value);
      if (message === current[field]) return current;
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleBlur = (field) => () => {
    if (!values[field].trim()) return;
    const message = validateField(field, values[field]);
    setErrors((current) => {
      if (!message) {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      }
      if (current[field] === message) return current;
      return { ...current, [field]: message };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const nextErrors = validateAll(values);
    setErrors(nextErrors);
    const invalidFields = FIELDS.filter((field) => nextErrors[field]);
    if (invalidFields.length) {
      setStatus("idle");
      setCopyMessage("idle");
      setAlert(
        `Formulaire incomplet : ${invalidFields.length} champ${invalidFields.length > 1 ? "s" : ""} à corriger.`
      );
      inputs.current[invalidFields[0]]?.focus();
      return;
    }
    setAlert("");
    setCopyMessage("idle");
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SEND_TIMEOUT);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _replyto: values.email.trim(),
          _subject: `Portfolio — ${values.subject.trim()}`,
          _template: "table",
          _captcha: "false",
        }),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      const ok = response.ok && result && (result.success === true || result.success === "true");
      if (!ok) throw new Error(result?.message || `HTTP ${response.status}`);
      setStatus("sent");
      setValues(EMPTY_VALUES);
      setErrors({});
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const busy = status === "sending";

  const fieldProps = (field) => ({
    id: `ct-${field}`,
    name: field,
    value: values[field],
    onChange: handleChange(field),
    onBlur: handleBlur(field),
    disabled: busy,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `ct-${field}-error` : undefined,
  });

  const fieldClass = (field) => `ct-input${errors[field] ? " has-error" : ""}`;

  const emailAnnouncement =
    copyEmail === "copied"
      ? "Adresse e-mail copiée."
      : copyEmail === "failed"
        ? `La copie automatique a échoué. L’adresse est ${EMAIL}.`
        : "";

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact-canvas">
        <header className="ct-head">
          <FadeContent className="ct-reveal" blur={4} duration={0.8} threshold={0.2}>
            <p className="ct-eyebrow">
              <span className="ct-eyebrow__dot" aria-hidden="true" />
              Et si on échangeait ?
            </p>
          </FadeContent>

          <div className="ct-title" role="heading" aria-level={2} id="contact-heading">
            <BlurText className="ct-title__line" text="Une idée, un projet" {...TITLE_STEP} />
            <BlurText className="ct-title__line" text="ou une opportunité ?" {...TITLE_STEP} />
            <div className="ct-title__accent">
              <BlurText className="ct-title__line ct-title__line--accent" text="Parlons-en." {...TITLE_STEP} />
              <span className="ct-title__spark" aria-hidden="true" />
            </div>
          </div>
        </header>

        <div className="contact-grid">
          <div className="ct-main">
            <FadeContent className="ct-reveal ct-lead" blur={5} duration={1} delay={0.05} threshold={0.15}>
              <p>
                Que vous cherchiez une stagiaire en Data / Big Data, un regard neuf sur un projet ou simplement un
                échange autour des données : écrivez-moi. Je serais ravie de vous lire.
              </p>
            </FadeContent>

            <FadeContent className="ct-reveal ct-channels-wrap" blur={4} duration={0.95} delay={0.1} threshold={0.1}>
              <ul className="ct-channels" aria-label="Mes coordonnées">
                <li className="ct-channel">
                  <span className="ct-channel__label">Email</span>
                  <div className="ct-mail-row">
                    <a className="ct-link ct-link--mail" href={GMAIL_URL} target="_blank" rel="noreferrer">
                      <span className="ct-link__text">{EMAIL}</span>
                      <svg className="ct-link__arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
                      </svg>
                      <span className="sr-only"> (ouvre Gmail dans un nouvel onglet)</span>
                    </a>
                    <button
                      type="button"
                      className={`ct-mail ct-mail--copy${copyEmail === "copied" ? " is-copied" : ""}${
                        copyEmail === "failed" ? " is-failed" : ""
                      }`}
                      onClick={handleCopyEmail}
                      aria-label={`Copier l’adresse e-mail : ${EMAIL}`}
                      title="Copier l’adresse e-mail"
                    >
                      <span className="ct-mail__flag" aria-hidden="true">
                        {copyEmail === "copied" ? (
                          <>
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m3.4 8.4 3 3 6.2-6.6" />
                            </svg>
                            Copié
                          </>
                        ) : copyEmail === "failed" ? (
                          "Copie impossible"
                        ) : (
                          <>
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="5.6" y="5.6" width="7.6" height="7.6" rx="1.6" />
                              <path d="M10.4 5.6V4.2c0-.9-.7-1.6-1.6-1.6H4.2c-.9 0-1.6.7-1.6 1.6v4.6c0 .9.7 1.6 1.6 1.6h1.4" />
                            </svg>
                            Copier
                          </>
                        )}
                      </span>
                    </button>
                    <span className="sr-only" role="status">
                      {emailAnnouncement}
                    </span>
                  </div>
                </li>

                <li className="ct-channel">
                  <span className="ct-channel__label">GitHub</span>
                  <a className="ct-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
                    <span className="ct-link__text">{GITHUB_LABEL}</span>
                    <svg className="ct-link__arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
                    </svg>
                    <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
                  </a>
                </li>

                <li className="ct-channel">
                  <span className="ct-channel__label">LinkedIn</span>
                  <a className="ct-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                    <span className="ct-link__text">{LINKEDIN_LABEL}</span>
                    <svg className="ct-link__arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
                    </svg>
                    <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
                  </a>
                </li>

                <li className="ct-channel">
                  <span className="ct-channel__label">CV</span>
                  <a className="ct-link ct-link--cv" href={CV_URL} download>
                    <span className="ct-link__text">Télécharger mon CV</span>
                    <svg className="ct-link__arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 3.2v7.2M5.2 7.8 8 10.6l2.8-2.8" />
                      <path d="M3.6 12.6h8.8" />
                    </svg>
                  </a>
                </li>
              </ul>
            </FadeContent>
          </div>

          <FadeContent className="ct-reveal ct-form-reveal" blur={4} duration={0.95} delay={0.12} threshold={0.1}>
            <form className="ct-form" noValidate onSubmit={handleSubmit}>
              <div className="ct-fields">
                <div className="ct-row">
                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-name">
                      Nom
                    </label>
                    <input
                      className={fieldClass("name")}
                      type="text"
                      autoComplete="name"
                      {...fieldProps("name")}
                      ref={(node) => {
                        inputs.current.name = node;
                      }}
                    />
                    {errors.name && (
                      <p className="ct-error" id="ct-name-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-email">
                      Adresse e-mail
                    </label>
                    <input
                      className={fieldClass("email")}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      spellCheck={false}
                      {...fieldProps("email")}
                      ref={(node) => {
                        inputs.current.email = node;
                      }}
                    />
                    {errors.email && (
                      <p className="ct-error" id="ct-email-error">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-subject">
                    Sujet
                  </label>
                  <input
                    className={fieldClass("subject")}
                    type="text"
                    {...fieldProps("subject")}
                    ref={(node) => {
                      inputs.current.subject = node;
                    }}
                  />
                  {errors.subject && (
                    <p className="ct-error" id="ct-subject-error">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-message">
                    Message
                  </label>
                  <textarea
                    className={fieldClass("message")}
                    rows={5}
                    {...fieldProps("message")}
                    ref={(node) => {
                      inputs.current.message = node;
                    }}
                  />
                  {errors.message && (
                    <p className="ct-error" id="ct-message-error">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="ct-actions">
                <button
                  type="submit"
                  className="ct-submit"
                  aria-describedby="ct-form-hint"
                  disabled={busy}
                  aria-busy={busy || undefined}
                >
                  {busy ? "Envoi en cours…" : "Envoyer le message"}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 8h10M8.8 4.2 12.6 8l-3.8 3.8" />
                  </svg>
                </button>
                <p className="ct-form__hint" id="ct-form-hint">
                  Votre message part directement dans ma boîte e-mail. Je vous réponds dès que possible.
                </p>
              </div>

              <span className="sr-only" role="alert">
                {alert}
              </span>

              {status === "sent" && (
                <div className="ct-status" role="status">
                  <span className="ct-status__icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m3.4 8.4 3 3 6.2-6.6" />
                    </svg>
                  </span>
                  <div className="ct-status__body">
                    <p className="ct-status__title">Message envoyé.</p>
                    <p className="ct-status__text">
                      Merci ! Votre message est bien parti dans ma boîte de réception. Je vous réponds dès que possible.
                    </p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="ct-status ct-status--error" role="alert">
                  <span className="ct-status__icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 4.2v4.8" />
                      <path d="M8 11.6h.01" />
                    </svg>
                  </span>
                  <div className="ct-status__body">
                    <p className="ct-status__title">L’envoi n’a pas abouti.</p>
                    <p className="ct-status__text">
                      Votre message n’est pas parti. Réessayez dans un instant, ou envoyez-le depuis Gmail ou copiez-le
                      pour l’envoyer depuis votre boîte.
                    </p>
                    <div className="ct-status__actions">
                      <a className="ct-mini ct-mini--primary" href={buildGmailCompose(values)} target="_blank" rel="noreferrer">
                        Ouvrir dans Gmail
                        <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
                      </a>
                      <button type="button" className="ct-mini" onClick={handleCopyMessage}>
                        {copyMessage === "copied"
                          ? "Message copié"
                          : copyMessage === "failed"
                            ? "Copie impossible"
                            : "Copier le message"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </FadeContent>
        </div>

        <FadeContent className="ct-reveal ct-foot-reveal" blur={3} duration={0.8} threshold={0.1}>
          <footer className="ct-foot">
            <p className="ct-foot__id">
              <span className="ct-foot__name">Ndeye Sira Dia</span>
              <span className="ct-foot__dot" aria-hidden="true" />
              <span>Data &amp; Big Data</span>
            </p>
            <p className="ct-foot__thanks">Merci d’avoir lu jusqu’ici.</p>
          </footer>
        </FadeContent>
      </div>
    </section>
  );
}
