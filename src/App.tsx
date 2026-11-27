import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { DiagnosticModal } from './components/DiagnosticModal';
import { HomePage } from './pages/HomePage';
import { LaFirmaPage } from './pages/LaFirmaPage';
import { ConsultoriaPage } from './pages/ConsultoriaPage';
import { ArticulosPage } from './pages/ArticulosPage';
import { ArticuloDetailPage } from './pages/ArticuloDetailPage';
import { ContactoPage } from './pages/ContactoPage';

export default function App() {
  const [diagnosticModalOpen, setDiagnosticModalOpen] = useState(false);
  const [selectedLine, setSelectedLine] = useState('Diagnóstico Ejecutivo 360°');

  const handleOpenDiagnostic = (defaultLine = 'Diagnóstico Ejecutivo 360°') => {
    setSelectedLine(defaultLine);
    setDiagnosticModalOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <Navbar onOpenDiagnostic={handleOpenDiagnostic} />

        <main className="flex-1 overflow-x-hidden w-full pb-24 md:pb-8">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenDiagnostic={handleOpenDiagnostic} />}
            />
            <Route
              path="/la-firma"
              element={<LaFirmaPage onOpenDiagnostic={handleOpenDiagnostic} />}
            />
            <Route
              path="/consultoria"
              element={<ConsultoriaPage onOpenDiagnostic={handleOpenDiagnostic} />}
            />
            <Route
              path="/articulos"
              element={<ArticulosPage onOpenDiagnostic={handleOpenDiagnostic} />}
            />
            <Route
              path="/articulos/:slug"
              element={<ArticuloDetailPage onOpenDiagnostic={handleOpenDiagnostic} />}
            />
            <Route
              path="/contacto"
              element={<ContactoPage onOpenDiagnostic={handleOpenDiagnostic} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onOpenDiagnostic={handleOpenDiagnostic} />
        <MobileBottomNav />
        <WhatsAppFloatingButton />
        <DiagnosticModal
          isOpen={diagnosticModalOpen}
          defaultLine={selectedLine}
          onClose={() => setDiagnosticModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
