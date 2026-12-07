function Candidate({ candidate, isLeader, onVote, onUndo }) {
    return (
        <div className={`candidate-card ${isLeader ? "leader" : ""}`}>
            <div className="candidate-emoji">{candidate.image}</div>
            <h3>{candidate.name}</h3>
            <p className="candidate-votes">קולות: {candidate.votes}</p>
            <div className="card-actions">
                <button onClick={() => onVote(candidate.id)} className="vote-button">
                    הצבע
                </button>
                <button
                    onClick={() => onUndo(candidate.id)}
                    className="undo-button"
                    disabled={candidate.votes === 0}
                >
                    בטל הצבעה
                </button>
            </div>
        </div>
    );
}

export default Candidate;