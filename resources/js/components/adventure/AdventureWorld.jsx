import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WorldMapView from './WorldMapView';
import AdventureGameplay from './AdventureGameplay';
import AvatarCustomizerModal from './AvatarCustomizerModal';
import InventoryModal from './InventoryModal';

export default function AdventureWorld({ currentUser, onNavigate, onLogout }) {
    const [loading, setLoading] = useState(true);
    const [overviewData, setOverviewData] = useState(null);
    const [activeView, setActiveView] = useState('map'); // 'map' or 'gameplay'
    const [activeAssignmentId, setActiveAssignmentId] = useState(null);

    // Modals
    const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
    const [isInventoryModalOpen, setIsInventoryModalOpen] = useState(false);

    // Active accessibility method
    const [accessMethod, setAccessMethod] = useState('standard_touch');

    const fetchOverview = async () => {
        try {
            const res = await axios.get('/api/student/adventure/overview');
            if (res.data && res.data.success) {
                setOverviewData(res.data);
                const primaryMethod = res.data.access_preferences?.primary_access_method;
                if (primaryMethod) {
                    setAccessMethod(primaryMethod);
                }
            }
        } catch (err) {
            console.error('Error fetching adventure overview:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOverview();
    }, []);

    const handleStartMission = (assignmentId) => {
        setActiveAssignmentId(assignmentId);
        setActiveView('gameplay');
        window.scrollTo(0, 0);
    };

    const handleBackToMap = () => {
        setActiveView('map');
        setActiveAssignmentId(null);
        fetchOverview();
        window.scrollTo(0, 0);
    };

    const handleProfileUpdated = (updatedProfile) => {
        setOverviewData((prev) => ({
            ...prev,
            adventure_profile: updatedProfile,
        }));
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl shadow-xs">
                    🧭
                </div>
                <h3 className="text-sm font-bold text-slate-800">Memuat MINDCLASS Adventure World...</h3>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-6 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-6xl mx-auto">
                {activeView === 'map' ? (
                    <WorldMapView
                        adventureProfile={overviewData?.adventure_profile}
                        worldZones={overviewData?.world_zones || []}
                        missions={overviewData?.missions || []}
                        studentInfo={overviewData?.student}
                        onStartMission={handleStartMission}
                        onOpenAvatarCustomizer={() => setIsAvatarModalOpen(true)}
                        onOpenInventory={() => setIsInventoryModalOpen(true)}
                        onNavigate={onNavigate}
                        onLogout={onLogout}
                        accessMethod={accessMethod}
                        onAccessMethodChange={setAccessMethod}
                    />
                ) : (
                    <AdventureGameplay
                        assignmentId={activeAssignmentId}
                        onBackToMap={handleBackToMap}
                        currentUser={currentUser}
                        initialAccessMethod={accessMethod}
                    />
                )}

                {/* Modals */}
                <AvatarCustomizerModal
                    isOpen={isAvatarModalOpen}
                    onClose={() => setIsAvatarModalOpen(false)}
                    currentProfile={overviewData?.adventure_profile}
                    onProfileUpdated={handleProfileUpdated}
                    accessMethod={accessMethod}
                />

                <InventoryModal
                    isOpen={isInventoryModalOpen}
                    onClose={() => setIsInventoryModalOpen(false)}
                    adventureProfile={overviewData?.adventure_profile}
                    accessMethod={accessMethod}
                />
            </div>
        </div>
    );
}
