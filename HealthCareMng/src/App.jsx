// src/App.jsx
import React, { Suspense, useContext, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext.jsx";
import { AppProvider, AppContext } from "./context/AppContext.jsx";
import Toast from "./components/common/Toast.jsx";
import AppRoutes from "./routes/AppRoutes";
import Loader from "./components/common/Loader";
import "./index.css";
// --------------------
// Error Boundary
// --------------------
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold text-red-600 mb-3">
              Something went wrong
            </h2>
            <p className="text-gray-700 mb-4">
              An unexpected error occurred. Please refresh the page.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}



// --------------------
// App Inner
// --------------------
const AppInner = () => {
  const { globalLoading } = useContext(AppContext);

  useEffect(() => {
    document.title = "HealthCareMng";
  }, []);

  return (
    <>
      {globalLoading && (
        <div className="fixed inset-0 bg-black/30 z-40 flex items-center justify-center">
          <Loader />
        </div>
      )}

      <Toast/>
      <Suspense fallback={<Loader />}>
        <AppRoutes />
      </Suspense>
    </>
  );
};

// --------------------
// App Root
// --------------------
const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <ErrorBoundary>
            <AppInner />
          </ErrorBoundary>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;