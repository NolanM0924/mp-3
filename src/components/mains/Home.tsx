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
        text-align: center;
    }

    img {
        max-width: 40%;
        margin: 2vh auto;
        display: block;
    }

    p {
        padding: 2vh 5vw;
        line-height: 1.6;
        text-align: center;
        max-width: 70ch;
        align-self: center;
    }

    @media screen and (max-width: 1000px) {
        width: 100%;
        img {
            max-width: 80%;
        }
    }
`;

export default function Home() {
    return (
        <StyledMain>
            <h2>Home</h2>
            <img src="/profile.jpg" alt="Portrait photo of Nolan Mackie" />
            <p>
                Computer Science student at Boston University (Class of 2026) with hands-on
                experience in backend development, machine learning, and data science.
                I enjoy building practical software solutions, especially in areas like
                fraud detection and computer vision. I am seeking roles in software or
                data science where I can continue learning, apply analytical thinking,
                and contribute to meaningful projects.
            </p>
        </StyledMain>
    );
}