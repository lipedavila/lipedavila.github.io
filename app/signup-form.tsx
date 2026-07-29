"use client";

import { FormEvent, useRef, useState } from "react";

const FORM_ACTION =
  "https://docs.google.com/forms/u/0/d/e/1FAIpQLSfOq1Yo3YMOaBsimtwx9VYhsy4091qGTrbfb9mSrh0aLmLtRQ/formResponse";

const AUDIO_BASE64_PARTS = 17;

type SubmissionStatus = "idle" | "submitting" | "unlocked";

export default function SignupForm() {
  const submittedRef = useRef(false);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [audioSource, setAudioSource] = useState("");
  const [audioError, setAudioError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!event.currentTarget.reportValidity()) {
      event.preventDefault();
      return;
    }

    submittedRef.current = true;
    setStatus("submitting");
    setAudioError(false);
  }

  async function handleBackstageLoad() {
    if (!submittedRef.current) return;

    submittedRef.current = false;
    setStatus("unlocked");

    try {
      const audioParts = await Promise.all(
        Array.from({ length: AUDIO_BASE64_PARTS }, async (_, index) => {
          const partNumber = String(index + 1).padStart(2, "0");
          const response = await fetch(
            `/audio-base64/part-${partNumber}.txt`,
          );

          if (!response.ok) throw new Error("Falha ao carregar a aula.");
          return response.text();
        }),
      );
      const base64Audio = audioParts.join("").trim();
      setAudioSource(`data:audio/mpeg;base64,${base64Audio}`);
    } catch {
      setAudioError(true);
    }
  }

  if (status === "unlocked") {
    return (
      <div className="unlock-panel" aria-live="polite">
        <div className="unlock-heading">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>Acesso liberado.</strong>
            <p>Seu e-book e sua aula de abertura estão prontos.</p>
          </div>
        </div>

        <div className="resource-grid">
          <article className="resource-card resource-ebook">
            <img
              src="/jornada-do-sucesso-ebook-cover.png"
              alt="Capa do e-book Jornada do Sucesso"
              width="1275"
              height="1650"
            />
            <div>
              <small>E-book • PDF</small>
              <h3>Jornada do Sucesso</h3>
              <p>O livro-base completo para iniciar seu diagnóstico.</p>
              <a
                className="resource-download"
                href="/jornada-do-sucesso-ebook.pdf"
                download="Jornada-do-Sucesso-eBook.pdf"
              >
                Baixar e-book
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </article>

          <article className="resource-card resource-audio">
            <div className="audio-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div>
              <small>Aula de abertura • MP3</small>
              <h3>Jornada do Sucesso</h3>
              <p>Ouça agora ou faça o download para acompanhar depois.</p>
            </div>

            {audioSource ? (
              <>
                <audio controls preload="metadata" src={audioSource}>
                  Seu navegador não oferece suporte à reprodução de áudio.
                </audio>
                <a
                  className="resource-download"
                  href={audioSource}
                  download="Jornada-do-Sucesso-Aula-de-Abertura.mp3"
                >
                  Baixar aula em áudio
                  <span aria-hidden="true">↓</span>
                </a>
              </>
            ) : (
              <p className="audio-loading">
                {audioError
                  ? "Não foi possível preparar o áudio. Atualize a página e tente novamente."
                  : "Preparando a aula em áudio…"}
              </p>
            )}
          </article>
        </div>

        <p className="unlock-note">
          Guarde os arquivos no seu dispositivo para acessá-los quando quiser.
        </p>
      </div>
    );
  }

  return (
    <>
      <form
        className="signup-form"
        action={FORM_ACTION}
        method="POST"
        target="business-masters-form-backstage"
        onSubmit={handleSubmit}
      >
        <div className="form-field">
          <label htmlFor="signup-name">Nome</label>
          <input
            id="signup-name"
            name="entry.972716576"
            type="text"
            autoComplete="name"
            placeholder="Como podemos chamar você?"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="signup-email">E-mail</label>
          <input
            id="signup-email"
            name="entry.1488741618"
            type="email"
            autoComplete="email"
            placeholder="voce@empresa.com.br"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="signup-challenge">
            Qual é o seu maior desafio de gestão?
          </label>
          <textarea
            id="signup-challenge"
            name="entry.750446290"
            rows={4}
            placeholder="Conte em poucas palavras o que mais limita seu negócio hoje."
          />
        </div>

        <label className="consent-field" htmlFor="signup-consent">
          <input
            id="signup-consent"
            name="entry.1745264497"
            type="checkbox"
            value="Concordo em receber comunicações sobre a Jornada do Sucesso."
            required
          />
          <span>
            Concordo em receber comunicações sobre a Jornada do Sucesso.
          </span>
        </label>

        <input type="hidden" name="fvv" value="1" />
        <input type="hidden" name="pageHistory" value="0" />
        <input type="hidden" name="submissionTimestamp" value="-1" />
        <input
          type="hidden"
          name="entry.1745264497_sentinel"
          value=""
        />

        <button
          className="button button-primary signup-submit"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting"
            ? "Liberando seus materiais…"
            : "Liberar e-book + aula em áudio"}
          <span aria-hidden="true">→</span>
        </button>

        <p className="form-privacy">
          Seus dados são enviados com segurança ao cadastro do Business Masters
          e organizados na nossa base de análise. Nada de formulários externos
          aparecendo no caminho.
        </p>
      </form>

      <iframe
        className="form-backstage"
        name="business-masters-form-backstage"
        title="Processamento seguro do cadastro"
        onLoad={handleBackstageLoad}
        tabIndex={-1}
        aria-hidden="true"
      />
    </>
  );
}
