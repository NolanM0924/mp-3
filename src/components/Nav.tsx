import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledNav = styled.nav`
    width: 25%;
    background-color: #40434E;
    padding: 2vh 1vw;
    border-right: 2vw solid #FFFFFA;
    
    @media screen and (max-width: 1000px) {
        width: 100%;
        border-right: none;
    }
`;

const StyledList = styled.ul`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 2vh 0;
    list-style: none;
    gap: 2.5vh;
    
    @media screen and (max-width: 1000px) {
        flex-direction: row;
        justify-content: center;
        flex-wrap: wrap;
        gap: 1.5vh;
    }
`;

const StyledListItem = styled.li`
    width: 100%;
    
    @media screen and (max-width: 1000px) {
        width: auto;
        padding: 0.5rem;
    }
`;

const StyledLink = styled(Link)`
    font-family: "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
    font-size: calc(14px + 0.3vw);
    font-weight: 500;
    letter-spacing: 0.05rem;
    color: #FFFFFA;
    text-decoration: underline;
    text-underline-offset: 4px;
    
    @media screen and (max-width: 1000px) {
        font-size: calc(12px + 1vw);
    }

    &:hover {
        color: #702632;
        background-color: #FFFFFA;
    }
`;

export default function Nav() {
    return (
        <StyledNav>
            <StyledList>
                <StyledListItem>
                    <StyledLink to="/">Home</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/education/education.html">Education</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/experience/experience.html">Experience</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/projects/projects.html">Projects</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/certifications/certifications.html">Certifications</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/references/references.html">References</StyledLink>
                </StyledListItem>
            </StyledList>
        </StyledNav>
    );
}