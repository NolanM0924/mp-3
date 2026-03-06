import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer>
            <p>
                &copy; 2026 Nolan Mackie |{" "}
                <Link to="/credits/credits.html">Credits</Link>
            </p>
        </footer>
    );
}
