import { useState } from "react";
import Scoreboard from "./components/Scoreboard.jsx"
import Candidate from "./components/Candidate.jsx"
import AddCandidate from "./components/AddCandidate.jsx"
import "./App.css"

function App() {
    const [candidates, setCandidates] = useState([]);

    const handleVote = (id) => {
        setCandidates((prev) =>
            prev.map((c) => (c.id === id ? { ...c, votes: c.votes + 1} : c))
        );
    };

    const handleUndo = (id) => {
        setCandidates((prev) =>
            prev.map((c) =>
                c.id === id ? { ...c, votes: Math.max(0, c.votes - 1) } : c
            )
        );
    };

    const handleReset = () => {
        setCandidates((prev) => prev.map((c) => ({ ...c, votes: 0 })));
    };

    const handleAddCandidate = (name, image) => {
        const newCandidate = {
            id: Date.now(),
            name,
            image,
            votes: 0,
        };
        setCandidates((prev) => [...prev, newCandidate]);
    };

    const maxVotes =
        candidates.length > 0 ? Math.max(...candidates.map((c) => c.votes)) : 0;

    return (
        <div className="app-container" dir="rtl">
            <h1>בחירות לוועד הכיתה</h1>

            <Scoreboard candidates={candidates} onReset={handleReset} />

            <div className="candidates-grid">
                {candidates.map((c) => (
                    <Candidate
                        key={c.id}
                        candidate={c}
                        isLeader={maxVotes > 0 && c.votes === maxVotes}
                        onVote={handleVote}
                        onUndo={handleUndo}
                    />
                ))}
            </div>

            <AddCandidate onAdd={handleAddCandidate} />
        </div>
    );
}

export default App;