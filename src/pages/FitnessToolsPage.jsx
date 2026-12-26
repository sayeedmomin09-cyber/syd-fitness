import { useState } from 'react';
import { Activity, AlertTriangle, Calculator, Flame } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';

const ACTIVITY_MULTIPLIERS = [
  { value: '1.2', label: 'Sedentary (Desk job, minimal exercise)' },
  { value: '1.375', label: 'Lightly Active (1–3 workouts / week)' },
  { value: '1.55', label: 'Moderately Active (3–5 workouts / week)' },
  { value: '1.725', label: 'Very Active (6–7 intense sessions / week)' },
];

export default function FitnessToolsPage() {
  // BMI State
  const [bmiWeight, setBmiWeight] = useState('');
  const [bmiHeight, setBmiHeight] = useState('');
  const [bmiError, setBmiError] = useState('');
  const [bmiResult, setBmiResult] = useState(null);

  // Calorie State
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [calWeight, setCalWeight] = useState('');
  const [calHeight, setCalHeight] = useState('');
  const [activity, setActivity] = useState('1.55');
  const [calError, setCalError] = useState('');
  const [calResult, setCalResult] = useState(null);

  const handleBmiSubmit = (e) => {
    e.preventDefault();
    const w = parseFloat(bmiWeight);
    const h = parseFloat(bmiHeight);

    if (!w || !h || w < 25 || w > 300 || h < 100 || h > 250) {
      setBmiError('Please enter a valid weight (25–300 kg) and height (100–250 cm).');
      setBmiResult(null);
      return;
    }

    setBmiError('');
    const meters = h / 100;
    const bmi = w / (meters * meters);
    let category = 'Normal Weight';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi >= 25 && bmi < 30) category = 'Overweight';
    else if (bmi >= 30) category = 'Obese';

    setBmiResult({
      value: bmi.toFixed(1),
      category,
    });
  };

  const handleCalorieSubmit = (e) => {
    e.preventDefault();
    const a = parseFloat(age);
    const w = parseFloat(calWeight);
    const h = parseFloat(calHeight);
    const mult = parseFloat(activity);

    if (!a || !w || !h || a < 14 || a > 90 || w < 30 || w > 280 || h < 110 || h > 240) {
      setCalError('Enter valid age (14–90), weight (30–280 kg), and height (110–240 cm).');
      setCalResult(null);
      return;
    }

    setCalError('');
    // Mifflin-St Jeor Equation
    const bmr =
      gender === 'male'
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const maintenance = Math.round(bmr * mult);
    setCalResult({
      bmr: Math.round(bmr),
      maintenance,
      cut: Math.max(1200, maintenance - 450),
      bulk: maintenance + 300,
    });
  };

  return (
    <div>
      <PageHero
        eyebrow="Interactive Utilities"
        title="Fitness"
        accent="Tools"
        subtitle="Calculate your Body Mass Index and estimated daily calorie targets with validated formulas."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* BMI Calculator */}
            <div className="luxury-card" style={{ padding: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--gold)', marginBottom: 10 }}>
                <Calculator size={20} />
                <span style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  BMI Calculator
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', marginBottom: 10 }}>
                Body Mass Index
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 24 }}>
                Quickly assess weight-to-height ratio. Note that BMI does not distinguish between
                muscle mass and body fat.
              </p>

              <form onSubmit={handleBmiSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="bmi-weight">
                    Weight (kg)
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    className="form-control"
                    placeholder="e.g. 74"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="bmi-height">
                    Height (cm)
                  </label>
                  <input
                    id="bmi-height"
                    type="number"
                    className="form-control"
                    placeholder="e.g. 176"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(e.target.value)}
                  />
                </div>

                {bmiError && <p className="form-error" style={{ marginBottom: 14 }}>{bmiError}</p>}

                <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                  Calculate BMI
                </button>
              </form>

              {bmiResult && (
                <div
                  style={{
                    marginTop: 24,
                    padding: 20,
                    background: '#0b0b0b',
                    border: '1px solid var(--gold-border)',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                      Your BMI Score
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.6rem', color: 'var(--gold)', lineHeight: 1 }}>
                      {bmiResult.value}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                      Classification
                    </div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#fff' }}>
                      {bmiResult.category}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Daily Calorie Calculator */}
            <div className="luxury-card" style={{ padding: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--gold)', marginBottom: 10 }}>
                <Flame size={20} />
                <span style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Calorie Estimator
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', marginBottom: 10 }}>
                Daily Calorie Needs
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 24 }}>
                Uses the Mifflin-St Jeor equation multiplied by your weekly training activity.
              </p>

              <form onSubmit={handleCalorieSubmit} noValidate>
                <div className="grid-2" style={{ gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="cal-age">
                      Age (Years)
                    </label>
                    <input
                      id="cal-age"
                      type="number"
                      className="form-control"
                      placeholder="e.g. 27"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="cal-gender">
                      Biological Sex
                    </label>
                    <select
                      id="cal-gender"
                      className="form-control"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="grid-2" style={{ gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="cal-weight">
                      Weight (kg)
                    </label>
                    <input
                      id="cal-weight"
                      type="number"
                      className="form-control"
                      placeholder="e.g. 74"
                      value={calWeight}
                      onChange={(e) => setCalWeight(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="cal-height">
                      Height (cm)
                    </label>
                    <input
                      id="cal-height"
                      type="number"
                      className="form-control"
                      placeholder="e.g. 176"
                      value={calHeight}
                      onChange={(e) => setCalHeight(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="cal-activity">
                    Activity Level
                  </label>
                  <select
                    id="cal-activity"
                    className="form-control"
                    value={activity}
                    onChange={(e) => setActivity(e.target.value)}
                  >
                    {ACTIVITY_MULTIPLIERS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {calError && <p className="form-error" style={{ marginBottom: 14 }}>{calError}</p>}

                <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                  Estimate Daily Calories
                </button>
              </form>

              {calResult && (
                <div
                  style={{
                    marginTop: 24,
                    padding: 20,
                    background: '#0b0b0b',
                    border: '1px solid var(--gold-border)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, textAlign: 'center', marginBottom: 14 }}>
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Fat Loss</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: '#fff' }}>
                        {calResult.cut}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>kcal/day</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--gold)', textTransform: 'uppercase' }}>Maintenance</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--gold)' }}>
                        {calResult.maintenance}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>kcal/day</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Lean Gain</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: '#fff' }}>
                        {calResult.bulk}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>kcal/day</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                    <Activity size={13} style={{ display: 'inline', marginRight: 6 }} />
                    Estimated Basal Metabolic Rate (BMR): <strong>{calResult.bmr} kcal/day</strong>
                  </div>
                </div>
              )}

              <div className="demo-notice" style={{ marginTop: 20, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <AlertTriangle size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>Estimation Limitations:</strong> Calorie outputs are general mathematical
                  estimates (Mifflin-St Jeor) and do not account for body-fat percentage, medical
                  conditions, hormonal factors, or metabolic adaptation. Consult a qualified
                  nutritionist or physician before starting an aggressive deficit or surplus.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
