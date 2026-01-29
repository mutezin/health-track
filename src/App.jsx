import { useState } from 'react';

export default function App() {
  const [weight, setWeight] = useState('');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [height, setHeight] = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    if (!weight || !height) {
      alert('Please enter both weight and height');
      return;
    }

    let weightKg = parseFloat(weight);
    let heightM = parseFloat(height);

    // Convert to metric if needed
    if (weightUnit === 'lbs') {
      weightKg = weightKg / 2.20462;
    }
    if (heightUnit === 'inches') {
      heightM = (heightM * 2.54) / 100;
    } else {
      heightM = heightM / 100;
    }

    const bmiValue = (weightKg / (heightM * heightM)).toFixed(1);
    setBmi(bmiValue);

    // Determine BMI category
    if (bmiValue < 18.5) {
      setCategory('Underweight');
    } else if (bmiValue < 25) {
      setCategory('Healthy weight');
    } else if (bmiValue < 30) {
      setCategory('Overweight');
    } else {
      setCategory('Obese');
    }
  };

  const resetForm = () => {
    setWeight('');
    setHeight('');
    setWeightUnit('kg');
    setHeightUnit('cm');
    setBmi(null);
    setCategory('');
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-circle"></div>
            <h1 className="logo-text">HealthTrack</h1>
          </div>
          <nav className="nav-menu">
            <a href="#calculators">Calculators</a>
            <a href="#coaching">Coaching</a>
            <a href="#programs">Programs</a>
            <a href="#about">About us</a>
            <button className="login-btn">Login</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-grid">
          {/* Left Section - Calculator */}
          <div className="calculator-card">
            <h2 className="calculator-title">
              HealthTrack <span className="highlight-cyan">BMI Calculator</span>
            </h2>
            <p className="calculator-description">
              Calculate your Body Mass Index (BMI) to understand your health status and receive personalized wellness recommendations.
            </p>

            {/* Input Section */}
            <div className="input-section">
              <label className="section-label">
                SELECT MEASUREMENT SYSTEM
              </label>

              <div className="input-grid">
                {/* Height Input */}
                <div className="input-group">
                  <label htmlFor="height" className="input-label">
                    Height ({heightUnit})
                  </label>
                  <input
                    id="height"
                    type="number"
                    placeholder="e.g. 180"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="input-field"
                  />
                  <div className="button-group">
                    <button
                      className={`unit-button ${heightUnit === 'cm' ? 'active' : ''}`}
                      onClick={() => setHeightUnit('cm')}
                    >
                      cm
                    </button>
                    <button
                      className={`unit-button ${heightUnit === 'inches' ? 'active' : ''}`}
                      onClick={() => setHeightUnit('inches')}
                    >
                      in
                    </button>
                  </div>
                </div>

                {/* Weight Input */}
                <div className="input-group">
                  <label htmlFor="weight" className="input-label">
                    Weight ({weightUnit})
                  </label>
                  <input
                    id="weight"
                    type="number"
                    placeholder="e.g. 75"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="input-field"
                  />
                  <div className="button-group">
                    <button
                      className={`unit-button ${weightUnit === 'kg' ? 'active' : ''}`}
                      onClick={() => setWeightUnit('kg')}
                    >
                      kg
                    </button>
                    <button
                      className={`unit-button ${weightUnit === 'lbs' ? 'active' : ''}`}
                      onClick={() => setWeightUnit('lbs')}
                    >
                      lbs
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <button
              onClick={calculateBMI}
              className="btn-primary"
            >
              Calculate My BMI
            </button>

            {/* Result Section */}
            {bmi && (
              <div className="result-card">
                <h3 className="result-label">YOUR RESULT</h3>
                <div className="result-value">{bmi}</div>
                <p className="result-category">{category}</p>
                <p className="result-text">
                  {category === 'Healthy weight'
                    ? 'Great! You\'re in a healthy weight range. Keep up the good work!'
                    : category === 'Underweight'
                    ? 'You may need to gain weight. Consult with a healthcare provider.'
                    : category === 'Overweight'
                    ? 'You may benefit from lifestyle changes. Explore our coaching services!'
                    : 'Please consult with a healthcare provider for personalized guidance.'}
                </p>
              </div>
            )}

            {/* Reset Button */}
            {bmi && (
              <button
                onClick={resetForm}
                className="btn-secondary"
              >
                Reset
              </button>
            )}
          </div>

          {/* Right Section - Hero */}
          <div className="hero-section">
            <div className="hero-card">
              <div className="hero-badge">
                <div className="badge-text">HealthTrack</div>
              </div>
              <div className="hero-content">
                <h2 className="hero-title">
                  <img src="/src/assets/yoga.jpg" alt="Health journey" className="hero-image" />
                  Beyond numbers<br />Personalize your health<br />journey.
                </h2>
                <p className="hero-description">
                  A health starts with understanding the bigger picture. Our expert coaches will build a personalized plan that fits your lifestyle, budget, and feel your best.
                </p>
                <button className="btn-hero">
                  Book a Discovery Call →
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}