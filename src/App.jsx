
import { useState } from "react";
import "./App.css";

// Load CAPTCHA images from src/assets
const captchaFiles = import.meta.glob(
  "./assets/*.jpeg",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Create CAPTCHA list
const captchaList = Object.entries(captchaFiles).map(
  ([path, image]) => ({
    image,
    answer: path.split("/").pop().replace(".jpeg", ""),
  })
);

// Random CAPTCHA selector
function getRandomCaptcha() {
  if (captchaList.length === 0) return null;

  return captchaList[
    Math.floor(Math.random() * captchaList.length)
  ];
}

// Student Information
const student = {
  id: "2010851501-117ff8e180831fc5bbfbd98d063844ddf844df7fd4d43967e4d3dd97e4b3dd97181aa11",
  board: "DHAKA",
  serial: "",
  registration: "2010851501 / 2022-23",
  exam: "SSC",
  year: "2024",
  name: "MD. Toufiq Islam",
  father: "MD. Abdul halim",
  mother: "MST. Hera Begum",
  roll: "446227",
  group: "Humaneties",
  gpa: "4.94",
  dob: "30-12-2007",
};

function App() {

  const [currentCaptcha, setCurrentCaptcha] = useState(
    () => getRandomCaptcha()
  );

  const [captchaInput, setCaptchaInput] = useState("");

  // Document ID will appear automatically
  const [documentId, setDocumentId] = useState(student.id);

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Refresh CAPTCHA
  const refreshCaptcha = () => {

    if (captchaList.length === 0) {
      setError("CAPTCHA images not found!");
      return;
    }

    let nextCaptcha = getRandomCaptcha();

    // Avoid same image twice
    if (captchaList.length > 1) {
      while (
        nextCaptcha.answer === currentCaptcha?.answer
      ) {
        nextCaptcha = getRandomCaptcha();
      }
    }

    setCurrentCaptcha(nextCaptcha);
    setCaptchaInput("");
    setError("");
  };

  // Submit verification
  const handleSubmit = (e) => {

    e.preventDefault();
    setError("");

    // Check CAPTCHA
    if (
      !currentCaptcha ||
      captchaInput.trim() !== currentCaptcha.answer
    ) {
      setError("Incorrect CAPTCHA! Please try again.");
      refreshCaptcha();
      return;
    }

    // Check Document ID
    if (documentId.trim() !== student.id) {
      setError("Document ID not found!");
      return;
    }

    // Open second page
    setResult(student);
  };

  // Back to first page
  const goBack = () => {

    setResult(null);
    setDocumentId(student.id);
    setCaptchaInput("");
    setError("");
    setCurrentCaptcha(getRandomCaptcha());

  };

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">

        <img
          src="/favicon.png"
          alt="Logo"
          className="logo"
        />

        <div className="header-text">

          <h3>
            WEB BASED DOCUMENT VERIFICATION SYSTEM
          </h3>

          <p>
            Records are preserved in a Secure Private Blockchain Network
          </p>

        </div>

      </header>

      <main className="main">

        {!result ? (

          /* FIRST PAGE */
          <form
            className="form-box"
            onSubmit={handleSubmit}
          >

            <div className="form-heading">
              Please provide the following information to view document
            </div>

            {/* DOCUMENT AUTHORITY */}
            <label>Document Authority</label>

            <select>
              <option>
                Board of Intermediate and Secondary Education, Dhaka
              </option>

              <option>Select One</option>
            </select>

            {/* DOCUMENT TYPE */}
            <label>Type of Document</label>

            <select>
              <option>Certificate</option>
              <option>Select One</option>
            </select>

            {/* DOCUMENT ID */}
            <label>Document ID</label>

            <input
              type="text"
              placeholder="Enter Document ID"
              value={documentId}
              onChange={(e) =>
                setDocumentId(e.target.value)
              }
            />

            {/* CAPTCHA LABEL */}


            {/* RANDOM CAPTCHA IMAGE */}
            <div className="captcha-row">
              <label>
                Robot Prevention Technique (CAPTCHA)
              </label>

              <div className="captcha">

                {currentCaptcha && (
                  <img
                    src={currentCaptcha.image}
                    alt="CAPTCHA"
                    className="captcha-image"
                  />
                )}

              </div>

              <button
                type="button"
                className="refresh-btn"
                onClick={refreshCaptcha}
              >
                ↻ Click to load another image
              </button>

            </div>

            {/* CAPTCHA INPUT */}
            <input
              className="inputbox"
              type="text"
              placeholder="Type the digits visible above"
              value={captchaInput}
              onChange={(e) =>
                setCaptchaInput(e.target.value)
              }
              required
              autoComplete="off"
            />

            {/* ERROR MESSAGE */}
            {error && (
              <div className="error">
                {error}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="submit-btn"
            >
              View Document Info
            </button>

          </form>

        ) : (

          /* SECOND PAGE */
          <div className="result-section">

            <div className="result-card">

              <ResultRow
                label="Board Name"
                value={result.board}
              />

              <ResultRow
                label="Certificate Serial"
                value={result.serial}
              />

              <ResultRow
                label="Registration / Session"
                value={result.registration}
              />

              <ResultRow
                label="Exam Name"
                value={result.exam}
              />

              <ResultRow
                label="Exam Year"
                value={result.year}
              />

              <ResultRow
                label="Name"
                value={result.name}
              />

              <ResultRow
                label="Father"
                value={result.father}
              />

              <ResultRow
                label="Mother"
                value={result.mother}
              />

              <ResultRow
                label="Roll No."
                value={result.roll}
              />

              <ResultRow
                label="Group"
                value={result.group}
              />

              <ResultRow
                label="GPA"
                value={result.gpa}
              />

              <ResultRow
                label="Date of Birth"
                value={result.dob}
              />

            </div>

          </div>

        )}

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <p>
          Powered by Board of Intermediate and Secondary Education, Dhaka
        </p>

        <p>
          Technical Assistance: Department of Engineering Works Limited
        </p>

        <p>
          © All rights reserved
        </p>

      </footer>

    </div>
  );
}

// Result Row Component
function ResultRow({ label, value }) {

  return (
    <div className="result-row">

      <span>{label}:</span>

      <strong>{value}</strong>

    </div>
  );
}

export default App;
