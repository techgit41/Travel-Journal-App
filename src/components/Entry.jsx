import Footer from "./Footer";
import Header from "./Header";
import MainContent from "./MainContent";
import "./css/Entry.css";

export default function Entry() {
  return (
    <div className="entry-container">
      <Header />
      <MainContent />
      <button
        className="scroll-to-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Scroll to Top
      </button>
      <Footer />
    </div>
  );
}
