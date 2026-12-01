import { Brand } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="not-found container">
      <Brand />
      <p className="eyebrow">PÁGINA NÃO ENCONTRADA</p>
      <h1>
        Vamos voltar
        <br />
        ao início?
      </h1>
      <p>
        Essa página não está disponível. O cuidado com o seu carro continua por
        aqui.
      </p>
      <a href="/" className="button button-primary">
        Voltar para a Box22
      </a>
    </main>
  );
}
