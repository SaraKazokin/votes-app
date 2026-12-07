function Scoreboard({ candidates, onReset }) {
    const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
    const maxVotes = candidates.length > 0 ? Math.max(...candidates.map(c => c.votes)) : 0;

    const leaders = 
        maxVotes > 0
            ? candidates
                .filter((c) => c.votes === maxVotes)
                .map((c) => c.name)
            .join(", ")
            : "No votes yet";

    return (
        <div className="scoreboard">
            <h2>לוח סיכום הבחירות</h2>
            <p>
                <strong>סך כל הקולות:</strong> {totalVotes}
            </p>
            <p>
                <strong>מובילה:</strong> {leaders}
            </p>
            <button onClick={onReset} className="reset-button" disabled={totalVotes === 0}>
                איפוס
            </button>
        </div>
    );
}

export default Scoreboard;