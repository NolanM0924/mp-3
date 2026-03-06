import {
    createBrowserRouter,
    RouterProvider,
    Routes,
    Route
} from "react-router-dom";

import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

import Home from "./components/mains/credits";
import Education from "./components/mains/Education";
import Experience from "./components/mains/Experience";
import Projects from "./components/mains/Projects";
import Certifications from "./components/mains/Certifications";
import References from "./components/mains/references";

function Root() {
    return (
        <>
            <Header />
            <Nav />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/education/education.html"
                    element={<Education />}
                />

                <Route
                    path="/employment/employment.html"
                    element={<Experience />}
                />

                <Route
                    path="/documents/projects.html"
                    element={<Projects />}
                />

                <Route
                    path="/documents/certifications.html"
                    element={<Certifications />}
                />

                <Route
                    path="/references/references.html"
                    element={<References />}
                />
            </Routes>

            <Footer />
        </>
    );
}

const router = createBrowserRouter([
    {
        path: "*",
        Component: Root,
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}


