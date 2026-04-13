export default function HomePage() {
  return (
    <>
      {/* Foto de Perfil e Apresentação */}
      <section className="section profile-section">
        <div className="profile-container">
          <img 
            src="./foto_byanca.jpeg" 
            alt="Foto de perfil de Byanca Souza"
            className="profile-photo"
          />
          <div className="profile-text">
            <h2>Apresentação</h2>
            <p>
              Sou Byanca Souza, estudante de graduação na Universidade Federal, com interesse na área de tecnologia e desenvolvimento de software. Atualmente, busco consolidar meus conhecimentos em programação e aprimorar minhas habilidades práticas por meio de projetos acadêmicos e experiências profissionais.
            </p>
          </div>
        </div>
      </section>

      {/* Curso e Disciplina */}
      <section className="section">
        <h2>Formação Acadêmica</h2>
        <div className="info-card">
          <p><strong>Curso:</strong> Sistemas de Informação</p>
          <p><strong>Instituição:</strong> Universidade Federal de Pernambuco (UFPE)</p>
          <p><strong>Centro:</strong> Centro de Informática (CIn)</p>
        </div>
      </section>

      {/* Interesses */}
      <section className="section">
        <h2>Áreas de Interesse</h2>
        <ul className="interests-list">
          <li>Desenvolvimento de Software</li>
          <li>Programação e Algoritmos</li>
          <li>Desenvolvimento Web e Mobile</li>
          <li>Engenharia de Software</li>
        </ul>
      </section>

      {/* Contato */}
      <section className="section">
        <h2>Formas de Contato</h2>
        <div className="contact-list">
          <div className="contact-item">
            <strong>Email:</strong>
            <a href="mailto:bhcs@cin.ufpe.br"> bhcs@cin.ufpe.br</a>
          </div>
          <div className="contact-item">
            <strong>WhatsApp/Telefone:</strong>
            <a href="tel:+5581971063838"> +55 81 97106-3838</a>
          </div>
          <div className="contact-item">
            <strong>LinkedIn:</strong>
            <a href="https://www.linkedin.com/in/byancasouzas/" target="_blank" rel="noopener noreferrer">
              Byanca Souza
            </a>
          </div>
          <div className="contact-item">
            <strong>GitHub:</strong>
            <a href="https://github.com/byancasouzacs" target="_blank" rel="noopener noreferrer">
              byancasouzacs
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
