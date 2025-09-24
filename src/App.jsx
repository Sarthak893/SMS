import './App.css';
import AiCropPredict from './components/AiCropPredict';
import NoInternetSms from './components/NoInternetSms';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🌱 Krishi Sahayak</h1>
        <p>AI-Powered Farming Assistant for Bharat</p>
      </header>

      <AiCropPredict />
      <NoInternetSms />
    </div>
  );
}

export default App;