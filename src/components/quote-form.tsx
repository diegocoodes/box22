"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, LockKeyhole } from "lucide-react";
import { services, site, whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "./ui";
import { MotionText } from "./motion-text";

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [preparedLink, setPreparedLink] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const vehicle = String(data.get("vehicle") ?? "").trim();
    const service = String(data.get("service") ?? "");
    const details = String(data.get("details") ?? "").trim();
    const phone = String(data.get("phone") ?? site.contacts[0].phone);
    const message = [
      site.defaultMessage,
      name && `Meu nome é ${name}.`,
      `Veículo: ${vehicle}.`,
      `Interesse: ${service}.`,
      details && `Detalhes: ${details}`,
    ]
      .filter(Boolean)
      .join("\n");
    const href = whatsappUrl(phone, message);
    setPreparedLink(href);
    setSent(true);
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="quote-form paper-surface animated-border" onSubmit={submit}>
      <div className="form-heading">
        <WhatsAppIcon />
        <h3><MotionText>Peça seu orçamento</MotionText></h3>
      </div>
      <p className="form-intro">
        Preencha os detalhes para começar a conversa.
      </p>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">
            Seu nome <span>(opcional)</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="given-name"
            maxLength={80}
            placeholder="Como podemos te chamar?"
          />
        </div>
        <div className="field">
          <label htmlFor="vehicle">
            Seu veículo <span aria-hidden="true">*</span>
          </label>
          <input
            id="vehicle"
            name="vehicle"
            required
            maxLength={120}
            placeholder="Marca, modelo e ano"
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="service">
          O que você precisa? <span aria-hidden="true">*</span>
        </label>
        <div className="select-wrap">
          <select id="service" name="service" required defaultValue="">
            <option value="" disabled>
              Selecione um serviço
            </option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Quero orientação da equipe">
              Quero orientação da equipe
            </option>
          </select>
          <ChevronDown size={18} aria-hidden="true" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="details">
          Conte um pouco mais <span>(opcional)</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={3}
          maxLength={1500}
          placeholder="Qual cuidado você está buscando para o seu carro?"
        />
      </div>
      <fieldset className="contact-choice">
        <legend>Escolha um contato</legend>
        {site.contacts.map((contact, index) => (
          <label key={contact.phone}>
            <input
              type="radio"
              name="phone"
              value={contact.phone}
              defaultChecked={index === 0}
            />
            <span>{contact.label}</span>
          </label>
        ))}
      </fieldset>
      <button className="button button-primary form-submit" type="submit">
        <WhatsAppIcon />
        Continuar no WhatsApp
      </button>
      <p className="form-note">
        <LockKeyhole size={14} aria-hidden="true" />
        Os dados são enviados somente pelo WhatsApp.
      </p>
      {sent && (
        <p className="form-feedback" role="status">
          Seu pedido está pronto. Envie a mensagem no WhatsApp para solicitar o
          orçamento.{" "}
          <a href={preparedLink} target="_blank" rel="noopener noreferrer">
            Abrir conversa novamente
          </a>
          .
        </p>
      )}
    </form>
  );
}
