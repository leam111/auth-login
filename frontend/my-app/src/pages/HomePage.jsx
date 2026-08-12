import Navbar from "../components/Navbar";

function HomePage() {
  const userEmail = localStorage.getItem("userEmail");

  return (
    <>
      <Navbar />
      <main className="page content-page">
        <h1>Home</h1>
        <p className="subtitle">
          Welcome{userEmail ? `, ${userEmail}` : ""}! You are logged in and this page is protected.
        </p>
        <p>Use the navbar to visit Contact Us, or log out when you are done.</p>
      </main>
    </>
  );
}

export default HomePage;
