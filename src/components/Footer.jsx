import "./css/Footer.css";

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
            <span>&copy; {year} Travel Journal. All rights reserved.</span>
            <span className="footer__developer">
                Developed by<a href="https://github.com/techgit41" target="_blank" rel="noopener noreferrer">Yenework Fekadie</a>.
            </span>
        </footer>
    );
};

export default Footer;