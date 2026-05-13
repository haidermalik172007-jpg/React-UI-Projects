import React from 'react';
import RatingCard from './Components/RatingCard';
import ThankYouCard from './Components/ThankYouCard';

function App() {
  const [selectedRating, setSelectedRating] = React.useState(null);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (rating) => {
    setSelectedRating(rating);   
    setSubmitted(true);          
  };

  return (
    <div className='bg-[#181E27] w-screen h-screen flex items-center justify-center'>
      {!submitted ? (
        <RatingCard onSubmit={handleSubmit} />   
      ) : (
        <ThankYouCard rating={selectedRating} />
      )}
    </div>
  );
}

export default App;
