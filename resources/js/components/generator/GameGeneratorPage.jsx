import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle2 } from 'lucide-react';

import GameLibrary from './GameLibrary';
import CreateGameWizard from './CreateGameWizard';
import GamePreview from './GamePreview';
import AssignGameModal from './AssignGameModal';

export default function GameGeneratorPage({ teacher, onNavigate }) {
  // Modes: 'library' | 'wizard' | 'preview'
  const [currentMode, setCurrentMode] = useState('library');
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  // Selected game for preview or assign
  const [activeGame, setActiveGame] = useState(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [assigningGame, setAssigningGame] = useState(null);

  // Toast
  const [toastMsg, setToastMsg] = useState(null);
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const fetchGames = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/teacher/games');
      if (res.data && res.data.success) {
        setGames(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load games:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleOpenPreview = async (gameSummary) => {
    try {
      const res = await axios.get(`/api/teacher/games/${gameSummary.id}`);
      if (res.data && res.data.success) {
        setActiveGame(res.data.data);
        setCurrentMode('preview');
      }
    } catch (err) {
      console.error('Failed to load game details for preview:', err);
    }
  };

  const handleOpenAssign = (game) => {
    setAssigningGame(game);
    setIsAssignModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-semibold text-white bg-emerald-600">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* MODE 1: GAME PREVIEW (Interactive Playable Preview) */}
      {currentMode === 'preview' && activeGame ? (
        <GamePreview
          game={activeGame}
          onBack={() => {
            setCurrentMode('library');
            setActiveGame(null);
            fetchGames();
          }}
          onAssign={(g) => handleOpenAssign(g)}
        />
      ) : currentMode === 'wizard' ? (
        /* MODE 2: WIZARD CREATION */
        <CreateGameWizard
          onCancel={() => setCurrentMode('library')}
          onGameCreated={(newGame) => {
            fetchGames();
            setActiveGame(newGame);
            setCurrentMode('preview');
            showToast(`Permainan "${newGame.title}" berhasil digenerate! Selamat mencoba preview adaptif.`);
          }}
        />
      ) : (
        /* MODE 3: GAME LIBRARY */
        <GameLibrary
          games={games}
          loading={loading}
          onCreateNewGame={() => setCurrentMode('wizard')}
          onPreviewGame={handleOpenPreview}
          onAssignGame={handleOpenAssign}
          onPublishGame={async (game) => {
            try {
              const res = await axios.post(`/api/teacher/games/${game.id}/publish`);
              if (res.data && res.data.success) {
                showToast(`Game "${game.title}" sekarang aktif & dipublikasikan!`);
                fetchGames();
              }
            } catch (err) {
              console.error('Publish game error:', err);
            }
          }}
        />
      )}

      {/* ASSIGN GAME MODAL */}
      {isAssignModalOpen && assigningGame && (
        <AssignGameModal
          isOpen={isAssignModalOpen}
          onClose={() => {
            setIsAssignModalOpen(false);
            setAssigningGame(null);
          }}
          game={assigningGame}
          onAssigned={() => {
            fetchGames();
            showToast(`Permainan berhasil ditugaskan ke siswa.`);
          }}
        />
      )}
    </div>
  );
}
