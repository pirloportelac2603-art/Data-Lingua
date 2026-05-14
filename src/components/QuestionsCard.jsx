import React from 'react'

const QuestionsCard = ({ onAnswer, data,showFeedback ,selected,current,total}) => {
    const { question, options, answer } = data;

    const getButtonStyles = (option) => {

        if (!showFeedback) return {};

        if (option === answer) return { border: "1px solid green" };
        if (option === selected && selected !== answer) return { border: "1px solid red" };

        return { opacity: 0.6 };
    }
    return (
        <div className="question-container">
            <div className="question-text">

            <div className='progress'>
              <span className='question-number'>Question : {current +1} of {total} </span>
              <span className='percent'>
                { selected
                ? Math.round(((current+1)/total)*100) + " % completed"
                : Math.round((current/total)*100) + " % completed"}
              </span>
            </div>

             <h2> {question}</h2>
            </div>

            {options.map((option, index) => (

                <button className="option-btn"
                 key={index}
                style={getButtonStyles(option)}
                onClick={() => onAnswer(option)}
                disabled = {showFeedback}   
                >
                    {option}
                </button>
            ))}
        </div>
    )
}

export default QuestionsCard;