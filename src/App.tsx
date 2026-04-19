import React, { useEffect, useRef, useState } from 'react';
import './App.css';
// Importando ícones oficiais
import { FaInstagram, FaTiktok, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

interface NavItem {
  id: string;
  label: string;
}

interface Founder {
  name: string;
  role: string;
  kanji: string;
  bio: string;
  image: string;
}

interface AulaItem {
  icon: string;
  iconClass: string;
  title: string;
  desc: string;
  features: string[];
  badge?: string;
  badgeClass?: string;
}

interface Testimonial {
  text: string;
  name: string;
}

interface ContactItem {
  icon: React.ReactNode;
  title: string;
  value: string;
  isEmail?: boolean;
  isWhatsApp?: boolean;
}

interface FooterColumn {
  title: string;
  links: { label: string; type: 'nav' | 'social' | 'contact'; action?: string }[];
}

interface NavbarProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

interface HeroProps {
  scrollToSection: (id: string) => void;
}

const openWhatsApp = (message: string = 'Olá! Gostaria de mais informações sobre as aulas de japonês.') => {
  const phoneNumber = '558592283141'; 
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
};

const useScrollAnimation = () => {
  useEffect(() => {
    const triggerAnimations = () => {
      const elements = document.querySelectorAll('.animate-on-scroll');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      elements.forEach((el) => observer.observe(el));
      return observer;
    };

    const observer = triggerAnimations();
    return () => observer.disconnect();
  }, []);
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useScrollAnimation();

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    sections.forEach((section) => observerRef.current?.observe(section));
    return () => observerRef.current?.disconnect();
  }, []);

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="app">
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />
      <Hero scrollToSection={scrollToSection} />
      <QuadroDocentes />
      <AulasParticulares />
      <Depoimentos />
      <Contato />
      <Footer scrollToSection={scrollToSection} />
      <WhatsAppFloat />
    </div>
  );
};

const Navbar: React.FC<NavbarProps> = ({ activeSection, scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { id: 'Equipe', label: 'Equipe' },
    { id: 'aulas-particulares', label: 'Aulas Particulares' },
    { id: 'depoimentos', label: 'Depoimentos' },
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a
          href="#"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
        >
          <img src="/logo.png" alt="Kaizen Gakkō Logo" className="nav-logo-img" style={{ height: '50px', width: 'auto' }} />
          <span className="nav-logo-text">KAIZEN GAKKŌ</span>
        </a>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            className="nav-cta"
            onClick={() => {
              openWhatsApp('Olá! Vi o site da Kaizen Gakkō e tenho interesse em agendar uma aula experimental. Podemos conversar?');
              setMenuOpen(false);
            }}
          >
            AGENDE SUA AULA
          </button>
        </div>
        <button
          className={`mobile-menu-btn ${menuOpen ? 'open' : ''}`}
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-pattern"></div>
      <div className="hero-kanji-bg">改善学校</div>
      <div className="hero-content">
        <div className="hero-badge animate-fade-up">
          <span className="hero-badge-dot"></span>
          <span>Escola de Língua Japonesa</span>
        </div>
        
        <div className="hero-logo-wrapper animate-fade-up delay-0">
          <img 
            src="/logo.png" 
            alt="Kaizen Gakkō Logo" 
            className="hero-logo-img" 
            style={{ 
              filter: 'none', 
              height: '180px',
              width: 'auto',
              maxWidth: '100%'
            }} 
          />
        </div>
        <p className="hero-subtitle animate-fade-up delay-2">
          Aprenda japonês com quem viveu a cultura. Metodologia imersiva, aulas personalizadas e um caminho claro do zero à fluência.
        </p>
        <div className="hero-ctas animate-fade-up delay-3">
          <button className="btn-primary" onClick={() => openWhatsApp('Olá! Vi o site e gostaria de começar minhas aulas de japonês. Me ajuda?')}>
            Comece Agora →
          </button>
          <button className="btn-secondary" onClick={() => scrollToSection('aulas-particulares')}>
            Conhecer as Aulas
          </button>
        </div>
        
        <div className="hero-stats animate-fade-up delay-4">
          <div className="hero-stat-item">
            <div className="hero-stat-number">500+</div>
            <div className="hero-stat-label">Alunos formados</div>
          </div>
          <div className="hero-stat-item">
            <div className="hero-stat-number">+10 anos</div>
            <div className="hero-stat-label">De experiência</div>
          </div>
        </div>
      </div>
      <div className="hero-visual animate-fade-up delay-2">
        <div className="hero-img-main">
          <img 
            src="/hero-guilherme.jpg" 
            alt="Guilherme no Japão" 
            className="hero-img-main-img"
            loading="lazy"
          />
        </div>
        <div className="hero-img-secondary">
          <img 
            src="/hero-manu.jpg" 
            alt="Manu no Japão" 
            className="hero-img-secondary-img"
            loading="lazy"
          />
        </div>
        <div className="hero-float-card top">
          <div className="float-card-emoji">🇯🇵</div>
          <div className="float-card-text">Vivência real no Japão</div>
          <div className="float-card-sub">Tóquio, Osaka, Kyoto</div>
        </div>
        <div className="hero-float-card bottom">
          <div className="float-card-emoji">🎓</div>
          <div className="float-card-text">Desde 2022</div>
          <div className="float-card-sub">Certificação JLPT</div>
        </div>
      </div>
    </section>
  );
};

const QuadroDocentes: React.FC = () => {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkTouchDevice = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
      setIsMobile(window.innerWidth <= 768);
    };
    checkTouchDevice();
    
    // Add resize listener to handle orientation changes
    window.addEventListener('resize', checkTouchDevice);
    return () => window.removeEventListener('resize', checkTouchDevice);
  }, []);

  const handleCardClick = (index: number) => {
    if (isTouchDevice) {
      if (flippedIndex === index) {
        setFlippedIndex(null);
      } else {
        setFlippedIndex(index);
        // Small delay to ensure CSS transition works properly on mobile
        if (isMobile) {
          setTimeout(() => {
            // Force reflow on mobile to ensure proper rendering
            const card = document.querySelector(`.founder-card[data-index="${index}"]`);
            if (card) {
              card.classList.add('flipped-temp');
              setTimeout(() => card.classList.remove('flipped-temp'), 50);
            }
          }, 10);
        }
      }
    }
  };

  const founders: Founder[] = [
    {
      name: 'Manu Pinheiro',
      role: 'Co-fundadora & Sensei',
      kanji: '先',
      bio: 'Especialista em ensino de japonês para iniciantes e intermediários. Viveu 3 anos no Japão e traz sua experiência cultural para as aulas.',
      image: '/founder-manu.jpeg',
    },
    {
      name: 'Guilherme Monte',
      role: 'Co-fundador & Sensei',
      kanji: '生',
      bio: 'Com vivência no Japão e certificação em ensino de línguas, ajuda alunos a alcançarem fluência de forma natural e eficiente.',
      image: '/founder-guilherme.jpeg',
    },
    {
      name: 'Rafael Sensei',
      role: 'Sensei',
      kanji: '師',
      bio: 'Especialista em preparação para o JLPT e conversação avançada. Conhecimento profundo da cultura e etiqueta japonesa.',
      image: '/founder-rafael.jpeg',
    },
    {
      name: 'Sabrina Sensei',
      role: 'Sensei',
      kanji: '教',
      bio: 'Apaixonada por ensinar japonês para jovens e adultos. Metodologia leve e divertida para aprendizado eficaz.',
      image: '/founder-sabrina.jpeg',
    },
  ];

  return (
    <section className="quem-somos" id="Equipe">
      <div className="section-label">Equipe</div>
      <h2 className="section-title">
        Senseis que transformam<br />seu aprendizado.
      </h2>
      <p className="section-subtitle">
        Conheça nossos professores apaixonados pelo Japão e dedicados ao seu sucesso.
      </p>
      <div className="quem-somos-grid">
        {founders.map((founder, index) => (
          <div
            key={index}
            data-index={index}
            className={`founder-card ${!isTouchDevice ? 'hover-effect' : ''} ${flippedIndex === index ? 'flipped' : ''} animate-on-scroll`}
            onClick={() => handleCardClick(index)}
          >
            <div className="founder-card-inner">
              <div className="founder-card-front">
                <span className="founder-kanji">{founder.kanji}</span>
                <div className="founder-img-wrapper">
                  <img src={founder.image} alt={founder.name} className="founder-img" loading="lazy" />
                </div>
                <div className="founder-name">{founder.name}</div>
                <div className="founder-role">{founder.role}</div>
                <div className="founder-flip-hint">
                  {isTouchDevice ? '👆 Toque para virar' : '🖱️ Passe o mouse para saber mais'}
                </div>
              </div>
              <div className="founder-card-back">
                <div className="founder-back-kanji">{founder.kanji}</div>
                <div className="founder-back-name">{founder.name}</div>
                <div className="founder-back-role">{founder.role}</div>
                <p className="founder-bio">{founder.bio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const AulasParticulares: React.FC = () => {
  const aulas: AulaItem[] = [
    {
      icon: '📚',
      iconClass: 'regular',
      title: 'PACOTE REGULAR',
      desc: 'O mais popular da nossa escola! Evolução consistente com melhor custo-benefício.',
      badge: '🔥 MAIS VENDIDO',
      badgeClass: 'mais-vendido',
      features: [
        'Aulas semanais regulares', 
        'Material didático incluso', 
        'Suporte entre aulas', 
        'Grupo de conversação', 
        'Atividades complementares',
        '⭐ Recomendado por 98% dos alunos'
      ],
    },
    {
      icon: '✈️',
      iconClass: 'viagem',
      title: 'SOS VIAGEM',
      desc: 'O mais intensivo! Japonês prático para quem vai viajar ao Japão em até 3 meses.',
      badge: '🔄 MAIS FLEXÍVEL',
      badgeClass: 'flexivel',
      features: [
        'Curso intensivo de 4-8 semanas',
        '2 a 3 aulas por semana',
        'Vocabulário de sobrevivência',
        'Leitura de placas e menus',
        'Simulações de situações reais',
        'Dicas culturais essenciais',
        'Certificado de conclusão'
      ],
    },
    {
      icon: '🎯',
      iconClass: 'mentoria',
      title: 'MENTORIA PREMIUM',
      desc: 'Acompanhamento completo e personalizado com foco nos seus objetivos específicos.',
      badge: '⭐ PACOTE PREMIUM',
      badgeClass: 'premium',
      features: [
        'Plano de estudos 100% personalizado',
        'Aulas 1-on-1 com sensei',
        'Feedback contínuo detalhado',
        'Material exclusivo incluso',
        'Flexibilidade total de horários',
        'Acompanhamento de metas mensais',
        'Grupo VIP de alunos',
        'Sessões extras de conversação'
      ],
    },
  ];

  return (
    <section className="aulas" id="aulas-particulares">
      <div className="aulas-kanji-bg">授業方法論</div>
      <div className="section-label">Aulas Particulares</div>
      <h2 className="section-title">
        Escolha o pacote ideal<br />para sua jornada.
      </h2>
      <p className="section-subtitle">
        Do acompanhamento regular ao intensivo para viagem, até a mentoria premium — temos o plano perfeito para você.
      </p>
      <div className="aulas-grid">
        {aulas.map((aula, index) => (
          <div 
            key={index} 
            className={`aula-card animate-on-scroll ${aula.badgeClass || ''}`}
          >
            <div className={`aula-icon ${aula.iconClass}`}>{aula.icon}</div>
            <h3 className="aula-title">{aula.title}</h3>
            <p className="aula-desc">{aula.desc}</p>
            <ul className="aula-features">
              {aula.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <button 
              className="aula-wa-btn"
              onClick={() => openWhatsApp(`Olá! Tenho interesse no pacote "${aula.title}". Podemos conversar sobre valores e disponibilidade?`)}
            >
              💬 Quero saber mais
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

const Depoimentos: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      text: 'As aulas tem sido ótimas! Faz eu me sentir fora da minha rotina maluca quando eu começo a focar nos estudos de japonês, me deixa bastante feliz e calma. A sensei é ótima, me incentiva com tudo e também é compreensiva quando não consigo estudar como queria.',
      name: 'Clara',
    },
    {
      text: 'O Rafael Sensei tem me ajudado bastante com vocabulário, dicas e dúvidas. A aula tem sido bem proveitosa, e as atividades também. Também sempre muito solícito para compartilhar materiais!',
      name: 'Laura Petrola',
    },
    {
      text: 'A estrutura das aulas e a didática dos senseis transformaram meu aprendizado. Cheguei com zero conhecimento e hoje é empolgante perceber minha evolução constante. Além de aprender o idioma, aprendemos e descobrimos mais sobre a cultura japonesa. É extremamente gratificante entender um kana novo ou conseguir compreender uma frase ou palavra em um anime ou música após as aulas e estudos. Um aprendizado leve, divertido e muito eficaz!',
      name: 'Henrique Barbosa',
    },
    {
      text: 'Faz alguns anos que comecei a tentar aprender japonês, e agora tendo aulas com o Sensei Rafael, eu sinto que finalmente estou evoluindo. As aulas são um espaço seguro de aprendizado e trocas sobre língua e cultura. Minha rotina como PJ e freela, é uma loucura, mas a Kaizen me ajuda muito na flexibilidade de aulas. Agradeço o carinho, e recomendo para todos ao meu redor 🫶🏼',
      name: 'Júlia Kumon',
    },
    {
      text: 'Muito bom msm, a sensei é a pessoa mais gentil que existe no mundo, eu adoro que a aula n fica só na língua mas tbm fala sobre a história do país e a cultura',
      name: 'Duda',
    },
    {
      text: 'Aulas muito boas! Interativas, divertidas, e de fácil aprendizagem e compreensão! 💕',
      name: 'Hanae',
    },
    {
      text: 'Estou fazendo aulas de japonês há 6 meses e estou gostando muito! A Sabrina Sensei é super legal e o aprendizado tem sido leve. Minha meta é ler mangás sem tradução e sinto que estou no caminho certo!',
      name: 'Benito',
    },
    {
      text: 'Estou gostando muito das aulas! Rafael é muito atencioso e explica muito bem o conteúdo! As aulas são descontraídas, repletas de curiosidades e informações! Me sinto bem preparado para minha viagem',
      name: 'Guilherme Miguel',
    },
  ];

  const midPoint = Math.ceil(testimonials.length / 2);
  const leftColumn = testimonials.slice(0, midPoint);
  const rightColumn = testimonials.slice(midPoint);

  return (
    <section className="depoimentos" id="depoimentos">
      <div className="depoimentos-kanji">声</div>
      <div className="section-label">Depoimentos</div>
      <h2 className="section-title">
        O que nossos alunos<br />dizem sobre nós.
      </h2>
      <p className="section-subtitle">
        Histórias reais de quem já trilhou o caminho do japonês com a Kaizen Gakkō.
      </p>
      <div className="depoimentos-container">
        <div className="depoimentos-col">
          {leftColumn.map((testimonial, index) => (
            <div key={index} className="depoimento-card animate-on-scroll">
              <div className="depoimento-quote">"</div>
              <p className="depoimento-text">{testimonial.text}</p>
              <div className="depoimento-author">
                <div className="depoimento-author-name">{testimonial.name}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="depoimentos-col">
          {rightColumn.map((testimonial, index) => (
            <div key={index} className="depoimento-card animate-on-scroll">
              <div className="depoimento-quote">"</div>
              <p className="depoimento-text">{testimonial.text}</p>
              <div className="depoimento-author">
                <div className="depoimento-author-name">{testimonial.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="depoimentos-cta">
        <button className="btn-primary" onClick={() => openWhatsApp('Olá! Vi os depoimentos no site e quero começar minhas aulas também. Me ajuda?')}>
          Quero começar também →
        </button>
      </div>
    </section>
  );
};

const Contato: React.FC = () => {
  const contactItems: ContactItem[] = [
    { 
      icon: <FaWhatsapp size={20} />, 
      title: 'WhatsApp', 
      value: '(85) 9132-1405', 
      isWhatsApp: true 
    },
    { 
      icon: <FaEnvelope size={20} />, 
      title: 'E-mail', 
      value: 'contato@kaizengakko.com', 
      isEmail: true 
    },
    { 
      icon: '📍', 
      title: 'Localização', 
      value: 'Aulas online para todo o Brasil' 
    },
  ];

  const handleWhatsAppClick = () => {
    openWhatsApp('Olá! Vi o site e gostaria de mais informações sobre as aulas.');
  };

  return (
    <section className="contato" id="contato">
      <div className="contato-grid">
        <div className="contato-info animate-on-scroll">
          <div className="section-label">Contato</div>
          <h2 className="section-title">
            Vamos conversar<br />sobre sua jornada.
          </h2>
          <p className="section-subtitle">
            Tem dúvidas? Quer saber mais sobre nossas aulas? Entre em contato — estamos prontos para ajudar.
          </p>
          {contactItems.map((item, index) => (
            <div key={index} className="contato-item">
              <div className="contato-icon">{item.icon}</div>
              <div>
                <div className="contato-item-title">{item.title}</div>
                <div className="contato-item-value">
                  {item.isWhatsApp ? (
                    <a href="#" onClick={(e) => { e.preventDefault(); handleWhatsAppClick(); }}>
                      {item.value}
                    </a>
                  ) : item.isEmail ? (
                    <a href={`mailto:${item.value}`}>{item.value}</a>
                  ) : (
                    item.value
                  )}
                </div>
              </div>
            </div>
          ))}
          <div>
            <div className="social-title">Redes Sociais</div>
            <div className="contato-social">
              <a href="https://instagram.com/kaizenjapones" target="_blank" rel="noopener noreferrer" className="social-link instagram">
                <FaInstagram size={24} />
              </a>
              <a href="https://www.tiktok.com/@kaizenjapones" target="_blank" rel="noopener noreferrer" className="social-link tiktok">
                <FaTiktok size={24} />
              </a>
            </div>
          </div>
        </div>
        <div className="contato-form animate-on-scroll">
          <h3 className="form-heading">Envie sua mensagem</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            const waMessage = `Olá! Meu nome é ${name} (${email}). Assunto: ${subject}. Mensagem: ${message}`;
            openWhatsApp(waMessage);
          }}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nome</label>
                <input type="text" name="name" className="form-input" placeholder="Seu nome completo" required />
              </div>
              <div className="form-group">
                <label className="form-label">E-mail</label>
                <input type="email" name="email" className="form-input" placeholder="seu@email.com" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Assunto</label>
              <input type="text" name="subject" className="form-input" placeholder="Sobre o que deseja falar?" required />
            </div>
            <div className="form-group">
              <label className="form-label">Mensagem</label>
              <textarea name="message" className="form-input" placeholder="Conte-nos mais sobre seus interesses..." rows={4} required></textarea>
            </div>
            <button type="submit" className="btn-submit">
              Enviar Mensagem →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

interface FooterProps {
  scrollToSection: (id: string) => void;
}

const Footer: React.FC<FooterProps> = ({ scrollToSection }) => {
  const footerColumns: FooterColumn[] = [
    {
      title: 'Navegação',
      links: [
        { label: 'Equipe', type: 'nav', action: 'Equipe' },
        { label: 'Aulas Particulares', type: 'nav', action: 'aulas-particulares' },
        { label: 'Depoimentos', type: 'nav', action: 'depoimentos' },
        { label: 'Contato', type: 'nav', action: 'contato' },
      ],
    },
    {
      title: 'Contato',
      links: [
        { label: 'WhatsApp', type: 'social', action: 'whatsapp' },
        { label: 'E-mail', type: 'social', action: 'email' },
        { label: 'Instagram', type: 'social', action: 'https://instagram.com/kaizenjapones' },
        { label: 'TikTok', type: 'social', action: 'https://www.tiktok.com/@kaizenjapones' },
      ],
    },
  ];

  const handleFooterLink = (link: { label: string; type: string; action?: string }) => {
    if (link.type === 'nav' && link.action) {
      scrollToSection(link.action);
    } else if (link.label === 'WhatsApp') {
      openWhatsApp('Olá! Vim pelo rodapé do site e gostaria de informações.');
    } else if (link.label === 'Instagram') {
      window.open('https://instagram.com/kaizenjapones', '_blank');
    } else if (link.label === 'TikTok') {
      window.open('https://www.tiktok.com/@kaizenjapones', '_blank');
    } else if (link.label === 'E-mail') {
      window.location.href = 'mailto:contato@kaizengakko.com';
    }
  };

  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/logo.png" alt="Kaizen Gakkō Logo" className="footer-logo-img" style={{ height: '60px', width: 'auto' }} />
          <div className="footer-brand-sub">KAIZEN GAKKŌ</div>
          <p className="footer-brand-desc">
            Escola de língua japonesa fundada em 2022. Aprenda japonês com quem viveu a cultura — do zero à fluência.
          </p>
          <div className="footer-social-icons">
             <a href="https://instagram.com/kaizenjapones" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
             <a href="https://www.tiktok.com/@kaizenjapones" target="_blank" rel="noopener noreferrer"><FaTiktok /></a>
             <a href="#" onClick={(e) => { e.preventDefault(); openWhatsApp(); }}><FaWhatsapp /></a>
          </div>
        </div>
        {footerColumns.map((col, index) => (
          <div key={index} className="footer-col">
            <h4>{col.title}</h4>
            {col.links.map((link, i) => (
              <a 
                key={i} 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  handleFooterLink(link);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 Kaizen Gakkō. Todos os direitos reservados.</span>
        <span>Feito com ❤️ e 改善 (melhoria contínua)</span>
      </div>
    </footer>
  );
};

const WhatsAppFloat: React.FC = () => {
  return (
    <a 
      href="#" 
      className="whatsapp-float" 
      aria-label="WhatsApp"
      onClick={(e) => {
        e.preventDefault();
        openWhatsApp('Olá! Vi o site e gostaria de mais informações sobre as aulas de japonês.');
      }}
    >
      <FaWhatsapp size={32} color="#fff" />
    </a>
  );
};

export default App;