import Navbar from "../components/Navbar";

function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="page content-page">
        <h1>Contact Us</h1>
        <p className="subtitle">This page is also protected — only logged-in users can see it.</p>
        <p>
          Email: <strong>support@example.com</strong>
        </p>
        <p>Phone: +1 (555) 010-2000</p>
      </main>
    </>
  );
}

export default ContactPage;
