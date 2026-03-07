import styled from "styled-components";

const StyledMain = styled.main`
    display: flex;
    flex-direction: column;
    padding: 2vh 2vw;
    width: 70%;
    min-height: 100vh;
    background-color: #FFFFFA;

    h2 {
        color: #702632;
        margin-bottom: 2vh;
    }

    p {
        font-size: calc(14px + 0.3vw);
        line-height: 1.6;
    }

    @media screen and (max-width: 1000px) {
        width: 100%;
    }
`;

export default function Credits() {
    return (
        <StyledMain>
            <h2>Credits</h2>
            <p>
                All code and content for this portfolio were created by Nolan Mackie.
                External assets and inspirations are credited to the respective owners
                as per the project requirements.
            </p>
        </StyledMain>
    );
}