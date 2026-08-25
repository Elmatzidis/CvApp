import { Plus, Trash2 } from "lucide-react";

export function Education({ data, onChange, onAdd, onDelete }) {
  return (
    <div className="FormInfo">
      <h1>Education Experience</h1>
      {data.map((item) => (
        <form key={item.id} onSubmit={(e) => e.preventDefault()}>
          <div>
            <label>School</label>
            <input
              name="school"
              value={item.school}
              placeholder="School name"
              onChange={(e) => onChange(item.id, "school", e.target.value)}
            />
          </div>
          <div>
            <label>Title of study</label>
            <input
              name="major"
              value={item.major}
              placeholder="Title of study"
              onChange={(e) => onChange(item.id, "major", e.target.value)}
            />
          </div>
          <div>
            <label>Start Date</label>
            <input
              type="date"
              name="start"
              value={item.start}
              onChange={(e) => onChange(item.id, "start", e.target.value)}
            />
          </div>
          <div>
            <label>End Date</label>
            <input
              name="end"
              type="date"
              list="end-date-options"
              value={item.end}
              onChange={(e) => onChange(item.id, "end", e.target.value)}
            />
            <datalist id="end-date-options">
              <option value="Present" />
            </datalist>
          </div>
          {data.length > 1 && (
            <button
              type="button"
              className="deleteBtn"
              onClick={() => onDelete(item.id)}
            >
              <Trash2 size={18} />
            </button>
          )}
        </form>
      ))}
      <button type="button" onClick={onAdd} className="addEdu">
        <Plus size={20} />
      </button>
    </div>
  );
}
