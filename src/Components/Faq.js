import React, { useState } from 'react';
import './Faq.css';

const Faq = () => {
  const [faqs, setFaqs] = useState([
    { question: 'How much exercise should I aim for each week?', answer: 'The general recommendation for adults is at least 150 minutes of moderate aerobic activity or 75 minutes of vigorous aerobic activity per week, along with muscle-strengthening activities on two or more days per week.', isOpen: false },
    { question: 'What should I eat for a balanced diet?',answer:'A balanced diet includes a variety of fruits, vegetables, whole grains, lean proteins, and healthy fats. Limiting processed foods, sugars, and excessive sodium intake is also important for overall health.',isOpen:false },
    { question: 'How can I improve my sleep quality?', answer: 'Establishing a consistent sleep schedule, creating a relaxing bedtime routine, avoiding caffeine and electronics before bed, and ensuring your sleep environment is comfortable and conducive to rest are all key strategies for improving sleep quality.', isOpen: false },
    { question: 'What are some ways to manage stress effectively?',answer:'Engaging in relaxation techniques such as deep breathing, meditation, or yoga, staying physically active, maintaining a strong support network, setting realistic goals, and practicing time management and boundary-setting can all help manage stress.',isOpen:false },
    { question: 'How important is hydration for overall health?',answer:'Staying hydrated is crucial for maintaining bodily functions, regulating body temperature, aiding digestion, and supporting overall health. Aim to drink plenty of water throughout the day, especially during physical activity and in hot weather.',isOpen:false },
    { question: 'How can I communicate about consent with my partner?',answer:'Open and honest communication is key. Discuss boundaries, desires, and comfort levels with your partner before engaging in any sexual activity. Respect each others decisions and always seek explicit consent.',isOpen:false },
    { question: 'What are common menstrual disorders and their symptoms?',answer:'Common menstrual disorders include dysmenorrhea (painful periods), menorrhagia (heavy periods), amenorrhea (absence of periods), and irregular menstrual cycles. Symptoms may include severe cramps, heavy bleeding, missed periods, or irregular bleeding.',isOpen:false },
    { question: 'What are some ways to promote sexual health and well-being?',answer:'Promoting sexual health involves practicing safe sex, getting regular STI screenings, staying informed about sexual health issues, maintaining open communication with partners, prioritizing self-care, and seeking support when needed.',isOpen:false },
  ]);

  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState('');

  const toggleFaq = (index) => {
    const newFaqs = [...faqs];
    newFaqs[index].isOpen = !newFaqs[index].isOpen;
    setFaqs(newFaqs);
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handleQuestionChange = (event) => {
    setQuestion(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Email:', email);
    console.log('Question:', question);
    setEmail('');
    setQuestion('');
  };

  return (
    <div className="page-wrapper">
    <div className="faq-container">
      <h2>FREQUENTLY ASKED QUESTIONS</h2>
      <br/>
      {faqs.map((faq, index) => (
        <div className="faq-item" key={index}>
          <div className="faq-question" onClick={() => toggleFaq(index)}>
            {faq.question}
          </div>
          {faq.isOpen && <div className="faq-answer">{faq.answer}</div>}
        </div>
      ))}
      {/* <div className="contact-container">
        <p>Still have any questions? Contact us to get answers.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" value={email} onChange={handleEmailChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="question">Question:</label>
            <textarea id="question" value={question} onChange={handleQuestionChange} required></textarea>
          </div>
          <button id='con-submit' type="submit">Submit</button>
        </form>
      </div> */}
    </div>
    </div>
  );
};

export default Faq;
