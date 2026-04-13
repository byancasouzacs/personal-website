export default function PortfolioPage() {
  return (
    <>
      {/* Introdução */}
      <section className="section">
        <h2>Portfólio de Projetos</h2>
        <p>
          Aqui estão apresentados os principais projetos desenvolvidos nas disciplinas de Concepção de Artefatos Digitais (CAD) e Introdução a Programação (IP), que marcaram minha formação técnica e colaborativa.
        </p>
      </section>

      {/* Projetos */}
      <section className="section">
        <div className="projects-grid">
          
          {/* Projeto 1: Alerta Campus */}
          <article className="project-card">
            <div className="project-header">
              <h3>Alerta Campus</h3>
              <span className="discipline-badge cad">CAD</span>
            </div>

            <div className="project-image">
              <img 
                src="./foto_cad.jpeg" 
                alt="Protótipo do Alerta Campus"
                className="project-photo"
              />
            </div>

            <div className="project-content">
              <h4>Objetivo</h4>
              <p>
                Aumentar a segurança da comunidade acadêmica da UFPE, especialmente no período noturno, através de um aplicativo que permite comunicação direta entre usuários e o Departamento de Segurança Institucional (DSI).
              </p>

              <h4>Solução Proposta</h4>
              <p>
                Um aplicativo que permite aos estudantes receber alertas de segurança, registrar ocorrências e enviar chamados de emergência em tempo real. A integração com mapas auxilia na identificação de áreas de risco, possibilitando respostas mais rápidas do setor de segurança.
              </p>

              <h4>Tecnologias Utilizadas</h4>
              <ul className="tech-list">
                <li>React</li>
                <li>TypeScript</li>
                <li>Vite</li>
                <li>Tailwind CSS</li>
                <li>shadcn/ui</li>
                <li>OpenStreetMap + Leaflet</li>
              </ul>

              <h4>Aprendizados</h4>
              <p>
                O desenvolvimento proporcionou aprendizados tanto técnicos quanto colaborativos: uso de tecnologias modernas (React, TypeScript e Git), integração com APIs, compreensão do processo de desenvolvimento de software, trabalho em equipe, organização e foco na experiência do usuário.
              </p>

              <h4>Links</h4>
              <div className="project-links">
                <a href="https://github.com/anaclarays/alerta-campus" target="_blank" rel="noopener noreferrer" className="link-btn">
                  📦 Repositório GitHub
                </a>
              </div>
            </div>
          </article>

          {/* Projeto 2: O Pesadelo de Jack */}
          <article className="project-card">
            <div className="project-header">
              <h3>O Pesadelo de Jack</h3>
              <span className="discipline-badge ip">IP</span>
            </div>

            <div className="project-gallery">
              <img 
                src="./foto_ip1.jpeg" 
                alt="Protótipo do O Pesadelo de Jack - Parte 1"
                className="project-photo"
              />
              <img 
                src="./foto_ip2.jpeg" 
                alt="Protótipo do O Pesadelo de Jack - Parte 2"
                className="project-photo"
              />
            </div>

            <div className="project-content">
              <h4>Objetivo</h4>
              <p>
                Desenvolver um jogo 2D inspirado no filme "O Estranho Mundo de Jack" (Tim Burton), aplicando conceitos de programação orientada a objetos, lógica de programação e algoritmos no desenvolvimento de um projeto prático.
              </p>

              <h4>Descrição</h4>
              <p>
                Um jogo 2D onde o personagem Jack Skellington, o Rei das Abóboras, descobre a Cidade do Natal. O jogador é desafiado a encontrar o caminho correto até o Natal, enfrentando diferentes rotas e tomando decisões estratégicas. O ambiente visual preserva a identidade estética do filme, mesclando elementos sombrios do Halloween com aspectos do Natal.
              </p>

              <h4>Tecnologias Utilizadas</h4>
              <ul className="tech-list">
                <li>Python</li>
                <li>Pygame</li>
                <li>Programação Orientada a Objetos</li>
                <li>Visual Studio Code</li>
                <li>GitHub</li>
              </ul>

              <h4>Aprendizados</h4>
              <p>
                O projeto permitiu colocar em prática conceitos aprendidos em sala de aula em um projeto de maior escala. Destaca-se a importância de documentação prévia, distribuição adequada de tarefas, comunicação eficiente, aplicação prática de POO, colaboração em equipe e gerenciamento de prazos. O projeto conquistou o 1º lugar na disciplina.
              </p>

              <h4>Conquistas</h4>
              <div className="achievement">
                🏆 1º lugar na disciplina de Introdução à Programação
              </div>

              <h4>Links</h4>
              <div className="project-links">
                <a href="https://github.com/jaikarla/O-pesadelo-de-Jack" target="_blank" rel="noopener noreferrer" className="link-btn">
                  📦 Repositório GitHub
                </a>
              </div>
            </div>
          </article>

        </div>
      </section>
    </>
  )
}
