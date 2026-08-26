import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop";
import EnvelopeIntro, {
  useIntro,
  IntroContext,
} from "./Components/EnvelopeIntro";
import HomePage from "./Pages/HomePage";
import BlogPage from "./Pages/BlogPage";
import BlogPost from "./Pages/BlogPost";

function App() {
  const introPlaying = useIntro();

  return (
    <IntroContext.Provider value={introPlaying}>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <EnvelopeIntro playing={introPlaying} />
          <main className="mx-auto w-full max-w-content flex-1 px-6">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </IntroContext.Provider>
  );
}

export default App;
