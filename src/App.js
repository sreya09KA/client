// client/src/App.js
import './App.css';
import ResumeUploader from './components/ResumeUploader';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Resume Screening Tool</h1>
        <ResumeUploader />
      </header>
    </div>
  );
}

export default App;