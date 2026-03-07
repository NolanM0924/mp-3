import { createBrowserRouter, RouterProvider, Routes, Route } from "react-router-dom";
import styled from "styled-components";

// Component Imports
import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./components/mains/Home"; // Changed from 'credits' to 'Home' to match structure
import Education from "./components/mains/Education";
import Experience from "./components/mains/Experience";
import Projects from "./components/mains/Projects";
import Certifications from "./components/mains/Certifications";
import References from "./components/mains/References.tsx";

// Styled Components for Layout Stability
const StyledWrapper = styled.div`
    width: 90vw; /* Increased width slightly for better spacing on large screens */
    margin: 0 auto;
    background-color: #FFFFFA; /* Matches your original MP-1 theme */
    display: flex;
    flex-direction: column;
    min-height: 100vh;
`;

const StyledContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-grow: 1; /* Ensures content pushes footer down */
    
    /* Responsive adjustment for screens <= 1000px */
    @media screen and (max-width: 1000px) {
        flex-direction: column;
    }
`;

function Root() {
    return (
        <StyledWrapper>
            <Header />
            <StyledContainer>
                <Nav />
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route
                        path="/education/education.html"
                        element={<Education />}
                    />

                    <Route
                        path="/experience/experience.html"
                        element={<Experience />}
                    />

                    <Route
                        path="/projects/projects.html"
                        element={<Projects />}
                    />

                    <Route
                        path="/certifications/certifications.html"
                        element={<Certifications />}
                    />

                    <Route
                        path="/references/references.html"
                        element={<References />}
                    />
                </Routes>
            </StyledContainer>
            <Footer />
        </StyledWrapper>
    );
}

// Router Configuration
const router = createBrowserRouter([
    {
        path: "*",
        Component: Root,
    },
]);

export default function App() {
    return (
        <>
            <RouterProvider router={router} />
        </>
    );
}


