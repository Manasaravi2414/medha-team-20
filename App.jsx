import { useEffect, useState } from 'react';

const translations = {
  English: {
    welcome: 'Welcome to Kisaan Mitra',
    selectRole: 'Select Role',
    farmer: 'Farmer',
    expert: 'Expert',
    language: 'Language',
    login: 'Login',
    mobile: 'Mobile Number',
    district: 'District',
    cropType: 'Crop Type',
    soilType: 'Soil Type',
    areaSize: 'Area Size (acres)',
    description: 'Issue Description',
    postProblem: 'Post Problem',
    askAI: 'Ask AI',
    getSuggestion: 'Get Suggestion',
    problems: 'Problems',
    responses: 'Responses',
    successStories: 'Success Stories',
    respond: 'Respond',
    reply: 'Reply',
    submit: 'Submit',
    signOut: 'Sign Out',
    myProblems: 'My Posted Problems',
    latestResponse: 'Latest response',
    urgency: 'Urgency',
    mediaUpload: 'Upload Image / Video / Audio (placeholder)',
    verifiedExpert: 'Verified Expert',
    like: 'Like',
    comment: 'Comment',
    kycId: 'KYC ID',
    expertName: 'Expert Name'
  },
  Hindi: {
    welcome: 'Kisaan Mitra में आपका स्वागत है',
    selectRole: 'भूमिका चुनें',
    farmer: 'किसान',
    expert: 'विशेषज्ञ',
    language: 'भाषा',
    login: 'लॉगिन',
    mobile: 'मोबाइल नंबर',
    district: 'जिला',
    cropType: 'फसल प्रकार',
    soilType: 'मिट्टी का प्रकार',
    areaSize: 'क्षेत्रफल (एकड़ में)',
    description: 'समस्या का वर्णन',
    postProblem: 'समस्या पोस्ट करें',
    askAI: 'AI से पूछें',
    getSuggestion: 'सुझाव लें',
    problems: 'समस्याएं',
    responses: 'प्रतिक्रियाएं',
    successStories: 'सक्सेस स्टोरीज़',
    respond: 'जवाब दें',
    reply: 'जवाब',
    submit: 'जमा करें',
    signOut: 'लॉग आउट',
    myProblems: 'मेरी पोस्ट की गई समस्याएं',
    latestResponse: 'नवीनतम प्रतिक्रिया',
    urgency: 'तत्कालता',
    mediaUpload: 'इमेज / वीडियो / ऑडियो अपलोड करें (placeholder)',
    verifiedExpert: 'सत्यापित विशेषज्ञ',
    like: 'लाइक',
    comment: 'टिप्पणी',
    kycId: 'KYC आईडी',
    expertName: 'विशेषज्ञ का नाम'
  },
  Telugu: {
    welcome: 'Kisaan Mitra కు స్వాగతం',
    selectRole: 'పాత్రను ఎంచుకోండి',
    farmer: 'రైతు',
    expert: 'నిపుణుడు',
    language: 'భాష',
    login: 'లాగిన్',
    mobile: 'మొబైల్ నెంబర్',
    district: 'జిల్లా',
    cropType: 'పంట రకం',
    soilType: 'భూమి రకం',
    areaSize: 'ఏకరాల్లో ప్రదేశం',
    description: 'ప్రమాద వివరణ',
    postProblem: 'సమస్య పోస్ట్ చేయండి',
    askAI: 'AI కి అడగండి',
    getSuggestion: 'సలహా పొందండి',
    problems: 'సమస్యలు',
    responses: 'ప్రతిస్పందనలు',
    successStories: 'సక్సెస్ స్టోరీలు',
    respond: 'స్పందించు',
    reply: 'స్పందన',
    submit: 'సబ్మిట్',
    signOut: 'లాగ్ అవుట్',
    myProblems: 'నా పోస్ట్ చేసిన సమస్యలు',
    latestResponse: 'తాజా స్పందన',
    urgency: 'తక్షణ తీవ్రత',
    mediaUpload: 'చిత్రం / వీడియో / ఆడియో అప్లోడ్ చేయండి (placeholder)',
    verifiedExpert: 'ప్రమాణీకరించబడిన నిపుణుడు',
    like: 'లైక్',
    comment: 'కామెంట్',
    kycId: 'KYC ఐడి',
    expertName: 'నిపుణుడి పేరు'
  }
};

const apiUrl = 'http://localhost:4000';

function App() {
  const [role, setRole] = useState('farmer');
  const [language, setLanguage] = useState('English');
  const [page, setPage] = useState('login');
  const [currentProfile, setCurrentProfile] = useState(null);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [kycId, setKycId] = useState('');
  const [district, setDistrict] = useState('Hyderabad');
  const [cropType, setCropType] = useState('rice');
  const [soilType, setSoilType] = useState('loamy');
  const [areaSize, setAreaSize] = useState('2');
  const [urgency, setUrgency] = useState('normal');
  const [description, setDescription] = useState('Leaves are yellow on one side of the plant.');
  const [mediaFile, setMediaFile] = useState(null);
  const [farmer, setFarmer] = useState(null);
  const [expert, setExpert] = useState(null);
  const [problems, setProblems] = useState([]);
  const [myProblems, setMyProblems] = useState([]);
  const [stories, setStories] = useState([]);
  const [aiInput, setAiInput] = useState('Leaf is yellow');
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [replyTextByProblem, setReplyTextByProblem] = useState({});
  const [replyMediaByProblem, setReplyMediaByProblem] = useState({});
  const [similarProblems, setSimilarProblems] = useState([]);
  const [expertFilterCrop, setExpertFilterCrop] = useState('');
  const [expertFilterUrgency, setExpertFilterUrgency] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [isRecordingReply, setIsRecordingReply] = useState(false);
  const [mediaRecorderReply, setMediaRecorderReply] = useState(null);
  const [recordedChunksReply, setRecordedChunksReply] = useState([]);

  const t = translations[language];

  useEffect(() => {
    fetchStories();
  }, []);

  const showToast = (message) => {
    setAiSuggestion(message);
    setTimeout(() => setAiSuggestion(''), 3500);
  };

  const fetchStories = async () => {
    const response = await fetch(`${apiUrl}/stories`);
    const data = await response.json();
    setStories(data);
  };

  const fetchProblems = async (query = {}) => {
    const queryString = new URLSearchParams(query).toString();
    const response = await fetch(`${apiUrl}/problems?${queryString}`);
    const data = await response.json();
    setProblems(data);
  };

  const fetchMyProblems = async (farmerId) => {
    const response = await fetch(`${apiUrl}/problems?farmerId=${encodeURIComponent(farmerId)}`);
    const data = await response.json();
    setMyProblems(data);
  };

  const loadProblems = async () => {
    const query = { district: expert?.district || district };
    if (expertFilterCrop) query.cropType = expertFilterCrop;
    if (expertFilterUrgency) query.urgency = expertFilterUrgency;
    await fetchProblems(query);
  };

  const handleLogin = async () => {
    setErrorMessage('');
    if (role === 'farmer') {
      const response = await fetch(`${apiUrl}/auth/login-farmer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, language })
      });
      const data = await response.json();
      if (!response.ok || !data.farmer) {
        setErrorMessage(data.error || 'Farmer login failed.');
        return;
      }
      setFarmer(data.farmer);
      setSimilarProblems([]);
      setPage('farmerDashboard');
      fetchMyProblems(data.farmer.id);
    } else {
      const response = await fetch(`${apiUrl}/auth/login-expert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: email || `${mobile}@example.com`, district, crops: [cropType], kycId })
      });
      const data = await response.json();
      if (!response.ok || !data.expert) {
        setErrorMessage(data.error || 'Expert login failed.');
        return;
      }
      setExpert(data.expert);
      setPage('expertDashboard');
      setErrorMessage('');
      loadProblems();
    }
  };

  const handleLogout = () => {
    setPage('login');
    setFarmer(null);
    setExpert(null);
    setMyProblems([]);
    setProblems([]);
    setSimilarProblems([]);
    setReplyTextByProblem({});
    setReplyMediaByProblem({});
    setCurrentProfile(null);
    setMediaFile(null);
    setIsRecording(false);
    setMediaRecorder(null);
    setRecordedChunks([]);
    setIsRecordingReply(false);
    setMediaRecorderReply(null);
    setRecordedChunksReply([]);
  };

  const handlePostProblem = async () => {
    if (!farmer) return;
    const formData = new FormData();
    formData.append('farmerId', farmer.id);
    formData.append('district', district);
    formData.append('cropType', cropType);
    formData.append('soilType', soilType);
    formData.append('areaSize', areaSize);
    formData.append('description', description);
    formData.append('urgency', urgency);
    if (mediaFile) {
      formData.append('media', mediaFile);
    }
    const response = await fetch(`${apiUrl}/problems`, {
      method: 'POST',
      body: formData
    });
    const data = await response.json();
    if (!response.ok) {
      setErrorMessage(data.error || 'Problem submission failed.');
      return;
    }
    setMyProblems((prev) => [data.problem, ...prev]);
    setSimilarProblems(data.similarProblems || []);
    setPage('farmerDashboard');
    setMediaFile(null);
    showToast('Problem posted; relevant experts are notified by district.');
  };

  const askAi = async () => {
    const response = await fetch(`${apiUrl}/suggest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: aiInput })
    });
    const data = await response.json();
    setAiSuggestion(data.suggestion);
  };

  const respondToProblem = async (problemId) => {
    if (!expert) return;
    const formData = new FormData();
    formData.append('expertId', expert.id);
    formData.append('replyText', replyTextByProblem[problemId] || '');
    const mediaFile = replyMediaByProblem[problemId];
    if (mediaFile) {
      formData.append('media', mediaFile);
    }
    const response = await fetch(`${apiUrl}/problems/${problemId}/respond`, {
      method: 'POST',
      body: formData
    });
    const data = await response.json();
    setProblems((prev) => prev.map((item) => (item.id === data.problem.id ? data.problem : item)));
    setReplyTextByProblem((prev) => ({ ...prev, [problemId]: '' }));
    setReplyMediaByProblem((prev) => ({ ...prev, [problemId]: null }));
    showToast('Response submitted to the farmer.');
  };

  const likeStory = async (id) => {
    await fetch(`${apiUrl}/stories/${id}/like`, { method: 'POST' });
    fetchStories();
  };

  const commentStory = async (id) => {
    await fetch(`${apiUrl}/stories/${id}/comment`, { method: 'POST' });
    fetchStories();
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setMediaFile(blob);
        setRecordedChunks([]);
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Could not access microphone. Please allow permissions.');
    }
  };

  const startRecordingReply = async (problemId) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setReplyMediaByProblem((prev) => ({ ...prev, [problemId]: blob }));
        setRecordedChunksReply([]);
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start();
      setMediaRecorderReply(recorder);
      setIsRecordingReply(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Could not access microphone. Please allow permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      setMediaRecorder(null);
    }
  };

  const stopRecordingReply = () => {
    if (mediaRecorderReply) {
      mediaRecorderReply.stop();
      setIsRecordingReply(false);
      setMediaRecorderReply(null);
    }
  };

  useEffect(() => {
    if (expert && page === 'expertDashboard') {
      loadProblems();
    }
  }, [expert, page]);

  const viewFarmerProfile = async (farmerId) => {
    const response = await fetch(`${apiUrl}/farmers/${farmerId}`);
    const farmer = await response.json();
    const problemsResponse = await fetch(`${apiUrl}/problems?farmerId=${encodeURIComponent(farmerId)}`);
    const problems = await problemsResponse.json();
    setCurrentProfile({ ...farmer, problems });
    setPage('profile');
  };

  const viewExpertProfile = async (expertId) => {
    const response = await fetch(`${apiUrl}/experts/${expertId}`);
    const data = await response.json();
    setCurrentProfile(data);
    setPage('profile');
  };

  const expertLoginFields = (
    <>
      <div>
        <label className="block text-sm font-medium text-slate-700">{t.expertName}</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" placeholder="Dr. Priya" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">{t.kycId}</label>
        <input value={kycId} onChange={(e) => setKycId(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" placeholder="KYC123456" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" placeholder="expert@example.com" />
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-green-50 to-blue-50 text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8 flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-green-700 to-emerald-600 p-8 shadow-lg md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="text-5xl">🌾</div>
            <div>
              <h1 className="text-4xl font-bold text-white">{t.welcome}</h1>
              <p className="mt-2 text-green-100">Growing together with farmers and experts</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={handleLogout} className="rounded-full bg-red-600 px-6 py-2 text-white font-medium hover:bg-red-700 shadow-md transition">
              {t.signOut}
            </button>
            <div className="rounded-2xl bg-white bg-opacity-90 px-4 py-2 shadow-md">
              <label className="mr-2 font-semibold text-green-700">{t.language}:</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-xl border-2 border-green-600 bg-white px-3 py-1 font-medium text-green-700">
                <option>English</option>
                <option>Hindi</option>
                <option>Telugu</option>
              </select>
            </div>
          </div>
        </header>

        {page === 'login' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <section className="rounded-3xl bg-white p-8 shadow-lg border-4 border-green-200">
              <div className="mb-6 flex items-center gap-3">
                <div className="text-4xl">👨‍🌾</div>
                <h2 className="text-3xl font-bold text-green-700">{t.selectRole}</h2>
              </div>
              <div className="mt-8 flex flex-col gap-4">
                <button 
                  onClick={() => setRole('farmer')} 
                  className={`rounded-3xl px-6 py-5 text-lg font-bold transition transform ${
                    role === 'farmer' 
                      ? 'bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg scale-105' 
                      : 'bg-gradient-to-r from-green-100 to-emerald-50 text-green-800 shadow hover:shadow-lg'
                  }`}
                >
                  🌾 {t.farmer}
                </button>
                <button 
                  onClick={() => setRole('expert')} 
                  className={`rounded-3xl px-6 py-5 text-lg font-bold transition transform ${
                    role === 'expert' 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg scale-105' 
                      : 'bg-gradient-to-r from-blue-100 to-cyan-50 text-blue-800 shadow hover:shadow-lg'
                  }`}
                >
                  👨‍💼 {t.expert}
                </button>
              </div>
            </section>

            <section className="rounded-3xl bg-white p-8 shadow-lg border-4 border-amber-200">
              <div className="mb-6 flex items-center gap-3">
                <div className="text-4xl">🔑</div>
                <h2 className="text-3xl font-bold text-amber-700">{t.login}</h2>
              </div>
              <div className="mt-8 space-y-5">
                {role === 'expert' && (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-amber-700">{t.expertName}</label>
                      <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 focus:outline-none focus:border-amber-600" placeholder="Dr. Priya" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-700">{t.kycId}</label>
                      <input value={kycId} onChange={(e) => setKycId(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 focus:outline-none focus:border-amber-600" placeholder="KYC123456" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-700">Email</label>
                      <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 focus:outline-none focus:border-amber-600" placeholder="expert@example.com" />
                    </div>
                  </>
                )}
                <div>
                  <label className="block text-sm font-bold text-amber-700">{t.mobile}</label>
                  <input value={mobile} onChange={(e) => setMobile(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 focus:outline-none focus:border-amber-600" placeholder="9000000000" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-700">{t.district}</label>
                  <input value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 focus:outline-none focus:border-amber-600" placeholder="Hyderabad" />
                </div>
                {errorMessage && <p className="text-red-600 font-semibold bg-red-50 p-3 rounded-2xl">{errorMessage}</p>}
                <button onClick={handleLogin} className="w-full rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 px-4 py-4 text-white font-bold hover:shadow-lg transition">
                  {t.login}
                </button>
              </div>
            </section>
          </div>
        )}

        {page === 'farmerDashboard' && (
          <div className="grid gap-8 xl:grid-cols-[2.5fr_1.2fr]">
            <section className="rounded-3xl bg-white p-8 shadow-lg border-l-8 border-green-600">
              <div className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">👨‍🌾</div>
                  <div>
                    <h2 className="text-3xl font-bold text-green-700">Farmer Dashboard</h2>
                    <p className="mt-1 text-green-600 font-medium">Share your problems, get expert help</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setPage('postProblem')} className="rounded-full bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-3 text-white font-bold hover:shadow-lg transition">
                    + {t.postProblem}
                  </button>
                  <button onClick={() => viewFarmerProfile(farmer.id)} className="rounded-full bg-amber-600 px-6 py-3 text-white font-bold hover:shadow-lg transition">
                    👤 Profile
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-3xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-6">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">🤖</div>
                    <h3 className="text-2xl font-bold text-green-700">{t.askAI}</h3>
                  </div>
                  <p className="mt-2 text-green-600">Quick AI scan for your crop issue</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                    <input value={aiInput} onChange={(e) => setAiInput(e.target.value)} className="rounded-2xl border-2 border-green-300 bg-white px-4 py-3 focus:outline-none focus:border-green-600" placeholder="Describe your issue..." />
                    <button onClick={askAi} className="rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-3 text-white font-bold hover:shadow-lg transition">{t.getSuggestion}</button>
                  </div>
                  {aiSuggestion && <p className="mt-4 rounded-2xl bg-white p-4 text-green-800 shadow-md border-l-4 border-green-600 font-medium">{aiSuggestion}</p>}
                </div>

                <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50 p-6">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">📖</div>
                    <h3 className="text-2xl font-bold text-amber-700">{t.successStories}</h3>
                  </div>
                  <div className="mt-4 space-y-4">
                    {stories.map((story) => (
                      <div key={story.id} className="rounded-3xl bg-white p-5 shadow-md hover:shadow-lg transition border-l-4 border-amber-500">
                        <h4 className="font-bold text-amber-900 text-lg">{story.title}</h4>
                        <p className="mt-2 text-amber-800">{story.summary}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-amber-600 font-semibold">
                          <span>👨‍🌾 {story.farmerName}</span>
                          <span>•</span>
                          <span>👍 {story.likes}</span>
                          <span>•</span>
                          <span>💬 {story.comments}</span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-3">
                          <button onClick={() => likeStory(story.id)} className="rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 px-4 py-2 text-sm text-amber-900 font-bold hover:shadow-lg transition">👍 {t.like}</button>
                          <button onClick={() => commentStory(story.id)} className="rounded-full bg-gradient-to-r from-blue-200 to-cyan-200 px-4 py-2 text-sm text-blue-900 font-bold hover:shadow-lg transition">💬 {t.comment}</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-white p-8 shadow-lg border-l-8 border-emerald-600 h-fit">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-4xl">📋</div>
                <h3 className="text-2xl font-bold text-emerald-700">{t.myProblems}</h3>
              </div>
              {myProblems.length ? (
                <div className="space-y-4">
                  {myProblems.map((problem) => (
                    <div key={problem.id} className="rounded-3xl bg-white border-l-4 border-emerald-600 p-5 shadow-md hover:shadow-lg transition">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-bold text-emerald-900 text-lg">🌾 {problem.cropType} / {problem.soilType}</p>
                          <p className="mt-1 text-sm text-emerald-600">{problem.areaSize} acres • {problem.district}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full font-bold text-xs whitespace-nowrap ${problem.urgency === 'critical' ? 'bg-red-200 text-red-800' : problem.urgency === 'high' ? 'bg-orange-200 text-orange-800' : 'bg-green-200 text-green-800'}`}>
                          {problem.urgency}
                        </span>
                      </div>
                      
                      <p className="mt-3 text-emerald-900">{problem.description}</p>
                      
                      {problem.mediaUrl && (
                        <div className="mt-3 rounded-2xl bg-emerald-100 p-3">
                          <p className="text-xs font-bold text-emerald-700 mb-2">📎 Your Media:</p>
                          {problem.mediaType === 'image' && (
                            <img src={`${apiUrl}${problem.mediaUrl}`} alt="Problem media" className="max-w-full h-auto rounded-2xl" />
                          )}
                          {problem.mediaType === 'video' && (
                            <video controls className="max-w-full h-auto rounded-2xl">
                              <source src={`${apiUrl}${problem.mediaUrl}`} />
                            </video>
                          )}
                          {problem.mediaType === 'audio' && (
                            <audio controls className="w-full">
                              <source src={`${apiUrl}${problem.mediaUrl}`} />
                            </audio>
                          )}
                        </div>
                      )}
                      
                      <p className="mt-3 text-xs text-emerald-500">Status: {problem.status === 'answered' ? '✓ Answered' : '⏳ Open'} • Posted: {new Date(problem.createdAt).toLocaleDateString()}</p>
                      
                      {problem.responses.length > 0 && (
                        <div className="mt-4 rounded-2xl bg-green-50 border-l-4 border-green-600 p-4">
                          <p className="font-bold text-green-900 text-sm mb-3">💬 Expert Responses ({problem.responses.length})</p>
                          {problem.responses.map((reply, idx) => (
                            <div key={idx} className="mb-3 pb-3 border-b border-green-200 last:border-0">
                              <p className="text-green-900 font-semibold text-sm">{reply.replyText}</p>
                              {reply.replyMediaUrl && (
                                <div className="mt-2 rounded-2xl bg-white p-2">
                                  {reply.replyType === 'image' && (
                                    <img src={`${apiUrl}${reply.replyMediaUrl}`} alt="Expert response" className="max-w-full h-auto rounded-2xl" />
                                  )}
                                  {reply.replyType === 'video' && (
                                    <video controls className="max-w-full h-auto rounded-2xl">
                                      <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                    </video>
                                  )}
                                  {reply.replyType === 'audio' && (
                                    <audio controls className="w-full">
                                      <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                    </audio>
                                  )}
                                </div>
                              )}
                              <p className="mt-1 text-xs text-green-500">🕐 {new Date(reply.createdAt).toLocaleString()}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-emerald-600 font-semibold">No problems posted yet.</p>
              )}
              {similarProblems.length > 0 && (
                <div className="mt-8 rounded-3xl border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-yellow-50 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl">🔍</div>
                    <h3 className="text-2xl font-bold text-orange-700">Related Problems from Other Farmers</h3>
                  </div>
                  <p className="text-orange-600 font-medium mb-4">Check how other farmers solved similar issues</p>
                  <div className="space-y-4">
                    {similarProblems.map((problem) => (
                      <div key={problem.id} className="rounded-3xl bg-white border-l-4 border-orange-600 p-5 shadow-md hover:shadow-lg transition">
                        <div className="flex items-start gap-3">
                          <div className="text-3xl">🌾</div>
                          <div className="flex-1">
                            <p className="font-bold text-orange-900 text-lg">{problem.cropType} / {problem.soilType}</p>
                            <p className="mt-1 text-orange-700">{problem.description}</p>
                            <p className="mt-2 text-sm text-orange-600 font-semibold">📍 {problem.district} • 
                              <span className={`ml-2 px-2 py-1 rounded-full ${problem.urgency === 'critical' ? 'bg-red-200 text-red-800' : problem.urgency === 'high' ? 'bg-orange-200 text-orange-800' : 'bg-green-200 text-green-800'}`}>
                                {problem.urgency}
                              </span>
                            </p>
                          </div>
                        </div>
                        {problem.mediaUrl && (
                          <div className="mt-3 rounded-2xl bg-orange-100 p-3">
                            {problem.mediaType === 'image' && (
                              <img src={`${apiUrl}${problem.mediaUrl}`} alt="Similar problem media" className="max-w-full h-auto rounded-2xl" />
                            )}
                            {problem.mediaType === 'video' && (
                              <video controls className="max-w-full h-auto rounded-2xl">
                                <source src={`${apiUrl}${problem.mediaUrl}`} />
                              </video>
                            )}
                            {problem.mediaType === 'audio' && (
                              <audio controls className="w-full">
                                <source src={`${apiUrl}${problem.mediaUrl}`} />
                              </audio>
                            )}
                          </div>
                        )}
                        {problem.responses.length > 0 ? (
                          <div className="mt-3 rounded-2xl bg-green-50 border-l-4 border-green-600 p-4">
                            <p className="font-bold text-green-900 text-sm">✓ Expert Responses</p>
                            {problem.responses.map((reply, index) => (
                              <div key={index} className="mt-3 border-t border-green-200 pt-3 text-sm">
                                <p className="text-green-900 font-semibold">{reply.replyText}</p>
                                {reply.replyMediaUrl && (
                                  <div className="mt-2 rounded-2xl bg-white p-2">
                                    {reply.replyType === 'image' && (
                                      <img src={`${apiUrl}${reply.replyMediaUrl}`} alt="Reply media" className="max-w-full h-auto rounded-2xl" />
                                    )}
                                    {reply.replyType === 'video' && (
                                      <video controls className="max-w-full h-auto rounded-2xl">
                                        <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                      </video>
                                    )}
                                    {reply.replyType === 'audio' && (
                                      <audio controls className="w-full">
                                        <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                      </audio>
                                    )}
                                  </div>
                                )}
                                <p className="mt-1 text-xs text-green-600">🕐 {new Date(reply.createdAt).toLocaleString()}</p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-3 text-sm text-orange-500 font-semibold">⏳ No responses yet for this similar problem.</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {page === 'postProblem' && (
          <section className="rounded-3xl bg-white p-8 shadow-lg border-l-8 border-green-600">
            <div className="flex items-center gap-4 mb-8">
              <div className="text-5xl">📝</div>
              <div>
                <h2 className="text-3xl font-bold text-green-700">{t.postProblem}</h2>
                <p className="text-green-600 font-medium">Describe your farming issue in detail</p>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-4">
                <label className="text-sm font-bold text-green-700">🌾 {t.cropType}</label>
                <input value={cropType} onChange={(e) => setCropType(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-green-300 bg-white px-4 py-3 focus:outline-none focus:border-green-600" />
              </div>
              <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-4">
                <label className="text-sm font-bold text-amber-700">🌱 {t.soilType}</label>
                <input value={soilType} onChange={(e) => setSoilType(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-amber-300 bg-white px-4 py-3 focus:outline-none focus:border-amber-600" />
              </div>
              <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-4">
                <label className="text-sm font-bold text-blue-700">📏 {t.areaSize}</label>
                <input value={areaSize} onChange={(e) => setAreaSize(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-blue-300 bg-white px-4 py-3 focus:outline-none focus:border-blue-600" />
              </div>
              <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-4">
                <label className="text-sm font-bold text-red-700">⚡ {t.urgency}</label>
                <select value={urgency} onChange={(e) => setUrgency(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-red-300 bg-white px-4 py-3 focus:outline-none focus:border-red-600 font-medium">
                  <option value="normal">🟢 Normal</option>
                  <option value="high">🟠 High</option>
                  <option value="critical">🔴 Critical</option>
                </select>
              </div>
            </div>
            <div className="mt-5 rounded-2xl border-2 border-slate-300 bg-slate-50 p-4">
              <label className="text-sm font-bold text-slate-700">🗺️ {t.district}</label>
              <input value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-slate-300 bg-white px-4 py-3 focus:outline-none focus:border-slate-600" />
            </div>
            <div className="mt-5 rounded-2xl border-2 border-green-200 bg-green-50 p-4">
              <label className="text-sm font-bold text-green-700">📖 {t.description}</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={5} className="mt-2 w-full rounded-2xl border-2 border-green-300 bg-white px-4 py-3 focus:outline-none focus:border-green-600" placeholder="Describe the exact issue you're facing..." />
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto]">
              <div className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-4">
                <label className="text-sm font-bold text-purple-700">📸 {t.mediaUpload}</label>
                <input type="file" accept="image/*,video/*,audio/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setMediaFile(file);
                  }
                }} className="mt-2 w-full rounded-2xl border-2 border-purple-300 bg-white px-4 py-3 focus:outline-none focus:border-purple-600" />
                {mediaFile && <p className="mt-2 text-sm font-semibold text-purple-700">✓ {mediaFile.name || 'Recorded audio'}</p>}
              </div>
              <div className="flex flex-col gap-2 justify-end">
                {!isRecording ? (
                  <button type="button" onClick={startRecording} className="rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 px-5 py-3 text-white font-bold hover:shadow-lg transition text-sm">
                    🎤 Record
                  </button>
                ) : (
                  <button type="button" onClick={stopRecording} className="rounded-2xl bg-gradient-to-r from-red-700 to-pink-700 px-5 py-3 text-white font-bold hover:shadow-lg transition text-sm">
                    ⏹️ Stop
                  </button>
                )}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={handlePostProblem} className="rounded-full bg-gradient-to-r from-green-600 to-emerald-500 px-8 py-4 text-white font-bold text-lg hover:shadow-lg transition">✓ {t.submit}</button>
              <button onClick={() => setPage('farmerDashboard')} className="rounded-full bg-gradient-to-r from-gray-400 to-gray-500 px-8 py-4 text-white font-bold text-lg hover:shadow-lg transition">✕ Cancel</button>
            </div>
          </section>
        )}

        {page === 'expertDashboard' && (
          <div className="grid gap-8 xl:grid-cols-[2.5fr_1.2fr]">
            <section className="rounded-3xl bg-white p-8 shadow-lg border-l-8 border-blue-600">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">👨‍💼</div>
                  <div>
                    <h2 className="text-3xl font-bold text-blue-700">Expert Dashboard</h2>
                    <p className="mt-1 text-blue-600 font-medium">Help farmers in your district</p>
                  </div>
                </div>
                <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 p-4 text-sm text-blue-700 font-semibold shadow-md">
                  <p>✓ {t.verifiedExpert}: {expert?.verified ? '🟢 Yes' : '🟠 Pending'}</p>
                  <p>📍 {expert?.district}</p>
                  <button onClick={() => viewExpertProfile(expert.id)} className="mt-3 rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 font-bold transition w-full">
                    👤 View Full Profile
                  </button>
                </div>
              </div>

              <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <input value={expertFilterCrop} onChange={(e) => setExpertFilterCrop(e.target.value)} placeholder="🌾 Filter by crop" className="rounded-2xl border-2 border-blue-300 bg-blue-50 px-4 py-3 focus:outline-none focus:border-blue-600 font-medium" />
                <select value={expertFilterUrgency} onChange={(e) => setExpertFilterUrgency(e.target.value)} className="rounded-2xl border-2 border-blue-300 bg-blue-50 px-4 py-3 focus:outline-none focus:border-blue-600 font-medium">
                  <option value="">All urgency</option>
                  <option value="normal">🟢 Normal</option>
                  <option value="high">🟠 High</option>
                  <option value="critical">🔴 Critical</option>
                </select>
                <button onClick={loadProblems} className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-white font-bold hover:shadow-lg transition">🔄 Refresh</button>
              </div>

              <div className="space-y-4">
                {problems.length ? problems.map((problem) => (
                  <div key={problem.id} className="rounded-3xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-6 shadow-md hover:shadow-lg transition">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-lg font-bold text-blue-900">🌾 {problem.cropType} / {problem.soilType}</p>
                        <p className="text-sm text-blue-600 font-semibold mt-1">{problem.district} • {problem.areaSize} acres • <span className={problem.urgency === 'critical' ? 'text-red-600' : problem.urgency === 'high' ? 'text-orange-600' : 'text-green-600'}>{problem.urgency}</span></p>
                      </div>
                      <span className={`rounded-full px-4 py-2 text-sm font-bold ${problem.status === 'answered' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                        {problem.status === 'answered' ? '✓ Answered' : '⏳ Open'}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button onClick={() => viewFarmerProfile(problem.farmerId)} className="rounded-full bg-white border-2 border-blue-400 px-4 py-2 text-sm text-blue-700 font-bold hover:shadow-lg transition">👨‍🌾 View Farmer</button>
                    </div>
                    <p className="mt-3 text-blue-800">{problem.description}</p>
                    {problem.mediaUrl && (
                      <div className="mt-3 rounded-2xl bg-white p-3">
                        {problem.mediaType === 'image' && (
                          <img src={`${apiUrl}${problem.mediaUrl}`} alt="Problem media" className="max-w-full h-auto rounded-2xl" />
                        )}
                        {problem.mediaType === 'video' && (
                          <video controls className="max-w-full h-auto rounded-2xl">
                            <source src={`${apiUrl}${problem.mediaUrl}`} />
                          </video>
                        )}
                        {problem.mediaType === 'audio' && (
                          <audio controls className="w-full">
                            <source src={`${apiUrl}${problem.mediaUrl}`} />
                          </audio>
                        )}
                      </div>
                    )}
                    <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                      <input value={replyTextByProblem[problem.id] || ''} onChange={(e) => setReplyTextByProblem((prev) => ({ ...prev, [problem.id]: e.target.value }))} placeholder="Type your expert response..." className="rounded-2xl border-2 border-blue-300 bg-white px-4 py-3 focus:outline-none focus:border-blue-600" />
                      <button onClick={() => respondToProblem(problem.id)} className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-white font-bold hover:shadow-lg transition">{t.respond}</button>
                    </div>
                    <div className="mt-3 rounded-2xl border-2 border-purple-200 bg-purple-50 p-3">
                      <label className="text-sm font-bold text-purple-700">📸 Attach media for response</label>
                      <input type="file" accept="image/*,video/*,audio/*" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setReplyMediaByProblem((prev) => ({ ...prev, [problem.id]: file }));
                        }
                      }} className="mt-2 w-full rounded-2xl border-2 border-purple-300 bg-white px-4 py-3 focus:outline-none focus:border-purple-600 text-sm" />
                      {replyMediaByProblem[problem.id] && <p className="mt-2 text-sm font-semibold text-purple-700">✓ {replyMediaByProblem[problem.id].name || 'Recorded audio'}</p>}
                      <div className="mt-2 flex gap-2">
                        {!isRecordingReply ? (
                          <button type="button" onClick={() => startRecordingReply(problem.id)} className="rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 px-4 py-2 text-white hover:shadow-lg transition text-sm font-bold">
                            🎤 Record
                          </button>
                        ) : (
                          <button type="button" onClick={stopRecordingReply} className="rounded-2xl bg-gradient-to-r from-red-700 to-pink-700 px-4 py-2 text-white hover:shadow-lg transition text-sm font-bold">
                            ⏹️ Stop
                          </button>
                        )}
                      </div>
                    </div>
                    {problem.responses.length > 0 && (
                      <div className="mt-4 rounded-3xl bg-white border-l-4 border-green-600 p-4 text-blue-700 shadow-md">
                        <h4 className="font-bold text-lg">📋 {t.responses}</h4>
                        {problem.responses.map((reply, index) => (
                          <div key={index} className="mt-3 border-t border-slate-200 pt-3 text-sm">
                            <p className="text-blue-900 font-semibold">{reply.replyText}</p>
                            {reply.replyMediaUrl && (
                              <div className="mt-2 rounded-2xl bg-slate-50 p-2">
                                {reply.replyType === 'image' && (
                                  <img src={`${apiUrl}${reply.replyMediaUrl}`} alt="Reply media" className="max-w-full h-auto rounded-2xl" />
                                )}
                                {reply.replyType === 'video' && (
                                  <video controls className="max-w-full h-auto rounded-2xl">
                                    <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                  </video>
                                )}
                                {reply.replyType === 'audio' && (
                                  <audio controls className="w-full">
                                    <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                  </audio>
                                )}
                              </div>
                            )}
                            <p className="mt-1 text-xs text-slate-400">🕐 {new Date(reply.createdAt).toLocaleString()}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )) : <p className="text-blue-600 font-semibold bg-blue-50 p-6 rounded-2xl">No incoming problems found for your district yet.</p>}
              </div>
            </section>

            <section className="rounded-3xl bg-white p-8 shadow-lg border-l-8 border-amber-600 h-fit">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-4xl">📖</div>
                <h3 className="text-2xl font-bold text-amber-700">{t.successStories}</h3>
              </div>
              <div className="space-y-4">
                {stories.slice(0, 3).map((story) => (
                  <div key={story.id} className="rounded-3xl bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-200 p-4 shadow-md hover:shadow-lg transition">
                    <h4 className="font-bold text-amber-900 text-lg">{story.title}</h4>
                    <p className="mt-2 text-amber-800">{story.summary}</p>
                    <p className="mt-2 text-sm text-amber-600">👨‍🌾 {story.farmerName}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {page === 'profile' && currentProfile && (
          <section className="rounded-3xl bg-white p-8 shadow-lg border-l-8 border-purple-600">
            <div className="flex items-center gap-4 mb-8">
              <div className="text-5xl">{currentProfile.role === 'farmer' ? '👨‍🌾' : '👨‍💼'}</div>
              <div>
                <h2 className="text-3xl font-bold text-purple-700">Profile</h2>
                <p className="text-purple-600 font-medium">{currentProfile.role === 'farmer' ? 'Farmer Details' : 'Expert Details'}</p>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-4">
                  <p className="text-sm font-bold text-purple-700">🆔 ID</p>
                  <p className="mt-2 font-mono text-purple-900">{currentProfile.id}</p>
                </div>
                {currentProfile.role === 'farmer' && (
                  <>
                    <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-4">
                      <p className="text-sm font-bold text-blue-700">📞 Mobile</p>
                      <p className="mt-2 font-semibold text-blue-900">{currentProfile.mobile}</p>
                    </div>
                    <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-4">
                      <p className="text-sm font-bold text-green-700">🌐 Language</p>
                      <p className="mt-2 font-semibold text-green-900">{currentProfile.language}</p>
                    </div>
                  </>
                )}
                {currentProfile.role === 'expert' && (
                  <>
                    <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-4">
                      <p className="text-sm font-bold text-blue-700">👤 Name</p>
                      <p className="mt-2 font-semibold text-blue-900">{currentProfile.name}</p>
                    </div>
                    <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-4">
                      <p className="text-sm font-bold text-amber-700">📧 Email</p>
                      <p className="mt-2 font-semibold text-amber-900">{currentProfile.email}</p>
                    </div>
                    <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-4">
                      <p className="text-sm font-bold text-green-700">📍 District</p>
                      <p className="mt-2 font-semibold text-green-900">{currentProfile.district}</p>
                    </div>
                    <div className="rounded-2xl border-2 border-yellow-200 bg-yellow-50 p-4">
                      <p className="text-sm font-bold text-yellow-700">🌾 Crops</p>
                      <p className="mt-2 font-semibold text-yellow-900">{currentProfile.crops.join(', ')}</p>
                    </div>
                    <div className={`rounded-2xl border-2 p-4 ${currentProfile.verified ? 'border-green-200 bg-green-50' : 'border-yellow-200 bg-yellow-50'}`}>
                      <p className={`text-sm font-bold ${currentProfile.verified ? 'text-green-700' : 'text-yellow-700'}`}>✓ Verified</p>
                      <p className={`mt-2 font-semibold ${currentProfile.verified ? 'text-green-900' : 'text-yellow-900'}`}>{currentProfile.verified ? 'Yes - Approved' : 'No - Pending'}</p>
                    </div>
                    {currentProfile.kycId && (
                      <div className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-4">
                        <p className="text-sm font-bold text-purple-700">📋 KYC ID</p>
                        <p className="mt-2 font-mono text-purple-900">{currentProfile.kycId}</p>
                      </div>
                    )}
                  </>
                )}
              </div>

              {currentProfile.role === 'farmer' && currentProfile.problems && currentProfile.problems.length > 0 && (
                <div className="rounded-2xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-6">
                  <h3 className="text-2xl font-bold text-green-700 mb-4">📋 All Farming Problems</h3>
                  <div className="space-y-4 max-h-screen overflow-y-auto">
                    {currentProfile.problems.map((problem) => (
                      <div key={problem.id} className="rounded-2xl bg-white border-l-4 border-green-600 p-5 shadow-md">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-bold text-green-900 text-lg">🌾 {problem.cropType} / {problem.soilType}</p>
                            <p className="mt-1 text-sm text-green-600">📍 {problem.district} • {problem.areaSize} acres</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full font-bold text-xs whitespace-nowrap ${problem.urgency === 'critical' ? 'bg-red-200 text-red-800' : problem.urgency === 'high' ? 'bg-orange-200 text-orange-800' : 'bg-green-200 text-green-800'}`}>
                            {problem.urgency}
                          </span>
                        </div>
                        
                        <p className="mt-3 text-green-900">{problem.description}</p>
                        
                        {problem.mediaUrl && (
                          <div className="mt-3 rounded-2xl bg-green-100 p-3">
                            <p className="text-xs font-bold text-green-700 mb-2">📎 Attached Media:</p>
                            {problem.mediaType === 'image' && (
                              <img src={`${apiUrl}${problem.mediaUrl}`} alt="Problem media" className="max-w-full h-auto rounded-2xl" />
                            )}
                            {problem.mediaType === 'video' && (
                              <video controls className="max-w-full h-auto rounded-2xl">
                                <source src={`${apiUrl}${problem.mediaUrl}`} />
                              </video>
                            )}
                            {problem.mediaType === 'audio' && (
                              <audio controls className="w-full">
                                <source src={`${apiUrl}${problem.mediaUrl}`} />
                              </audio>
                            )}
                          </div>
                        )}
                        
                        <p className="mt-3 text-xs text-green-500">Status: {problem.status === 'answered' ? '✓ Answered' : '⏳ Awaiting Response'} • Posted: {new Date(problem.createdAt).toLocaleDateString()}</p>
                        
                        {problem.responses.length > 0 && (
                          <div className="mt-4 rounded-2xl bg-blue-50 border-l-4 border-blue-600 p-4">
                            <p className="font-bold text-blue-900 text-sm mb-3">💬 Expert Responses ({problem.responses.length})</p>
                            {problem.responses.map((reply, idx) => (
                              <div key={idx} className="mb-3 pb-3 border-b border-blue-200 last:border-0">
                                <p className="text-blue-900 font-semibold text-sm">{reply.replyText}</p>
                                {reply.replyMediaUrl && (
                                  <div className="mt-2 rounded-2xl bg-white p-2">
                                    {reply.replyType === 'image' && (
                                      <img src={`${apiUrl}${reply.replyMediaUrl}`} alt="Expert response" className="max-w-full h-auto rounded-2xl" />
                                    )}
                                    {reply.replyType === 'video' && (
                                      <video controls className="max-w-full h-auto rounded-2xl">
                                        <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                      </video>
                                    )}
                                    {reply.replyType === 'audio' && (
                                      <audio controls className="w-full">
                                        <source src={`${apiUrl}${reply.replyMediaUrl}`} />
                                      </audio>
                                    )}
                                  </div>
                                )}
                                <p className="mt-1 text-xs text-blue-500">🕐 {new Date(reply.createdAt).toLocaleString()}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button onClick={() => setPage(currentProfile.role === 'farmer' ? 'farmerDashboard' : 'expertDashboard')} className="mt-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-4 text-white font-bold text-lg hover:shadow-lg transition">← Back to Dashboard</button>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;
