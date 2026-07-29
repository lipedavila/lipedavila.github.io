import SignupForm from "./signup-form";

const journey = [
  {
    number: "01",
    title: "Diagnóstico",
    text: "Enxergue gargalos, riscos e oportunidades sem depender de intuição.",
  },
  {
    number: "02",
    title: "Decisão",
    text: "Transforme informação em prioridades claras e escolhas economicamente melhores.",
  },
  {
    number: "03",
    title: "Implantação",
    text: "Leve o plano para a rotina com ferramentas, cadência e acompanhamento.",
  },
  {
    number: "04",
    title: "Resultado",
    text: "Meça avanço, corrija desvios e fortaleça a capacidade de crescer.",
  },
];

const dimensions = [
  "Estratégia",
  "Caixa",
  "Margem",
  "Vendas",
  "Processos",
  "Pessoas",
  "Tecnologia",
  "Recorrência",
  "Governança",
  "Escala",
];

const pillars = [
  {
    marker: "D",
    title: "Diagnóstico profundo",
    text: "Um retrato executivo para localizar o que realmente limita o negócio.",
  },
  {
    marker: "M",
    title: "Método passo a passo",
    text: "Conteúdo organizado para converter entendimento em decisão gerencial.",
  },
  {
    marker: "F",
    title: "Ferramentas práticas",
    text: "Painéis, roteiros, checklists e modelos que cabem na rotina da empresa.",
  },
  {
    marker: "A",
    title: "Acompanhamento",
    text: "Cadência de execução para impedir que o plano termine em uma gaveta.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Business Masters — início">
          <img
            className="brand-logo"
            src="/aulatotal-cognitive-logo.jpg"
            alt=""
            width="1086"
            height="1448"
          />
          <span className="brand-copy">
            <small>AulaTotal Cognitive</small>
            <strong>
              Business <em>Masters</em>
            </strong>
          </span>
        </a>

        <nav aria-label="Navegação principal">
          <a href="#metodo">Método</a>
          <a href="#jornada">Jornada</a>
          <a href="#programa">Programa</a>
          <a href="#professores">Professores</a>
        </nav>

        <a className="header-cta" href="#cadastro">
          Começar agora
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" aria-hidden="true">
          <img
            src="/hero-business-masters.png"
            alt=""
            width="1672"
            height="941"
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-content">
          <div className="eyebrow">
            <span />
            Formação empresarial aplicada
          </div>
          <h1>
            Menos improviso.
            <br />
            Mais <span>controle</span>,
            <br />
            margem e direção.
          </h1>
          <p className="hero-lead">
            Diagnóstico empresarial, formação aplicada, ferramentas de gestão
            e um plano de implantação para reorganizar seu negócio e decidir
            com mais clareza.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#cadastro">
              Receber o e-book e começar
              <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-ghost" href="#jornada">
              Conhecer a jornada
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-note">
            Cadastro gratuito • Conteúdo introdutório • Sem promessa de
            resultado fácil
          </p>
        </div>

        <aside className="hero-signal" aria-label="Professores do programa">
          <span>Com os professores</span>
          <strong className="hero-professor-names">Leandro + Felipe</strong>
          <small>d&apos;Avila</small>
        </aside>
      </section>

      <section className="proof-strip" aria-label="Conteúdo do programa">
        <div>
          <strong>48</strong>
          <span>videoaulas</span>
        </div>
        <div>
          <strong>12</strong>
          <span>módulos aplicados</span>
        </div>
        <div>
          <strong>20h</strong>
          <span>certificáveis</span>
        </div>
        <div>
          <strong>82</strong>
          <span>páginas no livro-base</span>
        </div>
        <p>Veja antes. Decida melhor. Mova o negócio.</p>
      </section>

      <section className="access-section section" id="cadastro">
        <div className="access-visual">
          <div className="access-image-frame">
            <img
              src="/jornada-business-masters.png"
              alt="Leandro e Felipe d'Avila na Jornada do Sucesso Business Masters"
              width="549"
              height="476"
            />
          </div>
          <div className="access-benefits" aria-label="Materiais liberados">
            <div>
              <strong>82</strong>
              <span>páginas no e-book</span>
            </div>
            <div>
              <strong>1</strong>
              <span>aula de abertura em áudio</span>
            </div>
            <div>
              <strong>0</strong>
              <span>custo para começar</span>
            </div>
          </div>
        </div>

        <div className="access-copy">
          <div className="section-kicker section-kicker-dark">
            Seu primeiro passo
          </div>
          <h2>Receba o e-book e a aula de abertura.</h2>
          <p className="access-lead">
            Preencha seus dados uma única vez. O cadastro é processado em
            bastidor e os dois materiais são liberados aqui mesmo para ouvir ou
            baixar.
          </p>
          <SignupForm />
        </div>
      </section>

      <section className="section section-light" id="metodo">
        <div className="section-kicker">O problema não é falta de esforço</div>
        <div className="statement-grid">
          <h2>
            Uma empresa pode vender mais e ainda assim ficar{" "}
            <span>mais frágil.</span>
          </h2>
          <div>
            <p>
              Faturamento não é lucro. Lucro não é caixa. Movimento não é
              progresso. Quando tudo depende do dono, a empresa cresce sem
              ganhar capacidade.
            </p>
            <p>
              O Business Masters organiza o que precisa ser visto, decidido e
              implantado — na ordem certa.
            </p>
          </div>
        </div>

        <div className="contrast-card">
          <div className="contrast-side contrast-before">
            <small>Antes</small>
            <strong>Empresa reativa</strong>
            <ul>
              <li>Decisões urgentes e desconectadas</li>
              <li>Números que chegam tarde</li>
              <li>Processos dependentes de pessoas-chave</li>
              <li>Crescimento com pouca previsibilidade</li>
            </ul>
          </div>
          <div className="contrast-arrow" aria-hidden="true">
            →
          </div>
          <div className="contrast-side contrast-after">
            <small>Depois</small>
            <strong>Empresa gerenciável</strong>
            <ul>
              <li>Prioridades ligadas a indicadores</li>
              <li>Caixa, margem e operação visíveis</li>
              <li>Rotinas replicáveis e acompanhadas</li>
              <li>Decisões com método e contexto</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section journey-section" id="jornada">
        <div className="section-heading">
          <div>
            <div className="section-kicker section-kicker-dark">
              Jornada do Sucesso
            </div>
            <h2>Da leitura do negócio à mudança implantada.</h2>
          </div>
          <p>
            Quatro movimentos conectam conhecimento e execução. O objetivo não
            é acumular aulas: é aumentar sua capacidade de agir.
          </p>
        </div>

        <div className="journey-grid">
          {journey.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <div className="journey-line" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section diagnostic-section">
        <div className="diagnostic-copy">
          <div className="section-kicker">Comece pela verdade do negócio</div>
          <h2>Um diagnóstico em dez dimensões.</h2>
          <p>
            A empresa é observada como um sistema. Isso reduz o risco de
            resolver o sintoma certo no lugar errado — ou investir onde o
            retorno gerencial é menor.
          </p>
          <div className="dimension-list">
            {dimensions.map((dimension, index) => (
              <div key={dimension}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {dimension}
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard" aria-label="Exemplo visual de diagnóstico">
          <div className="dashboard-topline">
            <span>Diagnóstico Business Masters</span>
            <small>Exemplo de leitura</small>
          </div>
          <div className="score-block">
            <div>
              <small>Viabilidade geral</small>
              <strong>
                67<span>/100</span>
              </strong>
            </div>
            <div className="score-ring" aria-hidden="true">
              <span>67</span>
            </div>
          </div>
          <div className="bars">
            {[
              ["Caixa", "52%"],
              ["Margem", "71%"],
              ["Vendas", "63%"],
              ["Processos", "46%"],
              ["Tecnologia", "81%"],
            ].map(([label, value]) => (
              <div className="bar-row" key={label}>
                <span>{label}</span>
                <i>
                  <b style={{ width: value }} />
                </i>
                <strong>{value.replace("%", "")}</strong>
              </div>
            ))}
          </div>
          <div className="dashboard-alert">
            <span>Gargalo dominante</span>
            <strong>Processos — 46/100</strong>
            <p>Próxima decisão: padronizar o fluxo operacional crítico.</p>
          </div>
        </div>
      </section>

      <section className="section program-section" id="programa">
        <div className="section-heading program-heading">
          <div>
            <div className="section-kicker section-kicker-dark">
              Formação + implementação
            </div>
            <h2>Conhecimento que entra na rotina.</h2>
          </div>
          <p>
            O programa combina estrutura intelectual e aplicação pragmática
            para o empresário que precisa pensar e executar ao mesmo tempo.
          </p>
        </div>

        <div className="pillar-grid">
          {pillars.map((pillar) => (
            <article key={pillar.marker}>
              <span>{pillar.marker}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>

        <div className="program-roadmap">
          <div>
            <small>Bloco 01</small>
            <strong>Enxergar</strong>
            <span>Diagnóstico, números e gargalos</span>
          </div>
          <div>
            <small>Bloco 02</small>
            <strong>Escolher</strong>
            <span>Estratégia, prioridades e metas</span>
          </div>
          <div>
            <small>Bloco 03</small>
            <strong>Organizar</strong>
            <span>Processos, pessoas e tecnologia</span>
          </div>
          <div>
            <small>Bloco 04</small>
            <strong>Escalar</strong>
            <span>Governança, recorrência e valor</span>
          </div>
        </div>
      </section>

      <section className="faculty-section" id="professores">
        <div className="faculty-portrait">
          <img
            src="/jornada-business-masters.png"
            alt="Leandro e Felipe d'Avila, professores do Business Masters"
            width="549"
            height="476"
          />
        </div>
        <div className="faculty-copy">
          <div className="section-kicker section-kicker-dark">
            Experiência real, método explícito
          </div>
          <h2>Leandro e Felipe d&apos;Avila.</h2>
          <p className="faculty-lead">
            Duas perspectivas complementares para conectar pesquisa, gestão,
            execução e formação empresarial.
          </p>
          <div className="faculty-names">
            <article>
              <span>01</span>
              <h3>Leandro d&apos;Avila</h3>
              <p>Gestão aplicada, ensino executivo e implantação empresarial.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Felipe d&apos;Avila</h3>
              <p>Pesquisa, estratégia e arquitetura cognitiva do método.</p>
            </article>
          </div>
          <p className="faculty-note">
            O programa não substitui aconselhamento contábil, jurídico ou
            financeiro especializado. Resultados dependem do contexto e da
            qualidade da execução de cada empresa.
          </p>
        </div>
      </section>

      <section className="faq-section section">
        <div className="section-kicker">Perguntas frequentes</div>
        <h2>O que você precisa saber antes de começar.</h2>
        <div className="faq-list">
          <details>
            <summary>O Business Masters é apenas um curso online?</summary>
            <p>
              Não. As aulas são parte de uma jornada que combina diagnóstico,
              ferramentas e implantação. O valor está na conexão entre
              entendimento e mudança prática.
            </p>
          </details>
          <details>
            <summary>O programa serve para empresas pequenas?</summary>
            <p>
              Sim. A proposta foi desenhada para pequenos e médios negócios,
              especialmente quando o proprietário ainda concentra decisões e
              precisa criar mais organização e previsibilidade.
            </p>
          </details>
          <details>
            <summary>Preciso ter formação em administração?</summary>
            <p>
              Não. Os conceitos são apresentados em linguagem executiva e
              conectados a situações reais de gestão.
            </p>
          </details>
          <details>
            <summary>O cadastro inicial é gratuito?</summary>
            <p>
              Sim. O primeiro passo dá acesso ao material introdutório e permite
              registrar o principal desafio atual do seu negócio.
            </p>
          </details>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-grid" aria-hidden="true" />
        <div>
          <span>Turma fundadora</span>
          <h2>O próximo nível começa com uma leitura honesta do negócio.</h2>
          <p>
            Cadastre-se para receber o e-book e a aula de abertura da Jornada
            do Sucesso e dar o primeiro passo para organizar suas decisões.
          </p>
        </div>
        <a className="button button-primary final-button" href="#cadastro">
          Quero começar agora
          <span aria-hidden="true">↑</span>
        </a>
      </section>

      <footer>
        <div className="footer-brand">
          <img
            src="/aulatotal-cognitive-logo.jpg"
            alt="AulaTotal Cognitive"
            width="1086"
            height="1448"
          />
          <div>
            <strong>Business Masters</strong>
            <span>Formação empresarial aplicada</span>
          </div>
        </div>
        <p>
          © 2026 AulaTotal Cognitive. Conteúdo educacional. Não há garantia de
          resultados financeiros.
        </p>
        <div className="footer-links">
          <a href="#inicio">Início</a>
          <a href="#programa">Programa</a>
          <a href="#cadastro">Cadastro</a>
        </div>
      </footer>
    </main>
  );
}
