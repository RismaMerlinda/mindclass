import React from 'react';
import AdventureWorld from '../adventure/AdventureWorld';

export default function StudentLearning({ currentUser, onNavigate, onLogout }) {
    return (
        <AdventureWorld
            currentUser={currentUser}
            onNavigate={onNavigate}
            onLogout={onLogout}
        />
    );
}
