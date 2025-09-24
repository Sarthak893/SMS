import { useState } from 'react';
import './AiCropPredict.css';

const AiCropPredict = () => {
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/recommend-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location: location.trim() })
      });

      const data = await response.json();

      if (data.success) {
        setResult(data.recommendation);
      } else {
        setResult({ html: "Sorry, no data for this location.", tip: "" });
      }
    } catch (err) {
      setResult({ html: "Error. Please try again.", tip: "" });
    }

    setLoading(false);
  };

  const sendAdviceViaSMS = async () => {
    if (!phone) {
      alert("Please enter a phone number!");
      return;
    }

    const phoneRegex = /^\+[1-9]\d{1,14}$/;
    if (!phoneRegex.test(phone)) {
      alert("Please enter phone in E.164 format: +919876543210");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: phone,
          message: `Krishi Sahayak: ${result.summary} | Location: ${location} | Tip: ${result.tip}`
        })
      });

      const data = await response.json();
      if (data.success) {
        alert(`✅ SMS sent to ${phone}!`);
      } else {
        alert("❌ SMS failed. Check console.");
      }
    } catch (err) {
      alert("❌ Network error. Is backend running?");
    }
  };

  return (
    <div className="crop-recommender">
      <h2>What Should You Grow? Let AI Decide.</h2>
      <p>Enter your location — we’ll recommend the most profitable, easy-to-grow crop for you.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>📍 Your District or Village</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Patna, Gaya, Bhopal"
            required
          />
        </div>

        <div className="form-group">
          <label>📱 Phone (to receive SMS advice)</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+919876543210"
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Finding Best Crop...' : 'Get My Crop Recommendation'}
        </button>
      </form>

      {result && (
        <div className="result">
          <h3>🌾 AI Recommendation for {location}</h3>
          <div dangerouslySetInnerHTML={{ __html: result.html }} />
          {result.tip && <p><strong>💡 Pro Tip:</strong> {result.tip}</p>}

          {phone && (
            <button onClick={sendAdviceViaSMS} className="send-sms-btn">
              📲 Send This Advice via SMS
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default AiCropPredict;