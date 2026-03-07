import styled from "styled-components";

const StyledMain = styled.main`
    display: flex;
    flex-direction: column;
    padding: 2vh 2vw;
    width: 70%;
    min-height: 100vh;
    background-color: #FFFFFA;
    
    h3 { color: #702632; }
    div { margin: 2vh 0; }
    ul { margin-left: 2vw; }
    li { padding: 0.5vh 0; }

    .filler-img {
        max-width: 300px;
        margin-top: auto; 
        align-self: center;
        padding-bottom: 2vh;
    }

    @media screen and (max-width: 1000px) {
        width: 100%;
    }
`;

export default function Certifications() {
    return (
        <StyledMain>
            <h3 id="main-title">Certifications</h3>
            <div id="main">
                <ul>
                    <li>Global AI Bootcamp 2025 – The Global AI Community</li>
                </ul>
            </div>
            <img src="/image(2).png" alt="Decorative filler" className="filler-img" />
        </StyledMain>
    );
}