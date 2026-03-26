import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  
  return (
    
    <section id="contact" className="contact">
      
      <div className="section-title">
        <p>Contact</p>
        <h2>Discutons de votre projet</h2>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Mes coordonnees</h3>
          <p>
            Pour me contacter, vous pouvez utiliser le formulaire ou mes
            coordonnees directes.
          </p>
          <div className="info-list">
            <div className="info-item">
              <Phone size={18} />
              <div>
                <span>Telephone</span>
                <p>+221 77 854 62 78</p>
                <p>+221 77 857 96 83</p>
              </div>
            </div>
            <div className="info-item">
              <Mail size={18} />
              <div>
                <span>Email</span>
                <p>abassmbaye854@gmail.com</p>
              </div>
            </div>
            <div className="info-item">
              <MapPin size={18} />
              <div>
                <span>Disponibilite</span>
                <p>Ouvert aux collaborations et missions freelance.</p>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form">
          <div className="field">
            <label>Nom complet</label>
            <input type="text" placeholder="Votre nom" />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="Votre email" />
          </div>
          <div className="field">
            <label>Message</label>
            <textarea rows="5" placeholder="Votre message" />
          </div>
          <button type="button" className="btn primary">
            Envoyer
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
