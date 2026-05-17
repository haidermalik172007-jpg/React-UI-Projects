import { useState } from 'react';

import Navabar from './components/Navabar';
import Speakercard from './components/SpeakerCard';
import SearchBar from './components/SearchBar';
import SessionCard from './components/SessionCard';
import FeaturesSpeaker from './components/FeaturesSpeaker';
import SehuldeHighlight from './components/Sehulde Highlight';
import Footer from './components/Footer';

function App() {

  const [searchBar, setSearchBar] = useState("");

  return (
    <>
      <Navabar />

      <Speakercard />

      <SearchBar
        searchBar={searchBar}
        setSearchBar={setSearchBar}
      />

      <SessionCard />
      <FeaturesSpeaker/>
      <SehuldeHighlight/>
      <Footer/>
      
    </>
  );
}

export default App;