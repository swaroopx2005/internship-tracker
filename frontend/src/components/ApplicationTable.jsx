
import { Trash2, Pencil } from "lucide-react";

function ApplicationTable({ applications, onDelete, onEdit }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Position</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>{app.company}</td>
              <td>{app.position}</td>
              <td>{app.date}</td>

              <td>
                <span className={`status ${app.status.toLowerCase()}`}>
                  {app.status}
                </span>
              </td>

              <td>
                <button
                  className="edit-button"
                  onClick={() => onEdit(app)}
                  title="Edit application"
                >
                  <Pencil size={18} />
                </button>

                <button
                  className="delete-button"
                  onClick={() => onDelete(app.id)}
                  title="Delete application"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicationTable;
