import React, { useState , useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';


function QuestionMapView() {
  const [selectedCategory, setSelectedCategory] = useState('IT Support');
  const [searchInput, setSearchInput] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchMode, setSearchMode] = useState(false);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const queryFromHome = searchParams.get("query");

  useEffect(() => {
    if (queryFromHome && queryFromHome.trim() !== '') {
      setSearchInput(queryFromHome);
      const results = filterQuestions(queryFromHome);
      setSearchResults(results);
      setSearchMode(true);
    }
  }, [queryFromHome]);


  const questionsData = {
    'IT Support': [
      { id: 'resetNetID', text: 'Reset NetID password', type: 'external', url: 'https://services.northwestern.edu/TDClient/30/Portal/KB/ArticleDet?ID=1399' },
      { id: 'wifiNotWorking', text: 'Wi-Fi not working', type: 'external', url: 'https://services.northwestern.edu/TDClient/30/Portal/KB/ArticleDet?ID=1851' },
      { id: 'serviceDeskLocation', text: 'Service Desk location', type: 'external', url: 'https://www.it.northwestern.edu/support/service-desk/' },
    ],
    'OISS': [
      { id: 'extendF1', text: 'Extend F-1 visa', type: 'external', url: 'https://www.northwestern.edu/international/international-students/about-student-visas/extending-visa-status.html' },
      { id: 'optApplication', text: 'OPT application steps', type: 'external', url: 'https://www.northwestern.edu/international/international-students/student-employment/opt-f1-students/' },
      { id: 'pickupI20', text: 'Pick up I-20', type: 'external', url: 'https://www.northwestern.edu/international/international-students/steps-newly-admitted/immigration-document-request.html' },
    ],
    'Libraries': [
      { id: 'openingHours', text: 'Opening hours', type: 'external', url: 'https://www.library.northwestern.edu/visit/hours/' },
      { id: 'bookStudyRoom', text: 'Book a study room', type: 'external', url: 'https://www.library.northwestern.edu/visit/classrooms/' },
      { id: 'subjectLibrarian', text: 'Subject librarian', type: 'external', url: 'https://www.library.northwestern.edu/research/subject-librarians/' },
    ],
    'Health Services': [
      { id: 'scheduleAppointment', text: 'Schedule appointment', type: 'external', url: 'https://www.northwestern.edu/healthservice-evanston/about-nuhs/schedule-an-appointment/' },
      { id: 'patientPortal', text: 'Patient portal', type: 'external', url: 'https://mynm.nm.org/MyChart/Authentication/Login' },
      { id: 'immunizationRequirements', text: 'Immunization requirements', type: 'external', url: 'https://www.northwestern.edu/purple-prep/prepare/health-requirements.html' },
    ],
    'Campus Life': [
      { id: 'diningHours', text: 'Dining hours', type: 'external', url: 'https://www.northwestern.edu/norris/about/hours.html' },
      { id: 'studentOrganizations', text: 'Student organizations', type: 'external', url: 'https://www.northwestern.edu/studentorgs/' },
      { id: 'campusMap', text: 'Campus map', type: 'external', url: 'https://maps.northwestern.edu/evanston' },
    ],
    'Housing': [
      { id: 'onCampusHousing', text: 'On-campus housing options', type: 'external', url: 'https://www.northwestern.edu/living/residential-experience/housing-options/' },
      { id: 'offCampusHousing', text: 'Off-campus housing resources', type: 'external', url: 'https://www.northwestern.edu/offcampus/housing/find-housing.html' },
      { id: 'housingApplication', text: 'Housing application', type: 'external', url: 'https://www.northwestern.edu/living/incoming-undergraduates/housing-assignments/' },
    ],
  };


  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchMode(false);
  };

  const handleQuestionClick = async (questionText) => {
    const userEmail = 'test@example.com';
    try {
      const response = await fetch(`${BASE_URL}/api/history`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, search_query: questionText }),
      });

      if (!response.ok) throw new Error('Failed to record history');
      console.log('✅ History recorded successfully');
    } catch (error) {
      console.error('❌ Failed to record history:', error);
    }
  };

  const filterQuestions = (keyword) => {
    const lowerKeyword = keyword.toLowerCase();
    const matches = [];

    Object.entries(questionsData).forEach(([category, questions]) => {
      questions.forEach((q) => {
        if (q.text.toLowerCase().includes(lowerKeyword)) {
          matches.push({ ...q, category });
        }
      });
    });

    return matches;
  };

  const handleSearchClick = async () => {
    const trimmed = searchInput.trim();
    if (!trimmed) return;

    const userEmail = 'test@example.com';

    try {
      const response = await fetch(`${BASE_URL}/api/history`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, search_query: trimmed }),
      });

      if (!response.ok) throw new Error('Failed to record search history');
      console.log('✅ Search history recorded successfully');
    } catch (error) {
      console.error('❌ Failed to record search history:', error);
    }

    const results = filterQuestions(trimmed);
    setSearchResults(results);
    setSearchMode(true);
  };

  return (
    <div className="container-fluid" style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <h1 className="display-4 fw-bold mb-4 search-title text-purple text-center" style={{ marginTop: '2rem' }}>Question Map</h1>
      
      <div className="input-group mb-5 w-75 mx-auto" style={{ maxWidth: '600px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Type your question"
          id="questionMapSearchInput"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button
          className="btn btn-brand"
          type="button"
          id="questionMapSearchButton"
          onClick={handleSearchClick}
        >
          Search
        </button>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-3">
          <div className="card shadow-sm quick-card">
            <div className="card-body">
              <h5 className="card-title text-purple">Question Map</h5>
              <ul className="list-group list-group-flush">
                {Object.keys(questionsData).map((category) => {
                  const isHighlightedCategory =
                    searchMode && searchResults.some((q) => q.category === category);

                  return (
                    <li
                      key={category}
                      className={`list-group-item bg-transparent ${selectedCategory === category ? 'active-category' : ''}`}
                      onClick={() => handleCategoryClick(category)}
                      style={{ cursor: 'pointer' }}
                    >
                      <button
                        type="button"
                        className="btn btn-link text-purple"
                        style={{
                          textDecoration: 'none',
                          fontWeight:
                            selectedCategory === category || isHighlightedCategory ? 'bold' : 'normal',
                        }}
                      >
                        {category}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card shadow-sm quick-card">
            <div className="card-body">
              {searchMode ? (
                <>
                  <h5 className="card-title text-purple">Search Results</h5>
                  <ul className="list-unstyled quick-qa">
                    {searchResults.length > 0 ? (
                      searchResults.map((q) => (
                        <li key={`${q.category}-${q.id}`}>
                          {q.type === 'external' ? (
                            <a
                              href={q.url}
                              className="card-link"
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => handleQuestionClick(q.text)}
                            >
                              [{q.category}] {q.text}
                            </a>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-link card-link"
                              onClick={() => handleQuestionClick(q.text)}
                            >
                              [{q.category}] {q.text}
                            </button>
                          )}
                        </li>
                      ))
                    ) : (
                      <li>No matching questions found.</li>
                    )}
                  </ul>
                  <p className="mt-3 text-muted">
                    Showing results across all categories. Click a category on the left to browse manually.
                  </p>
                </>
              ) : (
                <>
                  <h5 className="card-title text-purple">{selectedCategory} Questions</h5>
                  <ul className="list-unstyled quick-qa">
                    {questionsData[selectedCategory].map((q) => (
                      <li key={q.id}>
                        {q.type === 'external' ? (
                          <a
                            href={q.url}
                            className="card-link"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => handleQuestionClick(q.text)}
                          >
                            {q.text}
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-link card-link"
                            onClick={() => handleQuestionClick(q.text)}
                          >
                            {q.text}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4">
                    {selectedCategory === 'IT Support'
                      ? 'Click on a question above or select another category.'
                      : 'Select a category from the left to see related questions.'}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuestionMapView;
