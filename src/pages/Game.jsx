import React, { useState } from 'react'
import Confetti from 'react-confetti';
import QuestionsCard from '../components/QuestionsCard';
import { questions } from '../Data/questions';

const Game = () => {

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectAnswer, setSelectAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false)
    const [showFeedback, setShowFeedback] = useState(false)
    const [isStarted, setIsStarted] = useState(false)

    const handleAnswer = (option) => {
        if (showFeedback) return;

        setSelectAnswer(option);
        setShowFeedback(true);

        if (option === questions[currentQuestion].answer) {
            setScore(score + 1);
        }
    };

    const goToNextQuestion = () => {
        if (currentQuestion + 1 < questions.length) {

            setCurrentQuestion(currentQuestion + 1);
            setShowFeedback(false);
            setSelectAnswer(null);

        } else {
            setIsFinished(true);
        }
    }

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setSelectAnswer(null);
        setScore(0);
        setIsFinished(false);
        setShowFeedback(false);
        setIsStarted(false);
    }

    const showConfetti = isFinished && score >=10;

    return (
        <>

            {!isStarted ? (
                <>
                    <h1 className="game-title">Database Game</h1>
                    <div className="start-screen">
                        <p>Test your knowledge about comparatives and superlatives using MySQL and PostgreSQL!</p>
                        <p>{questions.length} questions</p>
                        <button className='next-btn' onClick={() => setIsStarted(true)}>Start Quiz</button>
                    </div>
                </>
            ) : !isFinished ? (
                <>
                    <QuestionsCard showFeedback={showFeedback}
                        onAnswer={handleAnswer}
                        data={questions[currentQuestion]}
                        current={currentQuestion}
                        total={questions.length}
                        selected={selectAnswer}
                    />
                    
                    <div className='content-next-btn'>
                        {showFeedback && (
                            <button className='next-btn' onClick={goToNextQuestion}>
                                {currentQuestion + 1 < questions.length ? "continue" : "Finish"}
                            </button>
                        )}
                    </div>

                </>

            ) : (
                <>
                {showConfetti && <Confetti />}
            <h1 className="game-title">Database Game</h1>
            <div className="start-screen"  >
                
                <p>Quiz Finished!</p>
                <p> Score : {score} / {questions.length}</p>
                <button className='next-btn' onClick={resetQuiz}>Play Again</button>

            </div> 
            </>
                )
            }
        </>
    )
}

export default Game
