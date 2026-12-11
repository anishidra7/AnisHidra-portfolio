import "../styles/footer.css";

export default function Footer() {
    return (
        <>
            <footer>
                <p>&copy; 2026 Anis Hidra. All rights reserved.</p>

                <div>
                    <div className="footer-socials sc">
                        <a
                            href="https://linkedin.com/in/anishidra76"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <i className="fa-brands fa-linkedin"></i>
                        </a>
                        <a
                            href="https://github.com/anishidra76"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <i className="fa-brands fa-github"></i>
                        </a>
                        <a
                            href="https://x.com/anishidra76"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="X (Twitter)"
                        >
                            <i className="fa-brands fa-x-twitter"></i>
                        </a>
                        <a
                            href="https://instagram.com/anishidra76"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <i className="fa-brands fa-instagram"></i>
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
}
