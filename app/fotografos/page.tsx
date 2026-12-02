import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/contact";
import { brl } from "@/lib/format";
import { pixFeeCents } from "@/lib/pricing";

export const metadata = {
  title: "Quero vender minhas fotos",
  description:
    "Venda as fotos das suas corridas e provas no WOD Fotos. Sem mensalidade. Os 30 primeiros fotógrafos pagam 10% de comissão para sempre.",
};

/** Comissão do Plano Fundador e dos demais. A regra que vale é a do banco (trigger em supabase/schema.sql). */
const FUNDADOR_PCT = 10;
const FUNDADOR_VAGAS = 30;
const PADRAO_PCT = 12;

export default function Fotografos() {
  const assunto = encodeURIComponent("Quero vender minhas fotos no WOD Fotos");
  return (
    <>
      <section className="wrap block" style={{ paddingTop: 36 }}>
        <span className="label">Para fotógrafos</span>
        <h1 style={{ fontSize: 40, margin: "8px 0 10px" }}>Quero vender minhas fotos</h1>
        <p className="muted" style={{ margin: "0 0 18px", maxWidth: "60ch" }}>
          Você sobe o álbum da prova, marca os números de peito e o corredor compra as fotos dele no Pix. A gente cuida
          da vitrine, do pagamento e da entrega. Você recebe o repasse por Pix.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn" href={`mailto:${CONTACT_EMAIL}?subject=${assunto}`}>
            Quero participar
          </a>
          <Link className="btn ghost" href="/painel">
            Já tenho acesso: entrar no painel
          </Link>
        </div>
      </section>

      <section className="wrap block">
        <div className="panel" style={{ maxWidth: 720 }}>
          <span className="label">Plano Fundador</span>
          <h2 style={{ fontSize: 26, margin: "6px 0 8px" }}>
            Os {FUNDADOR_VAGAS} primeiros fotógrafos pagam {FUNDADOR_PCT}% para sempre
          </h2>
          <p className="muted" style={{ margin: 0 }}>
            Depois das {FUNDADOR_VAGAS} vagas, a comissão é de {PADRAO_PCT}%. Sem mensalidade e sem taxa de upload. Cada
            pedido paga também a taxa do Pix ({brl(pixFeeCents())} por pedido), descontada do repasse. As regras completas
            estão nos <Link href="/termos">Termos de uso</Link>.
          </p>
        </div>
      </section>

      <section className="wrap block">
        <div className="section-head">
          <h2>Como funciona</h2>
        </div>
        <div className="steps">
          <div className="step">
            <b>1</b>
            <h3>Você sobe o álbum</h3>
            <p>Cria o evento, define o preço da foto e marca os números de peito. As prévias saem com marca d&apos;água.</p>
          </div>
          <div className="step">
            <b>2</b>
            <h3>O corredor compra</h3>
            <p>Ele busca pelo número de peito, escolhe as fotos e paga no Pix. Recebe em alta resolução, sem marca.</p>
          </div>
          <div className="step">
            <b>3</b>
            <h3>Você recebe</h3>
            <p>Vendas, saldo e histórico ficam no seu painel, e o repasse cai por Pix.</p>
          </div>
        </div>
      </section>

      <section className="wrap block" style={{ paddingBottom: 60 }}>
        <p className="muted" style={{ margin: 0 }}>
          Dúvidas? Fale com a gente pelo e-mail <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {WHATSAPP_URL && (
            <>
              , pelo <a href={WHATSAPP_URL}>WhatsApp</a>
            </>
          )}{" "}
          ou pelo <a href={INSTAGRAM_URL}>Instagram @wodfotos</a>.
        </p>
      </section>
    </>
  );
}
