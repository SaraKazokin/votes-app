import { useState } from "react";

function AddCandidate({ onAdd }) {
    const [name, setName] = useState("");
    const [image, setImage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        onAdd(name.trim(), image.trim() || "🌸");
        setName("");
        setImage("");
    };

    return (
        <form onSubmit={handleSubmit} className="add-candidate-form">
            <h3>הוספת מועמדת חדשה</h3>
            <input
                type="text"
                placeholder="שם המועמדת"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="אימוג'י (ברירת מחדל: 🌸)"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                maxLength={4}
            />
            <button type="submit" className="add-button">
                הוסף מועמדת
            </button>
        </form>
    );
}

export default AddCandidate;