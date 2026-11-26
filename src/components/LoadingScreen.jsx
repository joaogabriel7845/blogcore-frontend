import { OrbitProgress } from "react-loading-indicators";

function LoadingScreen({ theme, isDark }) {
  return (
    <div
      className={`w-full min-h-screen flex justify-center items-center relative ${theme.bg} ${theme.text}`}
    >
      <div className="flex flex-col items-center gap-2">
        <OrbitProgress color={isDark ? "#fff" : "#000"} />
        <p className="text-xl">Carregando...</p>
      </div>
    </div>
  );
}

export default LoadingScreen
