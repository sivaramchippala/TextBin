import React, { useEffect, useState } from 'react';
import './TextShare.css';

const TextShare = () => {
  const [activeTab, setActiveTab] = useState('share');
  const [text, setText] = useState('');
  const [shareCode, setShareCode] = useState('');
  const [code, setCode] = useState('');
  const [retrievedText, setRetrievedText] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


   useEffect(() => {
    // Clear all fields when active tab changes
    setText('');
    setShareCode('');
    setCode('');
    setRetrievedText('');
    setCopied(false);
    setLoading(false);
    setError(null);
  }, [activeTab]);

  const handleCopy = () => {
    if (!retrievedText) return;
    navigator.clipboard.writeText(retrievedText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Handle Generate Share Code button click
  const handleGenerateCode = async () => {
    if (!text.trim()) {
      setError("Please enter some text to share.");
      return;
    }

    setLoading(true);
    setError(null);
    setShareCode('');
    setRetrievedText('');

    try {
      const response = await fetch(`${process.env.REACT_APP_SHARE_API}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate share code.');
      }

      setShareCode(data.code);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Retrieve Text button click
  const handleRetrieveText = async () => {
    if (!code.trim()) {
      setError("Please enter a share code.");
      return;
    }

    setLoading(true);
    setError(null);
    setRetrievedText('');
    setCopied(false);

    try {
      const response = await fetch(`${process.env.REACT_APP_RECEIVE_API}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ code: code.trim() }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to retrieve text.');
      }

      setRetrievedText(data.text);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-main">
      <div className="card">
        <h2 className="heading">TEXTBIN</h2>
        <p className="subheading">Quick, secure text sharing for developers and teams</p>

        <div className="tabs">
          <button
            className={activeTab === 'share' ? 'tab active' : 'tab'}
            onClick={() => {
              setActiveTab('share');
              setError(null);
              setRetrievedText('');
              setCopied(false);
            }}
          >
            Share Text
          </button>
          <button
            className={activeTab === 'receive' ? 'tab active' : 'tab'}
            onClick={() => {
              setActiveTab('receive');
              setError(null);
              setCopied(false);
            }}
          >
            Receive Text
          </button>
        </div>

        {activeTab === 'share' && (
          <div className="tab-content">
            <label className="label">Enter your text content:</label>
            <textarea
              className="shareTextarea"
              placeholder="Paste your code, configuration, or any text content here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={10}
            ></textarea>
            <div className="footer-textshare">
              <span>{text.length} characters</span>
              <span>{text.split('\n').length} lines</span>
            </div>
            <div className="actions mb-4">
              <button
                className="generate"
                onClick={handleGenerateCode}
                disabled={loading}
              >
                {loading ? 'Generating...' : 'Generate Share Code'}
              </button>
              <button
                className="clear"
                onClick={() => {
                  setText('');
                  setShareCode('');
                  setError(null);
                }}
                disabled={loading}
              >
                Clear
              </button>
            </div>
            {error && <p className="error">{error}</p>}
            {shareCode && !error && (
              <p className="success">
                Share code generated: <strong>{shareCode}</strong>
              </p>
            )}
          </div>
        )}

        {activeTab === 'receive' && (
          <div className="tab-content">
            <label className="label">Enter the share code:</label>
            <input
              className="receiveTextarea"
              type="text"
              placeholder="Enter 6-digit code (e.g., ABC123)"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())} // Optional: uppercase code
            />
            <div className="actions">
              <button
                className="generate"
                onClick={handleRetrieveText}
                disabled={loading}
              >
                {loading ? 'Retrieving...' : 'Retrieve Text'}
              </button>
              <button
                className="clear"
                onClick={() => {
                  setCode('');
                  setRetrievedText('');
                  setError(null);
                  setCopied(false);
                }}
                disabled={loading}
              >
                Clear
              </button>
            </div>
            {error && <p className="error">{error}</p>}
            {retrievedText && (
              <div className="retrieved-text-section">
                <label className="label">Retrieved Text:</label>
                <textarea
                  className="shareTextarea"
                  readOnly
                  value={retrievedText}
                  rows={10}
                ></textarea>
                <div className="actions">
                  <button className="copy-button" onClick={handleCopy}>
                    {copied ? 'Copied!' : 'Copy Text'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TextShare;
