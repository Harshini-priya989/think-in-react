function ViewDefects(){
    return (
        <div>
            <h1>Defect Tracker</h1>
            <a href="">Logout</a>
            <br />
            <a href="">Add Defect</a>
            <br />
            <a href="">view Defects</a>
            <br />

            <h2>Filter Details</h2>
            <div>
                <label>Priority:</label>
                <select >
                    <option>All</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                </select>
            </div>
            <br />
            <div>
        <label>Category: </label>
        <select>
          <option>All</option>
          <option>UI</option>
          <option>Functional</option>
          <option>Change Request</option>
        </select>
      </div>
            <h2>Defect Details</h2>
            <table>
                <thead><tr>
                    <th>Defect category</th>
                    <th>Description</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Change Status</th>
                    
                    </tr></thead>
                    <tbody>
                        <tr>
                            <td>UI</td>
                            <td>Submit button coming extreme left</td>
                            <td>2</td>
                            <td>open</td>
                        </tr>
                    </tbody>
            </table>
        </div>

    );
}
export default ViewDefects;