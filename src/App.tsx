import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./App.css";

function Animate({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <img src="/images/logo.png" alt="Quality Life" className="navbar-logo" />
      <span className="navbar-brand">WHITE LABEL</span>
    </nav>
  );
}

/* ======================== COVER ======================== */
function Cover() {
  return (
    <div className="card card--behind">
      <div className="card__bg"><img src="/images/cover.png" alt="" /></div>
      <motion.div
        className="card__body"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src="/images/logo.png" alt="Quality Life" style={{ width: 160, margin: "0 auto 2rem" }} />
        <h1 className="card__title" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
          PROGRAMA WHITE LABEL QUALITY LIFE
        </h1>
        <p className="card__text" style={{ fontSize: "1.15rem", opacity: 0.85, marginTop: "0.5rem" }}>
          Sua Administradora de Telemedicina com Marca Própria
        </p>
      </motion.div>
    </div>
  );
}

/* ======================== 1. APRESENTAÇÃO ======================== */
function Apresentacao() {
  return (
    <div className="card card--blank" style={{ margin: "1.5rem", background: "var(--bg-card-1)" }}>
      <div className="card__body" style={{ maxWidth: 900, margin: "0 auto" }}>
        <Animate>
          <span className="eyebrow">1. Apresentação</span>
          <h2 className="card__title">O Programa White Label</h2>
          <p className="card__text">
            O Programa de Licenciamento White Label Quality Life foi desenvolvido para{" "}
            <strong>empreendedores, empresas e organizações</strong> que desejam atuar no
            mercado da saúde digital com marca própria, utilizando uma estrutura completa,
            validada e altamente escalável.
          </p>
        </Animate>
        <Animate delay={0.1}>
          <p className="card__text" style={{ marginTop: "1.25rem" }}>
            Com um <strong>único investimento</strong>, o licenciado passa a operar como sua
            própria <strong>Administradora de Telemedicina</strong>, explorando os mercados
            Pessoa Física e Pessoa Jurídica, com alta margem de lucratividade, receita
            recorrente mensal e potencial de expansão regional e nacional.
          </p>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== 2. QUEM SOMOS ======================== */
function QuemSomos() {
  return (
    <div className="card card--split-reverse">
      <div className="card__body">
        <Animate>
          <span className="eyebrow">2. Quem Somos</span>
          <h2 className="card__title">A Quality Life</h2>
          <p className="card__text">
            A Quality Life é uma das principais administradoras de telemedicina do mercado,
            atuando com tecnologia consolidada, corpo clínico qualificado e soluções completas
            em saúde digital.
          </p>
          <p className="card__text card__text-bold" style={{ marginTop: "1rem" }}>
            A empresa atua com foco em:
          </p>
          <ul className="list" style={{ marginTop: "0.5rem" }}>
            <li>Democratização do acesso à saúde</li>
            <li>Inovação em modelos de negócio</li>
            <li>Escalabilidade operacional</li>
            <li>Apoio estratégico aos licenciados White Label</li>
          </ul>
        </Animate>
      </div>
      <div className="card__img">
        <img src="/images/quem-somos.png" alt="" />
      </div>
    </div>
  );
}

/* ======================== 3. PRODUTOS INTRO ======================== */
function ProdutosIntro() {
  return (
    <div className="card card--blank" style={{ margin: "1.5rem", background: "var(--bg-card-2)" }}>
      <div className="card__body" style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <Animate>
          <span className="eyebrow">3. Nossos Produtos e Soluções</span>
          <h2 className="card__title">Portfólio Completo</h2>
          <p className="card__text">
            O Licenciado White Label Quality Life poderá comercializar, com marca própria, um
            portfólio completo de soluções em saúde e benefícios:
          </p>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== TELEMEDICINA ======================== */
function Telemedicina() {
  return (
    <div className="card card--split">
      <div className="card__img">
        <img src="/images/telemedicina.png" alt="" />
      </div>
      <div className="card__body">
        <Animate>
          <span className="eyebrow">Telemedicina</span>
          <h2 className="card__title">Telemedicina</h2>
          <ul className="list">
            <li>Pronto Atendimento 24 horas/7 dias</li>
            <li>13 especialidades agendadas</li>
            <li>Consultas ilimitadas</li>
            <li>Sem coparticipação</li>
            <li>Receituário Digital</li>
            <li>Atestados</li>
            <li>Encaminhamentos</li>
          </ul>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== TELEPSICOLOGIA ======================== */
function Telepsicologia() {
  return (
    <div className="card card--split-reverse" style={{ background: "#000030" }}>
      <div className="card__body">
        <Animate>
          <span className="eyebrow">Telepsicologia</span>
          <h2 className="card__title">Telepsicologia</h2>
          <ul className="list">
            <li>Até 4 Atendimentos psicológicos online/mês</li>
            <li>Foco em saúde emocional e mental</li>
            <li>Pessoa Física e Pessoa Jurídica</li>
          </ul>
        </Animate>
      </div>
      <div className="card__img">
        <img src="/images/telepsicologia.png" alt="" />
      </div>
    </div>
  );
}

/* ======================== NUTRIÇÃO ======================== */
function Nutricao() {
  return (
    <div className="card card--split-reverse">
      <div className="card__body">
        <Animate>
          <span className="eyebrow">Nutrição</span>
          <h2 className="card__title">Programa Nutricional Contínuo</h2>
          <p className="card__text card__text-bold" style={{ marginBottom: "0.5rem" }}>
            Consultas online com nutricionista
          </p>
          <ul className="list">
            <li>Orientação alimentar personalizada</li>
            <li>Plano nutricional adaptado às necessidades individuais de cada colaborador</li>
            <li>Controle de peso</li>
            <li>Acompanhamento contínuo para manutenção de peso saudável</li>
            <li>Prevenção de doenças crônicas</li>
            <li>Estratégias alimentares para reduzir riscos de saúde a longo prazo</li>
            <li>Educação alimentar familiar</li>
            <li>Orientações que beneficiam toda a família do colaborador</li>
            <li>Melhoria da produtividade e disposição</li>
            <li>Nutrição adequada como base para melhor desempenho no trabalho</li>
          </ul>
        </Animate>
      </div>
      <div className="card__img">
        <img src="/images/nutricao.png" alt="" />
      </div>
    </div>
  );
}

/* ======================== ASSISTÊNCIA FUNERAL ======================== */
function Funeral() {
  return (
    <div className="card card--blank" style={{ margin: "1.5rem" }}>
      <div className="card__body" style={{ maxWidth: 900, margin: "0 auto" }}>
        <Animate>
          <img src="/images/funeral.png" alt="" style={{ width: "100%", maxHeight: 400, objectFit: "cover", borderRadius: "0.6em", marginBottom: "1.5rem" }} />
          <span className="eyebrow">Assistência Funeral</span>
          <h2 className="card__title">Assistência Funeral</h2>
          <ul className="list">
            <li>R$ 5.000,00 por beneficiário em casos de morte natural ou acidental</li>
            <li>Idade máxima de entrada 64 anos</li>
            <li>Dependentes diretos até 21 anos</li>
            <li>Atendimento em todo território nacional</li>
            <li>Pessoa Física e Pessoa Jurídica</li>
          </ul>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== NR-1 ======================== */
function NR1() {
  return (
    <div className="card card--split">
      <div className="card__img">
        <img src="/images/nr1.png" alt="" />
      </div>
      <div className="card__body">
        <Animate>
          <span className="badge">Obrigatório a partir de Maio</span>
          <h2 className="card__title" style={{ marginTop: "0.75rem" }}>
            Programa de Saúde Integral – NR-1
          </h2>
          <p className="card__text card__text-bold">
            Produto obrigatório para empresas a partir de maio
          </p>
          <p className="card__text" style={{ marginTop: "0.5rem" }}>
            Atende integralmente às exigências técnicas da Norma Regulamentadora NR-1
          </p>
          <p className="card__text card__text-bold" style={{ marginTop: "1rem" }}>Foco em:</p>
          <ul className="list" style={{ marginTop: "0.25rem" }}>
            <li>Prevenção de riscos psicossociais</li>
            <li>Saúde emocional do colaborador</li>
            <li>Promoção de bem-estar no ambiente corporativo</li>
          </ul>
          <p className="card__text card__text-bold" style={{ marginTop: "1rem" }}>Integra:</p>
          <ul className="list" style={{ marginTop: "0.25rem" }}>
            <li>Telemedicina</li>
            <li>Telepsicologia</li>
            <li>Nutricionista online</li>
            <li>Acompanhamento de saúde integral</li>
          </ul>
          <a href="https://gamma.app/docs/METODOLOGIA-DE-IMPLANTACAO-DO-PROGRAMA-NR1-tvn04nkt4qnx566" target="_blank" rel="noreferrer" className="btn" style={{ marginTop: "1.5rem", fontSize: "0.85rem" }}>
            Metodologia Implantação do Programa NR1
          </a>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== DIFERENCIAL NR-1 ======================== */
function DiferencialNR1() {
  return (
    <div className="card card--blank" style={{ margin: "1.5rem", background: "#5A6ED8" }}>
      <div className="card__body" style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <Animate>
          <span className="eyebrow" style={{ color: "#fff" }}>Diferencial Estratégico</span>
          <h2 className="card__title" style={{ color: "#fff" }}>Produto de obrigatoriedade legal</h2>
          <p className="card__text" style={{ color: "rgba(255,255,255,0.9)" }}>
            Produto de obrigatoriedade legal, alta demanda, contratos recorrentes e grande
            potencial no mercado B2B.
          </p>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== CLUBE DE BENEFÍCIOS ======================== */
function ClubeBeneficios() {
  return (
    <div className="card card--split-reverse">
      <div className="card__body">
        <Animate>
          <span className="eyebrow">Clube de Benefícios</span>
          <h2 className="card__title">Clube de Benefícios Integrado com Cashback</h2>
          <ul className="list">
            <li>Descontos em medicamentos</li>
            <li>Descontos em exames laboratoriais</li>
            <li>Descontos em consultas presenciais</li>
            <li>Descontos em academias e atividades físicas</li>
            <li>Descontos em produtos e serviços diversos</li>
          </ul>
        </Animate>
      </div>
      <div className="card__img">
        <img src="/images/clube.png" alt="" />
      </div>
    </div>
  );
}

/* ======================== 4. PROGRAMA WHITE LABEL ======================== */
function ProgramaWhiteLabel() {
  return (
    <div className="card card--split">
      <div className="card__img">
        <img src="/images/whitelabel.png" alt="" />
      </div>
      <div className="card__body">
        <Animate>
          <span className="eyebrow">4. O Programa</span>
          <h2 className="card__title">Programa White Label Quality Life</h2>
          <p className="card__text card__text-bold">Ao aderir ao programa, o licenciado recebe:</p>
          <ul className="list list-check" style={{ marginTop: "0.5rem" }}>
            <li>Plataforma completa de telemedicina com sistema de distribuidores</li>
            <li>Sistema 100% White Label (marca própria)</li>
            <li>Painel administrativo e gestão comercial e financeira</li>
            <li>Estrutura médica, tecnológica e regulatória</li>
            <li>Suporte estratégico e operacional contínuo</li>
          </ul>
          <ul className="list list-diamond" style={{ marginTop: "1rem" }}>
            <li>Sem custo de hospedagem</li>
            <li>Sem custo de domínio</li>
            <li>Sem faturamento mínimo</li>
          </ul>
          <p className="card__text" style={{ marginTop: "1.25rem" }}>
            O licenciado foca em gestão, vendas e expansão, enquanto a Quality Life cuida de
            toda a operação técnica.
          </p>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== 5. MERCADOS DE ATUAÇÃO ======================== */
function MercadosAtuacao() {
  return (
    <div className="card card--split-reverse">
      <div className="card__body">
        <Animate>
          <span className="eyebrow">5. Mercados de Atuação</span>
          <h2 className="card__title">Modelo de Operação do Licenciado</h2>
          <p className="card__text">
            O Licenciado White Label Quality Life tem baixo custo operacional, sem estruturas
            físicas complexas e sem altos custos fixos.
          </p>
          <p className="card__text card__text-bold" style={{ marginTop: "1rem" }}>
            Seu foco estratégico está em:
          </p>
          <ul className="list" style={{ marginTop: "0.25rem" }}>
            <li>Gestão de pessoas</li>
            <li>Gestão da rede de distribuidores</li>
            <li>Escalabilidade total do negócio</li>
            <li>Consolidação da marca no mercado regional</li>
          </ul>
          <p className="card__text card__text-bold" style={{ marginTop: "1rem" }}>
            O licenciado deverá:
          </p>
          <ul className="list" style={{ marginTop: "0.25rem" }}>
            <li>Consolidar sua marca localmente</li>
            <li>Implantar um Clube de Descontos Regional, com empresas dos setores de saúde, beleza, estética, bem-estar e serviços em geral</li>
            <li>Expandir sua atuação em nível nacional, por meio da formação de uma rede de distribuidores em todo o Brasil</li>
          </ul>
        </Animate>
      </div>
      <div className="card__img">
        <img src="/images/mercados.png" alt="" />
      </div>
    </div>
  );
}

/* ======================== B2C / B2B ======================== */
function B2CB2B() {
  return (
    <div className="card card--behind" style={{ minHeight: "auto", padding: "4rem 0" }}>
      <div className="card__bg"><img src="/images/b2cb2b.png" alt="" /></div>
      <div className="card__body" style={{ maxWidth: 800 }}>
        <Animate>
          <span className="eyebrow">Pessoa Física e Jurídica</span>
          <h2 className="card__title">Pessoa Física (B2C) e Pessoa Jurídica (B2B)</h2>
          <p className="card__text">
            O licenciado contará com estrutura completa para atuar no mercado Pessoa Física e
            Pessoa Jurídica, de forma local e nacional, tanto:
          </p>
          <ul className="list" style={{ marginTop: "0.75rem" }}>
            <li><strong>Diretamente</strong> — com operação própria</li>
            <li><strong>Indiretamente</strong> — por meio de sua rede de distribuidores</li>
          </ul>
          <p className="card__text card__text-bold" style={{ marginTop: "1rem" }}>
            Modelo preparado para escala, recorrência e crescimento sustentável.
          </p>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== 6. ESCALABILIDADE ======================== */
function Escalabilidade() {
  return (
    <div className="card card--split-reverse">
      <div className="card__body">
        <Animate>
          <span className="eyebrow">6. Escalabilidade do Modelo</span>
          <h2 className="card__title">Escalabilidade</h2>
          <ul className="list list-chart">
            <li>Crescimento regional, estadual e nacional</li>
            <li>Expansão sem aumento proporcional de custos</li>
            <li>Receita recorrente mensal</li>
            <li>Gestão baseada em pessoas e performance</li>
          </ul>
        </Animate>
        <Animate delay={0.15}>
          <div className="quote" style={{ marginTop: "1.5rem" }}>
            "O maior ativo desse negócio não é o produto. O maior ativo é a rede que você constrói."
          </div>
        </Animate>
      </div>
      <div className="card__img">
        <img src="/images/escalabilidade.png" alt="" />
      </div>
    </div>
  );
}

/* ======================== 7. MARGEM ======================== */
function Margem() {
  return (
    <div className="card card--behind" style={{ minHeight: "auto", padding: "4rem 0" }}>
      <div className="card__bg"><img src="/images/margem.png" alt="" /></div>
      <div className="card__body" style={{ maxWidth: 800, textAlign: "center" }}>
        <Animate>
          <span className="eyebrow">7. Margem de Lucratividade</span>
          <h2 className="card__title">Margem de Lucro</h2>
          <div className="stat-big" style={{ margin: "1.5rem 0" }}>Até 66%</div>
          <ul className="list" style={{ textAlign: "left", display: "inline-block" }}>
            <li>Estrutura operacional enxuta</li>
            <li>Sem custos com equipe médica</li>
            <li>Sem investimento em tecnologia</li>
            <li>Alta rentabilidade por contrato</li>
          </ul>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== TABELA DE PREÇOS ======================== */
function TabelaPrecos() {
  const planos = [
    ["Telemedicina Individual", "R$ 9,90", "R$ 7,92", "R$ 6,93", "R$ 4,95"],
    ["Telemedicina Familiar (até 4 pessoas)", "R$ 19,90", "R$ 15,92", "R$ 13,93", "R$ 9,95"],
    ["Telemedicina + Telepsicologia Individual", "R$ 24,90", "R$ 19,92", "R$ 17,43", "R$ 12,45"],
    ["Telemedicina + Telepsicologia Familiar", "R$ 34,90", "R$ 27,92", "R$ 24,43", "R$ 17,45"],
    ["Telemedicina Individual + Assistência Funeral", "R$ 17,50", "R$ 14,00", "R$ 12,25", "R$ 8,75"],
    ["Telemedicina Familiar + Assistência Funeral", "R$ 24,90", "R$ 19,92", "R$ 17,43", "R$ 12,45"],
    ["Telemedicina + Telepsicologia + Funeral Individual", "R$ 34,90", "R$ 27,92", "R$ 24,43", "R$ 17,45"],
    ["Telemedicina + Telepsicologia + Funeral Familiar", "R$ 44,90", "R$ 35,92", "R$ 31,43", "R$ 22,45"],
    ["Produto Empresarial NR1", "R$ 39,90", "R$ 31,92", "R$ 27,93", "R$ 19,95"],
  ];

  return (
    <div className="card card--blank" style={{ margin: "1.5rem" }}>
      <div className="card__body" style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Animate>
          <span className="eyebrow">Valores e Planos</span>
          <h2 className="card__title">Valores e Planos do White Label</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Plano</th>
                  <th>até 100 vidas</th>
                  <th>101 a 500 vidas</th>
                  <th>501 a 1.000 vidas</th>
                  <th>1001 vidas</th>
                </tr>
              </thead>
              <tbody>
                {planos.map((row, i) => (
                  <tr key={i}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td>{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== 8. INVESTIMENTO ======================== */
function Investimento() {
  return (
    <div className="card card--blank" style={{ margin: "1.5rem" }}>
      <div className="card__body" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <Animate>
          <span className="eyebrow">8. Investimento</span>
          <h2 className="card__title">Adesão ao Programa White Label Quality Life</h2>
          <p className="card__text">🔹 Adesão ao Programa White Label Quality Life</p>
          <p className="card__text card__text-bold" style={{ marginTop: "1rem" }}>Investimento único:</p>
          <div className="stat-big" style={{ margin: "1rem 0" }}>R$ 1.390,00</div>
          <p className="card__text">à vista ou 3 × R$ 500,00 cartão de crédito</p>
          <ul className="list list-check" style={{ marginTop: "1.5rem", textAlign: "left", display: "inline-block" }}>
            <li>Sem royalties</li>
            <li>Sem taxa de franquia</li>
            <li>Sem faturamento mínimo</li>
          </ul>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== 9. PERSPECTIVA DE LUCRATIVIDADE ======================== */
function PerspectivaLucratividade() {
  const simulacao = [
    { vendas: 20, total: 600, lucro: "R$ 16.812,00" },
    { vendas: 30, total: 900, lucro: "R$ 25.218,00" },
    { vendas: 50, total: 1500, lucro: "R$ 42.030,00" },
    { vendas: 100, total: 3000, lucro: "R$ 84.060,00" },
  ];

  return (
    <div className="card card--blank" style={{ margin: "1.5rem", background: "#000024" }}>
      <div className="card__body" style={{ maxWidth: 900, margin: "0 auto" }}>
        <Animate>
          <span className="eyebrow">9. Perspectiva de Lucratividade</span>
          <h2 className="card__title">Produto Familiar de Telemedicina</h2>
          <p className="card__text card__text-bold" style={{ marginBottom: "0.75rem" }}>Premissas:</p>
          <div className="price-row"><strong>Valor de compra:</strong> R$ 19,90</div>
          <div className="price-row"><strong>Valor de venda:</strong> R$ 59,90</div>
          <div className="price-row"><strong>Comissão distribuidores:</strong> 20% (R$ 11,98)</div>
          <div className="price-row"><strong>Lucro líquido por venda:</strong> <span style={{ color: "var(--accent)", fontWeight: 700 }}>R$ 28,02</span></div>
        </Animate>
        <Animate delay={0.1}>
          <h3 className="card__subtitle" style={{ marginTop: "2rem" }}>
            Simulação com 30 distribuidores:
          </h3>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Vendas por Distribuidor</th>
                  <th>Total de Vendas</th>
                  <th>Lucro Mensal</th>
                </tr>
              </thead>
              <tbody>
                {simulacao.map((s, i) => (
                  <tr key={i}>
                    <td>{s.vendas}</td>
                    <td>{s.total.toLocaleString("pt-BR")}</td>
                    <td style={{ color: "var(--accent)", fontWeight: 700 }}>{s.lucro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="card__text" style={{ marginTop: "1rem", fontStyle: "italic" }}>
            Modelo 100% recorrente, baseado em gestão de rede e escala.
          </p>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== 10. POTENCIAL ======================== */
function PotencialResultados() {
  return (
    <div className="card card--blank" style={{ margin: "1.5rem" }}>
      <div className="card__body" style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <Animate>
          <span className="eyebrow">10. Potencial de Resultados</span>
          <div className="stat-big" style={{ margin: "1rem 0" }}>🚀 R$ 30.000,00+</div>
          <p className="card__text">
            Possibilidade real de lucros superiores a R$ 30.000,00 mensais, combinando:
          </p>
          <div className="grid-4" style={{ marginTop: "1.5rem" }}>
            {["Vendas diretas", "Rede de distribuidores", "Contratos empresariais (NR-1)", "Clube de descontos regional"].map(
              (item, i) => (
                <div className="stat-card" key={i}>
                  <span style={{ fontSize: "1.5rem", fontWeight: 800, fontFamily: "var(--font-heading)", color: "var(--accent)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p style={{ marginTop: "0.5rem", fontSize: "0.85rem" }}>{item}</p>
                </div>
              )
            )}
          </div>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== ACADEMIA ======================== */
function Academia() {
  return (
    <div className="card card--split-reverse" style={{ background: "#090E3F" }}>
      <div className="card__body">
        <Animate>
          <span className="badge">Diferencial Exclusivo</span>
          <h2 className="card__title" style={{ marginTop: "0.75rem" }}>
            Academia de Empreendedorismo Quality Life
          </h2>
          <p className="card__text">
            Enquanto outras empresas entregam apenas uma plataforma, a Quality Life entrega
            também uma <strong>estrutura permanente de formação de distribuidores</strong>.
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <p className="card__text card__text-bold" style={{ color: "var(--accent)", marginBottom: "0.25rem" }}>Formação Completa</p>
            <p className="card__text" style={{ fontSize: "0.85rem" }}>
              Nossa equipe realiza toda a formação, treinamento e capacitação dos distribuidores.
            </p>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <p className="card__text card__text-bold" style={{ color: "var(--accent)", marginBottom: "0.25rem" }}>Sua Marca</p>
            <p className="card__text" style={{ fontSize: "0.85rem" }}>
              Os distribuidores formados vendem utilizando a marca do próprio licenciado.
            </p>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <p className="card__text card__text-bold" style={{ color: "var(--accent)", marginBottom: "0.25rem" }}>Receita Recorrente</p>
            <p className="card__text" style={{ fontSize: "0.85rem" }}>
              Cada distribuidor ativo gera receita recorrente para o licenciado.
            </p>
          </div>
          <p className="card__text" style={{ marginTop: "1.25rem", fontSize: "0.85rem" }}>
            Como funciona: Você matricula novos empreendedores e a Quality Life qualifica e
            dá suporte para venderem com sua marca.
          </p>
        </Animate>
      </div>
      <div className="card__img">
        <img src="/images/academia.png" alt="" />
      </div>
    </div>
  );
}

/* ======================== 11. CONCLUSÃO ======================== */
function Conclusao() {
  return (
    <div className="card card--behind" style={{ minHeight: "auto", padding: "4rem 0" }}>
      <div className="card__bg"><img src="/images/conclusao.png" alt="" /></div>
      <div className="card__body" style={{ maxWidth: 800, textAlign: "center" }}>
        <Animate>
          <span className="eyebrow">11. Conclusão</span>
          <h2 className="card__title">Conclusão</h2>
          <p className="card__text">O Programa White Label Quality Life une:</p>
          <ul className="list list-check" style={{ marginTop: "0.75rem", textAlign: "left", display: "inline-block" }}>
            <li>Saúde</li>
            <li>Obrigatoriedade legal (NR-1)</li>
            <li>Tecnologia</li>
            <li>Recorrência</li>
            <li>Escalabilidade</li>
            <li>Alta lucratividade</li>
          </ul>
          <p className="card__text" style={{ marginTop: "1.5rem", fontSize: "1.1rem" }}>
            Você não vende telemedicina.
          </p>
          <h2 className="card__title" style={{ marginTop: "0.75rem", fontSize: "clamp(1.3rem, 3vw, 2rem)" }}>
            Você constrói e opera uma Administradora de Saúde Digital com marca própria.
          </h2>
        </Animate>
        <Animate delay={0.2}>
          <a href="#" className="btn" style={{ marginTop: "2rem" }}>
            QUERO FAZER PARTE
          </a>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== ANEXOS ======================== */
function Anexos() {
  return (
    <div className="card card--blank" style={{ margin: "1.5rem" }}>
      <div className="card__body" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <Animate>
          <span className="eyebrow">Anexos Importantes</span>
          <h2 className="card__title">Anexos</h2>
          <p className="card__text" style={{ marginBottom: "1.5rem" }}>
            Acesse os links com especificação dos produtos e a minuta do contrato
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://drive.google.com/file/d/1Rh78uIRCPkPlRpiskJtH7DBU3WbLew8e/view?usp=sharing" target="_blank" rel="noreferrer" className="btn" style={{ fontSize: "0.85rem" }}>
              ESPECIFICAÇÕES DE PRODUTOS
            </a>
            <a href="https://drive.google.com/file/d/1Rh78uIRCPkPlRpiskJtH7DBU3WbLew8e/view?usp=sharing" target="_blank" rel="noreferrer" className="btn" style={{ fontSize: "0.85rem" }}>
              MINUTA DO CONTRATO
            </a>
          </div>
        </Animate>
      </div>
    </div>
  );
}

/* ======================== FOOTER ======================== */
function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>Comunidade Vida+</strong> é um programa oficial da Quality Life Administrador
        de Benefícios — CNPJ 37.265.500/0001-65.
      </p>
      <p style={{ marginTop: "0.5rem" }}>
        As simulações apresentadas possuem caráter exclusivamente ilustrativo e não representam
        promessa de ganhos.
      </p>
    </footer>
  );
}

/* ======================== APP ======================== */
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Cover />
      <Apresentacao />
      <QuemSomos />
      <ProdutosIntro />
      <Telemedicina />
      <Telepsicologia />
      <Nutricao />
      <Funeral />
      <NR1 />
      <DiferencialNR1 />
      <ClubeBeneficios />
      <ProgramaWhiteLabel />
      <MercadosAtuacao />
      <B2CB2B />
      <Escalabilidade />
      <Margem />
      <TabelaPrecos />
      <Investimento />
      <PerspectivaLucratividade />
      <PotencialResultados />
      <Academia />
      <Conclusao />
      <Anexos />
      <Footer />
    </div>
  );
}
