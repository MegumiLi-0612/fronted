// src/components/HomeView.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function HomeView() {
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();
  const { email } = useAuth();

  const apiUrl =
    process.env.NODE_ENV === 'production'
      ? process.env.REACT_APP_API_URL
      : 'http://localhost:5001';

  const handleSearchClick = async () => {
    const trimmedInput = searchInput.trim();
    if (!trimmedInput) return;

    const userEmail = email || 'test@example.com';

    try {
      const response = await fetch(`${apiUrl}/api/history`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userEmail,
          search_query: trimmedInput,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to record search history');
      }

      console.log('✅ Search history recorded successfully from HomeView');
    } catch (error) {
      console.error('❌ Failed to record search history from HomeView:', error);
    }

    navigate(`/question-map?query=${encodeURIComponent(trimmedInput)}`);
  };

  return (
    <div className="container-fluid py-5 d-flex flex-column align-items-center home-top" id="homeView">
      <h1 className="display-4 fw-bold mb-4 search-title">Wildcat Guide</h1>
      <div className="input-group mb-5 w-75">
        <input
          type="text"
          className="form-control"
          placeholder="Type your question"
          id="searchInput"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button
          className="btn btn-brand"
          type="button"
          id="searchButton"
          onClick={handleSearchClick}
        >
          Search
        </button>
      </div>

      <div className="row w-75 g-4" id="cardsContainer">
  {/* IT Support Card */}
  <div className="col-md-6 col-lg-4">
    <div className="card shadow-sm h-100 quick-card">
      <div className="card-body">
        <h5 className="card-title text-purple">IT Support</h5>
        <ul className="list-unstyled quick-qa">
          <li>
            <a
              href="https://services.northwestern.edu/TDClient/30/Portal/KB/ArticleDet?ID=1399"
              className="card-link"
              id="resetNetID"
              target="_blank"
              rel="noopener noreferrer"
            >
              Reset NetID password
            </a>
          </li>
          <li>
            <a
              href="https://services.northwestern.edu/TDClient/30/Portal/KB/ArticleDet?ID=1851"
              className="card-link"
              id="wifiNotWorking"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wi-Fi not working
            </a>
          </li>
          <li>
            <a
              href="https://www.it.northwestern.edu/support/service-desk/"
              className="card-link"
              id="serviceDeskLocation"
              target="_blank"
              rel="noopener noreferrer"
            >
              Service Desk location
            </a>
          </li>
        </ul>
        <Link to="/ask-more" className="mt-3 ask-more-link" id="askMoreIT">Ask More</Link>
      </div>
    </div>
  </div>

  {/* OISS Card */}
  <div className="col-md-6 col-lg-4">
    <div className="card shadow-sm h-100 quick-card">
      <div className="card-body">
        <h5 className="card-title text-purple">OISS</h5>
        <ul className="list-unstyled quick-qa">
          <li>
            <a
              href="https://www.northwestern.edu/international/international-students/about-student-visas/extending-visa-status.html"
              className="card-link"
              id="extendF1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Extend F-1 visa
            </a>
          </li>
          <li>
            <a
              href="https://www.northwestern.edu/international/international-students/student-employment/opt-f1-students/"
              className="card-link"
              id="optApplication"
              target="_blank"
              rel="noopener noreferrer"
            >
              OPT application steps
            </a>
          </li>
          <li>
            <a
              href="https://www.northwestern.edu/international/international-students/steps-newly-admitted/immigration-document-request.html"
              className="card-link"
              id="pickupI20"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pick up I-20
            </a>
          </li>
        </ul>
        <Link to="/ask-more" className="mt-3 ask-more-link" id="askMoreOISS">Ask More</Link>
      </div>
    </div>
  </div>

  {/* Libraries Card */}
  <div className="col-md-6 col-lg-4">
    <div className="card shadow-sm h-100 quick-card">
      <div className="card-body">
        <h5 className="card-title text-purple">Libraries</h5>
        <ul className="list-unstyled quick-qa">
          <li>
            <a
              href="https://www.library.northwestern.edu/visit/hours/"
              className="card-link"
              id="openingHours"
              target="_blank"
              rel="noopener noreferrer"
            >
              Opening hours
            </a>
          </li>
          <li>
            <a
              href="https://www.library.northwestern.edu/visit/classrooms/"
              className="card-link"
              id="bookStudyRoom"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a study room
            </a>
          </li>
          <li>
            <a
              href="https://www.library.northwestern.edu/research/subject-librarians/"
              className="card-link"
              id="subjectLibrarian"
              target="_blank"
              rel="noopener noreferrer"
            >
              Subject librarian
            </a>
          </li>
        </ul>
        <Link to="/ask-more" className="mt-3 ask-more-link" id="askMoreLibraries">Ask More</Link>
      </div>
    </div>
  </div>

  {/* Health Services Card */}
  <div className="col-md-6 col-lg-4">
    <div className="card shadow-sm h-100 quick-card">
      <div className="card-body">
        <h5 className="card-title text-purple">Health Services</h5>
        <ul className="list-unstyled quick-qa">
          <li>
            <a
              href="https://www.northwestern.edu/healthservice-evanston/about-nuhs/schedule-an-appointment/"
              className="card-link"
              id="scheduleAppointment"
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule appointment
            </a>
          </li>
          <li>
            <a
              href="https://mynm.nm.org/MyChart/Authentication/Login"
              className="card-link"
              id="patientPortal"
              target="_blank"
              rel="noopener noreferrer"
            >
              Patient portal
            </a>
          </li>
          <li>
            <a
              href="https://www.northwestern.edu/purple-prep/prepare/health-requirements.html"
              className="card-link"
              id="immunizationRequirements"
              target="_blank"
              rel="noopener noreferrer"
            >
              Immunization requirements
            </a>
          </li>
        </ul>
        <Link to="/ask-more" className="mt-3 ask-more-link" id="askMoreHealth">Ask More</Link>
      </div>
    </div>
  </div>

  {/* Campus Life Card */}
  <div className="col-md-6 col-lg-4">
    <div className="card shadow-sm h-100 quick-card">
      <div className="card-body">
        <h5 className="card-title text-purple">Campus Life</h5>
        <ul className="list-unstyled quick-qa">
          <li>
            <a
              href="https://www.northwestern.edu/norris/about/hours.html"
              className="card-link"
              id="diningHours"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dining hours
            </a>
          </li>
          <li>
            <a
              href="https://www.northwestern.edu/studentorgs/"
              className="card-link"
              id="studentOrganizations"
              target="_blank"
              rel="noopener noreferrer"
            >
              Student organizations
            </a>
          </li>
          <li>
            <a
              href="https://maps.northwestern.edu/evanston"
              className="card-link"
              id="campusMap"
              target="_blank"
              rel="noopener noreferrer"
            >
              Campus map
            </a>
          </li>
        </ul>
        <Link to="/ask-more" className="mt-3 ask-more-link" id="askMoreCampusLife">Ask More</Link>
      </div>
    </div>
  </div>

  {/* Housing Card */}
  <div className="col-md-6 col-lg-4">
    <div className="card shadow-sm h-100 quick-card">
      <div className="card-body">
        <h5 className="card-title text-purple">Housing</h5>
        <ul className="list-unstyled quick-qa">
          <li>
            <a
              href="https://www.northwestern.edu/living/residential-experience/housing-options/"
              className="card-link"
              id="onCampusHousing"
              target="_blank"
              rel="noopener noreferrer"
            >
              On-campus housing options
            </a>
          </li>
          <li>
            <a
              href="https://www.northwestern.edu/offcampus/housing/find-housing.html"
              className="card-link"
              id="offCampusHousing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Off-campus housing resources
            </a>
          </li>
          <li>
            <a
              href="https://www.northwestern.edu/living/incoming-undergraduates/housing-assignments/"
              className="card-link"
              id="housingApplication"
              target="_blank"
              rel="noopener noreferrer"
            >
              Housing application
            </a>
          </li>
        </ul>
        <Link to="/ask-more" className="mt-3 ask-more-link" id="askMoreHousing">Ask More</Link>
      </div>
    </div>
  </div>
</div>

    </div>
  );
}

export default HomeView;
