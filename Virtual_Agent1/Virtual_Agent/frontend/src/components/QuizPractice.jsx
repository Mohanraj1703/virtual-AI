import React, { useEffect, useState } from 'react';

const QuizPractice = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    fetch('/api/mqc-quiz')
      .then(res => res.json())
      .then(data => {
        setQuestions(data.results || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load quiz questions.');
        setLoading(false);
      });
  }, []);

  const handleSelect = (answer) => {
    setSelected(answer);
    if (answer === questions[current].correct_answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setCurrent(current + 1);
    setSelected(null);
  };

  if (loading) return <div>Loading quiz...</div>;
  if (error) return <div>{error}</div>;
  if (!questions.length) return <div>No questions found.</div>;

  const q = questions[current];
  const answers = [...q.incorrect_answers, q.correct_answer].sort();

  return (
    <div className="quiz-practice">
      <h2>Quiz Practice</h2>
      <div>
        <div dangerouslySetInnerHTML={{ __html: q.question }} />
        <ul>
          {answers.map(ans => (
            <li key={ans}>
              <button
                disabled={!!selected}
                className={selected === ans ? 'selected' : ''}
                onClick={() => handleSelect(ans)}>
                {ans}
              </button>
            </li>
          ))}
        </ul>
        {selected && (
          <div>
            {selected === q.correct_answer ? 'Correct!' : 'Incorrect.'}
            {current < questions.length - 1 ? (
              <button onClick={handleNext}>Next</button>
            ) : (
              <div>Quiz Complete! Score: {score}/{questions.length}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizPractice;
