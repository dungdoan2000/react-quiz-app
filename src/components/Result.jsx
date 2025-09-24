import React from 'react';

const Result = (props) => {
    return (
        <div>
            <h2>Kết Quả</h2>
            <p className='result'>Bạn đã đúng: {props.score} / {props.toltalQuestions} câu</p>
            <div className='resultButtonsContainer'>
                <button className='result-button' onClick={props.rewatchQuiz}>Xem lại Quiz</button>
                <button className='result-button' onClick={props.restartQuiz}>Làm lại Quiz</button>
            </div>
        </div>
    )
}

export default Result;