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
        margin-bottom: 4vh;
    }

    h5 {
        font-size: calc(14px + 0.4vw);
        margin-bottom: 0.5vh;
    }

    p {
        margin-bottom: 1vh;
    }

    ul {
        margin-left: 2vw;
    }

    li {
        margin-bottom: 1vh;
        line-height: 1.4;
    }

    @media screen and (max-width: 1000px) {
        width: 100%;
    }
`;

export default function Experience() {
    return (
        <StyledMain>
            <h3>Employment History</h3>

            <div>
                <h5>The Hartford Tech and Ops Leadership Development Program Intern</h5>
                <p><em>June 2024</em> – <em>August 2024</em></p>
                <ul>
                    <li>Collaborated with a cross-functional team to evaluate and improve the reliability of a novel image-based fraud detection method.</li>
                    <li>Used Python (NumPy, scikit-learn, Matplotlib) and AWS (S3, SageMaker) for large-scale data preprocessing and performance metric visualization.</li>
                </ul>
            </div>

            <div>
                <h5>Mill5 Software Engineer</h5>
                <p><em>January 2023</em> – <em>August 2023</em></p>
                <ul>
                    <li>Built a cross-platform backend application using .NET to support real-time document processing.</li>
                </ul>
            </div>
        </StyledMain>
    );
}