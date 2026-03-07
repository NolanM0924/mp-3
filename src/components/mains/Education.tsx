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
        margin-bottom: 2vh;
    }

    div {
        display: flex;
        flex-direction: column;
        gap: 1vh;
    }

    p { font-size: calc(14px + 0.3vw); }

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

export default function Education() {
    return (
        <StyledMain>
            <h3 id="main-title">Education</h3>
            <div>
                <p><strong>Degree:</strong> Bachelor of Science in Computer Science</p>
                <p><strong>Institution:</strong> Boston University</p>
                <p><strong>Expected Graduation:</strong> 2026</p>
            </div>
            <img src="/image(2).png" alt="Decorative filler" className="filler-img" />
        </StyledMain>
    );
}
