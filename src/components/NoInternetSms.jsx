// client/src/components/NoInternetSms.jsx
import './NoInternetSms.css';

const NoInternetSms = () => {
  const twilioNumber = "+12402225198"; // REPLACE WITH YOUR TWILIO NUMBER

  return (
    <div className="sms-section">
      <h2>📲 No Internet? No Smartphone? No Problem!</h2>
      <p className="subtitle">
        Just send an SMS from your basic phone — get AI-powered farming advice instantly.
      </p>

      <div className="sms-instructions">
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <strong>Open SMS app</strong> on your phone (even 2G Nokia)
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <strong>Type your district name</strong> — e.g., <code>PATNA</code> or <code>GAYA</code>
          </div>
        </div>

        <div className="step">
          <div className="step-number">3</div>
          <div className="step-content">
            <strong>Send to:</strong> <span className="phone-number">{twilioNumber}</span>
          </div>
        </div>

        <div className="step">
          <div className="step-number">4</div>
          <div className="step-content">
            <strong>Wait 5 seconds</strong> — you’ll get reply like:<br />
            <div className="sms-example">
              “Krishi Sahayak: Grow Maize → ₹45,000 profit. Sow by June 15. Tip: Delay pesticide if rain expected.”
            </div>
          </div>
        </div>
      </div>

      <div className="note">
        ✅ No app install • ✅ No internet • ✅ No English needed • ✅ Works on all phones
      </div>
    </div>
  );
};

export default NoInternetSms;