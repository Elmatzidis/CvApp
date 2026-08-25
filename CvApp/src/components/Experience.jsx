import { Plus, Trash2 } from "lucide-react";

export function Experience({ data, onChange, onAdd, onDelete }) {
  return (
    <div className="FormInfo">
      <h1>Practical experience</h1>
      {data.map((item) => (
        <form key={item.id} onSubmit={(e) => e.preventDefault()}>
          <div>
            <label>Company</label>
            <input
              name="company"
              value={item.company}
              type="text"
              onChange={(e) => onChange(item.id, "company", e.target.value)}
              placeholder="Google"
            />
          </div>
          <div>
            <label>Position title</label>
            <input
              name="position"
              value={item.position}
              type="text"
              onChange={(e) => onChange(item.id, "position", e.target.value)}
              placeholder="Software Engineer"
            />
          </div>

          <div>
            <label>Start Date</label>
            <input
              name="start"
              value={item.start}
              type="date"
              onChange={(e) => onChange(item.id, "start", e.target.value)}
            />
          </div>
          <div>
            <label>End Date</label>
            <input
              name="end"
              value={item.end}
              type="date"
              onChange={(e) => onChange(item.id, "end", e.target.value)}
            />
          </div>
          <div id="description">
            <label>Description</label>
            <textarea
              name="description"
              value={item.description}
              onChange={(e) => onChange(item.id, "description", e.target.value)}
              rows={4}
              placeholder="Main responsibilities, key achievements..."
            />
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
