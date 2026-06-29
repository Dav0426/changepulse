import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Overview from "./pages/Overview";
import NewEvaluation from "./pages/NewEvaluation";
import Result from "./pages/Result";
import Projects from "./pages/Projects";
import Teams from "./pages/Teams";
import Demos from "./pages/Demos";
import Insights from "./pages/Insights";
import ResponsibleAI from "./pages/ResponsibleAI";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="nouvelle" element={<NewEvaluation />} />
          <Route path="projets" element={<Projects />} />
          <Route path="equipes" element={<Teams />} />
          <Route path="demos" element={<Demos />} />
          <Route path="insights" element={<Insights />} />
          <Route path="projet/:id" element={<Result />} />
          <Route path="responsable" element={<ResponsibleAI />} />
          <Route path="parametres" element={<Settings />} />
          <Route path="*" element={<Overview />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
