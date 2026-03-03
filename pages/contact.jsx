
import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';
import SubmissionForm from '../components/SubmissionForm';

export default function Contact() {
  return (
    <>
      <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.blackText}>Contact us</h1>
        <p className={styles.blackText}>Email us at support@tradewithme.online</p>
                <p className={styles.blackText}>Or</p>

      <p className={styles.blackText}>Submit the form below</p>
      <SubmissionForm />

      </section>

      <Footer />

      </div>
    </>
  );
}
