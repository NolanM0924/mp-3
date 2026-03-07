import styled from "styled-components";

const StyledMain = styled.main`
    display: flex;
    flex-direction: column;
    padding: 2vh 2vw;
    width: 70%;
    min-height: 100vh;
    background-color: #FFFFFA;

    h3 {
        color: #702632;
        margin-top: 2vh;
        margin-bottom: 1vh;
    }

    div { margin-bottom: 3vh; }

    p {
        font-size: calc(14px + 0.3vw);
        line-height: 1.5;
    }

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

export default function References() {
    return (
        <StyledMain>
            <h3 id="main-title">References</h3>
            <div>
                <h3>Professional References</h3>
                <p>Available upon request.</p>
            </div>
            <div>
                <h3>Academic References</h3>
                <p>Available upon request.</p>
            </div>
            <img src="/image(2).png" alt="Decorative filler" className="filler-img" />
        </StyledMain>
    );
}