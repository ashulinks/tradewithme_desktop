import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';

export default function About() {
  return (
    <>
      <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.blackText}>About TradeWithMe</h1>
        <p className={styles.blackText}>We provide tools and insights to help traders succeed.</p>
      </section>

       <p style={{ fontWeight: "bold", textAlign: "center" }}>
        We are located at:
      </p>

      <p style={{ textAlign: "center" }}>
        180 George Street <br />
        New South Wales 2150 <br />
        Australia
      </p>

      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <iframe
          title="Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.9014664664546!2d151.00761987664208!3d-33.81485577324737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12a319b05fd219%3A0xc629f189cbb9745d!2s180%20George%20St%2C%20Parramatta%20NSW%202150!5e0!3m2!1sen!2sau!4v1771459784640!5m2!1sen!2sau"
          width="30%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      <Footer />

      </div>
    </>
  );
}
