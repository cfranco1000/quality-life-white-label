import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./App.css";

function AnimateOnScroll({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <img src="/images/logo-quality-life.png" alt="Quality Life" className="navbar-logo" />
      <span className="navbar-brand">WHITE LABEL</span>
    </nav>
  );
}

function Hero() {
  return (
    <section className="section hero">
      <div className="section-bg">
        <img src="/images/hero-bg.png" alt="" />
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ textAlign: "center", position: "relative", zIndex: 1 }}
      >
        <img src="/images/logo-quality-life.png" alt="Quality Life" className="hero-logo" />
        <h1>PROGRAMA WHITE LABEL QUALITY LIFE</h1>
        <p className="hero-subtitle">
          Sua Administradora de Telemedicina com Marca Propria
        </p>
      </motion.div>
    </section>
  );
}

function SecaoApresentacao() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/luna-1.jpg" alt="" />
      </div>
      <div className="section-content">
        <AnimateOnScroll>
          <span className="section-eyebrow">Apresentacao</span>
          <h2 className="section-title">O que e o Programa White Label?</h2>
          <p className="section-text">
            O Programa de Licenciamento White Label Quality Life foi desenvolvido para{" "}
            <strong>empreendedores, empresas e organizacoes</strong> que desejam atuar no
            mercado da saude digital com marca propria, utilizando uma estrutura completa,
            validada e altamente escalavel.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.15}>
          <div className="highlight-box" style={{ marginTop: "2rem" }}>
            <p className="section-text">
              Com um <strong>unico investimento</strong>, o licenciado passa a operar como sua
              propria <strong>Administradora de Saude Digital</strong>.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

function SecaoQuemSomos() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/luna-2.jpg" alt="" />
      </div>
      <div className="section-content">
        <AnimateOnScroll>
          <span className="section-eyebrow">Quem Somos</span>
          <h2 className="section-title">A Quality Life</h2>
          <p className="section-text">
            A Quality Life e uma das principais administradoras de telemedicina do mercado,
            atuando com tecnologia consolidada, corpo clinico qualificado e solucoes completas
            em saude digital.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.1}>
          <p className="section-text" style={{ marginTop: "1.5rem" }}>
            O Licenciado White Label Quality Life podera comercializar, com marca propria, um{" "}
            <strong>portfolio completo de solucoes em saude e beneficios</strong>:
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

function SecaoProdutos() {
  const produtos = [
    {
      titulo: "Telemedicina",
      desc: "Pronto atendimento 24 horas, 7 dias por semana. Especialidades: Clinica Geral, Cardiologia, Dermatologia, Neurologia e mais.",
      imagem: "/images/telemedicina-bg.png",
      icone: "🩺",
    },
    {
      titulo: "Telepsicologia",
      desc: "Atendimento psicologico online com profissionais qualificados. Saude mental acessivel de qualquer lugar do Brasil.",
      imagem: "/images/telepsicologia-bg.png",
      icone: "🧠",
    },
    {
      titulo: "Programa Nutricional",
      desc: "Orientacao alimentar personalizada, controle de peso, prevencao de doencas cronicas e educacao alimentar familiar.",
      imagem: "/images/nutricao-bg.png",
      icone: "🥗",
    },
    {
      titulo: "Assistencia Funeral",
      desc: "R$ 5.000,00 por beneficiario em casos de morte natural ou acidental. Idade maxima de entrada 64 anos.",
      imagem: "/images/funeral-bg.png",
      icone: "🤝",
    },
  ];

  return (
    <section className="section">
      <div className="section-content">
        <AnimateOnScroll>
          <span className="section-eyebrow">Produtos e Solucoes</span>
          <h2 className="section-title">Nossos Produtos</h2>
        </AnimateOnScroll>
        <div className="card-grid card-grid-2">
          {produtos.map((p, i) => (
            <AnimateOnScroll key={p.titulo} delay={i * 0.1}>
              <div className="card product-card" style={{ minHeight: 280 }}>
                <div className="product-card-bg">
                  <img src={p.imagem} alt="" />
                </div>
                <div className="product-card-content">
                  <span style={{ fontSize: "2rem" }}>{p.icone}</span>
                  <h3 style={{ marginTop: "0.75rem" }}>{p.titulo}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecaoNR1() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/nr1-bg.png" alt="" />
      </div>
      <div className="section-content">
        <div className="split">
          <AnimateOnScroll>
            <div>
              <span className="badge">Obrigatorio a partir de Maio</span>
              <h2 className="section-title" style={{ marginTop: "1rem" }}>
                Programa de Saude Integral - NR-1
              </h2>
              <p className="section-text">
                Produto obrigatorio para empresas. Atende integralmente as exigencias tecnicas
                da Norma Regulamentadora NR-1.
              </p>
              <ul className="bullet-list" style={{ marginTop: "1rem" }}>
                <li>Prevencao de riscos psicossociais</li>
                <li>Saude emocional do colaborador</li>
                <li>Promocao de bem-estar no ambiente corporativo</li>
              </ul>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <div className="card" style={{ background: "rgba(238, 174, 246, 0.08)" }}>
              <h3 style={{ color: "var(--accent)", marginBottom: "1rem" }}>Integra:</h3>
              <ul className="bullet-list">
                <li>Telemedicina</li>
                <li>Telepsicologia</li>
                <li>Nutricionista online</li>
                <li>Acompanhamento de saude integral</li>
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

function SecaoClubeBeneficios() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/clube-bg.png" alt="" />
      </div>
      <div className="section-content">
        <div className="split">
          <AnimateOnScroll>
            <div>
              <span className="section-eyebrow">Clube de Beneficios</span>
              <h2 className="section-title">Clube Integrado com Cashback</h2>
              <ul className="bullet-list">
                <li>Descontos em medicamentos</li>
                <li>Descontos em exames laboratoriais</li>
                <li>Descontos em consultas presenciais</li>
                <li>Descontos em academias e atividades fisicas</li>
                <li>Descontos em produtos e servicos diversos</li>
              </ul>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <div className="highlight-box" style={{ textAlign: "center" }}>
              <h3 style={{ color: "var(--accent)" }}>Diferencial Estrategico</h3>
              <p className="section-text" style={{ margin: "1rem auto" }}>
                Produto de obrigatoriedade legal, alta demanda, contratos recorrentes e grande
                potencial no mercado B2B.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

function SecaoWhiteLabel() {
  const items = [
    "Plataforma completa de telemedicina com sistema de distribuidores",
    "Sistema 100% White Label (marca propria)",
    "Painel administrativo e gestao comercial e financeira",
    "Estrutura medica, tecnologica e regulatoria",
    "Suporte estrategico e operacional continuo",
  ];

  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/white-label-bg.png" alt="" />
      </div>
      <div className="section-content">
        <AnimateOnScroll>
          <span className="section-eyebrow">O Programa</span>
          <h2 className="section-title">O Programa White Label Quality Life</h2>
          <p className="section-text">Ao aderir ao programa, o licenciado recebe:</p>
        </AnimateOnScroll>
        <div className="card-grid card-grid-2" style={{ marginTop: "2rem" }}>
          {items.map((item, i) => (
            <AnimateOnScroll key={i} delay={i * 0.08}>
              <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span style={{ color: "var(--accent)", fontSize: "1.5rem", fontWeight: 800 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
        <AnimateOnScroll delay={0.5}>
          <div className="highlight-box" style={{ marginTop: "2rem", textAlign: "center" }}>
            <p className="section-text" style={{ margin: "0 auto" }}>
              <strong>Sem custo de hospedagem</strong> / <strong>Sem custo de dominio</strong> /{" "}
              <strong>Sem faturamento minimo</strong>
            </p>
            <p className="section-text" style={{ marginTop: "1rem", margin: "1rem auto 0" }}>
              O licenciado foca em gestao, vendas e expansao, enquanto a Quality Life cuida de
              toda a operacao tecnica.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

function SecaoMercados() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/mercados-bg.png" alt="" />
      </div>
      <div className="section-content">
        <div className="split">
          <AnimateOnScroll>
            <div>
              <span className="section-eyebrow">Mercados de Atuacao</span>
              <h2 className="section-title">Modelo de Operacao</h2>
              <p className="section-text">
                O Licenciado White Label Quality Life tem baixo custo operacional, sem
                estruturas fisicas complexas e sem altos custos fixos.
              </p>
              <p className="section-text" style={{ marginTop: "1rem" }}>
                Seu foco estrategico esta em:
              </p>
              <ul className="bullet-list" style={{ marginTop: "1rem" }}>
                <li>Gestao de pessoas</li>
                <li>Gestao da rede de distribuidores</li>
                <li>Escalabilidade total do negocio</li>
                <li>Consolidacao da marca no mercado regional</li>
              </ul>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <div className="card-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div className="card pulse-card">
                <h3 style={{ color: "var(--accent)", marginBottom: "1rem" }}>
                  Pessoa Fisica (B2C) e Juridica (B2B)
                </h3>
                <ul className="bullet-list">
                  <li>Diretamente com operacao propria</li>
                  <li>Indiretamente por meio de rede de distribuidores</li>
                </ul>
                <p className="section-text" style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
                  Modelo preparado para escala, recorrencia e crescimento sustentavel.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

function SecaoEscalabilidade() {
  const items = [
    "Crescimento regional, estadual e nacional",
    "Expansao sem aumento proporcional de custos",
    "Receita recorrente mensal",
    "Gestao baseada em pessoas e performance",
  ];

  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/escalabilidade-bg.png" alt="" />
      </div>
      <div className="section-content">
        <AnimateOnScroll>
          <span className="section-eyebrow">Escalabilidade</span>
          <h2 className="section-title">Escalabilidade do Modelo</h2>
        </AnimateOnScroll>
        <div className="card-grid card-grid-2">
          {items.map((item, i) => (
            <AnimateOnScroll key={i} delay={i * 0.1}>
              <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
                <span
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    fontFamily: "var(--font-heading)",
                    color: "var(--accent)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{ marginTop: "0.75rem", fontSize: "1rem" }}>{item}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
        <AnimateOnScroll delay={0.5}>
          <div className="quote" style={{ marginTop: "2rem" }}>
            "O maior ativo desse negocio nao e o produto. O maior ativo e a rede que voce
            construi."
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

function SecaoMargem() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/margem-bg.png" alt="" />
      </div>
      <div className="section-content">
        <div className="split">
          <AnimateOnScroll>
            <div>
              <span className="section-eyebrow">Margem de Lucratividade</span>
              <h2 className="section-title">Ate 66% de Margem</h2>
              <div className="stats-grid" style={{ gridTemplateColumns: "1fr" }}>
                <div className="card stat-card pulse-card">
                  <div className="stat-value">66%</div>
                  <div className="stat-label">Margem de lucro</div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <div className="card">
              <h3 style={{ color: "var(--accent)", marginBottom: "1rem" }}>Por que tao alta?</h3>
              <ul className="bullet-list">
                <li>Estrutura operacional enxuta</li>
                <li>Sem custos com equipe medica</li>
                <li>Sem investimento em tecnologia</li>
                <li>Alta rentabilidade por contrato</li>
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

function SecaoInvestimento() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/investimento-bg.png" alt="" />
      </div>
      <div className="section-content" style={{ textAlign: "center" }}>
        <AnimateOnScroll>
          <span className="section-eyebrow">Investimento</span>
          <h2 className="section-title">Invista no Programa White Label</h2>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.1}>
          <div className="highlight-box" style={{ maxWidth: 600, margin: "2rem auto" }}>
            <p className="price-detail">Investimento unico</p>
            <div className="price">R$ 1.390,00</div>
            <p className="price-detail">
              A vista ou <strong>3x R$ 500,00</strong> no cartao de credito
            </p>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.2}>
          <div className="card-grid card-grid-3" style={{ maxWidth: 700, margin: "2rem auto 0" }}>
            <div className="card" style={{ textAlign: "center" }}>
              <p style={{ color: "var(--accent)", fontWeight: 700 }}>Sem royalties</p>
            </div>
            <div className="card" style={{ textAlign: "center" }}>
              <p style={{ color: "var(--accent)", fontWeight: 700 }}>Sem taxa de franquia</p>
            </div>
            <div className="card" style={{ textAlign: "center" }}>
              <p style={{ color: "var(--accent)", fontWeight: 700 }}>Sem faturamento minimo</p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

function SecaoPerspectiva() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/lucratividade-bg.png" alt="" />
      </div>
      <div className="section-content">
        <AnimateOnScroll>
          <span className="section-eyebrow">Perspectiva de Lucratividade</span>
          <h2 className="section-title">Simulacao de Receita</h2>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.1}>
          <div className="card" style={{ overflow: "hidden" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Valor</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Valor de compra</td>
                  <td style={{ color: "var(--accent)" }}>R$ 19,90</td>
                </tr>
                <tr>
                  <td>Valor de venda</td>
                  <td style={{ color: "var(--accent)" }}>R$ 59,90</td>
                </tr>
                <tr>
                  <td>Comissao distribuidores (20%)</td>
                  <td>R$ 11,98</td>
                </tr>
                <tr>
                  <td>
                    <strong>Lucro liquido por venda</strong>
                  </td>
                  <td style={{ color: "var(--accent)", fontWeight: 700 }}>
                    <strong>R$ 28,02</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.2}>
          <div className="quote" style={{ marginTop: "2rem" }}>
            Simulacao com <strong>30 distribuidores</strong>. Modelo 100% recorrente, baseado em
            gestao de rede e escala.
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

function SecaoPotencial() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/lucratividade-bg.png" alt="" />
      </div>
      <div className="section-content" style={{ textAlign: "center" }}>
        <AnimateOnScroll>
          <span className="section-eyebrow">Potencial de Resultados</span>
          <div className="stat-value" style={{ fontSize: "clamp(3rem, 8vw, 5rem)", margin: "1rem 0" }}>
            R$ 30.000,00+
          </div>
          <p className="section-text" style={{ margin: "0 auto 2rem" }}>
            Possibilidade real de lucros superiores a R$ 30.000,00 mensais, combinando:
          </p>
        </AnimateOnScroll>
        <div className="card-grid card-grid-4">
          {["Vendas diretas", "Rede de distribuidores", "Contratos B2B (NR-1)", "Clube de descontos"].map(
            (item, i) => (
              <AnimateOnScroll key={i} delay={i * 0.1}>
                <div className="card" style={{ textAlign: "center" }}>
                  <span
                    style={{
                      fontSize: "1.8rem",
                      fontWeight: 800,
                      fontFamily: "var(--font-heading)",
                      color: "var(--accent)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p style={{ marginTop: "0.75rem" }}>{item}</p>
                </div>
              </AnimateOnScroll>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function SecaoConclusao() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/conclusao-bg.png" alt="" />
      </div>
      <div className="section-content" style={{ textAlign: "center" }}>
        <AnimateOnScroll>
          <span className="section-eyebrow">Conclusao</span>
          <h2 className="section-title">Por que a Quality Life?</h2>
          <p className="section-text" style={{ margin: "0 auto 2rem" }}>
            O Programa White Label Quality Life une: <strong>Saude</strong>,{" "}
            <strong>Obrigatoriedade legal (NR-1)</strong>, <strong>Tecnologia</strong>,{" "}
            <strong>Recorrencia</strong>, <strong>Escalabilidade</strong>,{" "}
            <strong>Alta lucratividade</strong>
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.15}>
          <div className="highlight-box" style={{ maxWidth: 700, margin: "0 auto" }}>
            <p className="section-text" style={{ margin: "0 auto", textAlign: "center" }}>
              Voce nao vende telemedicina.
            </p>
            <h2
              style={{
                marginTop: "1rem",
                fontSize: "clamp(1.3rem, 3vw, 2rem)",
                textAlign: "center",
              }}
            >
              Voce constrói e opera uma Administradora de Saude Digital com marca propria.
            </h2>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.3}>
          <a href="#" className="cta-btn" style={{ marginTop: "2rem" }}>
            QUERO FAZER PARTE
          </a>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

function SecaoAcademia() {
  return (
    <section className="section">
      <div className="section-bg">
        <img src="/images/academia-bg.png" alt="" />
      </div>
      <div className="section-content">
        <div className="split">
          <AnimateOnScroll>
            <div>
              <span className="badge">Diferencial Exclusivo</span>
              <h2 className="section-title" style={{ marginTop: "1rem" }}>
                Academia de Empreendedorismo Quality Life
              </h2>
              <p className="section-text">
                Enquanto outras empresas entregam apenas uma plataforma, a Quality Life entrega
                tambem uma estrutura permanente de formacao de distribuidores.
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <div className="card-grid" style={{ gridTemplateColumns: "1fr", gap: "1rem" }}>
              <div className="card">
                <h3 style={{ color: "var(--accent)", fontSize: "1rem" }}>Formacao Completa</h3>
                <p style={{ fontSize: "0.9rem" }}>
                  Nossa equipe realiza toda a formacao, treinamento e capacitacao dos
                  distribuidores.
                </p>
              </div>
              <div className="card">
                <h3 style={{ color: "var(--accent)", fontSize: "1rem" }}>Sua Marca</h3>
                <p style={{ fontSize: "0.9rem" }}>
                  Os distribuidores formados vendem utilizando a marca do proprio licenciado.
                </p>
              </div>
              <div className="card">
                <h3 style={{ color: "var(--accent)", fontSize: "1rem" }}>Receita Recorrente</h3>
                <p style={{ fontSize: "0.9rem" }}>
                  Cada distribuidor ativo gera receita recorrente para o licenciado.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>Comunidade Vida+</strong> e um programa oficial da Quality Life Administrador
        de Beneficios — CNPJ 37.265.500/0001-65.
      </p>
      <p style={{ marginTop: "0.5rem" }}>
        As simulacoes apresentadas possuem carater exclusivamente ilustrativo e nao representam
        promessa de ganhos.
      </p>
    </footer>
  );
}

function App() {
  useEffect(() => {
    document.title = "PROGRAMA WHITE LABEL QUALITY LIFE";
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <SecaoApresentacao />
      <SecaoQuemSomos />
      <SecaoProdutos />
      <SecaoNR1 />
      <SecaoClubeBeneficios />
      <SecaoWhiteLabel />
      <SecaoMercados />
      <SecaoEscalabilidade />
      <SecaoMargem />
      <SecaoInvestimento />
      <SecaoPerspectiva />
      <SecaoPotencial />
      <SecaoConclusao />
      <SecaoAcademia />
      <Footer />
    </div>
  );
}

export default App;
