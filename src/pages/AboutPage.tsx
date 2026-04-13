export default function AboutPage() {
  return (
    <>
      {/* Trajetória Acadêmica */}
      <section className="section">
        <h2>Trajetória Acadêmica</h2>
        <p>
          No primeiro período da graduação, desenvolvi projetos relevantes que marcaram o início da minha formação na área de tecnologia. Na disciplina de Concepção de Artefatos Digitais, participei da criação do Alerta Campus, um aplicativo voltado para a segurança da comunidade acadêmica da UFPE, com foco em comunicação rápida e eficiente com o setor de segurança.
        </p>
        <p>
          Já na disciplina de Introdução à Programação, atuei no desenvolvimento do jogo 2D "O Pesadelo de Jack", utilizando Python e Pygame, aplicando conceitos de lógica de programação e programação orientada a objetos. O projeto se destacou na turma, conquistando o 1º lugar na disciplina.
        </p>
      </section>

      {/* Interesses em Tecnologia */}
      <section className="section">
        <h2>Interesses em Tecnologia</h2>
        <div className="interest-card">
          <p>
            Tenho interesse em desenvolvimento de sistemas, especialmente na criação de aplicações que unam usabilidade, impacto social e boas práticas de desenvolvimento. Busco constantemente aprender novas tecnologias e aprimorar minhas habilidades técnicas.
          </p>
        </div>
      </section>

      {/* Habilidades Técnicas */}
      <section className="section">
        <h2>Habilidades Técnicas</h2>
        <div className="skills-container">
          <div className="skill-category">
            <h3>Linguagens de Programação</h3>
            <ul className="skills-list">
              <li>Python</li>
              <li>JavaScript</li>
              <li>TypeScript</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Web Development</h3>
            <ul className="skills-list">
              <li>React</li>
              <li>HTML & CSS</li>
              <li>Desenvolvimento Front-end</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Ferramentas e Tecnologias</h3>
            <ul className="skills-list">
              <li>Git e GitHub</li>
              <li>Pygame</li>
              <li>Vite</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Objetivos Profissionais */}
      <section className="section">
        <h2>Objetivos Profissionais</h2>
        <div className="objectives-card">
          <p>
            Meu objetivo é atuar na área de tecnologia, contribuindo para o desenvolvimento de soluções eficientes e inovadoras, enquanto continuo evoluindo tecnicamente e adquirindo novas experiências profissionais na área.
          </p>
          <p style={{ marginTop: '15px' }}>
            Busco oportunidades que me permitam trabalhar com equipes criativas e inovadoras, ampliando meus conhecimentos e aplicando as melhores práticas de desenvolvimento de software.
          </p>
        </div>
      </section>

      {/* Idiomas */}
      <section className="section">
        <h2>Idiomas</h2>
        <ul className="languages-list">
          <li>
            <strong>Português</strong>
            <span className="proficiency">Nativo</span>
          </li>
          <li>
            <strong>Inglês</strong>
            <span className="proficiency">Básico</span>
          </li>
        </ul>
      </section>
    </>
  )
}
